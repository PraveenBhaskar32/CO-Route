@echo off
REM Backend Setup and Run Script (Windows)

echo.
echo 🔧 Setting up CO-Route Backend...
echo.

REM Create virtual environment
echo 📦 Creating Python virtual environment...
python -m venv venv

REM Activate virtual environment
echo ✅ Activating virtual environment...
call venv\Scripts\activate.bat

REM Install dependencies
echo 📚 Installing dependencies...
pip install -r requirements.txt

REM Create .env file if it doesn't exist
if not exist .env (
    echo 📝 Creating .env file...
    copy .env.example .env
)

REM Run the application
echo.
echo 🚀 Starting Flask backend on http://localhost:5000...
echo.
python app.py

pause
