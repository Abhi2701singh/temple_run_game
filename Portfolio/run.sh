#!/usr/bin/env bash
# Quickstart launcher for Abhinav Singh's Portfolio
set -e

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

if [ ! -d "venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv venv
    source venv/bin/activate
    pip install --upgrade pip
    pip install -r requirements.txt
else
    source venv/bin/activate
fi

echo "Running migrations..."
python manage.py migrate

echo "Seeding initial portfolio data..."
python manage.py seed_portfolio

echo ""
echo "======================================================="
echo "🚀 Abhinav Singh Portfolio is running!"
echo "🌐 Website URL: http://127.0.0.1:8000/"
echo "⚙️  Admin Portal: http://127.0.0.1:8000/admin/"
echo "👤 Admin Credentials: username='admin' | password='admin123'"
echo "======================================================="
echo ""

python manage.py runserver 0.0.0.0:8000
