# 🚀 Job & Freelance Application Tracker

A full-stack Chrome Extension and API designed to help developers and freelancers automatically track their job applications across platforms like LinkedIn, Upwork, and Naukri.

Instead of manually logging every proposal or application, this extension scrapes the job details (Company, Role, Platform, Work Type) directly from the DOM when you click "Apply" and saves it to a cloud database.

## ✨ Features

- **One-Click Tracking:** Automatically captures job details when applying.
- **Smart Categorization:** Detects if a role is Full-time, Freelance, or Contract based on the title and platform.
- **Extension Dashboard:** View your latest applications directly from the Chrome toolbar.
- **Live Status Updates:** Change the status of an application (e.g., "Applied" to "Interviewing") directly within the extension popup.

## 🛠️ Tech Stack

- **Frontend (Extension):** HTML, CSS, Vanilla JavaScript (Content Scripts, Service Workers)
- **Backend (API):** Node.js, Express.js
- **Database:** MongoDB Atlas & Mongoose
- **Deployment:** Render (Backend)

## 📦 Installation Guide

### Part 1: Setting up the Backend API

1. Clone this repository:
   ```bash
   git clone [https://github.com/yourusername/tracker.git](https://github.com/yourusername/tracker.git)
   cd tracker
   ```
