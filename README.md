# Brent Oil Change Point Analysis Dashboard

## Overview

This project analyzes historical Brent crude oil prices and investigates how major geopolitical and economic events affect price movements.

The project consists of:

- A Flask backend providing REST APIs.
- A React frontend for interactive visualization.
- Bayesian Change Point Analysis using PyMC.
- Event correlation analysis.

---

## Backend

The Flask backend exposes the following endpoints:

| Endpoint | Description |
|----------|-------------|
| / | API status |
| /prices | Historical Brent oil prices |
| /summary | Summary statistics |
| /events | Key geopolitical events |
| /change-points | Bayesian change point results |

### Run Backend

```bash
cd backend

python -m venv .venv

source .venv/bin/activate   # macOS/Linux

pip install -r requirements.txt

python app.py
```

Backend runs at:

```
http://127.0.0.1:5000
```

---

## Frontend

The frontend is built with React + Vite.

### Run Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

## Dashboard Features

- Historical Brent oil price visualization
- Summary statistics
- Event timeline
- Date range filtering
- Interactive charts
- Change point visualization

---

## Technologies

- Python
- Flask
- Pandas
- PyMC
- ArviZ
- React
- Vite
- Axios
- Recharts
