import { configureStore } from "@reduxjs/toolkit";
import userReducer from './slices/userSlice/userSlice'
import roleReducer from './slices/roleSlice/roleSlice'
import postReducer from './slices/postSlice/postSlice'
import commentReducer from './slices/commentSlice/commentSlice'
import { useDispatch, useSelector, type TypedUseSelectorHook } from "react-redux";


const store = configureStore({
  reducer: {
    users: userReducer,
    roles: roleReducer,
    posts: postReducer,
    comments: commentReducer
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector