import axios from "axios";

const API_URL = "https://organic-doodh-api.onrender.com/api/auth";

export const loginUser = async (userData) => {
  const { data } = await axios.post(
    `${API_URL}/login`,
    userData
  );

  localStorage.setItem(
    "userInfo",
    JSON.stringify(data)
  );

  return data;
};

export const registerUser = async (userData) => {
  const { data } = await axios.post(
    `${API_URL}/register`,
    userData
  );

  return data;
};