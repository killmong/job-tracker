// popup.js

document.addEventListener("DOMContentLoaded", async () => {
  const jobListContainer = document.getElementById("job-list");
  const loadingText = document.getElementById("loading");

  // All possible statuses based on your Mongoose Schema
  const statusOptions = [
    "Applied",
    "Under Review",
    "Interviewing",
    "Offer",
    "Rejected",
    "Ghosted",
  ];

  try {
    // Fetch data from your local Express server
    const response = await fetch("https://job-tracker-3y2i.onrender.com");
    const result = await response.json();

    loadingText.style.display = "none";

    if (result.success && result.data.length > 0) {
      result.data.forEach((app) => {
        const li = document.createElement("li");
        li.className = "job-item";

        const dateApplied = new Date(app.appliedDate).toLocaleDateString(
          undefined,
          {
            month: "short",
            day: "numeric",
          },
        );

        // Generate the <option> tags dynamically
        const optionsHtml = statusOptions
          .map((status) => {
            const isSelected = app.status === status ? "selected" : "";
            return `<option value="${status}" ${isSelected}>${status}</option>`;
          })
          .join("");

        // Notice we store the database _id in a data attribute: data-id="${app._id}"
        li.innerHTML = `
                    <p class="company">${app.companyName}</p>
                    <p class="role">${app.roleOrProjectTitle}</p>
                    <div class="meta">
                        <span class="platform-badge">${app.platform}</span>
                        <span>${dateApplied}</span>
                    </div>
                    <select class="status-dropdown" data-id="${app._id}">
                        ${optionsHtml}
                    </select>
                `;

        jobListContainer.appendChild(li);
      });
    } else {
      jobListContainer.innerHTML =
        '<p style="text-align:center; color:#6b7280; font-size: 13px;">No applications saved yet.</p>';
    }
  } catch (error) {
    console.error("Error fetching applications:", error);
    loadingText.textContent = "Failed to load data. Is your server running?";
    loadingText.style.color = "#dc2626";
  }

  // --- NEW: Handle Status Updates ---
  // We attach the listener to the whole list (Event Delegation)
  // to handle dynamically created dropdowns
  jobListContainer.addEventListener("change", async (event) => {
    if (event.target.classList.contains("status-dropdown")) {
      const dropdown = event.target;
      const jobId = dropdown.getAttribute("data-id");
      const newStatus = dropdown.value;

      // Temporarily disable the dropdown while saving
      dropdown.disabled = true;

      try {
        const updateResponse = await fetch(
          `https://job-tracker-3y2i.onrender.com/${jobId}`,
          {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ status: newStatus }),
          },
        );

        const updateResult = await updateResponse.json();

        if (updateResult.success) {
          // Flash green to show it saved successfully
          dropdown.style.borderColor = "#10b981";
          setTimeout(() => {
            dropdown.style.borderColor = "#e5e7eb";
          }, 1000);
        } else {
          alert("Failed to update status.");
        }
      } catch (error) {
        console.error("Error updating status:", error);
        alert("Database connection error.");
      } finally {
        // Re-enable the dropdown
        dropdown.disabled = false;
      }
    }
  });
});
