const defaultSettings = {
    hideComments: true,
    hideSidebar: true,
    hideShorts: true
  };
  
  // Load current settings
  chrome.storage.sync.get(defaultSettings, (settings) => {
    document.getElementById("toggleComments").checked = settings.hideComments;
    document.getElementById("toggleSidebar").checked = settings.hideSidebar;
    document.getElementById("toggleShorts").checked = settings.hideShorts;
  });
  
  // Save settings function
  const saveSettings = () => {
    const newSettings = {
      hideComments: document.getElementById("toggleComments").checked,
      hideSidebar: document.getElementById("toggleSidebar").checked,
      hideShorts: document.getElementById("toggleShorts").checked
    };
    chrome.storage.sync.set(newSettings, () => {
      console.log("Settings saved", newSettings);
      // Reload YouTube tab to apply changes
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          files: ["content.js"]
        });
      });
    });
  };
  
  // Event listeners
  document.getElementById("toggleComments").addEventListener("change", saveSettings);
  document.getElementById("toggleSidebar").addEventListener("change", saveSettings);
  document.getElementById("toggleShorts").addEventListener("change", saveSettings);
  
  // Reset to default
  document.getElementById("resetSettings").addEventListener("click", () => {
    chrome.storage.sync.set(defaultSettings, () => {
      console.log("Settings reset to default");
      // Update checkboxes
      document.getElementById("toggleComments").checked = true;
      document.getElementById("toggleSidebar").checked = true;
      document.getElementById("toggleShorts").checked = true;
      // Reload content script
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          files: ["content.js"]
        });
      });
    });
  });
  