chrome.action.onClicked.addListener((tab) => {
  if (!tab.url.includes("github.com")) return;

  const url = new URL(tab.url);
  // 1. Swap /pull/ for #
  // 2. Remove the very first / using regex ^/
  const formattedPath = url.pathname.replace("/pull/", "#").replace(/^\//, "");

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: async (textToCopy) => {
      // Copy text
      await navigator.clipboard.writeText(textToCopy);

      // Create toast/alert
      const el = document.createElement("div");

      el.textContent = "Text Copied";

      Object.assign(el.style, {
        position: "fixed",
        top: "20px",
        right: "20px",
        background: "#111",
        color: "white",
        padding: "12px 20px",
        borderRadius: "8px",
        fontSize: "16px",
        zIndex: "999999",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        fontFamily: "sans-serif",
      });

      document.body.appendChild(el);

      // Remove after 2 seconds
      setTimeout(() => {
        el.remove();
      }, 2000);
    },
    args: [formattedPath],
  });
});
