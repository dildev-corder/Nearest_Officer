## Grama Niladhari Platform — How to Run + Login Details

### Prerequisites

- **Java**: JDK 17
- **Node.js**: 18+ (recommended)
- **MySQL**: running locally

### Ports / URLs

- **Backend (Spring Boot)**: `http://localhost:8080`
- **Frontend (Vite)**: `http://localhost:5173`

### Database setup (MySQL)

The backend is configured here:
- `backend_gn/src/main/resources/application.properties`

Defaults:
- **DB name**: `gn_platform`
- **DB user**: `root`
- **DB password**: empty

If your MySQL credentials differ, update these properties:
- `spring.datasource.username`
- `spring.datasource.password`

### Run the backend (Windows PowerShell)

From the repo folder `grama-niladhari-platform/backend_gn`:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend should start on `http://localhost:8080`.

### Run the frontend (Windows PowerShell)

From the repo folder `grama-niladhari-platform/frontend`:

```powershell
npm install
npm run dev
```

Frontend should start on `http://localhost:5173`.

### Login / Register

#### Admin login (default)

On backend startup, a default **ADMIN** account is seeded (only if no admin exists yet).

Credentials (from `backend_gn/src/main/resources/application.properties`):
- **Email**: `admin@gn.local`
- **Password**: `Admin@123`

Frontend route:
- `http://localhost:5173/login`

After login, admin pages are under:
- `http://localhost:5173/admin/dashboard`

#### Citizen register + login

Register a new citizen here:
- `http://localhost:5173/register`

Then login here:
- `http://localhost:5173/login`

Citizen pages are under:
- `http://localhost:5173/citizen/requests`
- `http://localhost:5173/citizen/appointments`
- `http://localhost:5173/citizen/messages`

### Backend auth endpoints (for API testing)

- **POST** `http://localhost:8080/api/auth/register`
- **POST** `http://localhost:8080/api/auth/login`

JWT is returned as `token` and the frontend stores it in `localStorage` under key `gn_jwt`.

### CORS note

Backend CORS is currently configured to allow the frontend dev origin:
- `http://localhost:5173`

If you run the frontend from a different origin, update the allowed origin in:
- `backend_gn/src/main/java/com/campus/backend_gn/security/config/SecurityConfig.java`


