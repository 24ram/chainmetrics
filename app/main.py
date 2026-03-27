from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests
import sqlite3

app = FastAPI()

# 🔥 CORS (IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -------------------------------
# 🏠 HOME ROUTE
# -------------------------------
@app.get("/")
def home():
    return {"message": "Backend running 🚀"}


# -------------------------------
# 📊 COINS API (CoinGecko)
# -------------------------------
@app.get("/coins")
def get_coins():
    url = "https://api.coingecko.com/api/v3/coins/markets"

    params = {
        "vs_currency": "usd",
        "order": "market_cap_desc",
        "per_page": 20,
        "page": 1,
    }

    response = requests.get(url, params=params)
    return response.json()


# -------------------------------
# 📈 CHART API (7 days)
# -------------------------------
@app.get("/coin/{coin_id}/chart")
def get_coin_chart(coin_id: str):
    url = f"https://api.coingecko.com/api/v3/coins/{coin_id}/market_chart"

    params = {
        "vs_currency": "usd",
        "days": 7
    }

    response = requests.get(url, params=params)
    return response.json()


# -------------------------------
# 🔐 AUTH MODELS
# -------------------------------
class User(BaseModel):
    username: str
    password: str


# -------------------------------
# 🔐 SIGNUP
# -------------------------------
@app.post("/signup")
def signup(user: User):
    try:
        conn = sqlite3.connect("chainmetrics.db")
        cursor = conn.cursor()

        cursor.execute(
            "CREATE TABLE IF NOT EXISTS users (username TEXT, password TEXT)"
        )

        cursor.execute(
            "INSERT INTO users (username, password) VALUES (?, ?)",
            (user.username, user.password),
        )

        conn.commit()
        conn.close()

        return {"message": "User created ✅"}

    except Exception as e:
        return {"error": str(e)}


# -------------------------------
# 🔐 LOGIN
# -------------------------------
@app.post("/login")
def login(user: User):
    conn = sqlite3.connect("chainmetrics.db")
    cursor = conn.cursor()

    cursor.execute(
        "SELECT * FROM users WHERE username=? AND password=?",
        (user.username, user.password),
    )

    result = cursor.fetchone()
    conn.close()

    if result:
        return {"message": "Login successful ✅"}
    else:
        return {"message": "Invalid credentials ❌"}