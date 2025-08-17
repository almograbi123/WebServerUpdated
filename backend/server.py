from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from pathlib import Path
import os
import logging
from datetime import datetime
from typing import List, Optional

# Import our models and database
from models import (
    Property, PropertyCreate, PropertyUpdate, 
    ContactInquiry, ContactCreate, 
    MessageResponse, PropertyListResponse, ContactListResponse,
    AdminLogin, AdminResponse
)
from database import db

# Setup
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

app = FastAPI(title="Amit Wolf Real Estate API")
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Startup and shutdown events
@app.on_event("startup")
async def startup_db():
    await db.connect()
    logger.info("Database connected successfully")

@app.on_event("shutdown")
async def shutdown_db():
    await db.close()
    logger.info("Database connection closed")

# Basic health check
@api_router.get("/")
async def root():
    return {"message": "Amit Wolf Real Estate API", "status": "running"}

# Properties endpoints
@api_router.get("/properties", response_model=PropertyListResponse)
async def get_properties(skip: int = 0, limit: int = 100):
    """Get all properties with pagination"""
    try:
        properties = await db.get_properties(skip=skip, limit=limit)
        total = await db.get_properties_count()
        return PropertyListResponse(properties=properties, total=total)
    except Exception as e:
        logger.error(f"Error getting properties: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve properties")

@api_router.post("/properties", response_model=Property)
async def create_property(property_data: PropertyCreate):
    """Create a new property"""
    try:
        new_property = Property(**property_data.dict())
        created_property = await db.create_property(new_property)
        logger.info(f"Created new property: {created_property.title.he}")
        return created_property
    except Exception as e:
        logger.error(f"Error creating property: {e}")
        raise HTTPException(status_code=500, detail="Failed to create property")

@api_router.get("/properties/{property_id}", response_model=Property)
async def get_property(property_id: str):
    """Get a specific property by ID"""
    try:
        property_data = await db.get_property(property_id)
        if not property_data:
            raise HTTPException(status_code=404, detail="Property not found")
        return property_data
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error getting property {property_id}: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve property")

@api_router.put("/properties/{property_id}", response_model=Property)
async def update_property(property_id: str, property_data: PropertyUpdate):
    """Update a property"""
    try:
        # Only update fields that are provided
        update_dict = {k: v for k, v in property_data.dict().items() if v is not None}
        if not update_dict:
            raise HTTPException(status_code=400, detail="No data provided for update")
        
        updated_property = await db.update_property(property_id, update_dict)
        if not updated_property:
            raise HTTPException(status_code=404, detail="Property not found")
        
        logger.info(f"Updated property: {property_id}")
        return updated_property
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating property {property_id}: {e}")
        raise HTTPException(status_code=500, detail="Failed to update property")

@api_router.delete("/properties/{property_id}", response_model=MessageResponse)
async def delete_property(property_id: str):
    """Delete a property"""
    try:
        deleted = await db.delete_property(property_id)
        if not deleted:
            raise HTTPException(status_code=404, detail="Property not found")
        
        logger.info(f"Deleted property: {property_id}")
        return MessageResponse(message="Property deleted successfully")
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting property {property_id}: {e}")
        raise HTTPException(status_code=500, detail="Failed to delete property")

# Contact endpoints
@api_router.post("/contact", response_model=ContactInquiry)
async def create_contact(contact_data: ContactCreate):
    """Create a new contact inquiry"""
    try:
        new_contact = ContactInquiry(**contact_data.dict())
        created_contact = await db.create_contact(new_contact)
        logger.info(f"New contact inquiry from: {created_contact.name} ({created_contact.email})")
        return created_contact
    except Exception as e:
        logger.error(f"Error creating contact: {e}")
        raise HTTPException(status_code=500, detail="Failed to submit contact form")

@api_router.get("/contacts", response_model=ContactListResponse)
async def get_contacts(skip: int = 0, limit: int = 100):
    """Get all contact inquiries (admin only)"""
    try:
        contacts = await db.get_contacts(skip=skip, limit=limit)
        total = await db.get_contacts_count()
        return ContactListResponse(contacts=contacts, total=total)
    except Exception as e:
        logger.error(f"Error getting contacts: {e}")
        raise HTTPException(status_code=500, detail="Failed to retrieve contacts")

@api_router.put("/contacts/{contact_id}/read", response_model=MessageResponse)
async def mark_contact_read(contact_id: str):
    """Mark a contact inquiry as read"""
    try:
        marked = await db.mark_contact_read(contact_id)
        if not marked:
            raise HTTPException(status_code=404, detail="Contact not found")
        
        return MessageResponse(message="Contact marked as read")
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error marking contact as read {contact_id}: {e}")
        raise HTTPException(status_code=500, detail="Failed to mark contact as read")

# Simple admin authentication (basic for now)
ADMIN_USERNAME = "amit"
ADMIN_PASSWORD = "wolf2025"

@api_router.post("/admin/login", response_model=AdminResponse)
async def admin_login(login_data: AdminLogin):
    """Simple admin login"""
    if login_data.username == ADMIN_USERNAME and login_data.password == ADMIN_PASSWORD:
        return AdminResponse(
            message="Login successful", 
            token="simple_token_amit_wolf",
            success=True
        )
    raise HTTPException(status_code=401, detail="Invalid credentials")

# === Auth and Admin additions ===
from fastapi import Header, Depends
from auth_utils import issue_tokens, verify_password, verify_token
from models import UserCreate, User
from bson import ObjectId

def get_current_user(authorization: str = Header(None)):
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Missing token")
    token = authorization.split()[1]
    data = verify_token(token)
    if not data:
        raise HTTPException(status_code=401, detail="Invalid token")
    return data

def require_role(*roles):
    def _dep(user=Depends(get_current_user)):
        if user.get("role") not in roles:
            raise HTTPException(status_code=403, detail="Forbidden")
        return user
    return _dep

@api_router.post("/auth/login")
async def login(payload: dict):
    email = (payload.get("email") or "").lower()
    password = payload.get("password") or ""
    user = await db.get_user_by_email(email)
    if not user or not verify_password(password, user.get("password","")):
        raise HTTPException(status_code=401, detail="Wrong email or password")
    access, refresh = issue_tokens(str(user["_id"]), user.get("role","admin"))
    return {"access": access, "refresh": refresh, "role": user.get("role","admin"), "email": user.get("email")}

@api_router.post("/auth/refresh")
async def refresh(payload: dict):
    token = payload.get("refresh")
    data = verify_token(token) if token else None
    if not data or data.get("typ") != "refresh":
        raise HTTPException(status_code=401, detail="Invalid refresh")
    uid = data["sub"]
    role = data.get("role","admin")
    access, refresh_token = issue_tokens(uid, role)
    return {"access": access, "refresh": refresh_token}

@api_router.post("/users", response_model=User)
async def create_user_api(user: UserCreate, _: dict = Depends(require_role("admin"))):
    exists = await db.get_user_by_email(user.email)
    if exists:
        raise HTTPException(status_code=400, detail="Email already exists")
    created = await db.create_user(user.dict())
    return {"id": created["id"], "email": created["email"], "full_name": created.get("full_name"), "role": created.get("role","admin"), "created_at": created.get("created_at")}

import hashlib, time as _time

@api_router.post("/cloudinary/sign")
async def sign_cloudinary(payload: dict):
    """
    Returns signature and timestamp for signed Cloudinary uploads.
    Expects env: CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET, CLOUDINARY_CLOUD
    Optional payload: {"folder": "properties"}
    """
    api_key = os.getenv("CLOUDINARY_API_KEY")
    api_secret = os.getenv("CLOUDINARY_API_SECRET")
    cloud = os.getenv("CLOUDINARY_CLOUD")
    if not api_key or not api_secret or not cloud:
        raise HTTPException(status_code=500, detail="Cloudinary env not set")
    timestamp = int(_time.time())
    params = {}
    folder = payload.get("folder")
    if folder:
        params["folder"] = folder
    # Build signature string per Cloudinary rules: sorted params + timestamp
    parts = [f"{k}={params[k]}" for k in sorted(params.keys())]
    parts.append(f"timestamp={timestamp}")
    to_sign = "&".join(parts) + api_secret
    signature = hashlib.sha1(to_sign.encode("utf-8")).hexdigest()
    return {"timestamp": timestamp, "signature": signature, "api_key": api_key, "cloud": cloud, "params": params}

# Include the router - MOVED TO END
app.include_router(api_router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)
