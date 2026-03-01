# � Blood Donation & Management System

A comprehensive full-stack web application designed to streamline and modernize the blood donation ecosystem. This system connects donors, hospitals, blood banks, and administrators through an intuitive interface, enabling efficient blood inventory management, donation scheduling, request handling, and real-time analytics.

## 📋 Table of Contents

- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#️-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [API Documentation](#-api-documentation)
- [Database Schema](#-database-schema)
- [Usage](#-usage)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### 👤 Donor Module

- **User Registration & Authentication**: Secure signup/login with encrypted passwords
- **Donor Dashboard**: Personalized dashboard showing donation history and upcoming appointments
- **Appointment Scheduling**: Book donation appointments with preferred date and time
- **Blood Test Results**: View and track blood test results and eligibility status
- **Donation History**: Complete history of all donations with dates and locations

### 🏥 Hospital Module

- **Hospital Dashboard**: Real-time view of blood inventory and pending requests
- **Blood Request Management**: Submit blood requests by blood type and quantity
- **Request Tracking**: Monitor status of all blood requests (pending, approved, rejected)
- **Inventory Monitoring**: View available blood units across different blood types
- **Transfer Management**: Track blood transfers between branches

### 🏢 Branch/Blood Bank Module

- **Multi-Branch Support**: Manage multiple blood bank branches
- **Inventory Management**: Real-time blood inventory tracking by type and quantity
- **Request Processing**: Approve or reject blood requests from hospitals
- **Transfer Operations**: Coordinate blood transfers between branches
- **Stock Alerts**: Monitor blood levels and expiration dates

### 👨‍💼 Admin Module

- **Admin Dashboard**: Comprehensive overview of system operations
- **Analytics & Reports**:
  - Donation trends and statistics
  - Blood type distribution
  - Hospital request patterns
  - Donor demographics
- **User Management**: Manage donors, hospitals, and staff
- **System Monitoring**: Track system health and performance

---

## 🏗 Architecture

This system follows a **modular microservices-inspired architecture** with two main subsystems:

1. **Blood Donation System (BloodDonationSystem)**: Handles hospital operations, blood requests, inventory, and branch management
2. **Donor Management System (DONOR)**: Manages donor registration, appointments, blood tests, and admin analytics

Both subsystems communicate with a shared PostgreSQL database and operate independently with their own Express.js servers.

```
┌─────────────────┐         ┌──────────────────┐
│   Frontend      │◄───────►│   Backend API    │
│   (HTML/CSS/JS) │         │   (Express.js)   │
└─────────────────┘         └────────┬─────────┘
                                     │
                            ┌────────▼─────────┐
                            │   PostgreSQL DB  │
                            └──────────────────┘
```

---

## 🛠️ Tech Stack

### Backend


| Technology                                                 | Purpose                       |
| ---------------------------------------------------------- | ----------------------------- |
| [Node.js](https://nodejs.org/)                             | Runtime environment           |
| [Express.js](https://expressjs.com/)                       | Web framework                 |
| [PostgreSQL](https://www.postgresql.org/)                  | Relational database           |
| [pg](https://www.npmjs.com/package/pg)                     | PostgreSQL client             |
| [bcrypt](https://www.npmjs.com/package/bcrypt)             | Password hashing              |
| [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken) | JWT authentication            |
| [dotenv](https://www.npmjs.com/package/dotenv)             | Environment variables         |
| [cors](https://www.npmjs.com/package/cors)                 | Cross-origin resource sharing |

### Frontend


| Technology                               | Purpose           |
| ---------------------------------------- | ----------------- |
| HTML5                                    | Structure         |
| [Tailwind CSS](https://tailwindcss.com/) | Styling framework |
| Vanilla JavaScript                       | Client-side logic |

### Development Tools


| Tool                                | Purpose             |
| ----------------------------------- | ------------------- |
| [Nodemon](https://nodemon.io/)      | Auto-restart server |
| [Postman](https://www.postman.com/) | API testing         |
| [pgAdmin](https://www.pgadmin.org/) | Database management |

---

## 📁 Project Structure

```
Project DBMS/
├── Main.html                          # Main landing page
├── blood_donation_system.sql          # Database schema and seed data
├── readme.md                          # This file
│
├── BloodDonationSystem/               # Hospital & Inventory Management
│   ├── backend/
│   │   ├── server.js                  # Server entry point (Port: 3000)
│   │   ├── db.js                      # Database connection
│   │   ├── .env                       # Environment variables
│   │   ├── controllers/               # Business logic
│   │   │   ├── branchController.js
│   │   │   ├── hospitalController.js
│   │   │   ├── inventoryController.js
│   │   │   ├── requestBloodController.js
│   │   │   └── transferController.js
│   │   ├── models/                    # Data models
│   │   ├── routes/                    # API routes
│   │   ├── middleware/                # Auth & validation
│   │   └── utils/                     # Helpers
│   │
│   └── frontend/
│       ├── hospital-dashboard.html
│       ├── inventory.html
│       ├── request-blood.html
│       ├── transfers.html
│       └── requests.html
│
└── DONOR/                             # Donor Management System
    ├── server/
    │   ├── app.js                     # Server entry point (Port: 5000)
    │   ├── db.js                      # Database connection
    │   ├── .env                       # Environment variables
    │   ├── controllers/               # Business logic
    │   │   ├── adminController.js
    │   │   ├── analyticsController.js
    │   │   ├── appointmentController.js
    │   │   ├── bloodTestController.js
    │   │   ├── loginController.js
    │   │   └── signupController.js
    │   └── routes/                    # API routes
    │
    └── client/
        ├── index.html                 # Landing page
        ├── signup.html
        ├── login.html
        ├── donor_dashboard.html
        ├── appointment.html
        ├── bloodtest.html
        ├── history.html
        ├── admin_login.html
        ├── admin_dashboard.html
        └── admin_analytics.html
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [PostgreSQL](https://www.postgresql.org/) (v12 or higher)
- [pgAdmin](https://www.pgadmin.org/) (optional, for database management)
- A code editor (VS Code recommended)
- A live server extension (for serving HTML files)

### Installation

#### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yourusername/blood-donation-system.git
cd blood-donation-system
```

#### 2️⃣ Set Up Database

Open **pgAdmin** and follow these steps:

1. Create a new database:

   ```sql
   CREATE DATABASE blood_system;
   ```
2. Run the SQL script to create tables and seed data:

   - Right-click on your database → **Query Tool**
   - Open `blood_donation_system.sql`
   - Execute the script

Alternatively, use the command line:

```bash
psql -U postgres -d blood_system -f blood_donation_system.sql
```

#### 3️⃣ Install Backend Dependencies

Navigate to each backend folder and install dependencies:

```bash
# BloodDonationSystem backend
cd "Project DBMS/BloodDonationSystem/backend"
npm install

# DONOR backend
cd "../../DONOR/server"
npm install
```

#### 4️⃣ Configure Environment Variables

Create `.env` files in both backend directories:

**BloodDonationSystem/backend/.env**

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=blood_system
JWT_SECRET=your_jwt_secret_key_here
```

**DONOR/server/.env**

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_NAME=blood_system
JWT_SECRET=your_jwt_secret_key_here
```

> ⚠️ **Important**: Replace `your_postgres_password` with your actual PostgreSQL password and generate a secure JWT secret.

#### 5️⃣ Start the Servers

Open **two separate terminals** and run:

**Terminal 1** - BloodDonationSystem backend:

```bash
cd "Project DBMS/BloodDonationSystem/backend"
npm start
# or for development with auto-reload:
npm run dev
```

**Terminal 2** - DONOR backend:

```bash
cd "Project DBMS/DONOR/server"
npm start
```

You should see:

```
✓ BloodDonationSystem Server running on http://localhost:3000
✓ DONOR Server running on http://localhost:5000
```

#### 6️⃣ Launch Frontend

Use a live server extension (e.g., Live Server in VS Code) to serve the HTML files:

1. Open `Main.html` in your browser
2. Navigate through the different modules

---

## 📡 API Documentation

### Blood Donation System APIs (Port 3000)

#### Hospitals

```http
POST   /api/hospitals/signup          # Register new hospital
POST   /api/hospitals/login           # Hospital login
GET    /api/hospitals/dashboard       # Get hospital dashboard data
```

#### Blood Requests

```http
POST   /api/requests/create           # Create blood request
GET    /api/requests/hospital/:id     # Get hospital's requests
GET    /api/requests/branch/:id       # Get branch's requests
PUT    /api/requests/:id/status       # Update request status
```

#### Inventory

```http
GET    /api/inventory/branch/:id      # Get branch inventory
POST   /api/inventory/update          # Update inventory
GET    /api/inventory/fetch           # Fetch all inventory
```

#### Transfers

```http
POST   /api/transfers/create          # Create transfer
GET    /api/transfers/branch/:id      # Get branch transfers
PUT    /api/transfers/:id/status      # Update transfer status
```

#### Branches

```http
GET    /api/branches                  # Get all branches
GET    /api/branches/:id              # Get branch details
POST   /api/branches                  # Create new branch
```

### Donor Management APIs (Port 5000)

#### Authentication

```http
POST   /api/signup                    # Donor registration
POST   /api/login                     # Donor login
POST   /api/admin/login               # Admin login
```

#### Appointments

```http
POST   /api/appointments/book         # Book appointment
GET    /api/appointments/donor/:id    # Get donor appointments
PUT    /api/appointments/:id/status   # Update appointment status
```

#### Blood Tests

```http
POST   /api/bloodtest/submit          # Submit blood test results
GET    /api/bloodtest/donor/:id       # Get donor's test results
```

#### Analytics

```http
GET    /api/analytics/donations       # Donation statistics
GET    /api/analytics/bloodtypes      # Blood type distribution
GET    /api/analytics/hospitals       # Hospital request patterns
GET    /api/analytics/donors          # Donor demographics
```

---

## 🗄 Database Schema

The system uses PostgreSQL with the following main tables:

### Core Tables

- **donors**: Stores donor information (ID, name, email, password, blood_type, etc.)
- **hospitals**: Hospital registration and authentication data
- **branches**: Blood bank branch locations and details
- **appointments**: Donation appointment scheduling
- **blood_tests**: Blood test results and eligibility status
- **inventory**: Blood inventory by branch and blood type
- **blood_requests**: Hospital blood requests
- **transfers**: Inter-branch blood transfers
- **admins**: Administrator accounts

### Key Relationships

```
donors ──┐
         ├──► appointments ──► blood_tests
         └──► donation_history

hospitals ──► blood_requests ──► branches ──┐
                                            ├──► inventory
branches ──────► transfers ─────────────────┘
```

For complete schema, see [blood_donation_system.sql](blood_donation_system.sql)

---

## 💻 Usage

### For Donors

1. **Register**: Navigate to signup page and create an account
2. **Login**: Sign in with your credentials
3. **Dashboard**: View your donation history and eligibility
4. **Book Appointment**: Schedule a donation appointment
5. **Check Tests**: View blood test results
6. **Track History**: Monitor all past donations

### For Hospitals

1. **Register**: Create a hospital account
2. **Login**: Access hospital dashboard
3. **Request Blood**: Submit requests specifying blood type and quantity
4. **Track Requests**: Monitor request status (pending/approved/rejected)
5. **View Inventory**: Check available blood units
6. **Manage Transfers**: Coordinate blood transfers

### For Admins

1. **Login**: Access admin panel
2. **Dashboard**: View system-wide statistics
3. **Analytics**: Generate reports on donations, requests, and inventory
4. **Manage**: Oversee donors, hospitals, and branches

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style and conventions
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation as needed
- Add comments for complex logic

---

## 📝 License

This project is developed for educational purposes as part of a Database Management Systems (DBMS) course project.

---

## 👥 Authors

**IT University - Semester IV DBMS Project Team**


| Name             | Roll Number | Email                |
| ---------------- | ----------- | -------------------- |
| Ayesha Usman     | BSSE23031   | bsse23031@itu.edu.pk |
| Asma Haider      | BSSE23051   | bsse23051@itu.edu.pk |
| Uzair Abdullah   | BSSE23075   | bsse23075@itu.edu.pk |
| Abdullah Qureshi | BSSE23101   | bsse23101@itu.edu.pk |

---

## 🙏 Acknowledgments

- Thanks to all contributors and testers
- PostgreSQL for robust database management
- Express.js and Node.js communities
- Tailwind CSS for beautiful UI components

---

## 📞 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Contact the development team

---

## 🔒 Security

- All passwords are hashed using bcrypt
- JWT tokens for secure authentication
- SQL injection prevention through parameterized queries
- CORS enabled for controlled access

---

## 📈 Future Enhancements

- [ ]  Real-time notifications for urgent blood requests
- [ ]  Mobile app development (React Native)
- [ ]  SMS/Email alerts for appointments
- [ ]  Blood donation camps management
- [ ]  QR code for donor verification
- [ ]  Integration with government health systems
- [ ]  Advanced analytics with charts and graphs
- [ ]  Multi-language support

---

**Made with ❤️ for saving lives through technology**
