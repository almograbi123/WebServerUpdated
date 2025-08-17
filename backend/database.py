from motor.motor_asyncio import AsyncIOMotorClient
from typing import List, Optional
import os
from datetime import datetime
from models import Property, ContactInquiry
import logging

logger = logging.getLogger(__name__)

class Database:
    def __init__(self):
        self.client = None
        self.db = None

    async def connect(self):
        try:
            mongo_url = os.environ.get('MONGO_URL')
            self.client = AsyncIOMotorClient(mongo_url)
            self.db = self.client[os.environ.get('DB_NAME', 'real_estate')]
            logger.info("Connected to MongoDB")
        except Exception as e:
            logger.error(f"Failed to connect to MongoDB: {e}")
            raise

    async def close(self):
        if self.client:
            self.client.close()

    # Property operations
    async def create_property(self, property_data: Property) -> Property:
        try:
            result = await self.db.properties.insert_one(property_data.dict())
            if result.inserted_id:
                return property_data
            raise Exception("Failed to create property")
        except Exception as e:
            logger.error(f"Error creating property: {e}")
            raise

    async def get_properties(self, skip: int = 0, limit: int = 100) -> List[Property]:
        try:
            cursor = self.db.properties.find().skip(skip).limit(limit).sort("createdAt", -1)
            properties = []
            async for property_doc in cursor:
                # Convert ObjectId to string and handle id field properly
                if '_id' in property_doc:
                    property_doc['id'] = str(property_doc.pop('_id'))
                elif property_doc.get('id') and hasattr(property_doc['id'], '__str__'):
                    property_doc['id'] = str(property_doc['id'])
                properties.append(Property(**property_doc))
            return properties
        except Exception as e:
            logger.error(f"Error getting properties: {e}")
            return []

    async def get_property(self, property_id: str) -> Optional[Property]:
        try:
            # Try to find by id field first, then by _id
            property_doc = await self.db.properties.find_one({"id": property_id})
            if not property_doc:
                # Try to find by _id if ObjectId format
                try:
                    from bson import ObjectId
                    if ObjectId.is_valid(property_id):
                        property_doc = await self.db.properties.find_one({"_id": ObjectId(property_id)})
                except:
                    pass
            
            if property_doc:
                # Convert ObjectId to string and handle id field properly  
                if '_id' in property_doc:
                    property_doc['id'] = str(property_doc.pop('_id'))
                elif property_doc.get('id') and hasattr(property_doc['id'], '__str__'):
                    property_doc['id'] = str(property_doc['id'])
                return Property(**property_doc)
            return None
        except Exception as e:
            logger.error(f"Error getting property {property_id}: {e}")
            return None

    async def update_property(self, property_id: str, update_data: dict) -> Optional[Property]:
        try:
            update_data['updatedAt'] = datetime.utcnow()
            
            # Try to update by id field first, then by _id
            result = await self.db.properties.update_one(
                {"id": property_id},
                {"$set": update_data}
            )
            
            if result.matched_count == 0:
                # Try to update by _id if ObjectId format
                try:
                    from bson import ObjectId
                    if ObjectId.is_valid(property_id):
                        result = await self.db.properties.update_one(
                            {"_id": ObjectId(property_id)},
                            {"$set": update_data}
                        )
                except:
                    pass
            
            if result.modified_count:
                return await self.get_property(property_id)
            return None
        except Exception as e:
            logger.error(f"Error updating property {property_id}: {e}")
            return None

    async def delete_property(self, property_id: str) -> bool:
        try:
            # Try to delete by id field first, then by _id
            result = await self.db.properties.delete_one({"id": property_id})
            
            if result.deleted_count == 0:
                # Try to delete by _id if ObjectId format
                try:
                    from bson import ObjectId
                    if ObjectId.is_valid(property_id):
                        result = await self.db.properties.delete_one({"_id": ObjectId(property_id)})
                except:
                    pass
                    
            return result.deleted_count > 0
        except Exception as e:
            logger.error(f"Error deleting property {property_id}: {e}")
            return False

    async def get_properties_count(self) -> int:
        try:
            return await self.db.properties.count_documents({})
        except Exception as e:
            logger.error(f"Error counting properties: {e}")
            return 0

    # Contact operations
    async def create_contact(self, contact_data: ContactInquiry) -> ContactInquiry:
        try:
            result = await self.db.contacts.insert_one(contact_data.dict())
            if result.inserted_id:
                return contact_data
            raise Exception("Failed to create contact")
        except Exception as e:
            logger.error(f"Error creating contact: {e}")
            raise

    async def get_contacts(self, skip: int = 0, limit: int = 100) -> List[ContactInquiry]:
        try:
            cursor = self.db.contacts.find().skip(skip).limit(limit).sort("createdAt", -1)
            contacts = []
            async for contact_doc in cursor:
                # Convert ObjectId to string and handle id field properly
                if '_id' in contact_doc:
                    contact_doc['id'] = str(contact_doc.pop('_id'))
                elif contact_doc.get('id') and hasattr(contact_doc['id'], '__str__'):
                    contact_doc['id'] = str(contact_doc['id'])
                contacts.append(ContactInquiry(**contact_doc))
            return contacts
        except Exception as e:
            logger.error(f"Error getting contacts: {e}")
            return []

    async def mark_contact_read(self, contact_id: str) -> bool:
        try:
            result = await self.db.contacts.update_one(
                {"id": contact_id},
                {"$set": {"isRead": True}}
            )
            return result.modified_count > 0
        except Exception as e:
            logger.error(f"Error marking contact as read {contact_id}: {e}")
            return False

    async def get_contacts_count(self) -> int:
        try:
            return await self.db.contacts.count_documents({})
        except Exception as e:
            logger.error(f"Error counting contacts: {e}")
            return 0

    # User operations
    async def get_user_by_email(self, email: str):
        return await self.db.users.find_one({"email": email.lower()})

    async def create_user(self, user: dict):
        # expects: email, full_name, role, password (hashed or plain)
        from auth_utils import hash_password
        user_doc = {
            "email": user["email"].lower(),
            "full_name": user.get("full_name"),
            "role": user.get("role","admin"),
            "password": user.get("password"),
            "created_at": datetime.utcnow(),
        }
        # hash if looks unhashed
        if user_doc["password"] and not user_doc["password"].startswith("$2b$"):
            user_doc["password"] = hash_password(user_doc["password"])
        res = await self.db.users.insert_one(user_doc)
        user_doc["id"] = str(res.inserted_id)
        return user_doc

# Global database instance
db = Database()
