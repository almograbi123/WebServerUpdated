import requests
import sys
import json
from datetime import datetime

class AmitWolfRealEstateAPITester:
    def __init__(self, base_url="https://site-deployer-3.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.access_token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.created_property_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
            
        if self.access_token:
            test_headers['Authorization'] = f'Bearer {self.access_token}'

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:200]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:300]}...")

            return success, response.json() if response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test basic API health check"""
        success, response = self.run_test(
            "API Health Check",
            "GET",
            "",
            200
        )
        return success

    def test_admin_login(self):
        """Test admin login with credentials from review request"""
        success, response = self.run_test(
            "Admin Login (JWT Auth)",
            "POST",
            "auth/login",
            200,
            data={"email": "admin@demo.com", "password": "Admin123!"}
        )
        if success and 'access' in response:
            self.access_token = response['access']
            print(f"   ✅ Got access token: {self.access_token[:50]}...")
            return True
        return False

    def test_get_properties(self):
        """Test getting all properties"""
        success, response = self.run_test(
            "Get All Properties",
            "GET",
            "properties",
            200
        )
        if success:
            properties = response.get('properties', [])
            total = response.get('total', 0)
            print(f"   Found {len(properties)} properties, total: {total}")
        return success

    def test_create_property(self):
        """Test creating a new property with bilingual data"""
        property_data = {
            "title": {
                "he": "דירה חדשה לבדיקה",
                "en": "New Test Apartment"
            },
            "price": 1500000,
            "location": {
                "he": "תל אביב",
                "en": "Tel Aviv"
            },
            "bedrooms": 3,
            "bathrooms": 2,
            "sqft": 90,
            "type": "condo",
            "status": "for-sale",
            "description": {
                "he": "דירה יפה ומרווחת במרכז תל אביב",
                "en": "Beautiful and spacious apartment in central Tel Aviv"
            },
            "image": "https://example.com/test-image.jpg"
        }
        
        success, response = self.run_test(
            "Create New Property",
            "POST",
            "properties",
            200,
            data=property_data
        )
        
        if success and 'id' in response:
            self.created_property_id = response['id']
            print(f"   ✅ Created property with ID: {self.created_property_id}")
        return success

    def test_get_single_property(self):
        """Test getting a single property by ID"""
        if not self.created_property_id:
            print("❌ No property ID available for single property test")
            return False
            
        success, response = self.run_test(
            "Get Single Property",
            "GET",
            f"properties/{self.created_property_id}",
            200
        )
        return success

    def test_update_property(self):
        """Test updating a property"""
        if not self.created_property_id:
            print("❌ No property ID available for update test")
            return False
            
        update_data = {
            "price": 1600000,
            "status": "sold"
        }
        
        success, response = self.run_test(
            "Update Property",
            "PUT",
            f"properties/{self.created_property_id}",
            200,
            data=update_data
        )
        return success

    def test_cloudinary_sign(self):
        """Test Cloudinary signing endpoint"""
        success, response = self.run_test(
            "Cloudinary Sign",
            "POST",
            "cloudinary/sign",
            200,
            data={"folder": "properties"}
        )
        
        if success:
            required_fields = ['timestamp', 'signature', 'api_key', 'cloud']
            for field in required_fields:
                if field not in response:
                    print(f"   ❌ Missing required field: {field}")
                    return False
            print(f"   ✅ All required Cloudinary fields present")
        return success

    def test_create_contact(self):
        """Test creating a contact inquiry"""
        contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "050-123-4567",
            "message": "I'm interested in this property",
            "propertyId": self.created_property_id
        }
        
        success, response = self.run_test(
            "Create Contact Inquiry",
            "POST",
            "contact",
            200,
            data=contact_data
        )
        return success

    def test_get_contacts(self):
        """Test getting all contact inquiries (admin only)"""
        success, response = self.run_test(
            "Get All Contacts (Admin)",
            "GET",
            "contacts",
            200
        )
        
        if success:
            contacts = response.get('contacts', [])
            total = response.get('total', 0)
            print(f"   Found {len(contacts)} contacts, total: {total}")
        return success

    def test_delete_property(self):
        """Test deleting a property"""
        if not self.created_property_id:
            print("❌ No property ID available for delete test")
            return False
            
        success, response = self.run_test(
            "Delete Property",
            "DELETE",
            f"properties/{self.created_property_id}",
            200
        )
        return success

def main():
    print("🏠 Starting Amit Wolf Real Estate API Tests")
    print("=" * 50)
    
    # Setup
    tester = AmitWolfRealEstateAPITester()
    
    # Run tests in sequence
    test_sequence = [
        tester.test_health_check,
        tester.test_admin_login,
        tester.test_get_properties,
        tester.test_create_property,
        tester.test_get_single_property,
        tester.test_update_property,
        tester.test_cloudinary_sign,
        tester.test_create_contact,
        tester.test_get_contacts,
        tester.test_delete_property
    ]
    
    for test_func in test_sequence:
        try:
            test_func()
        except Exception as e:
            print(f"❌ Test {test_func.__name__} failed with exception: {e}")
    
    # Print final results
    print("\n" + "=" * 50)
    print(f"📊 Final Results: {tester.tests_passed}/{tester.tests_run} tests passed")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All tests passed! Backend API is working correctly.")
        return 0
    else:
        print("⚠️  Some tests failed. Check the output above for details.")
        return 1

if __name__ == "__main__":
    sys.exit(main())