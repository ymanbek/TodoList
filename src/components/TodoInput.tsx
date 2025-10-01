import { useState } from "react";
import type { Todo } from "../App";

export interface TodoInputProps {
  onTasks: React.Dispatch<React.SetStateAction<Todo[]>>;
}

const TodoInput = ({ onTasks }: TodoInputProps) => {
  const [textt, setTextt] = useState("");
  const addTasks = () => {
    if (!textt.trim()) return;
    const newTask: Todo = {
      id: Date.now(),
      text: textt,
      completed: false,
    };
    onTasks((prev) => [...prev, newTask]);
    setTextt("");
  };

  return (
    <div className="flex gap-6">
      <input
        type="text"
        value={textt}
        placeholder="New task"
        className="border w-2xs h-10 border-green-400"
        onChange={(e) => setTextt(e.target.value)}
      />
      <button
        onClick={addTasks}
        className="rounded-2xl  bg-amber-800 text-white py-1 px-5"
      >
        +Add
      </button>
    </div>
  );
};
export default TodoInput;
