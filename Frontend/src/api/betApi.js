import API from "./axios";

export const addBetApi = async (betData) => {
  const token = localStorage.getItem("accessToken");
  try {
    const response = await API.post("/bets/place-bet", betData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("API response:", response.data);
    return response.data;
  } catch (error) {
    console.error("Bet API error", error);
    throw error;
  }
};

export const getAllTradesApi = async () => {
  const token = localStorage.getItem("accessToken");
  const response = await API.get("/bets/alltrades", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  console.log(response.data);

  return response.data;
};
