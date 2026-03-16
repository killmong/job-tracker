// background.js

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // Check if this is the correct action
  if (request.action === "SAVE_APPLICATION") {
    console.log(
      "Background script received data from content script:",
      request.payload,
    );

    // Send the data to your Node.js/Express backend
    fetch("https://job-tracker-3y2i.onrender.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request.payload),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          console.log("Successfully saved to MongoDB:", data);
          sendResponse({ status: "success", message: "Application saved!" });
        } else {
          console.error("Backend returned an error:", data);
          sendResponse({ status: "error", message: data.message });
        }
      })
      .catch((error) => {
        console.error("Fetch error in background script:", error);
        sendResponse({ status: "error", message: error.message });
      });

    // Return true to tell Chrome we will send the response asynchronously
    return true;
  }
});
