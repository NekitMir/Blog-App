import { createSlice } from "@reduxjs/toolkit";
import type { Comment } from "../../../types/comment";

type CommentsState = {
  comments: Comment[]
}

const initialState: CommentsState = {
  comments: []
}

const commentSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers: (builder) => { }
})

export default commentSlice.reducer