from fastapi import FastAPI
from pydantic import BaseModel, Field

from backend.models.registration import register
from backend.models.login import login
from backend.models.favorites import add_favorite, remove_favorite, get_favorites
from backend.models.meditation import add_meditation, get_meditation_stats
from backend.models.search import save_search



from backend.chatbot.ai_rag_chatbot import router as chat_router

app = FastAPI()


app.include_router(chat_router)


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
    bench_name: str | None = Field(default=None, max_length=100)

@app.post("/favorites/add")
def favorite_add(favorite: Favorite):
    return add_favorite(favorite.account_id, favorite.bench_id, favorite.bench_name)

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
    return add_meditation(meditation.account_id, meditation.bench_id, meditation.time_spent)

@app.get("/meditation/stats")
def meditation_stats(account_id: int):
    return get_meditation_stats(account_id)

class SearchRequest(BaseModel):
    account_id: int = Field(gt=0)
    latitude: float = Field(ge=-90, le=90)
    longitude: float = Field(ge=-180, le=180)
    radius: int = Field(default=1000, gt=0)


@app.post("/search")
def process_search(data: SearchRequest):

    search = save_search(
        data.account_id,
        data.latitude,
        data.longitude,
        data.radius
    )

    return {
        "message": "Search saved successfully",
        "search_id": search["search_id"]
    }

