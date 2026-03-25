@echo off
REM Connection Test Script (Windows)

echo.
echo 🧪 Testing CO-Route Backend Connection...
echo.

cd backend

REM Activate virtual environment if it exists
if exist venv (
    call venv\Scripts\activate.bat
)

REM Run the test script
python test_connection.py

pause
