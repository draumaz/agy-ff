const TARGET_URL = "https://antigravity.google.com";

async function configureSidebar() {
  try {
    await browser.sidebarAction.setPanel({ panel: TARGET_URL });
  } catch (err) {
    console.error("Failed to set sidebar panel URL:", err);
  }
}

browser.runtime.onInstalled.addListener(configureSidebar);
browser.runtime.onStartup.addListener(configureSidebar);
configureSidebar();

browser.action.onClicked.addListener(() => {
  browser.sidebarAction.toggle();
});
