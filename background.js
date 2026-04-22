chrome.action.onClicked.addListener((tab) => {
  if (!tab.url.includes("github.com")) return;

  const url = new URL(tab.url);
  // 1. Swap /pull/ for #
  // 2. Remove the very first / using regex ^/
  const formattedPath = url.pathname.replace("/pull/", "#").replace(/^\//, "");

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (textToCopy) => {
      const el = document.createElement("textarea");
      el.value = textToCopy;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    },
    args: [formattedPath],
  });
});
