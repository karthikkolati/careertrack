# CareerTrack – Job Application Tracker

A responsive React.js application that helps users organize, manage, and track their job applications through a dashboard, application management page, and interactive Kanban board.

**Live Demo:** https://careertrack-tawny.vercel.app/  
**GitHub Repository:** https://github.com/karthikkolati/careertrack

## Overview

CareerTrack is a frontend project developed to simplify job application tracking. Users can add job applications, update their details, monitor application statuses, and visualize their progress through a Kanban board.

The application uses React Context API for shared state management and browser LocalStorage for data persistence.

## Features

- **Dashboard:** Displays application statistics dynamically.
- **Application Management:** Add, edit, and delete job application records.
- **Form Validation:** Validates company name, job role, application date, and status.
- **Search:** Search applications by company name or job role.
- **Status Filtering:** Filter applications by their current status.
- **Kanban Board:** Organize applications into Applied, Interview, Offer, and Rejected columns.
- **Drag and Drop:** Move application cards between Kanban columns to update their status.
- **State Management:** Share application data across pages using React Context API.
- **Data Persistence:** Store application records in LocalStorage so they remain available after browser refreshes.
- **Responsive Interface:** Adapt the layout and navigation for mobile and desktop screens.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript (ES6+) |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| Routing | React Router DOM |
| State Management | React Context API, React Hooks |
| Data Persistence | Browser LocalStorage |
| Icons | Lucide React |
| Version Control | Git, GitHub |
| Deployment | Vercel |

## Application Architecture

```text
CareerTrack
│
├── User Interface
│   ├── Dashboard
│   ├── Applications
│   └── Kanban Board
│
├── Routing
│   └── React Router DOM
│
├── Shared Layout
│   ├── Navbar
│   └── Sidebar
│
├── State Management
│   └── Application Context
│       ├── applications
│       └── setApplications
│
└── Data Persistence
    └── Browser LocalStorage
```

### Project Structure

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   └── StatCard.jsx
│
├── context/
│   ├── ApplicationContext.jsx
│   └── useApplications.js
│
├── layouts/
│   └── MainLayout.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Applications.jsx
│   └── Kanban.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/karthikkolati/careertrack.git
```

2. Navigate to the project directory:

```bash
cd careertrack
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal.

### Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Data Storage

CareerTrack currently uses browser LocalStorage to persist application records.

- Application data is saved in the browser.
- Data remains available after page refreshes.
- Data is not synchronized between different users or browsers.
- The current version does not include authentication or a shared backend database.

## Future Improvements

- User authentication and individual user accounts.
- Backend API integration.
- Cloud database storage.
- User-specific application records.
- Application analytics and reporting.

## Author

**Kolati Karthik Kumar**

- GitHub: https://github.com/karthikkolati
- LinkedIn: https://www.linkedin.com/in/kolati-karthik-kumar-a98ba5337/
- Live Project: https://careertrack-tawny.vercel.app/

---

*CareerTrack is a frontend portfolio project built to demonstrate practical React.js development, component-based architecture, state management, responsive UI development, and browser-based data persistence.*