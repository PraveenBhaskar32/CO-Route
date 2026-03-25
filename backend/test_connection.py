#!/usr/bin/env python3
"""
Connection Test Script - Verifies backend and frontend connectivity

Run this script to test if the CO-Route backend is running correctly
and can respond to API requests.
"""

import requests
import json
import sys
from datetime import datetime

# ANSI Color codes
GREEN = '\033[92m'
RED = '\033[91m'
YELLOW = '\033[93m'
BLUE = '\033[94m'
RESET = '\033[0m'
BOLD = '\033[1m'

class ConnectionTester:
    def __init__(self, base_url='http://localhost:5000/api'):
        self.base_url = base_url
        self.session = requests.Session()
        self.passed_tests = 0
        self.failed_tests = 0
        self.test_user_token = None

    def print_header(self, text):
        print(f"\n{BOLD}{BLUE}{'='*60}{RESET}")
        print(f"{BOLD}{BLUE}{text}{RESET}")
        print(f"{BOLD}{BLUE}{'='*60}{RESET}\n")

    def print_test(self, name):
        print(f"{YELLOW}▶ Testing: {name}{RESET}")

    def print_success(self, message):
        print(f"{GREEN}✓ {message}{RESET}")
        self.passed_tests += 1

    def print_error(self, message):
        print(f"{RED}✗ {message}{RESET}")
        self.failed_tests += 1

    def print_info(self, message):
        print(f"{BLUE}ℹ {message}{RESET}")

    def test_health_check(self):
        """Test if backend is running"""
        self.print_test("Backend Health Check")
        try:
            response = self.session.get(f'{self.base_url}/health', timeout=5)
            if response.status_code == 200:
                data = response.json()
                self.print_success(f"Backend is running: {data.get('message')}")
                self.print_info(f"Response: {json.dumps(data, indent=2)}")
                return True
            else:
                self.print_error(f"Backend returned status {response.status_code}")
                return False
        except requests.exceptions.ConnectionError:
            self.print_error(f"Cannot connect to backend at {self.base_url}")
            self.print_info("Make sure backend is running: python backend/app.py")
            return False
        except Exception as e:
            self.print_error(f"Unexpected error: {str(e)}")
            return False

    def test_parking_spots(self):
        """Test parking spots endpoint"""
        self.print_test("Get All Parking Spots")
        try:
            response = self.session.get(f'{self.base_url}/parking', timeout=5)
            if response.status_code == 200:
                spots = response.json()
                self.print_success(f"Retrieved {len(spots)} parking spots")
                self.print_info(f"Sample spot: {json.dumps(spots[0], indent=2)}" if spots else "No spots found")
                return True
            else:
                self.print_error(f"Failed to retrieve parking spots: {response.status_code}")
                return False
        except Exception as e:
            self.print_error(f"Error: {str(e)}")
            return False

    def test_parking_search(self):
        """Test parking search endpoint"""
        self.print_test("Search Parking Spots")
        try:
            params = {
                'location': 'Downtown',
                'minPrice': 0,
                'maxPrice': 10,
                'availability': 'true'
            }
            response = self.session.get(
                f'{self.base_url}/parking/search',
                params=params,
                timeout=5
            )
            if response.status_code == 200:
                spots = response.json()
                self.print_success(f"Search returned {len(spots)} spots matching criteria")
                self.print_info(f"Query: {params}")
                return True
            else:
                self.print_error(f"Search failed: {response.status_code}")
                return False
        except Exception as e:
            self.print_error(f"Error: {str(e)}")
            return False

    def test_user_signup(self):
        """Test user signup"""
        self.print_test("User Signup")
        try:
            timestamp = datetime.now().strftime('%Y%m%d%H%M%S%f')
            user_data = {
                'name': f'Test User {timestamp}',
                'email': f'test{timestamp}@co-route.com',
                'password': 'testpassword123'
            }
            response = self.session.post(
                f'{self.base_url}/auth/signup',
                json=user_data,
                timeout=5
            )
            if response.status_code == 201:
                data = response.json()
                user = data.get('user', {})
                self.test_user_token = user.get('token')
                self.print_success(f"User created: {user.get('email')}")
                self.print_info(f"User ID: {user.get('id')}")
                return True
            elif response.status_code == 409:
                self.print_error(f"Email already registered")
                return False
            else:
                self.print_error(f"Signup failed: {response.status_code}")
                self.print_info(f"Response: {response.text}")
                return False
        except Exception as e:
            self.print_error(f"Error: {str(e)}")
            return False

    def test_user_login(self):
        """Test user login"""
        self.print_test("User Login")
        try:
            login_data = {
                'email': 'test@example.com',
                'password': 'password123'
            }
            response = self.session.post(
                f'{self.base_url}/auth/login',
                json=login_data,
                timeout=5
            )
            if response.status_code == 200:
                data = response.json()
                user = data.get('user', {})
                self.test_user_token = user.get('token')
                self.print_success(f"Login successful: {user.get('email')}")
                self.print_info(f"Token received: {self.test_user_token[:20]}...")
                return True
            elif response.status_code == 401:
                self.print_error("Invalid credentials")
                return False
            else:
                self.print_error(f"Login failed: {response.status_code}")
                return False
        except Exception as e:
            self.print_error(f"Error: {str(e)}")
            return False

    def test_cors_headers(self):
        """Test CORS headers"""
        self.print_test("CORS Headers")
        try:
            response = self.session.options(
                f'{self.base_url}/parking',
                timeout=5
            )
            cors_origin = response.headers.get('Access-Control-Allow-Origin')
            cors_methods = response.headers.get('Access-Control-Allow-Methods')
            
            if cors_origin:
                self.print_success(f"CORS enabled")
                self.print_info(f"Allow-Origin: {cors_origin}")
                self.print_info(f"Allow-Methods: {cors_methods}")
                return True
            else:
                self.print_error("CORS headers not found")
                return False
        except Exception as e:
            self.print_error(f"Error: {str(e)}")
            return False

    def run_all_tests(self):
        """Run all tests"""
        self.print_header("CO-Route Backend Connection Test")
        self.print_info(f"Testing API at: {self.base_url}")
        self.print_info(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

        # Run tests in order
        self.test_health_check()
        self.test_cors_headers()
        self.test_parking_spots()
        self.test_parking_search()
        self.test_user_signup()

        # Summary
        self.print_header("Test Summary")
        total_tests = self.passed_tests + self.failed_tests
        print(f"{GREEN}Passed: {self.passed_tests}/{total_tests}{RESET}")
        print(f"{RED}Failed: {self.failed_tests}/{total_tests}{RESET}\n")

        if self.failed_tests == 0:
            print(f"{GREEN}{BOLD}✓ All tests passed! Backend is ready.{RESET}\n")
            print(f"{BOLD}Next steps:{RESET}")
            print(f"1. Start frontend: cd praveen_project && npm run dev")
            print(f"2. Open http://localhost:5173 in your browser")
            print(f"3. Sign up or login to test the application\n")
            return True
        else:
            print(f"{RED}{BOLD}✗ Some tests failed. Check the errors above.{RESET}\n")
            return False

if __name__ == '__main__':
    try:
        tester = ConnectionTester()
        success = tester.run_all_tests()
        sys.exit(0 if success else 1)
    except KeyboardInterrupt:
        print(f"\n{YELLOW}Test interrupted by user{RESET}")
        sys.exit(1)
    except Exception as e:
        print(f"{RED}Fatal error: {str(e)}{RESET}")
        sys.exit(1)
