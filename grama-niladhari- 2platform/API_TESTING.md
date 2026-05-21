# Dashboard API Testing Guide

## Test the Dashboard Endpoint

### Get Dashboard Data
```bash
# Using curl
curl -X GET http://localhost:8080/api/admin/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json"

# Using PowerShell
Invoke-RestMethod -Uri "http://localhost:8080/api/admin/dashboard" `
  -Method GET `
  -Headers @{"Authorization"="Bearer YOUR_JWT_TOKEN"; "Content-Type"="application/json"}
```

Expected Response:
```json
{
  "totalRequests": 10,
  "pendingRequests": 3,
  "approvedRequests": 5,
  "todaysAppointments": 2,
  "totalHouseholds": 150,
  "totalPopulation": 600,
  "malePopulation": 300,
  "femalePopulation": 300,
  "totalRegisteredVoters": 450,
  "totalChildren": 120,
  "childrenUnderFive": 40,
  "beneficiaryCounts": {
    "Elderly Assistance": 25,
    "Disability Assistance": 10,
    "Public Assistance": 15,
    "Aswesuma Assistance": 30,
    "Other Assistance": 5
  },
  "publicInstitutions": [
    {
      "id": 1,
      "name": "Village Primary School",
      "type": "School",
      "address": "Main Street",
      "contactNumber": "011-2345678",
      "description": "Primary education"
    }
  ]
}
```

## Test Public Institutions API

### 1. Get All Institutions
```bash
curl -X GET http://localhost:8080/api/admin/public-institutions \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 2. Create New Institution
```bash
curl -X POST http://localhost:8080/api/admin/public-institutions \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Village Primary School",
    "type": "School",
    "address": "Main Street, Village Center",
    "contactNumber": "011-2345678",
    "description": "Government primary school providing education for grades 1-5"
  }'
```

### 3. Update Institution
```bash
curl -X PUT http://localhost:8080/api/admin/public-institutions/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Village Primary School (Updated)",
    "type": "School",
    "address": "Main Street, Village Center",
    "contactNumber": "011-2345678",
    "description": "Updated description"
  }'
```

### 4. Delete Institution
```bash
curl -X DELETE http://localhost:8080/api/admin/public-institutions/1 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### 5. Get Institutions by Type
```bash
curl -X GET http://localhost:8080/api/admin/public-institutions/by-type/School \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Sample Data for Testing

### Insert Sample Public Institutions (Direct SQL)
```sql
INSERT INTO public_institution (name, type, address, contact_number, description)
VALUES 
  ('Village Primary School', 'School', 'Main Street', '011-2345678', 'Primary education for grades 1-5'),
  ('Community Health Center', 'Hospital', 'Health Road', '011-8765432', 'Basic health services and clinics'),
  ('Police Post', 'Police Station', 'Station Road', '119', 'Emergency and law enforcement'),
  ('Village Post Office', 'Post Office', 'Main Street', '011-1112222', 'Postal services'),
  ('Buddhist Temple', 'Temple', 'Temple Road', '011-3334444', 'Religious and community activities'),
  ('Community Center', 'Community Center', 'Center Street', '011-5556666', 'Public gatherings and events');
```

### Update Sample Village Members with Gender and Voter Status
```sql
-- Add gender to existing members
UPDATE village_member SET gender = 'Male' WHERE id IN (1, 3, 5, 7, 9);
UPDATE village_member SET gender = 'Female' WHERE id IN (2, 4, 6, 8, 10);

-- Set voter status (age 18+)
UPDATE village_member SET is_registered_voter = TRUE WHERE age >= 18;
UPDATE village_member SET is_registered_voter = FALSE WHERE age < 18 OR age IS NULL;
```

### Add Sample Benefits to Members
```sql
-- Insert sample benefits
INSERT INTO member_benefit (member_id, benefit_name, description)
VALUES 
  (1, 'Elderly Assistance', 'Monthly allowance for elderly citizens'),
  (2, 'Disability Assistance', 'Support for disabled individuals'),
  (3, 'Public Assistance', 'General welfare support'),
  (4, 'Aswesuma Assistance', 'Government welfare program'),
  (5, 'Other Assistance', 'Special assistance program');
```

## PowerShell Testing Functions

```powershell
# Set your base URL and token
$baseUrl = "http://localhost:8080"
$token = "YOUR_JWT_TOKEN"
$headers = @{
    "Authorization" = "Bearer $token"
    "Content-Type" = "application/json"
}

# Get dashboard data
function Get-Dashboard {
    Invoke-RestMethod -Uri "$baseUrl/api/admin/dashboard" -Method GET -Headers $headers
}

# Create institution
function New-Institution {
    param(
        [string]$name,
        [string]$type,
        [string]$address,
        [string]$contact,
        [string]$description
    )
    
    $body = @{
        name = $name
        type = $type
        address = $address
        contactNumber = $contact
        description = $description
    } | ConvertTo-Json
    
    Invoke-RestMethod -Uri "$baseUrl/api/admin/public-institutions" `
        -Method POST -Headers $headers -Body $body
}

# Usage examples:
# Get-Dashboard
# New-Institution -name "Village School" -type "School" -address "Main St" -contact "123456" -description "Primary school"
```

## Frontend Testing

1. **Start Backend:**
   ```bash
   cd backend_gn
   ./mvnw spring-boot:run
   ```

2. **Start Frontend:**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Navigate to:**
   - Dashboard: http://localhost:5173/admin/dashboard
   - Public Institutions Management: http://localhost:5173/admin/public-institutions (you'll need to add this route)

## Troubleshooting

### Issue: Empty statistics
**Solution:** Ensure you have sample data in your database with the new fields populated (gender, isRegisteredVoter).

### Issue: 401 Unauthorized
**Solution:** Make sure you're logged in as an admin user and include the JWT token in your requests.

### Issue: Database errors
**Solution:** Run the database migration to add new columns:
```sql
ALTER TABLE village_member ADD COLUMN gender VARCHAR(10);
ALTER TABLE village_member ADD COLUMN is_registered_voter BOOLEAN DEFAULT FALSE;
```
