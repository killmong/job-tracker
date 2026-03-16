document.addEventListener("click", function (event) {
  const clickedElement = event.target;
  const elementText = clickedElement.innerText?.trim().toLowerCase() || "";

  if (
    elementText === "apply" ||
    elementText === "apply now" ||
    elementText.includes("submit")
  ) {
    console.log("Apply button clicked! Scraping data...");

    const companyElement = document.querySelector(
      '.company-name, .client-name, [data-test="employer-name"]',
    );

    // Get the current URL

    // Determine the platform based on the URL
    // Get the current URL and determine platform first
    const jobUrl = window.location.href;
    let platform = "Other";
    if (jobUrl.includes("upwork.com")) platform = "Upwork";
    if (jobUrl.includes("linkedin.com")) platform = "LinkedIn";
    if (jobUrl.includes("naukri.com")) platform = "Naukri";

    let companyName = "Unknown Company";
    let roleOrProjectTitle = "Unknown Title";

    // Platform-Specific Scraping
    if (platform === "LinkedIn") {
      // LinkedIn usually puts the title in an h1
      const titleElement = document.querySelector("h1");
      roleOrProjectTitle = titleElement
        ? titleElement.innerText.trim()
        : "Unknown Title";

      // LinkedIn company names are often in a specific div near the top card
      // We look for the standard company name class, or an anchor tag inside the primary description
      const companyElement = document.querySelector(
        ".job-details-jobs-unified-top-card__company-name, .job-details-jobs-unified-top-card__primary-description a",
      );
      companyName = companyElement
        ? companyElement.innerText.trim()
        : "Unknown Company";
    } else {
      // Generic fallback for other platforms
      const titleElement = document.querySelector("h1");
      roleOrProjectTitle = titleElement
        ? titleElement.innerText.trim()
        : "Unknown Title";
      const companyElement = document.querySelector(
        ".company-name, .client-name",
      );
      companyName = companyElement
        ? companyElement.innerText.trim()
        : "Unknown Company";
    }

    // Smart Work Type Detection
    let workType = "Full-time";
    const lowerTitle = roleOrProjectTitle.toLowerCase();

    if (platform === "Upwork" || lowerTitle.includes("freelance")) {
      workType = "Freelance";
    } else if (lowerTitle.includes("contract")) {
      workType = "Contract";
    } else if (
      lowerTitle.includes("part-time") ||
      lowerTitle.includes("part time")
    ) {
      workType = "Part-time";
    }

    // Package the data
    const applicationData = {
      companyName: companyName,
      roleOrProjectTitle: roleOrProjectTitle,
      platform: platform,
      jobUrl: jobUrl,
      workType: workType,
      status: "Applied",
    };

    console.log("Successfully scraped:", applicationData);

    // 6. Send this data to your background.js file so it can be sent to your Express backend
    chrome.runtime.sendMessage({
      action: "SAVE_APPLICATION",
      payload: applicationData,
    });
  }
});
