import { createSlice } from "@reduxjs/toolkit";
import type { Post } from "../../../types/post";

type PostsState = {
  posts: Post[]
}

const initialState: PostsState = {
  posts: []
}

const postSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: (builder) => { }
})

export default postSlice.reducer