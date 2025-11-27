console.log("YouTube Pro Customizer loaded.");

// Default settings
const defaultSettings = {
  hideComments: true,
  hideSidebar: true,
  hideShorts: true
};

// Load settings from storage
chrome.storage.sync.get(defaultSettings, (settings) => {
  const customizeYouTube = () => {
    // Hide comments
    if (settings.hideComments) {
      const comments = document.getElementById("comments");
      if (comments) comments.style.display = "none";
    }

    // Hide sidebar (recommended videos)
    if (settings.hideSidebar) {
      const sidebar = document.querySelector("#secondary");
      if (sidebar) sidebar.style.display = "none";
    }

    // Hide shorts section on homepage
    if (settings.hideShorts) {
      const shorts = document.querySelector("ytd-reel-shelf-renderer");
      if (shorts) shorts.style.display = "none";
    }
  };

  // Run on load
  window.addEventListener("load", customizeYouTube);

  // Run periodically to handle dynamic content
  const observer = new MutationObserver(customizeYouTube);
  observer.observe(document.body, { childList: true, subtree: true });
});
