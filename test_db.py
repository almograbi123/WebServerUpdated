import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient

async def test_db():
    mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
    client = AsyncIOMotorClient(mongo_url)
    db_name = os.environ.get('DB_NAME', 'test_database')
    db = client[db_name]
    print(f"Using database: {db_name}")
    
    count = await db.properties.count_documents({})
    print(f"Properties count: {count}")
    
    if count > 0:
        properties = await db.properties.find().to_list(length=5)
        for prop in properties:
            print(f"Property: {prop.get('title', {}).get('he', 'Unknown')}")
    
    client.close()

if __name__ == "__main__":
    asyncio.run(test_db())