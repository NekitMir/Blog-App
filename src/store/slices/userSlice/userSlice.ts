import { createSlice } from "@reduxjs/toolkit";
import type { User } from "../../../types/user";

type UsersState = {
  users: User[]
}

const initialState: UsersState = {
  users: []
}

const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => { }
})

export default userSlice.reducer