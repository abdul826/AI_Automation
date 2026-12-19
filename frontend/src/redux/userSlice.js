import { createSlice } from '@reduxjs/toolkit'


// Define the initial state using that type
const initialState = {
  userData: null
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUserData:(state,action)=>{
        state.userData = action.payload
    }
  }
})

// Action creators are generated for each case reducer function
export const { setUserData } = userSlice.actions


export default userSlice.reducer