# Nuclear Reactor Monitoring Simulator

## 1. Project Overview

The **Nuclear Reactor Monitoring Simulator** is an educational full-stack web application built with **Python (FastAPI)** and **Next.js (TypeScript)**.

It demonstrates three core Object-Oriented Programming (OOP) concepts through a working monitoring dashboard:

- **Classes**
- **Objects**
- **Access Modifiers and Encapsulation**

> **Disclaimer:** All numbers, thresholds, and reactor actions in this app are **fictional values** made for learning Python OOP. This is **not** a real nuclear engineering or safety simulator.

---

## 2. Project Features

- Monitors three independent simulated reactors: **Reactor Alpha**, **Reactor Beta**, and **Reactor Gamma**
- Shows live API connection status (`/health`)
- Displays fleet summary counts (Total, Normal, Warning, Critical, Shutdown)
- Allows four actions on each reactor:
  - **Monitor**: Reads the current reactor state
  - **Activate Cooling**: Lowers simulated temperature and pressure
  - **Emergency Shutdown**: Stops cooling and marks the reactor as shut down (with confirmation dialog)
  - **Reset**: Restores the reactor's starting values
- Responsive dark dashboard for desktop, tablet, and mobile screens

---

## 3. Technologies Used

### Backend
- **Python 3**
- **FastAPI** — API framework
- **Uvicorn** — ASGI server
- **Pydantic** — Response data models
- **python-dotenv** — Loads local `.env` settings

### Frontend
- **Next.js (App Router)** — React framework
- **React 19** — UI components
- **TypeScript** — Type safety for components and API responses
- **CSS** — Dashboard styling (`src/app/globals.css`)
- **Fetch API** — Communicates with the FastAPI backend

---

## 4. Project Folder Structure

```text
class-object-access-modifier/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── reactor.py
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   └── reactor_routes.py
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   └── reactor_service.py
│   │   ├── __init__.py
│   │   ├── config.py
│   │   └── main.py
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── requirements.txt
│   └── run.py
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── Overview.tsx
│   │   │   ├── ReactorCard.tsx
│   │   │   ├── ReactorDashboard.tsx
│   │   │   └── StatusBadge.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   └── types/
│   │       └── reactor.ts
│   ├── .env
│   ├── .env.example
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

---

## 5. OOP Concepts Demonstrated

All OOP concepts are implemented in `backend/app/models/reactor.py` and used in `backend/app/services/reactor_service.py`.

### Class
A **class** is a blueprint for creating objects. In this project, `Reactor` defines the attributes and methods shared by every reactor unit.

```python
class Reactor:
    def __init__(self, reactor_id: str, name: str, core_temperature: float, pressure: float):
        ...
```

### Objects
An **object** is an instance created from a class. We create three independent `Reactor` objects in `backend/app/services/reactor_service.py` so each reactor keeps its own separate state:

```python
_reactors = {
    "alpha": Reactor("alpha", "Reactor Alpha", 310.0, 150.0),
    "beta": Reactor("beta", "Reactor Beta", 355.0, 168.0),
    "gamma": Reactor("gamma", "Reactor Gamma", 415.0, 192.0),
}
```

Cooling **Reactor Beta** does not change **Reactor Alpha** or **Reactor Gamma**.

### Public Attributes
Attributes without a leading underscore are **public** and can be read directly from outside the class:
- `self.reactor_id`
- `self.name`
- `self.cooling_active`
- `self.is_shutdown`

### Protected Attributes
Attributes with a single leading underscore (`_`) follow Python's **protected** naming convention:
- `self._pressure`
- `self._initial_pressure`

This tells other developers the attribute is meant for internal or subclass use. Python **does not enforce** strict protection, so `_pressure` can still be accessed if someone writes `reactor._pressure`.

### Private Attributes
Attributes with a double leading underscore (`__`) use Python's **private** naming convention:
- `self.__core_temperature`
- `self.__initial_temperature`

Python applies **name mangling** and renames `__core_temperature` internally to `_Reactor__core_temperature`. Trying to read `reactor.__core_temperature` directly raises an `AttributeError`. However, Python does not enforce strict compile-time privacy, so name mangling is mainly to prevent accidental external changes.

### Encapsulation
**Encapsulation** keeps internal data safe by allowing changes only through class methods. External routes and services never edit `__core_temperature` directly—instead, they call methods on the `Reactor` object:

```python
def get_temperature(self) -> float:
    return self.__core_temperature

def activate_cooling(self) -> dict:
    ...
```

---

## 6. Backend Setup

1. Open a terminal and go to the `backend` folder:
   ```bash
   cd backend
   ```

2. (Optional) Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .\.venv\Scripts\Activate.ps1
   # macOS / Linux:
   source .venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Start the backend server:
   ```bash
   python run.py
   ```
   You can also start it from the project root with:
   ```bash
   python backend/run.py
   ```
   Or with Uvicorn directly inside `backend/`:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

5. Open interactive Swagger API docs at `http://127.0.0.1:8000/docs`.

---

## 7. Frontend Setup

1. Open a second terminal and go to the `frontend` folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```

4. Open `http://localhost:3000` in your browser.

---

## 8. Environment Configuration

Local and production settings are kept in environment files instead of being hardcoded in source code.

### Backend (`backend/.env` and `backend/.env.example`)

| Variable | Description | Example Value |
| --- | --- | --- |
| `APP_ENV` | Application environment (`development` or `production`) | `development` |
| `HOST` | Host address Uvicorn binds to | `0.0.0.0` |
| `PORT` | Port number for the FastAPI server | `8000` |
| `FRONTEND_URL` | Allowed frontend origin(s) for CORS | `http://localhost:3000` |

### Frontend (`frontend/.env` and `frontend/.env.example`)

| Variable | Description | Example Value |
| --- | --- | --- |
| `NEXT_PUBLIC_API_BASE_URL` | Base URL of the FastAPI backend | `http://127.0.0.1:8000` |

---

## 9. API Endpoints

| Method | Endpoint | Purpose | Responses |
| --- | --- | --- | --- |
| `GET` | `/health` | Check API status | `200 OK` |
| `GET` | `/api/reactors` | Get all reactor objects | `200 OK` |
| `GET` | `/api/reactors/{reactor_id}` | Monitor one reactor | `200 OK`, `404 Not Found` |
| `POST` | `/api/reactors/{reactor_id}/cool` | Activate cooling on a reactor | `200 OK`, `400 Bad Request`, `404 Not Found` |
| `POST` | `/api/reactors/{reactor_id}/emergency-shutdown` | Trigger emergency shutdown | `200 OK`, `400 Bad Request`, `404 Not Found` |
| `POST` | `/api/reactors/{reactor_id}/reset` | Reset reactor to initial values | `200 OK`, `404 Not Found` |

---

## 10. How the Simulation Works

1. **Starting Values**:
   - **Reactor Alpha**: `310.0 °C`, `150.0 bar` (`Normal`)
   - **Reactor Beta**: `355.0 °C`, `168.0 bar` (`Warning`)
   - **Reactor Gamma**: `415.0 °C`, `192.0 bar` (`Critical`)
2. **Fictional Status Thresholds**:
   - **Shutdown**: When `is_shutdown` is `True`
   - **Critical**: Core temperature `>= 400.0 °C`
   - **Warning**: Core temperature `>= 330.0 °C`
   - **Normal**: Core temperature `< 330.0 °C`
3. **Cooling**: Calling `activate_cooling()` turns cooling on, reduces core temperature by `25.0 °C` (minimum `250.0 °C`), and lowers pressure by `5.0 bar` (minimum `120.0 bar`).
4. **Emergency Shutdown**: Calling `emergency_shutdown()` sets `is_shutdown = True` and turns cooling off. A shut-down reactor cannot activate cooling (`400 Bad Request`) until reset.
5. **Reset**: Calling `reset()` restores the reactor's initial temperature, pressure, `cooling_active = False`, and `is_shutdown = False`.

---

## 11. Project Limitations

- **In-Memory Data Only**: There is no database. All three `Reactor` objects live in Python memory inside `reactor_service.py`, so **any changes reset to starting values when the backend restarts**.
- **Fictional Values**: Temperatures, pressures, and thresholds are simplified educational numbers and do not represent real nuclear physics or safety systems.
- **No Authentication**: Built as a single-user local learning project without login or user roles.
