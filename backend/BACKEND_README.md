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

