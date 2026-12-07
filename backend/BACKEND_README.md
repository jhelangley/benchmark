### 1. Create a virtual environment

```bash
python -m venv backend/venv
```

### 2. Activate the virtual environment

Windows (Git Bash):

```bash
source backend/venv/Scripts/activate
```

### 3. Install dependencies

```bash
pip install -r backend/requirements.txt
```

### 4. Start the backend server

```bash
python -m uvicorn backend.main:app --reload
```

The backend will be available at:

http://127.0.0.1:8000

## API Documentation

Swagger documentation:

http://127.0.0.1:8000/docs

## API Endpoints

### GET /places

#### Example Request

```http
GET /places?latitude=51.4989916&longitude=-0.1354995&radius=500
```

latitude=float
longitude=float
radius=float

Example:
[
    {
        "id": "node/140681851",
        "type": "cafe",
        "name": "Starbucks",
        "latitude": 51.4989916,
        "longitude": -0.1354995,
        "backrest": null,
        "material": null,
        "seats": null
    }
]