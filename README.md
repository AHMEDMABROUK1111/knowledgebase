# Arcana — Personal Knowledge Base

A personal content management system for notebooks, books, and articles. Built with Django + Next.js, styled as a refined editorial dark interface.

---

## Stack

| Layer | Technology |
|-------|-----------|
| Backend | Django 4.x + Django REST Framework |
| Frontend | Next.js 14 (App Router) |
| Database | SQLite (zero-config) |
| Styling | Tailwind CSS + Google Fonts |

---

## Quick Start

```bash
# Clone / unzip the project, then:
chmod +x setup.sh
./setup.sh
```

This will:
1. Create a Python virtual environment
2. Install Django dependencies
3. Run migrations (creates `db.sqlite3`)
4. Create admin user (`admin` / `admin123`)
5. Load sample data (notebooks, books, articles, tags)
6. Install Node.js frontend dependencies

Then start both servers:

**Terminal 1 — Backend:**
```bash
cd backend
source venv/bin/activate
python manage.py runserver
# → http://localhost:8000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# → http://localhost:3000
```

---

## Project Structure

```
knowledgebase/
├── backend/
│   ├── core/                  # Django project
│   │   ├── settings.py        # Config, CORS, DRF
│   │   └── urls.py            # Root URL routing
│   ├── content/               # Main Django app
│   │   ├── models.py          # Notebook, Book, Article, Tag
│   │   ├── serializers.py     # DRF serializers
│   │   ├── views.py           # ViewSets + stats/search endpoints
│   │   ├── urls.py            # API routing via DRF router
│   │   └── admin.py           # Admin panel config
│   ├── db.sqlite3             # Auto-created on first migration
│   └── manage.py
├── frontend/
│   └── src/
│       ├── app/               # Next.js App Router pages
│       │   ├── page.js                    # Dashboard
│       │   ├── notebooks/                 # List, detail, new, edit
│       │   ├── books/                     # List, detail, new, edit
│       │   ├── articles/                  # List, detail, new, edit
│       │   └── tags/                      # Tag management
│       ├── components/
│       │   ├── Sidebar.js         # Navigation sidebar
│       │   ├── ContentList.js     # Shared list/grid view
│       │   └── ContentForm.js     # Shared create/edit form
│       ├── styles/globals.css     # Tailwind + custom theme
│       └── utils/api.js           # Axios API client
└── setup.sh
```

---

## API Endpoints

| Endpoint | Methods | Description |
|----------|---------|-------------|
| `/api/notebooks/` | GET, POST | List / create notebooks |
| `/api/notebooks/:id/` | GET, PUT, DELETE | Detail / update / delete |
| `/api/notebooks/:id/toggle_pin/` | PATCH | Toggle pinned state |
| `/api/books/` | GET, POST | List / create books |
| `/api/books/:id/` | GET, PUT, DELETE | Detail / update / delete |
| `/api/books/:id/toggle_pin/` | PATCH | Toggle pinned state |
| `/api/articles/` | GET, POST | List / create articles |
| `/api/articles/:id/` | GET, PUT, DELETE | Detail / update / delete |
| `/api/articles/:id/toggle_read/` | PATCH | Toggle read state |
| `/api/articles/:id/toggle_pin/` | PATCH | Toggle pinned state |
| `/api/tags/` | GET, POST | List / create tags |
| `/api/tags/:id/` | DELETE | Delete tag |
| `/api/stats/` | GET | Dashboard counts + recent items |
| `/api/search/?q=` | GET | Global search across all content |

**Query params for list endpoints:**
- `?search=` — full-text search
- `?tag=` — filter by tag name
- `?status=` — filter books by status (`want_to_read`, `reading`, `completed`, `abandoned`)
- `?is_read=true/false` — filter articles by read status
- `?pinned=true` — only pinned items
- `?ordering=` — sort by field (e.g. `-updated`, `title`)

---

## Features

- **Dashboard** — stat cards + recent activity across all content types
- **List view** — grid/list toggle, search, tag filter, status filter
- **Detail view** — Markdown rendering, tag display, pin/read toggles
- **Create/Edit forms** — shared form component with tag selector, toggle controls
- **Tags** — create with color pickers, assign to any content type
- **Admin panel** — `/admin` with full CRUD, search, and filters
- **Pinning** — pin important items to surface them
- **Markdown** — full Markdown support in notebook content and book/article notes
- **Animations** — staggered fade-in entrance, hover lift on cards

---

## Customization

**Change the database:**
In `backend/core/settings.py`, swap the `DATABASES` block for PostgreSQL or MySQL.

**Add authentication:**
Install `djangorestframework-simplejwt`, add to `INSTALLED_APPS`, and add auth endpoints. Protect views with `permission_classes = [IsAuthenticated]`.

**Environment variables:**
Create `frontend/.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

---

## Admin Access

URL: `http://localhost:8000/admin`  
Username: `admin`  
Password: `admin123`

Change this immediately for any non-local deployment.
