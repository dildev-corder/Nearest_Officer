# Grama Niladhari Platform - System Report

**Date:** January 9, 2026  
**Project Name:** Grama Niladhari 2.0 Platform  
**Technology Stack:** Java Spring Boot + React/TypeScript

---

## 1. SYSTEM OVERVIEW

The **Grama Niladhari Platform** is a comprehensive digital management system designed for administrative divisions (Grama Niladhari divisions) in Sri Lanka. It facilitates citizen-government interactions, household management, land records, certificates, appointments, and community services.

### Core Purpose
- Digitalize village administration processes
- Enable citizens to request and track services
- Provide administrators with management tools
- Maintain household and land records
- Manage appointments and notifications

---

## 2. SYSTEM ARCHITECTURE

### 2.1 Technology Stack

**Backend:**
- **Framework:** Spring Boot 4.0.1
- **Language:** Java 17
- **Build Tool:** Maven
- **Database:** MySQL
- **Authentication:** JWT (JSON Web Tokens)
- **Additional Services:** SMS Integration (Twilio), File Upload

**Frontend:**
- **Framework:** React 18.3.1
- **Language:** TypeScript 5.7.2
- **Build Tool:** Vite 5.4.10
- **Styling:** Tailwind CSS 3.4.15 + DaisyUI
- **Routing:** React Router DOM 6.28.0
- **HTTP Client:** Axios 1.7.7
- **Mapping:** Leaflet 1.9.4 + React-Leaflet 4.2.1

### 2.2 Deployment Structure

```
grama-niladhari-platform/
├── backend_gn/          (Spring Boot REST API)
├── frontend/            (React TypeScript SPA)
├── uploads/             (File storage)
└── Documentation files
```

---

## 3. KEY MODULES & FEATURES

### 3.1 AUTHENTICATION & SECURITY MODULE
**Location:** `backend_gn/security/`

**Functions:**
- User registration (citizen & admin)
- JWT-based authentication
- Login/Logout functionality
- Password reset via email
- Forgot password workflow
- SMS-based OTP verification (Twilio integration)
- Role-based access control (ADMIN, CITIZEN)
- Custom user details service
- CORS security configuration

**Endpoints:**
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `PUT /api/auth/profile` - Update user profile
- `POST /api/auth/forgot-password` - Initiate password reset
- `POST /api/auth/reset-password` - Reset password with token
- `POST /api/sms/webhook/receive` - SMS webhook for OTP confirmation

---

### 3.2 USER MANAGEMENT MODULE
**Location:** `backend_gn/user/`

**Functions:**
- User profile management
- Current user information retrieval
- User role assignment
- User data persistence

**Key Services:**
- `CurrentUserService` - Retrieve authenticated user details

---

### 3.3 HOUSEHOLD & MEMBERS MODULE
**Location:** `backend_gn/member/`

**Functions:**
- Household registration and management
- Family member records
- Member health information
- Member benefit eligibility tracking
- House details (property information)
- Population statistics (gender, age groups)

**Endpoints:**
- `GET/POST /api/households` - List/Create households
- `GET/PUT/DELETE /api/households/{id}` - Manage specific household
- `GET/POST /api/households/{id}/members` - Manage household members
- `PUT/DELETE /api/households/members/{memberId}` - Manage specific member
- `POST/GET /api/households/{id}/house-details` - Property details

**Data Tracked:**
- Total households
- Total population (male/female breakdown)
- Children under 5
- Registered voters
- Benefit recipients (Elderly, Disability, Public Assistance, Aswesuma, Other)

---

### 3.4 CERTIFICATE REQUEST MODULE
**Location:** `backend_gn/request/`

**Functions:**
- Citizen request submission for certificates
- Document upload and management
- Request status tracking (Pending, Approved, Rejected)
- Approved certificate generation and download
- Admin request review and approval workflow

**Endpoints:**
- `POST /api/requests` - Submit new certificate request with documents
- `GET /api/requests/me` - Get user's own requests
- `GET /api/requests/{id}` - Get request details
- `GET /api/requests/admin` - Get all requests (admin view)
- `PUT /api/requests/admin/{id}/status` - Update request status
- `POST /api/requests/admin/{id}/approved-certificate` - Upload approved certificate
- `GET /api/requests/{id}/approved-certificate` - Download certificate
- `GET /api/requests/{requestId}/documents/{documentId}` - Download document

**Request Types Supported:**
- Birth certificate
- Death certificate
- Marriage certificate
- Income certificate
- Residence certificate
- Other government certificates

---

### 3.5 PAYMENT & PROOF MODULE
**Location:** `backend_gn/payment/`

**Functions:**
- Payment proof submission
- File upload for payment documentation
- Payment status tracking and approval
- Admin payment verification

**Endpoints:**
- `POST /api/payments` - Submit payment proof with file
- `GET /api/payments/me` - Get user's payments
- `GET /api/payments/admin` - Get all payments (admin)
- `PUT /api/payments/admin/{id}` - Update payment status
- `GET /api/payments/{id}/file` - Download payment proof file

---

### 3.6 APPOINTMENTS MODULE
**Location:** `backend_gn/appointment/`

**Functions:**
- Schedule appointments with admin/officials
- Appointment booking
- Appointment cancellation
- Appointment tracking and status updates
- Calendar view for available slots

**Endpoints:**
- `POST/GET /api/appointments` - Create/List appointments
- `GET /api/appointments/{id}` - Get appointment details
- `PUT /api/appointments/{id}` - Update appointment
- `DELETE /api/appointments/{id}` - Cancel appointment

---

### 3.7 MESSAGES MODULE
**Location:** `backend_gn/message/`

**Functions:**
- Two-way messaging between citizens and admin
- Message notification system
- Conversation threads
- Message archival

**Endpoints:**
- `POST /api/messages` - Send message
- `GET /api/messages` - Get messages/threads

---

### 3.8 NOTICES MODULE
**Location:** `backend_gn/notice/`

**Functions:**
- Admin posting of public notices
- Notice display on citizen dashboard
- Notice archival
- Important announcements and notifications

**Endpoints:**
- `GET /api/notices` - Get all notices
- `GET /api/notices/{id}` - Get notice details
- `POST /api/notices` - Create notice (admin)
- `PUT /api/notices/{id}` - Update notice (admin)
- `DELETE /api/notices/{id}` - Delete notice (admin)

---

### 3.9 LANDS MODULE
**Location:** `backend_gn/land/`

**Functions:**
- Land record management
- Land parcel information
- Land ownership tracking
- Land survey details
- Land disputes documentation

**Endpoints:**
- `GET /api/lands` - List all land records
- `GET /api/lands/{id}` - Get land details
- `POST /api/lands` - Create land record

---

### 3.10 PUBLIC INSTITUTIONS MODULE
**Location:** `backend_gn/village/`

**Functions:**
- Maintain registry of public institutions
- Track schools, hospitals, temples, etc.
- Institution contact information
- Institution location details

**Endpoints:**
- `GET /api/public-institutions` - List all institutions
- `GET /api/public-institutions/{id}` - Get institution details
- `POST /api/public-institutions` - Create institution (admin)
- `PUT /api/public-institutions/{id}` - Update institution (admin)
- `DELETE /api/public-institutions/{id}` - Delete institution (admin)
- `GET /api/public-institutions/by-type/{type}` - Filter by type

---

### 3.11 DASHBOARD MODULE
**Location:** `backend_gn/dashboard/`

**Functions:**
- Real-time statistics and metrics
- Admin analytics dashboard
- Key performance indicators

**Endpoints:**
- `GET /api/admin/dashboard` - Get dashboard data with all metrics

**Dashboard Metrics Provided:**
- Total requests (pending, approved)
- Today's appointments count
- Household statistics (total, population breakdown)
- Voter registration counts
- Beneficiary distribution by assistance type
- Public institutions overview

---

### 3.12 DAILY NOTES MODULE
**Location:** `backend_gn/dailynote/`

**Functions:**
- Admin daily activity logging
- Administrative notes and records
- Task documentation
- Activity tracking

---

### 3.13 FILE MANAGEMENT MODULE
**Location:** `backend_gn/files/`

**Functions:**
- File upload/download handling
- Document storage management
- File validation
- Multipart form data processing

---

## 4. FRONTEND PAGES & COMPONENTS

### 4.1 Authentication Pages
- **LoginPage** (`/login`) - User authentication
- **RegisterPage** (`/register`) - New citizen registration
- **ResetPasswordPage** (`/reset-password`) - Password recovery

### 4.2 Citizen Pages
- **CitizenRequestsPage** (`/citizen/requests`) - View/manage certificate requests
- **CitizenAppointmentsPage** (`/citizen/appointments`) - Schedule and track appointments
- **CitizenMessagesPage** (`/citizen/messages`) - Communicate with admin
- **CitizenPaymentsPage** (`/citizen/payments`) - Submit and track payment proofs

### 4.3 Public Pages
- **HomePage** (`/`) - Landing page
- **NoticesPage** (`/notices`) - View public notices

### 4.4 Admin Pages
- **AdminDashboardPage** (`/admin/dashboard`) - Overview and statistics
- **AdminRequestsPage** (`/admin/requests`) - Review certificate requests
- **AdminAppointmentsPage** (`/admin/appointments`) - Manage appointments
- **AdminMessagesPage** (`/admin/messages`) - View citizen messages
- **AdminNoticesPage** (`/admin/notices`) - Create and manage notices
- **AdminDailyNotesPage** (`/admin/daily-notes`) - Log daily activities
- **AdminHouseholdsPage** (`/admin/households`) - Manage household records
- **AdminLandsPage** (`/admin/lands`) - Manage land records
- **AdminPublicInstitutionsPage** (`/admin/public-institutions`) - Manage institutions

### 4.5 Reusable Components
- **MainLayout** - Primary layout wrapper with navigation
- **AdminDailyNotesNav** - Navigation for daily notes section
- **AdminLandsNav** - Navigation for lands section
- **LanguageSwitcher** - Multi-language support toggle
- **ThemeToggle** - Dark/Light theme switcher
- **VillageMap** - Interactive map display using Leaflet

### 4.6 Security Components
- **ProtectedRoute** - Role-based route protection
- **AuthContext** - Global authentication state management

---

## 5. KEY FEATURES SUMMARY

| Feature | Citizens | Admin |
|---------|----------|-------|
| **Authentication** | Register, Login, Reset Password | Full access |
| **Request Services** | Submit & track certificates | Review & approve requests |
| **Appointments** | Book & manage | Schedule & manage |
| **Messaging** | Send messages | Receive & respond |
| **Payments** | Submit proofs | Verify & approve |
| **Notices** | View announcements | Create & publish |
| **Households** | View own data | Full management |
| **Lands** | View information | Full management |
| **Daily Notes** | N/A | Create & manage |
| **Dashboard** | Limited view | Full analytics |
| **Public Institutions** | View | Full management |

---

## 6. DATABASE CONFIGURATION

**Default Setup:**
- **Database Name:** `gn_platform`
- **User:** `root`
- **Password:** (empty)
- **Port:** 3306 (MySQL default)

**Configuration File:** `backend_gn/src/main/resources/application.properties`

---

## 7. DEPLOYMENT & RUNNING

### Backend (Spring Boot)
```bash
cd backend_gn
./mvnw.cmd spring-boot:run
# Runs on http://localhost:8080
```

### Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

**CORS Configuration:** Frontend origin `http://localhost:5173` is allowed

---

## 8. DEFAULT ADMIN ACCOUNT

- **Email:** `admin@gn.local`
- **Password:** `Admin@123`
- **Role:** ADMIN
- **Seeded on:** First backend startup (if no admin exists)

---

## 9. API AUTHENTICATION

**Authentication Type:** JWT Bearer Token

**Flow:**
1. User logs in via `POST /api/auth/login`
2. Server returns `token` in response
3. Frontend stores token in `localStorage` under key `gn_jwt`
4. All subsequent requests include: `Authorization: Bearer <token>`
5. Backend validates token via `JwtAuthenticationFilter`

---

## 10. FILE UPLOAD LOCATIONS

Uploaded files are stored in `backend_gn/uploads/` directory:
- `approved-certificates/` - Approved certificate files
- `house-photos/` - Household property photos
- `payment-proofs/` - Payment documentation
- `request-documents/` - Citizen request documents

---

## 11. INTERNATIONALIZATION (i18n)

**Location:** `frontend/src/i18n/`

**Components:**
- **LanguageContext** - Language state management
- **translations.ts** - Multi-language strings
- **LanguageSwitcher** - UI component for language selection

**Supported Languages:** Configured in `translations.ts`

---

## 12. STYLING & UI FRAMEWORK

- **CSS Framework:** Tailwind CSS 3.4.15
- **Component Library:** DaisyUI 4.12.10
- **CSS Processing:** PostCSS 8.4.49
- **Autoprefixer:** For browser compatibility

---

## 13. DEVELOPMENT TOOLS & DEPENDENCIES

### Backend Dependencies
- Spring Boot Starter Data JPA
- Spring Security
- Spring Boot Validation
- MySQL Connector
- Lombok
- Twilio (SMS)
- DevTools

### Frontend Dependencies
- Axios (HTTP client)
- Leaflet (Mapping)
- React Router DOM (Routing)
- TypeScript (Type safety)
- Vite (Build tool)
- React SWC plugin (Fast refresh)

---

## 14. SECURITY FEATURES

1. **JWT Authentication** - Stateless token-based auth
2. **Role-Based Access Control (RBAC)** - ADMIN vs CITIZEN roles
3. **Password Encryption** - Spring Security
4. **CORS Protection** - Whitelist configuration
5. **SMS OTP Verification** - Additional authentication layer
6. **Protected Routes** - Frontend route protection
7. **Form Validation** - Backend request validation
8. **File Upload Security** - Multipart form validation

---

## 15. SYSTEM WORKFLOW EXAMPLES

### Certificate Request Workflow
1. Citizen submits request form with documents
2. Files uploaded to `backend_gn/uploads/request-documents/`
3. Admin reviews request in dashboard
4. Admin approves/rejects with optional message
5. If approved, admin uploads certificate file
6. Citizen downloads approved certificate

### Appointment Booking Workflow
1. Citizen selects available appointment slot
2. Appointment created in system
3. Both citizen and admin receive notification
4. On appointment date, admin can mark as completed
5. System tracks appointment history

### Payment Proof Submission Workflow
1. Citizen uploads payment proof file
2. Admin reviews payment proof
3. Admin approves or rejects
4. Citizen notified of status
5. Payment records maintained for auditing

---

## 16. DASHBOARD STATISTICS

The admin dashboard provides real-time metrics:
- **Request Management:** Total, pending, approved counts
- **Appointments:** Today's scheduled appointments
- **Demographics:** Household count, population breakdown
- **Beneficiaries:** Distribution across assistance programs
- **Public Institutions:** Complete registry with details

---

## 17. FUTURE ENHANCEMENT POSSIBILITIES

- SMS notifications for status updates
- Email notifications
- Advanced search and filtering
- Export reports (PDF, Excel)
- Multi-language support expansion
- Mobile app version
- Blockchain for land records
- Advanced analytics

---

## 18. SUPPORT & DOCUMENTATION

- **Setup Guide:** `RUN_AND_LOGIN.md`
- **API Testing:** `API_TESTING.md`
- **Help Guide:** `backend_gn/HELP.md`

---

**End of Report**
