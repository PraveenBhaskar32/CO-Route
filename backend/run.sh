#!/bin/bash
# Backend Setup and Run Script (macOS/Linux)

echo "🔧 Setting up CO-Route Backend..."

# Create virtual environment
echo "📦 Creating Python virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "✅ Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📚 Installing dependencies..."
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
fi

# Run the application
echo "🚀 Starting Flask backend on http://localhost:5000..."
python app.py
