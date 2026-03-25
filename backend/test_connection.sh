#!/bin/bash
# Connection Test Script (macOS/Linux)

echo ""
echo "🧪 Testing CO-Route Backend Connection..."
echo ""

cd backend

# Activate virtual environment if it exists
if [ -d "venv" ]; then
    source venv/bin/activate
fi

# Run the test script
python3 test_connection.py
