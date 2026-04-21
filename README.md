<div align="center">

<img src="https://img.shields.io/badge/CarePulse-Healthcare%20OS-2563EB?style=for-the-badge&logo=heart&logoColor=white" />

# 🏥 CarePulse Healthcare OS

### *Enterprise-Grade Hospital Management System*

[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-24.x-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white)](https://mongodb.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**A full-stack, cloud-native Hospital Management System built for modern healthcare organizations. Manage patients, doctors, appointments, pharmacy, lab diagnostics, and financials from a single, unified operating system.**

[🚀 Live Demo](#) · [📖 Documentation](#modules-overview) · [🐛 Report Bug](https://github.com/Suyash2527/carepulse-healthcare-os/issues) · [✨ Request Feature](https://github.com/Suyash2527/carepulse-healthcare-os/issues)

---

</div>

## 📸 Screenshots

| Dashboard | Patient Registry | Lab Reports |
|-----------|-----------------|-------------|
| ![Dashboard](https://placehold.co/600x350/0F172A/2563EB?text=Clinical+Dashboard) | ![Patients](https://placehold.co/600x350/0F172A/14B8A6?text=Patient+Registry) | ![Lab](https://placehold.co/600x350/0F172A/F59E0B?text=LIMS+Reports) |

| Pharmacy | Inventory | Authentication |
|----------|-----------|----------------|
| ![Pharmacy](https://placehold.co/600x350/0F172A/22C55E?text=Pharmacy+OS) | ![Inventory](https://placehold.co/600x350/0F172A/EF4444?text=Inventory+Control) | ![Auth](https://placehold.co/600x350/0F172A/8B5CF6?text=Secure+Auth) |

---

## ✨ Key Features

### 🏛️ Enterprise Architecture
- **Role-Based Access Control (RBAC)** — Fine-grained permissions for Admin, Doctor, Nurse, Receptionist & Patient roles
- **JWT-Secured API Layer** — Stateless, token-based authentication with bcrypt password hashing
- **Cloud-Native Database** — Powered by MongoDB Atlas for global, production-ready data persistence
- **Dual-Theme Engine** — Animated Light/Dark mode toggle with system-wide theme persistence

### 📊 Clinical Intelligence
- **Real-Time Analytics Dashboard** — Area charts, bar charts, and donut charts via Recharts
- **Live Metric Cards** — Patient inflow, bed occupancy, active doctors, appointment tracking
- **Appointment Status Timeline** — Visual scheduling with color-coded priority tiers

### 🩺 Clinical Modules
- **EHR (Electronic Health Records)** — Full patient registry with diagnosis, demographics, and contact info
- **Personnel Directory** — Doctor management with specialization and on-duty status tracking
- **Pharmacy Management** — Medication stock control with low-stock alerts and pricing
- **Lab Information System (LIMS)** — Diagnostic test requests, result authorization, and status tracking
- **Supply Chain & Inventory** — Equipment and supply logistics with integrity status indicators
- **Financial Operations** — Invoice generation, billing reconciliation, and revenue analytics

### 🔐 Security & Compliance
- HIPAA-oriented data governance with consent controls
- Encrypted JWT session management with expiry handling
- Secure environment variable configuration via dotenv

---

## 🛠️ Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Frontend Framework** | React.js | 19.x |
| **Build Tool** | Vite | 8.x |
| **Styling** | Tailwind CSS | v4 |
| **Animations** | Framer Motion | 12.x |
| **Data Visualization** | Recharts | 3.x |
| **Icons** | Lucide React | 1.x |
| **HTTP Client** | Axios | 1.x |
| **Routing** | React Router DOM | 7.x |
| **Backend Runtime** | Node.js | 24.x |
| **API Framework** | Express.js | 5.x |
| **Database** | MongoDB Atlas | Cloud |
| **ODM** | Mongoose | 8.x |
| **Authentication** | JWT + bcryptjs | — |
| **Environment** | dotenv | 16.x |

---

## 📁 Folder Structure

```
carepulse-healthcare-os/
├── 📂 backend/
│   ├── 📂 config/
│   │   └── db.js                  # MongoDB Atlas connection
│   ├── 📂 controllers/
│   │   ├── authController.js      # Login & Registration
│   │   ├── patientController.js   # EHR CRUD
│   │   ├── doctorController.js    # Personnel Management
│   │   ├── appointmentController.js
│   │   ├── billController.js      # Financial Operations
│   │   ├── pharmacyController.js  # Medication Stock
│   │   ├── labController.js       # LIMS / Diagnostics
│   │   └── inventoryController.js # Supply Chain
│   ├── 📂 middleware/
│   │   └── authMiddleware.js      # JWT protect + RBAC authorize
│   ├── 📂 models/
│   │   ├── User.js
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   ├── Appointment.js
│   │   ├── Bill.js
│   │   ├── Medicine.js
│   │   ├── LabReport.js
│   │   └── Inventory.js
│   ├── 📂 routes/
│   │   ├── authRoutes.js
│   │   ├── patientRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── appointmentRoutes.js
│   │   ├── billRoutes.js
│   │   ├── pharmacyRoutes.js
│   │   ├── labRoutes.js
│   │   └── inventoryRoutes.js
│   ├── .env                       # ⚠️ Not committed (see below)
│   ├── .env.example
│   └── server.js                  # Express entry point
│
└── 📂 frontend/
    ├── 📂 src/
    │   ├── 📂 components/
    │   │   ├── Sidebar.jsx         # Role-aware navigation
    │   │   ├── Topbar.jsx          # Global search & theme toggle
    │   │   ├── ProtectedRoute.jsx  # Auth guard with layout
    │   │   └── ThemeToggle.jsx     # Animated dark/light switcher
    │   ├── 📂 context/
    │   │   └── AuthContext.jsx     # Global auth + theme state
    │   ├── 📂 pages/
    │   │   ├── Dashboard.jsx       # Analytics hub
    │   │   ├── Patients.jsx        # EHR module
    │   │   ├── Doctors.jsx         # Personnel module
    │   │   ├── Appointments.jsx    # Scheduling module
    │   │   ├── Billing.jsx         # Financial module
    │   │   ├── Pharmacy.jsx        # Pharmaceutical module
    │   │   ├── LabReports.jsx      # LIMS module
    │   │   ├── Inventory.jsx       # Logistics module
    │   │   ├── Settings.jsx        # System configuration
    │   │   ├── Login.jsx           # Enterprise auth
    │   │   └── Signup.jsx          # Multi-step onboarding
    │   ├── 📂 services/
    │   │   └── api.js              # Axios instance + all endpoints
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css               # Tailwind v4 design system
    ├── tailwind.config.js
    ├── vite.config.js
    └── package.json
```

---

## ⚙️ Installation Guide

### Prerequisites
- **Node.js** v18 or higher
- **npm** v8 or higher
- A **MongoDB Atlas** account (free tier works)

### 1. Clone the Repository
```bash
git clone https://github.com/Suyash2527/carepulse-healthcare-os.git
cd carepulse-healthcare-os
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create your environment file:
```bash
cp .env.example .env
```

Open `.env` and fill in your values (see [Environment Variables](#environment-variables)).

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

### 4. Start the Application
**Terminal 1 — Backend:**
```bash
cd backend
node server.js
# ✅ Server running on port 5000
# ✅ MongoDB Connected: ac-xxxxx.mongodb.net
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# ✅ VITE ready at http://localhost:5173
```

---

## 🌐 Environment Variables

Create a `.env` file in the `backend/` directory based on the template below:

```env
# Server
PORT=5000
NODE_ENV=development

# MongoDB Atlas
# Replace with your Atlas connection string
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/CarePulse?retryWrites=true&w=majority

# JWT Configuration
# Generate a secure secret: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_SECRET=your_super_secure_random_secret_here
```

> **⚠️ Security Notice:** Never commit your `.env` file to version control. It is included in `.gitignore` by default.

---

## 🗂️ Modules Overview

| Module | Route | Accessible By | Description |
|--------|-------|--------------|-------------|
| **Dashboard** | `/` | All Roles | Real-time KPIs, charts, activity feed |
| **EHR / Patients** | `/patients` | Admin, Doctor, Nurse, Receptionist | Full patient electronic health record CRUD |
| **Personnel** | `/doctors` | Admin, Receptionist | Doctor directory, specializations |
| **Appointments** | `/appointments` | Admin, Doctor, Nurse, Receptionist, Patient | Consultation scheduling and status management |
| **Billing** | `/billing` | Admin, Receptionist | Invoice generation and revenue analytics |
| **Pharmacy** | `/pharmacy` | Admin, Doctor, Nurse, Receptionist | Medication stock, pricing, and dispensing |
| **Lab Reports (LIMS)** | `/lab` | Admin, Doctor, Nurse, Receptionist | Diagnostic test tracking and result authorization |
| **Inventory** | `/inventory` | Admin, Nurse | Hospital supply chain and equipment logistics |
| **Settings** | `/settings` | All Roles | Profile, notifications, and security config |

---

## 🔐 Security Features

- **JWT Authentication** — Stateless session tokens with 30-day expiry
- **bcryptjs Password Hashing** — Industry-standard one-way password encryption
- **Role-Based Access Control (RBAC)** — `protect` and `authorize` middleware on all API routes
- **Helmet** — HTTP security headers *(recommended for production)*
- **CORS Configuration** — Configurable allowed origins for API access
- **Environment Secrets** — All sensitive keys isolated in `.env` (never committed)
- **HIPAA-Oriented UI** — Governance consent checkboxes and clinical compliance disclosures on auth flows

### User Role Hierarchy
```
Admin
  └── Full system access (all CRUD + personnel management)
Doctor
  └── Patient records, appointments, pharmacy, lab results
Receptionist
  └── Patient intake, appointments, billing, pharmacy
Nurse
  └── Patient records, appointments, pharmacy, inventory
Patient
  └── Dashboard overview, own appointments only
```

---

## 🚀 Deployment Instructions

### Backend — Deploy to Render

1.  Push your code to GitHub.
2.  Create a new **Web Service** on [Render](https://render.com).
3.  Connect your GitHub repository.
4.  Set the **Root Directory** to `backend`.
5.  Set the **Start Command** to `node server.js`.
6.  Add your environment variables in the Render dashboard.

### Frontend — Deploy to Vercel

1.  Install the Vercel CLI: `npm i -g vercel`
2.  From the `frontend/` directory, run: `vercel --prod`
3.  Follow the prompts to link your project.
4.  Update the `baseURL` in `src/services/api.js` to point to your Render backend URL.

```js
// frontend/src/services/api.js
const API = axios.create({ baseURL: 'https://your-backend.onrender.com/api' });
```

---

## 🔭 Future Enhancements

- [ ] **Real-Time Notifications** via Socket.io for live clinical alerts
- [ ] **PDF Report Generation** for billing invoices and lab reports (jsPDF)
- [ ] **Teleconsultation** video call module (WebRTC)
- [ ] **AI Diagnostic Assistant** — symptom-to-diagnosis suggestion engine
- [ ] **Mobile App** — React Native companion app for clinical staff
- [ ] **HL7 FHIR Integration** — Interoperability with standard healthcare systems
- [ ] **Audit Trail Logging** — Immutable record of all clinical data modifications
- [ ] **Multi-Tenant Architecture** — White-label support for multiple hospitals
- [ ] **E2E Testing** — Cypress or Playwright test suite for critical clinical flows
- [ ] **Accessibility Audit** — WCAG 2.1 AA compliance for clinical environments

---

## 🤝 Contributing

Contributions are what make the open source community such a great place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch: `git checkout -b feature/NewClinicalModule`
3. Commit your Changes: `git commit -m 'feat: Add Teleconsultation module'`
4. Push to the Branch: `git push origin feature/NewClinicalModule`
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">

**Built with ❤️ for modern healthcare.**

*CarePulse Healthcare OS — Where Clinical Excellence Meets Technology.*

[![GitHub Stars](https://img.shields.io/github/stars/Suyash2527/carepulse-healthcare-os?style=social)](https://github.com/Suyash2527/carepulse-healthcare-os)
[![GitHub Forks](https://img.shields.io/github/forks/Suyash2527/carepulse-healthcare-os?style=social)](https://github.com/Suyash2527/carepulse-healthcare-os/fork)

</div>
