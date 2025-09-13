import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    list: []
  },
  reducers: {
    addTodo: (state, action) => {
      state.list.push(action.payload);
    },
    updateTodo: (state, action) => {
      const { index, newTask } = action.payload;
      state.list[index] = newTask;
    },
    deleteTodo: (state, action) => {
      state.list = state.list.filter((_, i) => i !== action.payload);
    }
  }
});

export const { addTodo, updateTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;
