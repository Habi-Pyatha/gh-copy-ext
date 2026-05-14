chrome.action.onClicked.addListener((tab) => {
  if (!tab.url.includes("github.com")) return;

  const url = new URL(tab.url);
  // 1. Swap /pull/ for #
  // 2. Remove the very first / using regex ^/
  const formattedPath = url.pathname.replace("/pull/", "#").replace(/^\//, "");

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: async (textToCopy) => {

      const style = document.createElement("style");

      style.textContent = `
        #my-extension-popup {
          position: fixed;
          top: 20px;
          right: 20px;

          background: #111;
          color: white;

          padding: 12px 20px;
          border-radius: 8px;

          font-size: 16px;
          font-family: sans-serif;

          z-index: 999999;

          display: flex;
          justify-content: space-between;
          align-items: center;

          width: 550px;

          box-shadow: 0 4px 12px rgba(0,0,0,0.3);

          animation: slideIn 0.25s ease-out;
        }

        #my-extension-popup.closing {
          animation: slideOut 0.2s ease-in forwards;
        }

        #popup-close-btn {
          background: transparent;
          border: none;
          color: white;

          display: flex;
          align-items: center;
          justify-content: center;

          cursor: pointer;

          border-radius: 6px;

          padding: 4px;

          transition:
            background 0.15s ease,
            transform 0.15s ease;
        }

        #popup-close-btn:hover {
          background: rgba(255,255,255,0.12);
          transform: scale(1.1);
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideOut {
          from {
            opacity: 1;
            transform: translateY(0);
          }

          to {
            opacity: 0;
            transform: translateY(10px);
          }
        }
      `;

      document.head.appendChild(style);
      // Copy text
      await navigator.clipboard.writeText(textToCopy);

      // Create toast/alert
      const el = document.createElement("div");
      el.className = 'pop-up';

      const textHtml = document.createElement("div");
      textHtml.textContent = `${textToCopy} copied`;
      textHtml.className = "popup-text";

      const closeButton = document.createElement("button");
      closeButton.innerHTML = `
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M4 4L12 12"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
          <path
            d="M12 4L4 12"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          />
        </svg>
      `
      closeButton.className = "popup-close"

      closeButton.addEventListener("click", () => {
        el.classList.add("closing");

        el.addEventListener(
          "animationend",
          () => {
            el.remove();
          },
          { once: true }
        );
      });

      el.appendChild(textHtml)
      el.appendChild(closeButton)

      el.id = "my-extension-popup";
      closeButton.id = "popup-close-btn"

      document.body.appendChild(el);

      // Remove after 2 seconds
      setTimeout(() => {
        el.classList.add("closing");

        el.addEventListener(
          "animationend",
          () => {
            el.remove();
          },
          { once: true }
        );
      }, 3000);
    },
    args: [formattedPath],
  });
});
