from fastapi import APIRouter
import requests

router = APIRouter()

@router.get("/coins")
def get_coins():
    try:
        url = "https://api.coingecko.com/api/v3/coins/markets"
        params = {
            "vs_currency": "usd",
            "per_page": 20,
            "page": 1,
            "order": "market_cap_desc"
        }

        response = requests.get(url, params=params)
        data = response.json()

        if isinstance(data, list) and len(data) > 0:
            return data

        # 🔥 fallback
        return _get_fallback_coins()

    except Exception as e:
        print("ERROR fetching coins:", e)
        return _get_fallback_coins()


@router.get("/top-coins")
def get_top_coins():
    """Get top coins with market cap and volume data"""
    try:
        url = "https://api.coingecko.com/api/v3/coins/markets"
        params = {
            "vs_currency": "usd",
            "per_page": 50,
            "page": 1,
            "order": "market_cap_desc"
        }

        response = requests.get(url, params=params)
        data = response.json()

        if isinstance(data, list) and len(data) > 0:
            return data

        return _get_fallback_top_coins()

    except Exception as e:
        print("ERROR fetching top coins:", e)
        return _get_fallback_top_coins()


def _get_fallback_coins():
    """Fallback coins data"""
    return [
        {
            "id": "bitcoin",
            "name": "Bitcoin",
            "symbol": "btc",
            "current_price": 68000,
            "image": "https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
        },
        {
            "id": "ethereum",
            "name": "Ethereum",
            "symbol": "eth",
            "current_price": 3500,
            "image": "https://assets.coingecko.com/coins/images/279/large/ethereum.png"
        },
        {
            "id": "cardano",
            "name": "Cardano",
            "symbol": "ada",
            "current_price": 1.2,
            "image": "https://assets.coingecko.com/coins/images/975/large/cardano.png"
        }
    ]


def _get_fallback_top_coins():
    """Fallback top coins data with market cap"""
    return [
        {
            "id": "bitcoin",
            "name": "Bitcoin",
            "symbol": "btc",
            "current_price": 68000,
            "market_cap": 1330000000000,
            "total_volume": 35000000000,
            "image": "https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
        },
        {
            "id": "ethereum",
            "name": "Ethereum",
            "symbol": "eth",
            "current_price": 3500,
            "market_cap": 420000000000,
            "total_volume": 18000000000,
            "image": "https://assets.coingecko.com/coins/images/279/large/ethereum.png"
        },
        {
            "id": "cardano",
            "name": "Cardano",
            "symbol": "ada",
            "current_price": 1.2,
            "market_cap": 42000000000,
            "total_volume": 800000000,
            "image": "https://assets.coingecko.com/coins/images/975/large/cardano.png"
        },
        {
            "id": "solana",
            "name": "Solana",
            "symbol": "sol",
            "current_price": 210,
            "market_cap": 90000000000,
            "total_volume": 2500000000,
            "image": "https://assets.coingecko.com/coins/images/4128/large/solana.png"
        },
        {
            "id": "polkadot",
            "name": "Polkadot",
            "symbol": "dot",
            "current_price": 8.5,
            "market_cap": 12000000000,
            "total_volume": 450000000,
            "image": "https://assets.coingecko.com/coins/images/12171/large/polkadot.png"
        }
    ]