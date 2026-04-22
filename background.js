chrome.action.onClicked.addListener((tab) => {
  // Only run on github.com
  if (!tab.url.includes("github.com")) return;

  const url = new URL(tab.url);
  const formattedPath = url.pathname.replace("/pull/", "#");

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (textToCopy) => {
      // Create a hidden input to perform the copy
      const el = document.createElement("textarea");
      el.value = textToCopy;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);

      console.log("Copied to clipboard: " + textToCopy);
    },
    args: [formattedPath],
  });
});
