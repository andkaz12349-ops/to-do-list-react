"use client";
import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    if (text === "") return;

    setTodos([
      {
        id: todos.length + 1,
        name: text,
        isCompleted: false,
      },
      ...todos,
    ]);
    setText("");
  };

  return (
    <div className="min-h-screen w-full bg-gray-100 text-gray-800 flex justify-center items-center p-4">
      <div className="w-full max-w-xl shadow-sm p-8">
        <div className="flex items-center gap-3 mb-6">
          <h1 className="text-2xl font-bold text-gray-900">My tasks.</h1>
        </div>

        <div className="flex items-center gap-3">
          <input
            value={text}
            onChange={(event) => {
              setText(event.target.value);
            }}
            type="text"
            placeholder="Plan this week's projects"
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:border-emerald-700"
          />
          <button
            onClick={addTodo}
            className={`px-5 py-3 rounded-xl text-sm font-medium ${
              text !== ""
                ? "bg-emerald-700 text-white cursor-pointer"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            + Add task
          </button>
        </div>

        <div className="mt-6 flex flex-col">
          {todos.map((todo) => {
            return (
              <div
                key={todo.id}
                className="py-3 border-b border-green-100 text-sm text-gray-800"
              >
                {todo.name}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
