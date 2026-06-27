import React from "react";
import "./index.css";
import { TodoList } from "./TodoList";

export default function App() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4 fw-bold"></h1>
      <TodoList />
    </div>
  );
}