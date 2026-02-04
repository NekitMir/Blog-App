import { createSlice } from "@reduxjs/toolkit";
import type { Role } from "../../../types/role";

type RolesState = {
  roles: Role[]
}

const initialState: RolesState = {
  roles: []
}

const roleSlice = createSlice({
  name: 'roles',
  initialState,
  reducers: {},
  extraReducers: (builder) => { }
})

export default roleSlice.reducer