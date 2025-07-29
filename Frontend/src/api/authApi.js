import API from "./axios";

export const userRegisterApi = async (userData) => {
  try {
    const response = await API.post("/users/register", userData);

    return response.data;
  } catch (error) {
    console.error("Error in userRegisterApi:", error);
    throw error;
  }
};

export const userLoginApi = async (userData) => {
  try {
    const response = await API.post("/users/login", userData);

    return response.data;
  } catch (error) {
    console.error("Error in userLoginApi:", error);
    throw error;
  }
};
