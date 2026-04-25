# FreelanceHub — Full-Stack Web Application

A full-stack freelance services marketplace built with HTML/CSS/JavaScript on the frontend and Express.js (Node.js) on the backend.

---

## Project Description

FreelanceHub is a simulated freelance platform where users can browse services (gigs), view detailed information, save services for later, and "hire" freelancers. It demonstrates a complete client-server architecture with RESTful API design.

---

## Features

- **Browse Services** — View all available freelance services fetched from the backend API
- **Search** — Filter services by title, seller name, or category in real-time
- **Filter** — Filter by category, max price, and minimum rating
- **Sort** — Sort services by price (asc/desc) or rating (asc/desc)
- **Service Detail Modal** — View full details of any service in a modal popup
- **Save Services** — Save services to your personal list
- **Hire Services** — Hire a service with a confirmation modal
- **Drag and Drop** — Drag service cards to the Save or Hire drop zones
- **User Dashboard** — View saved and hired services with stats
- **Responsive Design** — Mobile-first layout with CSS Grid and Flexbox

---

## Tech Stack

- **Frontend**: HTML5, CSS3 (Flexbox, Grid, Variables), Vanilla JavaScript (fetch API)
- **Backend**: Node.js, Express.js
- **Data**: In-memory arrays (no database required)

---

## Project Structure

```
/FreelanceHub
│── /client
│     ├── index.html          # Single-page app entry
│     ├── /css
│     │     └── style.css     # All styles with CSS variables
│     ├── /js
│           ├── api.js        # API fetch layer
│           ├── ui.js         # UI utilities (toast, modal, navigation)
│           └── app.js        # Main app logic (state, rendering, events)
│
│── /server
│     ├── server.js           # Express app entry point
│     ├── routes/
│     │     └── serviceRoutes.js    # Route definitions
│     ├── controllers/
│     │     └── serviceController.js # Request handlers
│     ├── data/
│           └── services.js   # In-memory seed data
│
│── package.json
│── README.md
```

---

## API Endpoints

| Method | Endpoint             | Description                        |
|--------|---------------------|------------------------------------|
| GET    | `/api/services`      | Get all services                   |
| GET    | `/api/services/:id`  | Get a single service by ID         |
| POST   | `/api/services`      | Create a new service (bonus)       |
| POST   | `/api/save`          | Save a service `{ serviceId }`     |
| POST   | `/api/hire`          | Hire a service `{ serviceId }`     |
| GET    | `/api/saved`         | Get all saved services             |
| GET    | `/api/hired`         | Get all hired services             |

---

## Setup Instructions

### Prerequisites
- Node.js v16 or higher
- npm

### Installation

```bash
# 1. Clone or unzip the project
cd FreelanceHub

# 2. Install dependencies
npm install

# 3. Start the server
npm start
# OR for development with auto-reload:
npm run dev
```

### Access the App

Open your browser and navigate to: **http://localhost:3000**

The server serves the frontend static files automatically — no separate build step required.

---

## GitHub Repository

**Repository**: `FreelanceHub-FullStack`

### Commit History (Logical)
1. `Initial setup` — Project structure, package.json
2. `Frontend` — HTML, CSS, client-side JS
3. `Backend APIs` — Express server, routes, controllers, data
4. `Integration` — Connected frontend to backend via fetch()

---

##Author
Muhammad Afzaal Asghar
##Course
Web Development Lab


