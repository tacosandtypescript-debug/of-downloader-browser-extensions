"use strict";

import {
  EXPORT_FILENAME,
  buildExport,
  cookieValue,
  isOnlyFansUrl,
  normalizeReceiverUrl,
  parseReceiverLink,
  validateReceiverCode
} from "../lib/export-data.js";

const button = document.querySelector("#export");
const findReceiverButton = document.querySelector("#find-receiver");
const sendLocalButton = document.querySelector("#send-local");
const receiverLinkInput = document.querySelector("#receiver-link");
const receiverUrlInput = document.querySelector("#receiver-url");
const receiverCodeInput = document.querySelector("#receiver-code");
const status = document.querySelector("#status");
let pairedToken = "";

function showStatus(message, kind = "") {
  status.textContent = message;
  status.className = kind;
}

async function activeOnlyFansTab() {
  const tabs = await browser.tabs.query({ active: true, currentWindow: true });
  const tab = tabs[0];
  if (!tab || typeof tab.id !== "number" || !isOnlyFansUrl(tab.url || "")) {
    throw new Error("Abre OnlyFans en esta pestaña antes de exportar.");
  }
  return tab;
}

async function collectAuth() {
  const tab = await activeOnlyFansTab();
  const cookieOptions = { domain: "onlyfans.com" };
  if (tab.cookieStoreId) {
    cookieOptions.storeId = tab.cookieStoreId;
  }

  let session;
  try {
    session = await browser.tabs.sendMessage(tab.id, {
      type: "ofbackup-read-session"
    });
  } catch (_error) {
    throw new Error("Recarga la pestaña de OnlyFans y vuelve a intentarlo.");
  }
  const cookies = await browser.cookies.getAll(cookieOptions);

  const auth = {
    sess: cookieValue(cookies, "sess"),
    auth_id: cookieValue(cookies, "auth_id"),
    "x-bc": session && session.xBc ? session.xBc : "",
    user_agent: session && session.userAgent ? session.userAgent : ""
  };

  if (!auth.sess || !auth.auth_id) {
    throw new Error("No encontré una sesión activa. Inicia sesión y vuelve a intentarlo.");
  }
  if (!auth["x-bc"]) {
    throw new Error("Falta x-bc. Recarga OnlyFans, espera a que termine y prueba otra vez.");
  }
  if (!auth.user_agent) {
    throw new Error("No se pudo leer el User-Agent del navegador.");
  }
  return auth;
}

async function downloadExport(auth) {
  const payload = buildExport(auth);
  const blob = new Blob([`${JSON.stringify(payload, null, 2)}\n`], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  try {
    await browser.downloads.download({
      url,
      filename: EXPORT_FILENAME,
      conflictAction: "overwrite",
      saveAs: false
    });
  } catch (error) {
    URL.revokeObjectURL(url);
    throw error;
  }
}

async function sendLocalExport(auth) {
  const quickLink = receiverLinkInput.value.trim();
  const receiver = quickLink
    ? parseReceiverLink(quickLink)
    : {
        receiverUrl: normalizeReceiverUrl(receiverUrlInput.value),
        code: pairedToken ? "" : validateReceiverCode(receiverCodeInput.value)
      };
  const response = await fetch(`${receiver.receiverUrl}/upload`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      code: receiver.code,
      token: pairedToken,
      auth: buildExport(auth)
    })
  });
  let payload = {};
  try {
    payload = await response.json();
  } catch (_error) {
    payload = {};
  }
  if (!response.ok || !payload.ok) {
    throw new Error(payload.error || "OF Downloader rechazo el envio local.");
  }
  return payload;
}

function candidateReceiverUrls() {
  const urls = new Set([
    "http://127.0.0.1:8765",
    "http://localhost:8765",
    "http://192.168.43.1:8765",
    "http://172.20.10.1:8765",
    "http://10.0.0.1:8765"
  ]);
  for (const prefix of ["192.168.1", "192.168.0", "192.168.43", "10.0.0"]) {
    for (let host = 1; host <= 254; host += 1) {
      urls.add(`http://${prefix}.${host}:8765`);
    }
  }
  return [...urls];
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 450) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeoutId);
  }
}

async function pairReceiver(baseUrl) {
  const response = await fetchWithTimeout(`${baseUrl}/pair`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ client: "OF Downloader Exporter" })
  }, 1200);
  const payload = await response.json();
  if (!response.ok || !payload.ok || !payload.token) {
    throw new Error("No se pudo emparejar con OF Downloader.");
  }
  pairedToken = payload.token;
  receiverUrlInput.value = baseUrl;
  receiverCodeInput.value = "";
  receiverLinkInput.value = "";
  return baseUrl;
}

async function findReceiver() {
  const candidates = candidateReceiverUrls();
  let index = 0;
  const workers = Array.from({ length: 32 }, async () => {
    while (index < candidates.length) {
      const baseUrl = candidates[index];
      index += 1;
      try {
        const response = await fetchWithTimeout(`${baseUrl}/discover`);
        const payload = await response.json();
        if (response.ok && payload.ok && payload.app === "OF Downloader") {
          return await pairReceiver(baseUrl);
        }
      } catch (_error) {
        continue;
      }
    }
    return "";
  });
  for (const worker of workers) {
    const found = await worker;
    if (found) {
      return found;
    }
  }
  throw new Error("No encontre OF Downloader. Usa el enlace rapido manual.");
}

receiverLinkInput.addEventListener("input", () => {
  const quickLink = receiverLinkInput.value.trim();
  if (!quickLink) {
    return;
  }
  try {
    const receiver = parseReceiverLink(quickLink);
    receiverUrlInput.value = receiver.receiverUrl;
    receiverCodeInput.value = receiver.code;
  } catch (_error) {
    return;
  }
});

findReceiverButton.addEventListener("click", async () => {
  findReceiverButton.disabled = true;
  sendLocalButton.disabled = true;
  showStatus("Buscando OF Downloader en la red local...");
  try {
    const found = await findReceiver();
    showStatus(`✓ Receptor encontrado: ${found}. Ya puedes enviar.`, "success");
  } catch (error) {
    showStatus(`✗ ${error.message || "No se encontro OF Downloader."}`, "error");
  } finally {
    findReceiverButton.disabled = false;
    sendLocalButton.disabled = false;
  }
});

button.addEventListener("click", async () => {
  button.disabled = true;
  showStatus("Leyendo la sesión local…");
  try {
    const auth = await collectAuth();
    await downloadExport(auth);
    showStatus("✓ OFBackup-auth.json guardado en Descargas.", "success");
  } catch (error) {
    showStatus(`✗ ${error.message || "No se pudo exportar."}`, "error");
  } finally {
    button.disabled = false;
  }
});

sendLocalButton.addEventListener("click", async () => {
  button.disabled = true;
  sendLocalButton.disabled = true;
  showStatus("Leyendo sesion y enviando a OF Downloader...");
  try {
    const auth = await collectAuth();
    await sendLocalExport(auth);
    showStatus("✓ Enviado y guardado en OF Downloader. Ahora ejecuta of probar.", "success");
  } catch (error) {
    showStatus(`✗ ${error.message || "No se pudo enviar."}`, "error");
  } finally {
    button.disabled = false;
    sendLocalButton.disabled = false;
  }
});
