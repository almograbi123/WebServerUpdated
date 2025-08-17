#!/usr/bin/env python3
"""
Backend API Testing for Amit Wolf Real Estate Website
Tests all API endpoints and functionality
"""

import requests
import sys
import json
from datetime import datetime
import time

class RealEstateAPITester:
    def __init__(self, base_url="https://whatsapp-sender-7.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.created_property_id = None
        self.created_contact_id = None

    def log_test(self, name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED {details}")
        else:
            print(f"❌ {name} - FAILED {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}" if not endpoint.startswith('http') else endpoint
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        print(f"   Method: {method}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            print(f"   Status: {response.status_code}")
            
            success = response.status_code == expected_status
            
            try:
                response_data = response.json() if response.content else {}
            except:
                response_data = {"raw_response": response.text}

            if success:
                self.log_test(name, True, f"Status: {response.status_code}")
                return True, response_data
            else:
                self.log_test(name, False, f"Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                return False, response_data

        except requests.exceptions.RequestException as e:
            self.log_test(name, False, f"Request Error: {str(e)}")
            return False, {}
        except Exception as e:
            self.log_test(name, False, f"Error: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test basic API health"""
        success, response = self.run_test(
            "API Health Check",
            "GET",
            "",
            200
        )
        return success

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
            print(f"   Found {len(properties)} properties (total: {total})")
            
            # Check if we have the expected 3 properties
            if len(properties) >= 3:
                print("   ✅ Found expected 3+ properties")
                
                # Check property structure
                for i, prop in enumerate(properties[:3]):
                    print(f"   Property {i+1}:")
                    print(f"     - Title (HE): {prop.get('title', {}).get('he', 'N/A')}")
                    print(f"     - Location (HE): {prop.get('location', {}).get('he', 'N/A')}")
                    print(f"     - Price: {prop.get('price', 'N/A')}")
                    print(f"     - Image: {prop.get('image', 'N/A')[:50]}...")
                    print(f"     - Type: {prop.get('type', 'N/A')}")
                    
                    # Check if images are from Unsplash
                    image_url = prop.get('image', '')
                    if 'unsplash' in image_url.lower():
                        print(f"     ✅ Image from Unsplash")
                    else:
                        print(f"     ⚠️  Image not from Unsplash: {image_url}")
                
                # Store first property ID for detail testing
                if properties:
                    self.created_property_id = properties[0].get('id') or properties[0].get('_id')
                    print(f"   Stored property ID for testing: {self.created_property_id}")
            else:
                print(f"   ⚠️  Expected 3+ properties, found {len(properties)}")
        
        return success

    def test_get_property_details(self):
        """Test getting specific property details"""
        if not self.created_property_id:
            print("   ⚠️  No property ID available for testing")
            return False
            
        success, response = self.run_test(
            "Get Property Details",
            "GET",
            f"properties/{self.created_property_id}",
            200
        )
        
        if success:
            print(f"   Property Title: {response.get('title', {}).get('he', 'N/A')}")
            print(f"   Property Description: {response.get('description', {}).get('he', 'N/A')[:100]}...")
            print(f"   Features: {len(response.get('features', {}).get('he', []))} features")
        
        return success

    def test_create_contact(self):
        """Test contact form submission"""
        contact_data = {
            "name": "בדיקה אוטומטית",
            "email": "test@example.com", 
            "phone": "050-123-4567",
            "message": "זוהי בדיקה אוטומטית של טופס יצירת הקשר"
        }
        
        success, response = self.run_test(
            "Create Contact Inquiry",
            "POST",
            "contact",
            200  # Expecting 200 based on the code
        )
        
        if success:
            self.created_contact_id = response.get('id')
            print(f"   Created contact ID: {self.created_contact_id}")
        
        return success

    def test_admin_login(self):
        """Test admin login functionality"""
        login_data = {
            "username": "amit",
            "password": "wolf2025"
        }
        
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "admin/login",
            200,
            data=login_data
        )
        
        if success:
            self.token = response.get('token')
            print(f"   Login successful, token: {self.token}")
        
        return success

    def test_get_contacts_admin(self):
        """Test getting contacts (admin functionality)"""
        if not self.token:
            print("   ⚠️  No admin token available")
            return False
            
        success, response = self.run_test(
            "Get Contacts (Admin)",
            "GET",
            "contacts",
            200
        )
        
        if success:
            contacts = response.get('contacts', [])
            print(f"   Found {len(contacts)} contact inquiries")
        
        return success

    def test_cloudinary_sign(self):
        """Test Cloudinary signing endpoint"""
        sign_data = {
            "folder": "properties"
        }
        
        success, response = self.run_test(
            "Cloudinary Sign",
            "POST",
            "cloudinary/sign",
            200,
            data=sign_data
        )
        
        if success:
            print(f"   Cloudinary signature generated")
            print(f"   API Key: {response.get('api_key', 'N/A')}")
            print(f"   Cloud: {response.get('cloud', 'N/A')}")
        
        return success

    def run_all_tests(self):
        """Run all backend tests"""
        print("🚀 Starting Backend API Tests for Amit Wolf Real Estate")
        print("=" * 60)
        
        # Basic API tests
        self.test_health_check()
        
        # Property tests
        self.test_get_properties()
        self.test_get_property_details()
        
        # Contact tests  
        self.test_create_contact()
        
        # Admin tests
        self.test_admin_login()
        self.test_get_contacts_admin()
        
        # Additional functionality
        self.test_cloudinary_sign()
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Backend Test Results:")
        print(f"   Tests Run: {self.tests_run}")
        print(f"   Tests Passed: {self.tests_passed}")
        print(f"   Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"   Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All backend tests passed!")
            return 0
        else:
            print("⚠️  Some backend tests failed")
            return 1

def main():
    """Main test runner"""
    tester = RealEstateAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    sys.exit(main())