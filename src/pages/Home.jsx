import {collection, deleteDoc, doc, getDocs } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { db } from '../config/firebase/firebase'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';


const Home = () => {

  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  const fetchAlltasks = async () => {
    const snapShot = await getDocs(collection(db, "tasks"));
    const taskList = snapShot.docs.map((doc) => {
      return { id: doc.id, ...doc.data() };
    });
    setTasks(taskList);
  };
  useEffect(() => {
    try {
      fetchAlltasks();
      
    } catch (error) {
      console.log(error)
    }
  },[])

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "tasks", id));
      fetchAlltasks();
      toast.success("Task Deleted Successfully...")
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div className="min-h-screen  bg-zinc-800 p-6">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            My Tasks
          </h2>
          <button
            onClick={() => navigate("/add-task")}
            className="text-white  bg-blue-700 py-2 rounded-lg px-3 hover:bg-blue-700 transition duration-300"
          >
            Add Task
          </button>
        </div>

        
          {tasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center mt-20 w-full">
              <img
                src="/images/no-task.jpg"
                alt="No tasks"
                className="w-48 sm:w-60 md:w-72 opacity-80"
              />
              <p className="text-gray-300 text-lg mt-4">No Tasks Available</p>
            </div>
          ) : (
            <div className="flex flex-wrap -mx-3">
              {tasks.map((task) => {
                return (<div
                  key={task.id}
                  className="w-full md:w-1/2 lg:w-1/3 px-3 mb-6"
                >
                  <div className="bg-white p-5 rounded-xl shadow-md flex justify-between h-full">
                    <div>
                      <h3 className="text-lg font-semibold">{task.name}</h3>

                      <p className="text-sm mt-2">
                        Priority:
                        <span
                          className={`ml-2 px-2 py-1 rounded text-white text-xs ${
                            task.priority === "high"
                              ? "bg-red-500"
                              : task.priority === "medium"
                                ? "bg-yellow-500"
                                : "bg-green-500"
                          }`}
                        >
                          {task.priority}
                        </span>
                      </p>

                      <p className="text-sm mt-2">Due: {task.date}</p>
                    </div>
                    <div>
                      <button
                        className="block bg-red-800 text-white px-3 py-2 rounded mb-3"
                        onClick={() => handleDelete(task.id)}
                      >
                        Delete
                      </button>
                      <button
                        className="bg-yellow-400 text-white px-3 py-2 rounded"
                        onClick={() => navigate(`/add-task/${task.id}`)}
                      >
                        Update
                      </button>
                    </div>
                  </div>
                </div>);
              })}
            </div>
          )}
        </div>
      </div>
  ) 
}
export default Home