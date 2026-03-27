from sqlalchemy import Column, Integer, String
from .database import Base

# 🔐 USER
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password = Column(String)


# 💰 PORTFOLIO (safe version)
class Portfolio(Base):
    __tablename__ = "portfolio"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer)
    coin_id = Column(String)
    amount = Column(Integer)