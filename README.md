
# 📊 CustomerIQ – B2B Analytics & Management Platform

CustomerIQ is a **B2B analytics and management dashboard** built using  
**React (Frontend)** and **Django + Django REST Framework (Backend)** with **MySQL**.

It provides:
- Role-based dashboards (Admin, Buyer, Seller, Finance)
- KPI cards and charts
- Full CRUD operations for Admin, Buyer, Seller, and Finance
- Clean separation between Analytics APIs and CRUD APIs

---

## 🚀 Tech Stack

### Frontend
- React.js
- Axios
- Chart components (Bar / Line)
- Custom CSS dashboard UI

### Backend
- Python 3.11
- Django 5.x
- Django REST Framework
- MySQL
- django-cors-headers

---

## 📁 Project Structure (ZIP-Ready)

```

CustomerIQ/
│
├── README.md
│
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   │
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── asgi.py
│   │   └── wsgi.py
│   │
│   └── api/
│       ├── models.py
│       ├── serializers.py
│       ├── urls.py
│       ├── admin.py
│       └── views/
│           ├── views.py        # Dashboard (Analytics) APIs
│           ├── finance.py      # Finance CRUD
│           ├── admin.py        # Admin CRUD
│           ├── buyer.py        # Buyer CRUD
│           └── seller.py       # Seller CRUD
│
└── frontend/
└── src/
├── pages/
├── components/
├── charts/
├── api/
└── styles/

```

---

## 🧠 Core Concepts

### 1️⃣ Dashboard APIs (READ-ONLY)
Used for charts and KPIs.  
These endpoints **do NOT support create/update/delete**.

```

GET /api/dashboard/admin/
GET /api/dashboard/buyer/
GET /api/dashboard/seller/
GET /api/dashboard/finance/

```

---

### 2️⃣ CRUD APIs (Transactional)
Used for row-level create, update, delete operations.

#### Finance
```

GET    /api/finance/
POST   /api/finance/create/
GET    /api/finance/<id>/
PATCH  /api/finance/<id>/update/
DELETE /api/finance/<id>/delete/

```

#### Admin
```

GET    /api/admin/
POST   /api/admin/create/
GET    /api/admin/<id>/
PATCH  /api/admin/<id>/update/
DELETE /api/admin/<id>/delete/

```

#### Buyer
```

GET    /api/buyer/
POST   /api/buyer/create/
GET    /api/buyer/<id>/
PATCH  /api/buyer/<id>/update/
DELETE /api/buyer/<id>/delete/

```

#### Seller
```

GET    /api/seller/
POST   /api/seller/create/
GET    /api/seller/<id>/
PATCH  /api/seller/<id>/update/
DELETE /api/seller/<id>/delete/

````

---

## 🗄️ Database Schema (MySQL)

All tables share a common structure:

| Column | Type |
|------|-----|
| id | bigint (PK) |
| kpi_key | varchar(50) |
| kpi_value | int |
| bar_label | varchar(50) |
| bar_value | int |
| line_label | varchar(50) |
| line_value | int |
| created_at | datetime |

Tables:
- admin
- buyer
- seller
- finance

---

## ⚙️ Backend Setup

### 1️⃣ Create virtual environment
```bash
python -m venv venv
venv\Scripts\activate   # Windows
````

### 2️⃣ Install dependencies

```bash
pip install -r requirements.txt
```

### 3️⃣ Configure MySQL (`settings.py`)

```python
DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.mysql",
        "NAME": "customeriq",
        "USER": "root",
        "PASSWORD": "project",
        "HOST": "localhost",
        "PORT": "3306",
    }
}
```

### 4️⃣ Run migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5️⃣ Start backend server

```bash
python manage.py runserver
```

Backend runs at:

```
http://localhost:8000
```

---

## 🎨 Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs at:

```
http://localhost:3000
```

---

## 🧪 Sample JSON (Create Finance)

```json
{
  "kpi_key": "total_revenue",
  "kpi_value": 1250000,
  "bar_label": "2025",
  "bar_value": 450000,
  "line_label": "Week 1",
  "line_value": 120000
}
```

---

## 🧪 Insert Sample Data (Django Shell)

```bash
python manage.py shell
```

```python
from api.models import Finance

Finance.objects.create(
    kpi_key="net_profit",
    kpi_value=320000,
    bar_label="2025",
    bar_value=180000,
    line_label="Week 2",
    line_value=90000
)
```

---

## 📈 Use Cases

* B2B analytics dashboards
* Admin / Buyer / Seller management
* Interview capstone project
* Enterprise-style REST architecture demo
* React + Django full-stack application

---

## 🔮 Future Enhancements

* JWT authentication
* Role-based access control
* Pagination & filters
* CSV bulk upload
* Docker & Docker Compose
* FastAPI microservices

---


Full-Stack Developer
React | Django | REST APIs | MySQL | B2B Systems

