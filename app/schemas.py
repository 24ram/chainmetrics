from pydantic import BaseModel, EmailStr, Field

# 🔐 AUTH
class UserCreate(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str


# 💰 PORTFOLIO
class PortfolioCreate(BaseModel):
    user_id: int
    coin_id: str
    amount: float