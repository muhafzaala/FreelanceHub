<div align="center">

# 💼 FreelanceHub
### *Find Expert Freelancers — A Full-Stack Freelance Marketplace*

[![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Custom-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)](LICENSE)

<br/>

> **Browse. Save. Hire. — All in one place.**
>
> A full-stack freelance services marketplace built with Vanilla JavaScript and Express.js.
> Browse 12 curated services, filter and sort by category, price, and rating,
> view detailed service modals, save favourites, hire freelancers with drag & drop,
> and track everything on a personal dashboard.

<br/>

[✨ Features](#-features) • [🚀 Quick Start](#-quick-start) • [🗺️ API Reference](#️-api-reference) • [📁 Structure](#-project-structure) • [📬 Contact](#-contact)

</div>

---

## 📖 Overview

**FreelanceHub** is a clean, responsive, no-framework freelance marketplace that simulates the core experience of platforms like Fiverr or Upwork. It covers the full buyer journey — discover services, filter by need, read details in a modal, save interesting listings, hire with a confirmation flow, and review all activity from a personal dashboard.

The app is a **monorepo** with an Express.js backend serving both the REST API and the static frontend from a single Node process.

```
FreelanceHub/
├── 🖥️  server/      — Express.js REST API
├── 🗃️  data/        — In-memory services catalogue
├── 🎛️  controllers/ — Business logic per route
├── 🛣️  routes/      — Express router
└── 🎨  client/      — Vanilla JS + HTML + CSS SPA
```

---

## ✨ Features

### 🏠 Home Page
The landing page with hero section, platform stats, and category browsing.

| Feature | Description |
|---|---|
| 🦸 **Hero Section** | Bold headline, tagline, and two CTA buttons (Browse Services / My Dashboard) |
| 📊 **Platform Stats** | 2.4K+ Freelancers, 18K+ Projects, 4.8★ Rating, 99% Satisfaction — all in a stat strip |
| 🗂️ **Category Grid** | Dynamically populated category cards with emoji icons from live API data |
| 🧭 **SPA Navigation** | Click any nav link to switch pages without a page reload |

---

### 🔍 Services Page
Browse and discover all 12 freelance services with powerful filtering.

| Feature | Description |
|---|---|
| 🔎 **Live Search** | Instant filter by title, seller name, or category as you type |
| 🗂️ **Category Filter** | Dropdown populated dynamically from all unique categories in the dataset |
| 💰 **Max Price Filter** | Filter services below a price threshold |
| ⭐ **Min Rating Filter** | Filter services above a minimum star rating |
| 🔀 **Sort Controls** | Sort by Price Low→High, Price High→Low, Rating High→Low, Rating Low→High |
| 🔢 **Results Count** | Live counter showing how many services match current filters |
| 🃏 **Service Cards** | Each card shows category badge, title, seller, star rating, review count, price, and delivery time |
| ⭕ **Empty State** | Friendly "No services match" message when filters return nothing |
| ⏳ **Loading Spinner** | Spinner shown while services are being fetched from the API |

---

### 🃏 Service Cards
Every card in the grid is interactive and feature-packed.

```
┌────────────────────────────┐
│  🎨  [Category Image]      │
├────────────────────────────┤
│  [Category Badge]          │
│  Service Title             │
│  by seller_name            │
│  ★★★★★ 4.9 (127 reviews)   │
│  $850 /project             │
│  🕐 Delivered in 14 days   │
│  [♡ Save] [Details] [Hire] │
└────────────────────────────┘
```

| Feature | Description |
|---|---|
| ♡ **Save Button** | Saves service to dashboard with a toast confirmation |
| 📋 **Details Button** | Opens a full service detail modal |
| 💼 **Hire Button** | Triggers a hire confirmation modal before proceeding |
| 🖱️ **Drag & Drop** | Cards are draggable — drag onto the Save or Hire drop zones |
| 🎨 **Category Colours** | Each category has its own gradient image background and emoji |

**Category colours:**

| Category | Emoji | Style |
|---|---|---|
| Web Development | ⚡ | Purple gradient |
| Design | 🎨 | Pink/rose gradient |
| Data Science | 📊 | Blue gradient |
| Mobile | 📱 | Teal gradient |
| Marketing | 📣 | Orange gradient |
| Writing | ✍️ | Green gradient |

---

### 🔍 Service Detail Modal
Full information about a service in a focused overlay.

- Title, category, full description
- Seller name, price, star rating with review count
- Delivery days and skill tags
- **Save** and **Hire** buttons directly in the modal
- Close on overlay click or `Escape` key

---

### ✅ Hire Confirmation Modal
A two-step hire flow to prevent accidental purchases.

```
┌─────────────────────────────────┐
│  Are you sure?                  │
│  Full-Stack Web App Development │
│  $850                           │
│  [Cancel]  [Yes, Hire!]         │
└─────────────────────────────────┘
```

Confirms the service title and price before the API call is made. On success, shows a toast and updates the dashboard.

---

### 🖱️ Drag & Drop
Drag any service card onto the Save or Hire drop zones at the top of the dashboard.

- Cards have `draggable="true"` and fire `dragstart` events
- Drop zones light up on hover with a visual `drag-over` state
- Drop on **Save zone** → calls Save API
- Drop on **Hire zone** → calls Hire API (with confirmation)

---

### 📊 Dashboard
Personal activity hub — track saved and hired services at a glance.

| Feature | Description |
|---|---|
| 📌 **Saved Count** | Live count of saved services with navbar badge |
| 💼 **Hired Count** | Live count of hired services with navbar badge |
| 💵 **Total Spend** | Sum of all hired service prices |
| 🗑️ **Saved List** | Each saved service shows title, category, seller, price, and a Hire button |
| ✅ **Hired List** | Each hired service shows title, category, seller, hire date, price, and "In Progress" status badge |
| 🔄 **Live Refresh** | Dashboard auto-refreshes after every save or hire action |
| 💀 **Empty States** | Friendly empty states for both saved and hired lists |

---

### 🔔 Toast Notifications
Global non-blocking notification system built with vanilla JS.

| Type | Trigger | Style |
|---|---|---|
| ✅ Default | Service saved | Neutral |
| 🎉 Hire | Service hired | Green accent |
| ❌ Error | API failure | Red accent |

Toasts auto-dismiss after 3 seconds.

---

## 🗃️ Services Catalogue

12 curated services across 6 categories, seeded in `data/services.js`:

| # | Service | Category | Price | Rating | Delivery |
|---|---|---|---|---|---|
| 1 | Full-Stack Web App Development | Web Development | $850 | ⭐ 4.9 | 14 days |
| 2 | UI/UX Design & Prototyping | Design | $420 | ⭐ 4.8 | 7 days |
| 3 | Python Data Analysis | Data Science | $390 | ⭐ 4.7 | 5 days |
| 4 | Mobile App (React Native) | Mobile | $1,200 | ⭐ 4.9 | 21 days |
| 5 | SEO & Content Strategy | Marketing | $280 | ⭐ 4.6 | 10 days |
| 6 | WordPress Theme Development | Web Development | $550 | ⭐ 4.7 | 12 days |
| 7 | Brand Identity & Logo | Design | $320 | ⭐ 4.8 | 6 days |
| 8 | Machine Learning Model | Data Science | $980 | ⭐ 4.9 | 18 days |
| 9 | Social Media Management | Marketing | $450 | ⭐ 4.5 | 30 days |
| 10 | iOS Swift App Development | Mobile | $1,500 | ⭐ 4.8 | 28 days |
| 11 | API Development & Integration | Web Development | $600 | ⭐ 4.7 | 10 days |
| 12 | Copywriting & Content Writing | Writing | $180 | ⭐ 4.6 | 4 days |

---

## 📦 Tech Stack

| Layer | Technology | Purpose |
|---|---|---|
| 🌐 Frontend | Vanilla JavaScript (ES2024) | All UI logic — no framework |
| 🏗️ Markup | HTML5 (Semantic) | SPA structure with multi-page sections |
| 🎨 Styling | CSS3 (Custom) | All styles, animations, dark-ready variables |
| 🖥️ Backend | Node.js + Express 4 | REST API server |
| 🌍 CORS | cors 2.8 | Cross-origin middleware |
| 🗃️ Storage | In-memory JS store | No database — zero setup |
| 🔄 Dev Server | nodemon 3 | Auto-restart on file changes |

---

## 🗺️ API Reference

Base URL: `http://localhost:3000/api`

All responses follow the envelope format:
```json
{ "success": true, "data": [...], "count": 12 }
```

---

### 📋 Services

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/services` | Get all 12 services |
| `GET` | `/api/services/:id` | Get a single service by ID |
| `POST` | `/api/services` | Create a new custom service |

**POST `/api/services` — Request Body:**
```json
{
  "title": "My Custom Service",
  "category": "Web Development",
  "description": "Service description here",
  "price": 500,
  "seller": "your_username",
  "deliveryDays": 7,
  "tags": ["React", "Node.js"]
}
```

**Service Object:**
```json
{
  "id": 1,
  "title": "Full-Stack Web Application Development",
  "category": "Web Development",
  "description": "...",
  "price": 850,
  "rating": 4.9,
  "reviews": 127,
  "seller": "devcraft_alex",
  "deliveryDays": 14,
  "tags": ["React", "Node.js", "MongoDB", "REST API"],
  "image": "web-dev"
}
```

---

### ♡ Save & Hire

| Method | Endpoint | Description | Body |
|---|---|---|---|
| `POST` | `/api/save` | Save a service | `{ "serviceId": 1 }` |
| `POST` | `/api/hire` | Hire a service | `{ "serviceId": 1 }` |
| `GET` | `/api/saved` | Get all saved services | — |
| `GET` | `/api/hired` | Get all hired services | — |

**Hire Response:**
```json
{
  "success": true,
  "message": "Service hired successfully",
  "data": {
    "id": 1,
    "title": "Full-Stack Web Application Development",
    "hiredAt": "2026-04-25T18:00:00.000Z",
    "status": "In Progress"
  }
}
```

> **Note:** Hiring a service automatically removes it from the saved list.

---

### ✅ Validation Rules

| Field | Rule |
|---|---|
| `serviceId` | Required, must match an existing service ID |
| `title` | Required string |
| `category` | Required string |
| `description` | Required string |
| `price` | Required, must be a positive number |
| `seller` | Required string |
| Already saved/hired | Returns 200 with a `"already saved/hired"` message (idempotent) |

---

## 📁 Project Structure

```
FreelanceHub-main/
│
├── 📄 package.json              # Dependencies: express, cors, nodemon
│
├── 🖥️ server/
│   └── server.js               # Express app — static files, API mount, error handler, SPA fallback
│
├── 🗃️ data/
│   └── services.js             # 12 seed services (in-memory array)
│
├── 🎛️ controllers/
│   └── serviceController.js    # All business logic:
│                               #   getAllServices, getServiceById, createService
│                               #   saveService, hireService
│                               #   getSavedServices, getHiredServices
│
├── 🛣️ routes/
│   └── serviceRoutes.js        # Express router — maps URLs to controller functions
│
└── 🎨 client/
    ├── index.html              # Full SPA — 3 pages (Home, Services, Dashboard) + modals
    ├── css/
    │   └── style.css           # All styles: layout, cards, modals, toasts, drag-drop, animations
    └── js/
        ├── api.js              # API layer — fetch wrapper with GET/POST helpers
        ├── ui.js               # UI utilities — toast, modal, stars, navigation, image classes
        ├── services.js         # (client) renderServiceCard, renderServicesGrid, applyFilters
        └── app.js              # App state, event listeners, drag & drop, dashboard, init
```

---

## 🧠 Frontend Architecture

The frontend is a pure Vanilla JS SPA — no React, no Vue, no build step. Everything lives in `index.html` with modular JS files.

### App State Object
```js
const state = {
  allServices: [],      // Full dataset from API
  filtered: [],         // Currently displayed (after filters/sort)
  searchQuery: '',      // Live search string
  filterCategory: '',   // Selected category
  filterMaxPrice: '',   // Max price threshold
  filterMinRating: '',  // Min star rating
  sortBy: '',           // Active sort key
  selectedService: null,// Service open in modal
  pendingAction: null,  // Hire action awaiting confirmation
};
```

### Navigation Model
Page switching is handled by toggling `.active` CSS classes — no URL routing, no browser history:
```js
function navigate(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}
```

### API Layer (`api.js`)
A clean wrapper around `fetch` — all API calls go through this object:
```js
API.getServices()          // GET /api/services
API.getService(id)         // GET /api/services/:id
API.saveService(id)        // POST /api/save
API.hireService(id)        // POST /api/hire
API.getSaved()             // GET /api/saved
API.getHired()             // GET /api/hired
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm

### 1. Clone the Repository
```bash
git clone https://github.com/muhafzaala/FreelanceHub.git
cd FreelanceHub-main
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Server

**Production:**
```bash
npm start
# → http://localhost:3000
```

**Development (auto-restart):**
```bash
npm run dev
# → http://localhost:3000
```

### 4. Open the App
Navigate to **http://localhost:3000** in your browser. The Express server serves the frontend automatically.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start Express server with `node` |
| `npm run dev` | Start with `nodemon` — auto-restarts on file changes |

---

## 🗄️ In-Memory Data Store

No database is needed. All data lives in JavaScript variables in `controllers/serviceController.js`:

```js
// Seeded from data/services.js (12 services)
let savedServices = [];   // Grows on POST /api/save
let hiredServices = [];   // Grows on POST /api/hire
let nextId = 13;          // Auto-increment for new services
```

> ⚠️ Data resets every time the server restarts. To persist data, replace with MongoDB or a JSON file store.

---

## 🚢 Deployment

### Railway / Render / Fly.io

1. Connect your GitHub repository
2. Set the start command: `npm start`
3. Set the port environment variable: `PORT=3000`

The server automatically serves both the API and the frontend from a single process — no separate frontend deployment needed.

### Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Port the Express server listens on |

---

## 🔮 Potential Enhancements

- 🗄️ Add MongoDB or PostgreSQL for persistent storage
- 🔐 User authentication with JWT (separate buyer/seller accounts)
- 📤 Seller dashboard to list and manage services
- 💳 Stripe payment integration
- ⭐ Real review and rating submission
- 🔔 Email notifications on hire
- 📱 PWA / mobile app version
- 🔍 Full-text search with fuzzy matching

---

## 📬 Contact

<div align="center">

Built by **Muhammad Afzaal Asghar**

[![Email](https://img.shields.io/badge/Email-mafzaala333%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:mafzaala333@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-muhafzaala-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/muhafzaala)

<br/>

Got a question or found a bug?
Open an [issue](https://github.com/muhafzaala/FreelanceHub/issues) or reach out at **mafzaala333@gmail.com**

</div>

---

<div align="center">

### ⭐ If this project helped you, give it a star!

*Built with Vanilla JS, Express.js, and zero dependencies on the frontend.*

</div>
