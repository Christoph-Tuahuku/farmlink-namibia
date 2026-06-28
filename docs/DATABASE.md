
### `docs/DATABASE.md`
```markdown
# FarmLink Namibia — Database Design

## Core Entities

### User
Stores all platform users with role-based access.

Fields:
- id
- email
- password
- fullName
- phone
- role
- region

### Farm
A farmer-owned property with optional GPS coordinates.

### Livestock
Registered animals linked to NamLITS ear tags.

Fields:
- earTag
- species
- breed
- sex
- birthDate
- weightKg
- status
- farmId

### HealthRecord
Vaccinations, treatments, inspections, deworming.

### MovementPermit
Farmer requests to move livestock between locations.

### MovementLog
Traceability record of actual livestock movement.

### SaleListing
Marketplace listing for direct sale, Meatco, or auction.

### LoanApplication
Agribank loan request and status.

### Notification
User alerts for health, permits, loans, outbreaks, etc.

### OutbreakEvent
Regional disease outbreak records.

## Relationships
- User 1—N Farm
- Farm 1—N Livestock
- Livestock 1—N HealthRecord
- Livestock 1—N MovementLog
- Livestock 1—N SaleListing
- User 1—N Notification
- User 1—N LoanApplication

## Indexing Recommendations
- Livestock.earTag (unique)
- User.email (unique)
- MovementPermit.status
- Notification.userId
- OutbreakEvent.region
