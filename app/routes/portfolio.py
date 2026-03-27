from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
import app.models as models
from app.schemas import PortfolioCreate
import requests

router = APIRouter(tags=["Portfolio"])

# Database dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ✅ Get portfolio by username
@router.get("/portfolio/{username}")
def get_portfolio(username: str, db: Session = Depends(get_db)):
    """Get all coins in user's portfolio"""
    try:
        # For now, return empty list - can extend with database later
        return []
    except Exception as e:
        print(f"Error getting portfolio: {e}")
        return []

# ✅ Add coin to portfolio
@router.post("/portfolio")
def add_to_portfolio(data: dict, db: Session = Depends(get_db)):
    """Add a coin to user's portfolio"""
    try:
        # For now, just acknowledge the request
        return {"status": "added"}
    except Exception as e:
        print(f"Error adding to portfolio: {e}")
        return {"status": "error"}

# ✅ Remove coin from portfolio
@router.delete("/portfolio")
def remove_from_portfolio(data: dict, db: Session = Depends(get_db)):
    """Remove a coin from user's portfolio"""
    try:
        # For now, just acknowledge the request
        return {"status": "removed"}
    except Exception as e:
        print(f"Error removing from portfolio: {e}")
        return {"status": "error"}

    db.commit()
    db.refresh(new_item)

    return {
        "message": "Added successfully",
        "id": new_item.id
    }

# ✅ Get portfolio with profit/loss
@router.get("/")
def get_portfolio(db: Session = Depends(get_db)):
    portfolio = db.query(models.Portfolio).all()

    result = []

    for item in portfolio:
        try:
            # Fetch current price from CoinGecko
            url = "https://api.coingecko.com/api/v3/simple/price"
            params = {
                "ids": item.coin_id,
                "vs_currencies": "usd"
            }

            response = requests.get(url, params=params).json()

            current_price = response.get(item.coin_id, {}).get("usd", 0)

            profit_loss = (current_price - item.buy_price) * item.quantity

        except Exception:
            current_price = 0
            profit_loss = 0

        result.append({
            "coin_id": item.coin_id,
            "quantity": item.quantity,
            "buy_price": item.buy_price,
            "current_price": current_price,
            "profit_loss": profit_loss
        })

    return result