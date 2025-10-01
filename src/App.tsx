import { useState } from "react";
import "./App.css";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Todo[]>([]);

  const toggleTodos = (id: number) => {
    setTasks((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="flex flex-col items-center m-20 ">
      <div className="mb-20">
        <TodoInput onTasks={setTasks} />
      </div>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={toggleTodos}
          onDelete={deleteTodo}
        />
      ))}
    </div>
  );
}

export default App;
