from fastapi import FastAPI, HTTPException, Query
import uvicorn
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from backend.db.connect_db import get_connection


from backend.models.process_local import fetch_places as fetch_local
from backend.models.overpass_dynamic import fetch_places as fetch_dynamic
from backend.models.registration import register
from backend.models.login import login
from backend.models.favorites import add_favorite, remove_favorite, get_favorites
from backend.models.meditation import add_meditation, get_meditation_stats


# from backend.chatbot.ai_rag_chatbot import router as chat_router

app = FastAPI()


# app.include_router(chat_router)


class UserRegister(BaseModel):
    email: str
    password: str

@app.post("/register")
def register_user(user: UserRegister):
    return register(user.email, user.password)

@app.post("/login")
def login_user(user: UserRegister):
    return login(user.email, user.password)


class Favorite(BaseModel):
    account_id: int
    bench_id: str

@app.post("/favorites/add")
def favorite_add(favorite: Favorite):
    return add_favorite(favorite.account_id, favorite.bench_id)

@app.get("/favorites")
def favorites_get(account_id: int):
    return get_favorites(account_id)


@app.delete("/favorites/remove")
def favorite_remove(account_id: int, bench_id: str):
    return remove_favorite(account_id, bench_id)

class Meditation(BaseModel):
    account_id: int
    bench_id: str
    time_spent: int

@app.post("/meditation/add")
def meditation_add(meditation: Meditation):
    from backend.models.meditation import add_meditation
    return add_meditation(meditation.account_id, meditation.bench_id, meditation.time_spent)

@app.get("/meditation/stats")
def meditation_stats(account_id: int):
    return get_meditation_stats(account_id)



MODE = "local"  # Change to "dynamic" for dynamic mode

@app.get('/places')

def get_places(
    latitude: float,
    longitude: float,
    radius: float

):

    if MODE == 'local':
        data = fetch_local(
            latitude,
            longitude,
            radius
        )
    elif MODE == 'dynamic':
        data = fetch_dynamic(
            latitude,
            longitude,
            radius
        )
    return data