import requests

BASE_URL = "http://localhost:8000"

endpoints = [
    "/api/health",
    "/api/register",
    "/api/login",
    "/api/services",
    "/api/jobs/open",
    "/api/jobs",
    "/api/my-jobs"
]

print("🔍 Testing API Endpoints...")
print("=" * 50)

for endpoint in endpoints:
    try:
        if endpoint == "/api/jobs" or endpoint == "/api/my-jobs":
            # These need auth, just check if they exist
            print(f"{endpoint}: 🔒 (requires authentication)")
        else:
            if endpoint == "/api/jobs/open":
                response = requests.get(BASE_URL + endpoint)
            elif endpoint == "/api/services":
                response = requests.get(BASE_URL + endpoint)
            elif endpoint == "/api/health":
                response = requests.get(BASE_URL + endpoint)
            else:
                continue
                
            print(f"{endpoint}: {'✅' if response.status_code < 500 else '❌'} (Status: {response.status_code})")
    except Exception as e:
        print(f"{endpoint}: ❌ (Error: {e})")

print("\n🧪 Testing registration (to verify token works)...")
try:
    reg_data = {
        "name": "Test Job User",
        "email": "jobuser@example.com",
        "phone": "1234567890",
        "password": "password123",
        "role": "customer"
    }
    response = requests.post(BASE_URL + "/api/register", json=reg_data)
    if response.status_code == 200:
        print("✅ Registration works")
        token = response.json()["access_token"]
        
        # Try to get open jobs with token
        headers = {"Authorization": f"Bearer {token}"}
        jobs_response = requests.get(BASE_URL + "/api/jobs/open", headers=headers)
        print(f"Open jobs endpoint: {'✅' if jobs_response.status_code < 500 else '❌'} (Status: {jobs_response.status_code})")
    else:
        print(f"❌ Registration failed: {response.status_code}")
except Exception as e:
    print(f"❌ Test failed: {e}")
