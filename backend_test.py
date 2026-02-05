#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Ezefare Platform
Tests all API endpoints for contact forms, demo requests, and waitlist functionality
"""

import requests
import json
import sys
from datetime import datetime
import time

# Backend URL from frontend environment
BACKEND_URL = "https://transit-ezefare.preview.emergentagent.com/api"

class EzefareAPITester:
    def __init__(self):
        self.test_results = []
        self.failed_tests = []
        
    def log_test(self, test_name, success, message, details=None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat(),
            "details": details
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name}")
        print(f"   {message}")
        if details:
            print(f"   Details: {details}")
        print()
        
        if not success:
            self.failed_tests.append(result)
    
    def test_contact_form_submission(self):
        """Test contact form POST endpoint with valid data"""
        print("=== Testing Contact Form Submission ===")
        
        # Test data for corporate transport platform
        contact_data = {
            "name": "Sarah Johnson",
            "email": "sarah.johnson@techcorp.com",
            "phone": "+1-555-0123",
            "company": "TechCorp Solutions",
            "message": "We're interested in corporate transport solutions for our 200+ employees across multiple office locations. Please provide information about your B2B services."
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/contact", json=contact_data, timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "message" in data:
                    self.log_test(
                        "Contact Form POST - Valid Data",
                        True,
                        f"Contact form submitted successfully: {data['message']}"
                    )
                    return True
                else:
                    self.log_test(
                        "Contact Form POST - Valid Data",
                        False,
                        f"Invalid response format: {data}",
                        f"Expected success=True and message field"
                    )
            else:
                self.log_test(
                    "Contact Form POST - Valid Data",
                    False,
                    f"HTTP {response.status_code}: {response.text}",
                    f"Expected 200 status code"
                )
        except Exception as e:
            self.log_test(
                "Contact Form POST - Valid Data",
                False,
                f"Request failed: {str(e)}",
                f"Network or connection error"
            )
            return False
        
        return True
    
    def test_contact_form_retrieval(self):
        """Test contact form GET endpoint"""
        print("=== Testing Contact Form Retrieval ===")
        
        try:
            response = requests.get(f"{BACKEND_URL}/contact", timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test(
                        "Contact Form GET - Retrieve Submissions",
                        True,
                        f"Retrieved {len(data)} contact submissions successfully"
                    )
                    
                    # Check if our test submission is there
                    if data:
                        latest = data[0]  # Should be sorted by created_at desc
                        if "name" in latest and "email" in latest:
                            self.log_test(
                                "Contact Form GET - Data Structure",
                                True,
                                "Contact submissions have correct structure with required fields"
                            )
                        else:
                            self.log_test(
                                "Contact Form GET - Data Structure",
                                False,
                                "Contact submissions missing required fields",
                                f"Sample record: {latest}"
                            )
                else:
                    self.log_test(
                        "Contact Form GET - Retrieve Submissions",
                        False,
                        f"Expected array, got: {type(data)}",
                        f"Response: {data}"
                    )
            else:
                self.log_test(
                    "Contact Form GET - Retrieve Submissions",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Contact Form GET - Retrieve Submissions",
                False,
                f"Request failed: {str(e)}"
            )
    
    def test_demo_booking_submission(self):
        """Test demo booking POST endpoint"""
        print("=== Testing Demo Booking Submission ===")
        
        demo_data = {
            "name": "Michael Chen",
            "email": "michael.chen@globallogistics.com",
            "phone": "+1-555-0456",
            "company": "Global Logistics Inc",
            "employees": "500-1000",
            "message": "We need a comprehensive demo of your corporate transport platform. Our company manages transportation for multiple sites and we're looking for an integrated solution."
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/demo", json=demo_data, timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "message" in data:
                    self.log_test(
                        "Demo Booking POST - Valid Data",
                        True,
                        f"Demo request submitted successfully: {data['message']}"
                    )
                    return True
                else:
                    self.log_test(
                        "Demo Booking POST - Valid Data",
                        False,
                        f"Invalid response format: {data}"
                    )
            else:
                self.log_test(
                    "Demo Booking POST - Valid Data",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Demo Booking POST - Valid Data",
                False,
                f"Request failed: {str(e)}"
            )
            return False
        
        return True
    
    def test_demo_booking_retrieval(self):
        """Test demo booking GET endpoint"""
        print("=== Testing Demo Booking Retrieval ===")
        
        try:
            response = requests.get(f"{BACKEND_URL}/demo", timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test(
                        "Demo Booking GET - Retrieve Requests",
                        True,
                        f"Retrieved {len(data)} demo requests successfully"
                    )
                    
                    if data:
                        latest = data[0]
                        required_fields = ["name", "email", "phone", "company", "employees"]
                        if all(field in latest for field in required_fields):
                            self.log_test(
                                "Demo Booking GET - Data Structure",
                                True,
                                "Demo requests have correct structure with all required fields"
                            )
                        else:
                            missing = [f for f in required_fields if f not in latest]
                            self.log_test(
                                "Demo Booking GET - Data Structure",
                                False,
                                f"Demo requests missing fields: {missing}",
                                f"Sample record: {latest}"
                            )
                else:
                    self.log_test(
                        "Demo Booking GET - Retrieve Requests",
                        False,
                        f"Expected array, got: {type(data)}"
                    )
            else:
                self.log_test(
                    "Demo Booking GET - Retrieve Requests",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Demo Booking GET - Retrieve Requests",
                False,
                f"Request failed: {str(e)}"
            )
    
    def test_waitlist_signup(self):
        """Test waitlist signup POST endpoint"""
        print("=== Testing Waitlist Signup ===")
        
        # Test with new email
        waitlist_data = {
            "email": "jennifer.martinez@innovatetech.com"
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/waitlist", json=waitlist_data, timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "message" in data:
                    self.log_test(
                        "Waitlist POST - New Email",
                        True,
                        f"Waitlist signup successful: {data['message']}"
                    )
                else:
                    self.log_test(
                        "Waitlist POST - New Email",
                        False,
                        f"Invalid response format: {data}"
                    )
            else:
                self.log_test(
                    "Waitlist POST - New Email",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Waitlist POST - New Email",
                False,
                f"Request failed: {str(e)}"
            )
        
        # Test duplicate email handling
        time.sleep(1)  # Brief pause
        try:
            response = requests.post(f"{BACKEND_URL}/waitlist", json=waitlist_data, timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "already" in data.get("message", "").lower():
                    self.log_test(
                        "Waitlist POST - Duplicate Email",
                        True,
                        f"Duplicate email handled correctly: {data['message']}"
                    )
                else:
                    self.log_test(
                        "Waitlist POST - Duplicate Email",
                        False,
                        f"Duplicate email not handled properly: {data}",
                        "Should return friendly message about already being on waitlist"
                    )
            else:
                self.log_test(
                    "Waitlist POST - Duplicate Email",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Waitlist POST - Duplicate Email",
                False,
                f"Request failed: {str(e)}"
            )
    
    def test_waitlist_retrieval(self):
        """Test waitlist GET endpoint"""
        print("=== Testing Waitlist Retrieval ===")
        
        try:
            response = requests.get(f"{BACKEND_URL}/waitlist", timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test(
                        "Waitlist GET - Retrieve Entries",
                        True,
                        f"Retrieved {len(data)} waitlist entries successfully"
                    )
                    
                    if data:
                        latest = data[0]
                        if "email" in latest and "created_at" in latest:
                            self.log_test(
                                "Waitlist GET - Data Structure",
                                True,
                                "Waitlist entries have correct structure"
                            )
                        else:
                            self.log_test(
                                "Waitlist GET - Data Structure",
                                False,
                                "Waitlist entries missing required fields",
                                f"Sample record: {latest}"
                            )
                else:
                    self.log_test(
                        "Waitlist GET - Retrieve Entries",
                        False,
                        f"Expected array, got: {type(data)}"
                    )
            else:
                self.log_test(
                    "Waitlist GET - Retrieve Entries",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Waitlist GET - Retrieve Entries",
                False,
                f"Request failed: {str(e)}"
            )
    
    def test_error_handling(self):
        """Test error handling for invalid data"""
        print("=== Testing Error Handling ===")
        
        # Test invalid email format
        invalid_contact = {
            "name": "Test User",
            "email": "invalid-email",
            "message": "Test message"
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/contact", json=invalid_contact, timeout=30)
            
            if response.status_code == 422:  # FastAPI validation error
                self.log_test(
                    "Error Handling - Invalid Email",
                    True,
                    "Invalid email format properly rejected with 422 status"
                )
            elif response.status_code == 400:
                self.log_test(
                    "Error Handling - Invalid Email",
                    True,
                    "Invalid email format properly rejected with 400 status"
                )
            else:
                self.log_test(
                    "Error Handling - Invalid Email",
                    False,
                    f"Invalid email not properly rejected: HTTP {response.status_code}",
                    f"Response: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Error Handling - Invalid Email",
                False,
                f"Request failed: {str(e)}"
            )
        
        # Test missing required fields
        incomplete_demo = {
            "name": "Test User",
            "email": "test@example.com"
            # Missing required fields: phone, company, employees
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/demo", json=incomplete_demo, timeout=30)
            
            if response.status_code in [400, 422]:
                self.log_test(
                    "Error Handling - Missing Required Fields",
                    True,
                    f"Missing required fields properly rejected with {response.status_code} status"
                )
            else:
                self.log_test(
                    "Error Handling - Missing Required Fields",
                    False,
                    f"Missing fields not properly rejected: HTTP {response.status_code}",
                    f"Response: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Error Handling - Missing Required Fields",
                False,
                f"Request failed: {str(e)}"
            )
    
    def test_vendor_partnership_submission(self):
        """Test vendor partnership POST endpoint with valid data"""
        print("=== Testing Vendor Partnership Submission ===")
        
        # Test data as specified in the review request
        vendor_data = {
            "company_name": "ABC Transport Services",
            "owner_name": "Rajesh Kumar",
            "contact_number": "+91 9876543210",
            "email": "contact@abctransport.com",
            "city": "Hyderabad",
            "office_address": "123 Main Street, Jubilee Hills",
            "fleet_size": "11-25 vehicles",
            "gst_no": "29XXXXX1234X1ZX",
            "vehicle_type": "Multiple Types",
            "operation_details": "We operate premium transport services across South India"
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/vendor-partnership", json=vendor_data, timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if data.get("success") and "message" in data:
                    self.log_test(
                        "Vendor Partnership POST - Valid Data",
                        True,
                        f"Vendor partnership submitted successfully: {data['message']}"
                    )
                    return True
                else:
                    self.log_test(
                        "Vendor Partnership POST - Valid Data",
                        False,
                        f"Invalid response format: {data}",
                        f"Expected success=True and message field"
                    )
            else:
                self.log_test(
                    "Vendor Partnership POST - Valid Data",
                    False,
                    f"HTTP {response.status_code}: {response.text}",
                    f"Expected 200 status code"
                )
        except Exception as e:
            self.log_test(
                "Vendor Partnership POST - Valid Data",
                False,
                f"Request failed: {str(e)}",
                f"Network or connection error"
            )
            return False
        
        return True
    
    def test_vendor_partnership_retrieval(self):
        """Test vendor partnership GET endpoint"""
        print("=== Testing Vendor Partnership Retrieval ===")
        
        try:
            response = requests.get(f"{BACKEND_URL}/vendor-partnership", timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test(
                        "Vendor Partnership GET - Retrieve Applications",
                        True,
                        f"Retrieved {len(data)} vendor partnership applications successfully"
                    )
                    
                    # Check if our test submission is there and has correct structure
                    if data:
                        latest = data[0]  # Should be sorted by created_at desc
                        required_fields = ["company_name", "owner_name", "contact_number", "email", 
                                         "city", "office_address", "fleet_size", "gst_no", 
                                         "vehicle_type", "operation_details"]
                        if all(field in latest for field in required_fields):
                            self.log_test(
                                "Vendor Partnership GET - Data Structure",
                                True,
                                "Vendor partnership applications have correct structure with all required fields"
                            )
                            
                            # Verify specific data from our test submission
                            if (latest.get("company_name") == "ABC Transport Services" and 
                                latest.get("owner_name") == "Rajesh Kumar"):
                                self.log_test(
                                    "Vendor Partnership GET - Data Persistence",
                                    True,
                                    "Test submission data persisted correctly in MongoDB"
                                )
                            else:
                                self.log_test(
                                    "Vendor Partnership GET - Data Persistence",
                                    False,
                                    "Test submission data not found or incorrect",
                                    f"Latest record: {latest}"
                                )
                        else:
                            missing = [f for f in required_fields if f not in latest]
                            self.log_test(
                                "Vendor Partnership GET - Data Structure",
                                False,
                                f"Vendor partnership applications missing fields: {missing}",
                                f"Sample record: {latest}"
                            )
                else:
                    self.log_test(
                        "Vendor Partnership GET - Retrieve Applications",
                        False,
                        f"Expected array, got: {type(data)}",
                        f"Response: {data}"
                    )
            else:
                self.log_test(
                    "Vendor Partnership GET - Retrieve Applications",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Vendor Partnership GET - Retrieve Applications",
                False,
                f"Request failed: {str(e)}"
            )
    
    def test_vendor_partnership_error_handling(self):
        """Test vendor partnership error handling"""
        print("=== Testing Vendor Partnership Error Handling ===")
        
        # Test invalid email format
        invalid_vendor_data = {
            "company_name": "Test Company",
            "owner_name": "Test Owner",
            "contact_number": "+91 9876543210",
            "email": "invalid-email-format",  # Invalid email
            "city": "Test City",
            "office_address": "Test Address",
            "fleet_size": "1-10 vehicles",
            "gst_no": "29XXXXX1234X1ZX",
            "vehicle_type": "Cars",
            "operation_details": "Test operations"
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/vendor-partnership", json=invalid_vendor_data, timeout=30)
            
            if response.status_code == 422:  # FastAPI validation error
                self.log_test(
                    "Vendor Partnership Error - Invalid Email",
                    True,
                    "Invalid email format properly rejected with 422 status"
                )
            elif response.status_code == 400:
                self.log_test(
                    "Vendor Partnership Error - Invalid Email",
                    True,
                    "Invalid email format properly rejected with 400 status"
                )
            else:
                self.log_test(
                    "Vendor Partnership Error - Invalid Email",
                    False,
                    f"Invalid email not properly rejected: HTTP {response.status_code}",
                    f"Response: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Vendor Partnership Error - Invalid Email",
                False,
                f"Request failed: {str(e)}"
            )
        
        # Test missing required fields
        incomplete_vendor_data = {
            "company_name": "Test Company",
            "owner_name": "Test Owner",
            "email": "test@example.com"
            # Missing required fields: contact_number, city, office_address, etc.
        }
        
        try:
            response = requests.post(f"{BACKEND_URL}/vendor-partnership", json=incomplete_vendor_data, timeout=30)
            
            if response.status_code in [400, 422]:
                self.log_test(
                    "Vendor Partnership Error - Missing Required Fields",
                    True,
                    f"Missing required fields properly rejected with {response.status_code} status"
                )
            else:
                self.log_test(
                    "Vendor Partnership Error - Missing Required Fields",
                    False,
                    f"Missing fields not properly rejected: HTTP {response.status_code}",
                    f"Response: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "Vendor Partnership Error - Missing Required Fields",
                False,
                f"Request failed: {str(e)}"
            )

    def test_api_root(self):
        """Test API root endpoint"""
        print("=== Testing API Root Endpoint ===")
        
        try:
            response = requests.get(f"{BACKEND_URL}/", timeout=30)
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Ezefare" in data["message"]:
                    self.log_test(
                        "API Root - Health Check",
                        True,
                        f"API root accessible: {data['message']}"
                    )
                else:
                    self.log_test(
                        "API Root - Health Check",
                        False,
                        f"Unexpected root response: {data}"
                    )
            else:
                self.log_test(
                    "API Root - Health Check",
                    False,
                    f"HTTP {response.status_code}: {response.text}"
                )
        except Exception as e:
            self.log_test(
                "API Root - Health Check",
                False,
                f"Request failed: {str(e)}"
            )
    
    def run_all_tests(self):
        """Run all API tests"""
        print(f"Starting Ezefare Backend API Tests")
        print(f"Backend URL: {BACKEND_URL}")
        print("=" * 60)
        
        # Test API availability first
        self.test_api_root()
        
        # Test all endpoints
        self.test_contact_form_submission()
        self.test_contact_form_retrieval()
        
        self.test_demo_booking_submission()
        self.test_demo_booking_retrieval()
        
        self.test_waitlist_signup()
        self.test_waitlist_retrieval()
        
        # Test new vendor partnership endpoints
        self.test_vendor_partnership_submission()
        self.test_vendor_partnership_retrieval()
        self.test_vendor_partnership_error_handling()
        
        self.test_error_handling()
        
        # Print summary
        print("=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        
        total_tests = len(self.test_results)
        passed_tests = len([t for t in self.test_results if t["success"]])
        failed_tests = len(self.failed_tests)
        
        print(f"Total Tests: {total_tests}")
        print(f"Passed: {passed_tests}")
        print(f"Failed: {failed_tests}")
        print(f"Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if self.failed_tests:
            print("\nFAILED TESTS:")
            for test in self.failed_tests:
                print(f"❌ {test['test']}: {test['message']}")
                if test['details']:
                    print(f"   Details: {test['details']}")
        
        return failed_tests == 0

if __name__ == "__main__":
    tester = EzefareAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("\n🎉 All tests passed!")
        sys.exit(0)
    else:
        print(f"\n💥 {len(tester.failed_tests)} test(s) failed!")
        sys.exit(1)