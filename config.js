
// URL do backend TUTUBOOM Studio
// Substituir pela URL real do Google Cloud Run após a publicação.
window.__FLOW_BACKEND_URL = "https://SUA-API-CLOUD-RUN.run.app";

window.__resolveBackendUrl = function(saved) {
  const configured = String(window.__FLOW_BACKEND_URL || "").trim();

  if (configured && !configured.includes("SUA-API-CLOUD-RUN")) {
    return configured.replace(/\/$/, "");
  }

  return String(saved || "http://localhost:8787").replace(/\/$/, "");
};
