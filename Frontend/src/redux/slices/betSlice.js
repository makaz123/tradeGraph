import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addBetApi, getAllTradesApi } from "../../api/betApi";

const initialState = {
  currentBet: null,
  isLoading: false,
  error: null,
  bets: [],
 
  totalTrades: 0,
};

export const placeBet = createAsyncThunk(
  "bet/placeBet",
  async (betData, { rejectWithValue }) => {
    console.log("placeBet thunk called", betData);
    try {
      const data = await addBetApi(betData);
      console.log("API response in thunk", data);
      return data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong";
      return rejectWithValue(message);
    }
  }
);

export const getAllTrades = createAsyncThunk(
  "bet/getAllTrades",
  async (_, { rejectWithValue }) => {
    try {
      const data = await getAllTradesApi();
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const betSlice = createSlice({
  name: "bet",
  initialState,
  reducers: {
    addBet: (state, action) => {
      const newBet = action.payload;
      const id = newBet.betId || newBet._id;
      const exists = state.bets.some((b) => (b.betId || b.id) === id);
      if (!exists) {
        state.bets.push(newBet);
      }
    },

    setBetError: (state, action) => {
      state.error = action.payload;
    },

    resetBets: (state) => {
      state.bets = [];
      state.currentBet = null;
      state.error = null;
      state.totalTrades = 0;
  
    },

    //Action to update the bet result in the addBet state
//   updateBetResult: (state, action) => {
//   const updatedResult = action.payload;
//   // console.log('To check the updatedResult',updatedResult)
//   const index = state.bets.findIndex(
//     (bet) =>
//       bet.betId === updatedResult.betId ||
//       bet.betId === updatedResult.betId ||
//       bet._id === updatedResult.betId ||
//       bet.betId === updatedResult._id
//   );
//   console.log("Updating betResult for:", updatedResult.betId);
//     console.log("Current bets:", state.bets);
//   if (index !== -1) {
//     state.bets[index] = {
//       ...state.bets[index],
//       ...updatedResult,
//     };
//   }
// }
updateBetResult: (state, action) => {
  const updated = state.bets.find(b => b.betId === action.payload.betId);
  if (!updated) {
    console.warn("No matching bet found for update:", action.payload.betId);
    console.log("Current bets:", state.bets.map(b => b.betId));
  } else {
    console.log("Updating bet:", updated);
    updated.result = action.payload.result;
    updated.profit = action.payload.profit;
    updated.endingPrice = action.payload.endingPrice;
  }
}


    
    



   
    
   
  
  },


  extraReducers: (builder) => {
    builder

      .addCase(placeBet.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(placeBet.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentBet = action.payload;
        state.error = null;
      })
      .addCase(placeBet.rejected, (state, action) => {
        state.isLoading = false;
        state.error =
          typeof action.payload === "string"
            ? action.payload
            : "Something went wrong";
      })

      .addCase(getAllTrades.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(getAllTrades.fulfilled, (state, action) => {
        state.isLoading = false;
        const sortedBets = action.payload.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        state.bets = sortedBets;
        state.totalTrades = action.payload.length;
        state.error = null;
      })
      .addCase(getAllTrades.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.totalTrades = 0;
      });
  },
});

// Exporting action creators (used to dispatch socket or manual actions)
export const { addBet, setBetError, updateBetResult } = betSlice.actions;

// Exporting the reducer to be included in the Redux store
export default betSlice.reducer;
