
import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'
import {userRegisterApi,userLoginApi} from '../../api/authApi'
import { getPrivateSocket } from '../../socket/socket.private'


//Initial State for authSlice
const initialState={
    user:null,
    isLoading:false,
    isError:false,
}



export const userRegister=createAsyncThunk('auth/userRegister',async(userData,{rejectWithValue})=>{
    try{
        const response=await userRegisterApi(userData);
        localStorage.setItem('accessToken',response.accessToken)

        getPrivateSocket();

    
        return response

    }
    catch(error){
        return rejectWithValue(error.response?.data || error?.message)
    }
})


export const userLogin=createAsyncThunk('auth/userLogin',async(userData,{rejectWithValue})=>{
    try{
        const response=await  userLoginApi(userData);
        localStorage.setItem('accessToken',response.accessToken)
         getPrivateSocket();
     
        return response
    }
    catch(error){
        return rejectWithValue(error.response?.data || error?.message)
    }
})


const authSlice=createSlice({

    name:'auth',
    initialState,
     reducers: {
    logout: (state) => {
      localStorage.removeItem('accessToken');
      state.user = null;
    },
  },
   
    extraReducers:(builder)=>{
        builder
             
        .addCase(userRegister.pending,(state)=>{
            state.isLoading=true,
            state.isError=false
        })
        .addCase(userRegister.fulfilled,(state,action)=>{
            state.isLoading=false,
            state.user=action.payload,
            state.isError=false
        })

        .addCase(userRegister.rejected,(state)=>{
            state.isLoading=false,
            state.isError=true
        })


      
        .addCase(userLogin.pending,(state)=>{
            state.isLoading=true,
            state.isError=false
        })
        .addCase(userLogin.fulfilled,(state,action)=>{
            state.isLoading=false,
            state.user=action.payload,
            state.isError=false
        })
        .addCase(userLogin.rejected,(state)=>{
            state.isLoading=false,
            state.isError=true
        })


    
    }});
       


export default authSlice.reducer;




