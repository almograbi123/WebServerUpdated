// MongoDB initialization script
db = db.getSiblingDB('real_estate_db');

// Create collections
db.createCollection('properties');
db.createCollection('contacts');
db.createCollection('users');

// Create indexes for better performance
db.properties.createIndex({ "location.he": "text", "title.he": "text" });
db.properties.createIndex({ "type": 1 });
db.properties.createIndex({ "price": 1 });
db.properties.createIndex({ "bedrooms": 1 });
db.properties.createIndex({ "bathrooms": 1 });

db.contacts.createIndex({ "email": 1 });
db.contacts.createIndex({ "created_at": -1 });

db.users.createIndex({ "email": 1 }, { unique: true });

// Insert sample data if collections are empty
if (db.properties.countDocuments() === 0) {
  db.properties.insertMany([
    {
      "_id": "prop_001",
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
      "images": ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"],
      "features": ["parking", "elevator", "balcony"],
      "available": true,
      "created_at": new Date(),
      "updated_at": new Date()
    },
    {
      "_id": "prop_002",
      "title": {
        "he": "בית פרטי בהרצליה",
        "en": "Private house in Herzliya"
      },
      "description": {
        "he": "בית פרטי יפה עם גינה",
        "en": "Beautiful private house with garden"
      },
      "location": {
        "he": "הרצליה פיתוח",
        "en": "Herzliya Pituach"
      },
      "price": 4200000,
      "currency": "ILS",
      "type": "house",
      "bedrooms": 5,
      "bathrooms": 3,
      "size": 200,
      "images": ["https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2075&q=80"],
      "features": ["garden", "parking", "pool"],
      "available": true,
      "created_at": new Date(),
      "updated_at": new Date()
    }
  ]);
}

// Create admin user if users collection is empty
if (db.users.countDocuments() === 0) {
  db.users.insertOne({
    "_id": "user_admin",
    "email": "amit@wolf-realestate.com",
    "password": "$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj5gfJu.Nq4a", // "wolf2025" hashed
    "full_name": "Amit Wolf",
    "role": "admin",
    "created_at": new Date()
  });
}

print("Database initialized successfully with sample data");