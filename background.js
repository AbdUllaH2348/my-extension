console.log("YouTube Pro Customizer background worker running.");

// Listener for future updates or messaging
chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed and ready.");
});
