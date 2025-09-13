import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, updateTodo, deleteTodo } from "../features/todoSlice";

function TodoApp() {
  const todos = useSelector((state) => state.todos.list);
  const dispatch = useDispatch();

  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Add or Update Todo
  const handleAddOrUpdate = () => {
    if (task.trim() === "") return;

    if (editIndex !== null) {
      dispatch(updateTodo({ index: editIndex, newTask: task }));
      setEditIndex(null);
    } else {
      dispatch(addTodo(task));
    }
    setTask("");
  };

  // Edit Todo
  const handleEdit = (index) => {
    setTask(todos[index]);
    setEditIndex(index);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-indigo-700 mb-4">
          ✨ Todo List (CRUD)
        </h2>

        {/* Input + Button */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task..."
            className="flex-1 px-3 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            onClick={handleAddOrUpdate}
            className="px-4 py-2 bg-indigo-600 text-white rounded-xl hover:cursor-pointer hover:bg-indigo-700 transition-all hover:scale-110"
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2">
          <AnimatePresence>
            {todos.map((todo, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.3 }}
                className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-xl shadow-sm"
              >
                <span className="text-gray-800">{todo}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:cursor-pointer hover:scale-110 hover:bg-yellow-500 transition-all"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => dispatch(deleteTodo(index))}
                    className="px-3 py-1 bg-red-500 text-white rounded-lg hover:cursor-pointer hover:scale-110 hover:bg-red-600 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

export default TodoApp;
