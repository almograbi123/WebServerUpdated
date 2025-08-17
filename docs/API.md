# API Documentation

## Base URL
- **Local Development**: `http://localhost:8001/api`
- **Production**: `https://your-domain.com/api`

## Authentication

### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "amit@wolf-realestate.com",
  "password": "wolf2025"
}
```

**Response:**
```json
{
  "access": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "role": "admin",
  "email": "amit@wolf-realestate.com"
}
```

### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refresh": "eyJ0eXAiOiJKV1QiLCJhbGc..."
}
```

## Properties

### Get All Properties
```http
GET /api/properties?skip=0&limit=100
```

**Response:**
```json
{
  "properties": [
    {
      "id": "prop_001",
      "title": {
        "he": "דירת 4 חדרים מרווחת בתל אביב",
        "en": "Spacious 4-room apartment in Tel Aviv"
      },
      "description": {
        "he": "דירה מרווחת ויפה במיקום מרכזי",
        "en": "Spacious and beautiful apartment in central location"
      },
      "location": {
        "he": "תל אביב, רחוב דיזנגוף",
        "en": "Tel Aviv, Dizengoff Street"
      },
      "price": 2500000,
      "currency": "ILS",
      "type": "apartment",
      "bedrooms": 4,
      "bathrooms": 2,
      "size": 120,
      "images": ["https://example.com/image1.jpg"],
      "features": ["parking", "elevator", "balcony"],
      "available": true,
      "created_at": "2025-01-17T12:00:00Z",
      "updated_at": "2025-01-17T12:00:00Z"
    }
  ],
  "total": 25
}
```

### Get Property by ID
```http
GET /api/properties/{property_id}
```

### Create Property
```http
POST /api/properties
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "title": {
    "he": "דירת 3 חדרים ברמת גן",
    "en": "3-room apartment in Ramat Gan"
  },
  "description": {
    "he": "דירה חדשה ומעוצבת",
    "en": "New and designed apartment"
  },
  "location": {
    "he": "רמת גן, שכונת הגפן",
    "en": "Ramat Gan, Hagefen neighborhood"
  },
  "price": 1800000,
  "currency": "ILS",
  "type": "apartment",
  "bedrooms": 3,
  "bathrooms": 2,
  "size": 95,
  "images": [],
  "features": ["parking", "elevator"],
  "available": true
}
```

### Update Property
```http
PUT /api/properties/{property_id}
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "price": 1850000,
  "available": false
}
```

### Delete Property
```http
DELETE /api/properties/{property_id}
Authorization: Bearer {access_token}
```

## Contacts

### Submit Contact Form
```http
POST /api/contact
Content-Type: application/json

{
  "name": "יוחנן כהן",
  "email": "yohanan@example.com",
  "phone": "050-1234567",
  "message": "מעוניין לקבל פרטים על דירת 4 חדרים בתל אביב",
  "property_id": "prop_001"
}
```

### Get All Contacts (Admin)
```http
GET /api/contacts?skip=0&limit=100
Authorization: Bearer {access_token}
```

### Mark Contact as Read
```http
PUT /api/contacts/{contact_id}/read
Authorization: Bearer {access_token}
```

## File Upload

### Cloudinary Signature
```http
POST /api/cloudinary/sign
Authorization: Bearer {access_token}
Content-Type: application/json

{
  "folder": "properties"
}
```

**Response:**
```json
{
  "timestamp": 1642434567,
  "signature": "abcd1234...",
  "api_key": "your_api_key",
  "cloud": "your_cloud_name",
  "params": {
    "folder": "properties"
  }
}
```

## Error Responses

### 400 Bad Request
```json
{
  "detail": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "detail": "Missing token"
}
```

### 403 Forbidden
```json
{
  "detail": "Forbidden"
}
```

### 404 Not Found
```json
{
  "detail": "Property not found"
}
```

### 500 Internal Server Error
```json
{
  "detail": "Internal server error"
}
```

## Rate Limiting

- **General API**: 100 requests per minute
- **Authentication**: 10 requests per minute
- **File Upload**: 20 requests per minute

## Data Types

### Property Types
- `apartment` - דירה
- `house` - בית פרטי
- `penthouse` - פנטהאוז
- `studio` - סטודיו
- `condo` - דירה (קונדומיניום)

### Property Features
- `parking` - חניה
- `elevator` - מעלית
- `balcony` - מרפסת
- `garden` - גינה
- `pool` - בריכה
- `security` - אבטחה
- `storage` - מחסן

### Currencies
- `ILS` - ₪ (Israeli Shekel)
- `USD` - $ (US Dollar)
- `EUR` - € (Euro)

## Webhooks (Coming Soon)

### Property Updated
```json
{
  "event": "property.updated",
  "data": {
    "property_id": "prop_001",
    "changes": ["price", "available"]
  },
  "timestamp": "2025-01-17T12:00:00Z"
}
```

### Contact Received
```json
{
  "event": "contact.received",
  "data": {
    "contact_id": "contact_001",
    "property_id": "prop_001",
    "name": "יוחנן כהן"
  },
  "timestamp": "2025-01-17T12:00:00Z"
}
```