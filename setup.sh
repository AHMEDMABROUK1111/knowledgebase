#!/bin/bash
set -e

echo ""
echo "╔══════════════════════════════════════╗"
echo "║   Arcana — Knowledge Base Setup      ║"
echo "╚══════════════════════════════════════╝"
echo ""

# ── Backend ────────────────────────────────
echo "▶ Setting up Django backend..."
cd backend

python3 -m venv venv
source venv/bin/activate

pip install django djangorestframework django-cors-headers --quiet

python manage.py makemigrations content
python manage.py migrate

# Create superuser non-interactively
echo "from django.contrib.auth import get_user_model; U = get_user_model(); U.objects.filter(username='admin').exists() or U.objects.create_superuser('admin','admin@example.com','admin123')" | python manage.py shell

# Load sample data
python manage.py shell << 'PYEOF'
from content.models import Tag, Notebook, Book, Article

# Tags
tags = {
    'python': Tag.objects.get_or_create(name='Python', defaults={'color': '#3fb950'})[0],
    'ml': Tag.objects.get_or_create(name='Machine Learning', defaults={'color': '#bc8cff'})[0],
    'data': Tag.objects.get_or_create(name='Data Science', defaults={'color': '#58a6ff'})[0],
    'reading': Tag.objects.get_or_create(name='Reading', defaults={'color': '#c9a84c'})[0],
    'career': Tag.objects.get_or_create(name='Career', defaults={'color': '#ffa657'})[0],
}

# Notebooks
nb1, _ = Notebook.objects.get_or_create(
    title='Python Study Notes',
    defaults={
        'summary': 'Notes from my Python self-study curriculum',
        'content': '# Python Fundamentals\n\n## Variables & Data Types\n\nPython supports dynamic typing, meaning you don\'t declare variable types explicitly.\n\n```python\nname = "Ahmed"\nage = 30\npi = 3.14159\nactive = True\n```\n\n## Control Flow\n\n```python\nif age >= 18:\n    print("Adult")\nelif age >= 13:\n    print("Teenager")\nelse:\n    print("Child")\n```\n\n## Functions\n\n```python\ndef greet(name: str, greeting: str = "Hello") -> str:\n    return f"{greeting}, {name}!"\n```\n\n> Key insight: Python\'s readability makes it the perfect language for data science work.',
        'is_pinned': True,
    }
)
nb1.tags.set([tags['python'], tags['data']])

nb2, _ = Notebook.objects.get_or_create(
    title='Data Science Roadmap — 20 Weeks',
    defaults={
        'summary': 'Structured plan covering Python, SQL, ML, and Azure certifications',
        'content': '# 20-Week Data Science Roadmap\n\n## Phase 1: Foundations (Weeks 1–6)\n- Python fundamentals\n- SQL essentials\n- Statistics basics\n\n## Phase 2: Core ML (Weeks 7–12)\n- scikit-learn\n- Feature engineering\n- Model evaluation\n\n## Phase 3: Portfolio (Weeks 13–17)\n- Customer churn classifier (Streamlit)\n- Regression/NLP project\n\n## Phase 4: Certifications (Weeks 18–20)\n- AZ-900 Azure Fundamentals\n- DP-100 Azure Data Scientist',
        'is_pinned': True,
    }
)
nb2.tags.set([tags['data'], tags['career'], tags['ml']])

# Books
book1, _ = Book.objects.get_or_create(
    title='Python for Data Analysis',
    defaults={
        'author': 'Wes McKinney',
        'status': 'reading',
        'rating': 5,
        'summary': 'The definitive guide to pandas and data analysis with Python.',
        'notes': '## Key Takeaways\n\n- DataFrame operations are vectorized — avoid loops\n- `groupby` is one of the most powerful tools\n- Always profile data before cleaning\n\n## Chapter Notes\n\n### Chapter 5 — Getting Started with pandas\n\nThe `read_csv` function handles most ingestion needs. Always check dtypes after loading.',
    }
)
book1.tags.set([tags['python'], tags['data']])

book2, _ = Book.objects.get_or_create(
    title='Hands-On Machine Learning',
    defaults={
        'author': 'Aurélien Géron',
        'status': 'want_to_read',
        'summary': 'Practical ML with Scikit-Learn, Keras, and TensorFlow.',
    }
)
book2.tags.set([tags['ml']])

# Articles
art1, _ = Article.objects.get_or_create(
    title='The State of Data Science Jobs in 2025',
    defaults={
        'author': 'Towards Data Science',
        'publication': 'Medium',
        'source_url': 'https://towardsdatascience.com',
        'summary': 'An analysis of the data science job market with insights on remote roles, required skills, and salary trends.',
        'notes': '## Key Points\n\n- Remote data roles up 34% YoY\n- SQL remains the #1 required skill\n- Python proficiency expected as baseline\n- Azure/AWS certifications increasingly valued\n\n> Most in-demand: ML engineers and analytics engineers',
        'is_read': True,
    }
)
art1.tags.set([tags['career'], tags['data']])

print("✓ Sample data loaded")
PYEOF

echo "✓ Backend ready"
echo ""

# ── Frontend ───────────────────────────────
echo "▶ Installing Next.js frontend dependencies..."
cd ../frontend

if command -v npm &> /dev/null; then
    npm install --legacy-peer-deps
    echo "✓ Frontend dependencies installed"
else
    echo "⚠ npm not found — install Node.js 18+ and run: cd frontend && npm install"
fi

cd ..

echo ""
echo "╔══════════════════════════════════════╗"
echo "║   ✓ Setup Complete!                  ║"
echo "╠══════════════════════════════════════╣"
echo "║                                      ║"
echo "║  Start backend:                      ║"
echo "║    cd backend                        ║"
echo "║    source venv/bin/activate          ║"
echo "║    python manage.py runserver        ║"
echo "║                                      ║"
echo "║  Start frontend (new terminal):      ║"
echo "║    cd frontend                       ║"
echo "║    npm run dev                       ║"
echo "║                                      ║"
echo "║  Open: http://localhost:3000         ║"
echo "║  Admin: http://localhost:8000/admin  ║"
echo "║  Login: admin / admin123             ║"
echo "║                                      ║"
echo "╚══════════════════════════════════════╝"
