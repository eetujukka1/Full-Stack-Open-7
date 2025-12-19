import { createSlice } from '@reduxjs/toolkit'
import blogService from '../services/blogs'

const blogSlice = createSlice({
  name: 'blogs',
  initialState: [],
  reducers: {
    like(state, action) {
      const id = action.payload.id
      const blogToChange = state.find(n => n.id === id)
      const changedBlog = {
        ...blogToChange,
        likes: blogToChange.likes + 1
      }
      return state.map(blog => 
        blog.id !== id ? blog : changedBlog
      )
    },
    addComment(state, action) {
      const id = action.payload.updatedBlog.id
      const blogToChange = state.find(n => n.id === id)
      const changedBlog = {
        ...blogToChange,
        comments: blogToChange.comments.concat(action.payload.comment)
      }
      return state.map(blog => 
        blog.id !== id ? blog : changedBlog
      )
    },
    remove(state, action) {
      const id = action.payload.id
      return state.filter(blog => blog.id != id)
    },
    appendBlog(state, action) {
      return [...state, action.payload]
    },
    setBlogs(state, action) {
      return action.payload
    }
  }
})

export const initializeBlogs = () => {
  return async dispatch => {
    const blogs = await blogService.getAll()
    dispatch(setBlogs(blogs))
  }
}

export const removeBlog = object => {
  return async dispatch => {
    await blogService.remove(object)
    dispatch(remove(object))
  }
}

export const createBlog = content => {
  return async dispatch => {
    const newBlog = await blogService.create(content)
    dispatch(appendBlog(newBlog))
  }
}

export const likeBlog = object => {
  return async dispatch => {
    const updatedBlog = await blogService.update({
      ...object,
      likes: object.likes + 1
    })
    dispatch(like(updatedBlog))
  }
}

export const commentBlog = (object, comment) => {
  return async dispatch => {
    const updatedBlog = await blogService.comment(object, comment)
    dispatch(addComment({
      updatedBlog,
      comment
    }))
  }
}

export const { like, remove, appendBlog, setBlogs, addComment } = blogSlice.actions
export default blogSlice.reducer