import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'user',
  initialState: null,
  reducers: {
    set(state, action) {
      return action.payload
    }
  }
})

export const setUser = object => {
  return dispatch => dispatch(set(object))
}

export const { set } = userSlice.actions
export default userSlice.reducer