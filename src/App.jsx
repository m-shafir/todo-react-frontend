import { useEffect, useState } from "react";
import { MdOutlineModeEdit, MdDelete } from "react-icons/md";
import {
  createTodo,
  getTodos,
  deleteTodo,
  updateTodo,
} from "./Services/allAPI";

function App() {
  const [data, setData] = useState("");
  const [todos, setTodos] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [editTodo, setEditTodo] = useState(null);

  
  const closeModal = () => {
    setIsOpen(false);
    setEditTodo(null);
    setData("");
  };

  const handleData = (e) => setData(e.target.value);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!data.trim()) return;

    try {
      const response = await createTodo({ text: data });
      setTodos((prev) => [...prev, response.data]);
      setData("");
    } catch (error) {
      console.log(error.message);
    }
  }


  // get todos
  async function fetchTodos() {
    try {
      const response = await getTodos();
      setTodos(response.data);
    } catch (error) {
      console.log(error.message);
    }
  }

  useEffect(() => {
    fetchTodos();
  }, []);


  

  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (error) {
      console.log(error.message);
    }
  }

  function handleEdit(todo) {
    setEditTodo(todo);
    setData(todo.text);
    setIsOpen(true);
  }

  async function handleUpdate() {
    if (!editTodo || !data.trim()) return;

    try {
      await updateTodo(editTodo.id, { text: data });
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === editTodo.id ? { ...todo, text: data } : todo
        )
      );
      closeModal();
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <>
      <header>
        <h1 className="text-center text-6xl my-4">Todo</h1>
      </header>

      <form className="max-w-[500px] mx-auto my-16" onSubmit={handleSubmit}>
        <div className="mb-5 flex gap-4 items-center">
          <input
            onChange={handleData}
            value={data}
            type="text"
            placeholder="Type your notes"
            required
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
          />
          <button
            type="submit"
            className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </form>

      <main className="max-w-[500px] bg-red-50 mx-auto">
        <ul>
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="w-full p-4 flex justify-between items-center border-b border-gray-300"
            >
              <span className="text-2xl capitalize font-medium">
                {todo.text}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleEdit(todo)}
                  className="text-white bg-gray-800 hover:bg-gray-900 font-medium rounded-lg text-sm px-2 py-1.5"
                >
                  <MdOutlineModeEdit />
                </button>
                <button
                  onClick={() => handleDelete(todo.id)}
                  type="button"
                  className="text-white bg-red-700 hover:bg-red-800 font-medium rounded-lg text-sm px-2 py-1.5"
                >
                  <MdDelete />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </main>

      {/* Modal */}
      {isOpen && (
        <div className="fixed top-0 left-0 right-0 z-50 flex justify-center items-center w-full h-full bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-700 p-6 rounded-lg max-w-md w-full">
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Edit Todo
            </h3>
            <input
              value={data}
              onChange={handleData}
              type="text"
              className="w-full p-2 border rounded-lg mb-4 dark:bg-gray-800 dark:text-white"
              placeholder="Update your todo"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={handleUpdate}
                className="bg-blue-700 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
              >
                Update
              </button>
              <button
                onClick={closeModal}
                className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
