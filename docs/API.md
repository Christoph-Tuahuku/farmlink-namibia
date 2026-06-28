# FarmLink Namibia — API Documentation

Base URL: `http://localhost:4000/api`

## Auth
### POST /auth/register
Register a user.

### POST /auth/login
Login and receive JWT.

### GET /auth/me
Get current authenticated user.

## Farmers
### GET /farmers/dashboard
Farmer summary stats.

### GET /farmers/farms
List farmer farms.

### POST /farmers/farms
Create a farm.

## Livestock
### GET /livestock
List livestock.

### POST /livestock
Register livestock.

### GET /livestock/:id
Get one animal with health and movement history.

## Health Records
### GET /health-records/livestock/:livestockId
List health records for an animal.

### POST /health-records
Create a health record.

### GET /health-records/reminders/:farmerId
Get upcoming vaccination/treatment reminders.

## Permits
### POST /permits
Apply for movement permit.

### GET /permits/my
Farmer permit history.

### GET /permits/pending
Veterinary pending permits.

### PATCH /permits/:id/approve
Approve permit.

### PATCH /permits/:id/reject
Reject permit.

## Marketplace
### GET /marketplace/listings
Public active listings.

### POST /marketplace/listings
Create listing.

### GET /marketplace/prices
Market price trends.

## Notifications
### GET /notifications
User notifications.

### POST /notifications
Create notification.

### PATCH /notifications/:id/read
Mark notification as read.

## Veterinary
### GET /veterinary/dashboard
Vet overview.

### POST /veterinary/outbreaks
Create outbreak alert.

### GET /veterinary/compliance/:region
Regional compliance records.

## Meatco
### GET /meatco/available-livestock
Available purchase livestock.

### POST /meatco/collections
Schedule collection.

### POST /meatco/slaughter-updates
Record slaughter and payment update.

## Agribank
### POST /agribank/loans/apply
Submit loan application.

### GET /agribank/loans
Farmer loan history.

### GET /agribank/loans/pending
Pending loan applications.

## NamLITS
### POST /namlits/register-tag
Register ear tag.

### GET /namlits/verify/:earTag
Verify ownership and traceability.

### POST /namlits/movement
Log movement in NamLITS.

## Auth Header
```http
Authorization: Bearer <token>
