  import {createSlice} from "@reduxjs/toolkit";
const  initialState= {

    status : false,
    userData : null,
    role : null,
};

  const authSlice = createSlice({
      name: "auth",
      initialState,
      reducers :{
          setUser: (state, action) => {
              state.userData = action.payload.user;
              state.status = true;
              state.role = action.payload.role;
          },
          clearUser: (state, action) => {
              state.userData =null;
              state.status = false;
              state.role = false;
          }

      }
  })
  export const { setUser,clearUser } = authSlice.actions;
  export default authSlice.reducer;

  