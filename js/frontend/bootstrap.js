window.__APP_CONFIG__ = window.__APP_CONFIG__ || {};
window.__APP_CONFIG__.API_BASE = window.__APP_CONFIG__.API_BASE || "/api";

try {
  const { initializeApp } = await import("./main.js");
  initializeApp();
} catch (error) {
  console.error("Failed to initialize DeDupliX:", error);
  const content = document.getElementById("content");
  if (content) {
    const message = document.createElement("div");
    message.className = "card";
    message.setAttribute("role", "alert");
    message.textContent = `The app could not start: ${error?.message || error}`;
    content.replaceChildren(message);
  }
}
