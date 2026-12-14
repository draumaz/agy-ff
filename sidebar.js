const TARGET_URL = "https://antigravity.google.com";

if (typeof browser !== "undefined" && browser.sidebarAction) {
  browser.sidebarAction.setPanel({ panel: TARGET_URL }).catch(() => {});
}

window.location.replace(TARGET_URL);
