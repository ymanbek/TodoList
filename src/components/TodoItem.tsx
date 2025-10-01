import type { Todo } from "../App";

interface TodoItemProps {
  task: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

const TodoItem = ({ task, onToggle, onDelete }: TodoItemProps) => {
  return (
    <div>
      <div className="w-2xl h-fit bg-blue-400 py-4 rounded-2xl items-center text-2xl text-white mb-1.5 flex justify-around">
        <span className={task.completed ? "line-through" : ""}>
          {task.text}
        </span>
        <div className="flex flex-col w-24 gap-1">
          <button
            className="bg-white rounded-2xl py-2 text-black text-[20px]"
            onClick={() => onToggle(task.id)}
          >
            Toggle
          </button>
          <button
            className="bg-white rounded-2xl py-2 text-red-600 text-[20px]"
            onClick={() => onDelete(task.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
