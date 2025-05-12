# Kaizen Tracking System - Frontend

## Overview
The Kaizen Tracking System is a comprehensive tool designed to manage and track continuous improvement initiatives (Kaizen) within the organization. This repository contains the frontend implementation of the Kaizen Tracking System.

## Features
- Kaizen Submission Form
- Tracking Dashboard
- Admin Panel
- Photo Upload and Management
- Status Visualization
- Mobile-Responsive Design

## Tech Stack
- React.js
- Vite
- Mantine UI
- React Router
- Axios
- React Signature Canvas
- Webcam for photo capture

## Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation
1. Clone the repository
```bash
git clone https://github.com/zmafnan/kaizen-frontend.git
cd kaizen-frontend
```

2. Install dependencies
```bash
npm install
# or
yarn install
```
3. Start the development server
```bash
npm run dev
# or
yarn dev
```

4. Build for production
```bash
npm run build
# or
yarn build
```

## Pages and Components

### Pages
- `/kaizen/submission` - Main landing page
- `/kaizen/submission/form` - Kaizen submission form
- `/kaizen/submission/form/:ticket` - Edit existing Kaizen
- `/kaizen/tracking` - Kaizen tracking search
- `/kaizen/tracking/:ticket` - Kaizen tracking detail
- `/kaizen/ticket/:ticket` - Ticket confirmation
- `/kaizen/admin` - Admin dashboard
- `/kaizen/admin/:id` - Admin detail view

### Key Components
- `KaizenSubmission.jsx` - Landing page component
- `KaizenSubmissionForm.jsx` - Form for submitting Kaizen
- `KaizenTracking.jsx` - Tracking search component
- `KaizenTrackingDetail.jsx` - Detailed view of a Kaizen
- `KaizenTicketConfirmation.jsx` - Confirmation after submission
- `KaizenAdmin.jsx` - Admin list view
- `KaizenAdminDetail.jsx` - Admin detailed view

## Project Structure
```
├── public/                 # Static assets
├── src/                    # Source files
│   ├── components/         # Reusable components
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Page components
│   │   ├── KaizenAdmin/    # Admin pages
│   │   ├── KaizenTicket/   # Ticket pages
│   │   └── KaizenTracking/ # Tracking pages
│   ├── services/           # API services
│   ├── utils/              # Utility functions
│   ├── App.jsx             # Main application component
│   └── main.jsx            # Application entry point
├── index.html              # HTML template
├── vite.config.js          # Vite configuration
└── package.json            # Project dependencies
```

## Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License
This project is proprietary and maintained by Lean Team PT MPI.

## Contact
Developed by [Zikri Afnan](https://zmafnan.github.io/)
```

