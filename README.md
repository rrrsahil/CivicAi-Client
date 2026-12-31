# 🏛️ CivicAI — Smart Citizen Grievance & Civic Services Platform

A responsive, modern **HTML5, CSS3, and Vanilla JavaScript** web client for **CivicAI**—an AI-powered citizen grievance management and municipal services platform featuring complaint filing with drag-and-drop media upload, real-time complaint tracking, an interactive AI Assistant, a citizen dashboard, Font Awesome 6 iconography, and a custom SVG favicon.

## 🌐 Live Demo

🚀 **Visit Website:** [CivicAI Live Demo](YOUR_LIVE_DEMO_URL_HERE)

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [How to Login (Citizen & Admin)](#-how-to-login-citizen--admin)
- [Screenshots](#-screenshots)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [Run Locally](#-run-locally)
- [Deployment](#-deployment)
- [Future Improvements](#-future-improvements)
- [License](#-license)
- [Author](#-author)

## 📌 Overview

**CivicAI** streamlines how citizens report civic issues, monitor resolution progress, and connect with municipal departments. Built with semantic HTML5, modular CSS3 (Grid/Flexbox, CSS custom properties, and `prefers-reduced-motion` support), and interactive Vanilla JavaScript, the client delivers a clean, accessible, mobile-first experience across 20+ dedicated pages.

Whether filing a new grievance with photo/video evidence, checking live ticket timelines, reviewing community notifications, or chatting with the built-in CivicAI Assistant (supporting both live Google Gemini API integration and an offline local responder), every workflow is designed for clarity and speed.

## ✨ Features

- 🤖 **AI-Powered Civic Assistant (`user/ai-assistant.html`):** Interactive conversational assistant with local conversation history (`localStorage`), suggested prompts, smart local fallback responses, and optional Google Gemini API integration.
- 📝 **Smart Complaint Filing (`user/new-complaint.html`):** Structured grievance submission form with drag-and-drop file uploads (up to 5 PNG/JPG/MP4 files, 20 MB limit), validation, and real-time file previews.
- 🔍 **Real-Time Complaint Tracking (`user/track-complaint.html` & `user/complaint-details.html`):** Visual status timeline (`Submitted` → `Assigned` → `In Progress` → `Resolved`) and detailed ticket breakdown.
- 📊 **Citizen Dashboard (`user/dashboard.html`):** Live summary cards, quick-action shortcuts, dismissible AI Insight banner, recent complaints list, and status overview.
- 🛡️ **Dedicated Admin Portal (`admin/`):** Separate administrative workspace with live KPI counters, searchable/filterable grievance queue, one-click status updates (`Pending`, `In Progress`, `Resolved`), municipal department SLA overview, and citizen directory.
- 👤 **Profile & Preferences (`user/profile.html`):** Inline profile editing with `localStorage` persistence, client-side validation, and non-blocking toast notifications.
- ⭐ **Feedback & Ratings (`user/feedback.html`):** Interactive Font Awesome 5-star rating selector and community feedback table.
- 🔔 **Notifications, FAQs & Guides:** Dedicated pages for alerts (`user/notifications.html`), news (`news-updates.html`), searchable help (`user-guide.html`, `faqs.html`), and legal documentation (`privacy-policy.html`, `terms.html`).
- 🎨 **Accessible, Mobile-First UI:** Responsive desktop/tablet/mobile layouts with smooth CSS animations, collapsible mobile navigation drawer, Font Awesome 6 vector icons, custom SVG favicon (`assets/favicon.svg`), and `prefers-reduced-motion` support.

## 🔐 How to Login (Citizen & Admin)

Open `login.html` and select either the **Citizen** or **Admin** tab (or click **Auto-fill** on the login card):

| Role | Email | Password | Redirects To |
|---|---|---|---|
| **Citizen (Demo)** | `citizen@civicai.gov` | `Citizen@123` | `user/dashboard.html` |
| **Admin (Demo)** | `admin@civicai.gov` | `Admin@123` | `admin/dashboard.html` |

You can also register a new citizen account on `register.html` (stored locally in `localStorage`) and sign in with those credentials on `login.html`.

## 📸 Screenshots

### Home Page (Desktop)
![Home Page](screenshots/home.png)

### Citizen Dashboard
![Citizen Dashboard](screenshots/dashboard.png)

### AI Assistant
![AI Assistant](screenshots/ai-assistant.png)

### Admin Dashboard (Desktop)
![Admin Dashboard](screenshots/admin-dashboard.png)

### Home Page (Mobile)
![Home Page Mobile](screenshots/home-mobile.png)

### Admin Dashboard (Mobile)
![Admin Dashboard Mobile](screenshots/admin-mobile.png)

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **HTML5** | Semantic multi-page structure and accessible forms |
| **CSS3** | Modular stylesheets, CSS Grid/Flexbox, custom properties, responsive breakpoints, `prefers-reduced-motion` |
| **Vanilla JavaScript (ES6+)** | Interactive AI chat, drag-and-drop file uploads, profile management, star ratings, and `localStorage` persistence |
| **Font Awesome 6** | Crisp vector UI iconography across all pages |
| **Custom SVG Favicon** | Branded CivicAI shield-and-spark icon (`assets/favicon.svg`) |
| **Google Gemini API (Optional)** | Live AI responses in `js/ai-assistant.js` when an API key is configured |

## 📂 Project Structure

```text
CivicAi-Client/
│
├── index.html                  # Landing page
├── login.html                  # Role-aware login (Citizen & Admin) with demo auto-fill
├── register.html               # Citizen registration page
├── forgot-password.html        # Password recovery page
├── faqs.html                   # Frequently asked questions
├── contact.html                # Support & contact form
├── privacy-policy.html         # Privacy policy
├── terms.html                  # Terms of service
├── LICENSE                     # MIT License
├── README.md                   # Project documentation
│
├── user/                       # Citizen Portal
│   ├── dashboard.html          # Citizen overview dashboard & KPIs
│   ├── new-complaint.html      # File a new complaint with drag-and-drop upload
│   ├── track-complaint.html    # Track complaint status by ID
│   ├── complaint-history.html  # Searchable & filterable complaint history
│   ├── complaint-details.html  # Detailed ticket view
│   ├── ai-assistant.html       # Conversational CivicAI Assistant
│   ├── notifications.html      # Alerts & activity feed
│   ├── profile.html            # Citizen profile & settings
│   └── feedback.html           # 5-star service rating & feedback form
│
├── admin/                      # Admin Portal
│   ├── dashboard.html          # Admin KPIs & grievance queue
│   ├── complaints.html         # Search, filter & update complaint statuses
│   ├── departments.html        # Municipal departments & SLA overview
│   └── users.html              # Registered citizens directory
│
├── assets/
│   ├── favicon.svg             # Custom CivicAI SVG favicon
│   ├── img.jpg                 # Supporting illustration
│   └── index-hero.png          # Landing page hero illustration
│
├── screenshots/                # Desktop & mobile UI screenshots
│   ├── home.png
│   ├── dashboard.png
│   ├── ai-assistant.png
│   ├── admin-dashboard.png
│   ├── home-mobile.png
│   └── admin-mobile.png
│
├── css/
│   └── styles.css              # Unified responsive design system, animations & reduced-motion
│
└── js/
    ├── app.js                  # Shared navbar, mobile drawer, toast & localStorage data store
    ├── auth.js                 # Citizen & Admin login, registration & password recovery
    ├── ai-assistant.js         # Gemini API client + built-in local fallback responder
    └── admin.js                # Admin sidebar drawer, filtering & live status updates
```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/rrrsahil/CivicAi-Client.git
cd CivicAi-Client
```

### 2. Serve the static files locally

Using Python:

```bash
python -m http.server 8000
```

Or using Node.js:

```bash
npx serve .
```

Then open your browser and visit `http://localhost:8000` (or the port printed in your terminal).

### 3. (Optional) Enable Live Gemini AI Responses

Open `js/ai-assistant.js` and replace `PASTE_YOUR_GEMINI_API_KEY_HERE` at the bottom of the file with your Google Gemini API key. Without a key, the assistant automatically uses its built-in local CivicAI responder.

## 🌐 Deployment

Because **CivicAI Client** is a pure static web application, you can deploy it in seconds on any static host:

- **GitHub Pages:** Push the repository to GitHub, open **Settings → Pages**, select the `main` branch and `/ (root)` folder, and save.
- **Netlify / Vercel:** Connect your GitHub repository with no build command required and set the publish/output directory to `.` (root).
- **Render (Static Site):** Create a new Static Site connected to the repo with publish directory `.`.

## 🔮 Future Improvements

- 🔗 **Backend REST/GraphQL Integration:** Connect complaint submission, tracking, and authentication to a live CivicAI backend API.
- 🗺️ **Interactive Civic Issue Map:** Integrate Leaflet or Mapbox to visualize nearby reported issues on an interactive map.
- 🎙️ **Voice-to-Text Complaint Entry:** Add Web Speech API support for hands-free grievance reporting.
- 🌙 **Dark Mode Toggle:** Add a persistent light/dark theme switcher powered by CSS custom properties.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

## 👨‍💻 Author

**Alok Pandit**

GitHub: [@rrrsahil](https://github.com/rrrsahil)

---

If you find this project useful, consider giving it a ⭐ on GitHub!
