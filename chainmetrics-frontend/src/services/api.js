import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const getCoins = async () => {
  const res = await axios.get(`${BASE_URL}/coins`);
  return res.data;
};