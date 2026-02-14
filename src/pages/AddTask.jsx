import { addDoc, collection, doc, getDoc, updateDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { db } from '../config/firebase/firebase'
import { useNavigate, useParams } from 'react-router-dom'

const AddTask = () => {
    const [input, setInput] = useState({
        name:'', priority:'', date:''
    })

    const handleChange = (e) => {
        setInput({...input, [e.target.id] : e.target.value })
    }
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        try {
          const fetchtask = async () => {
            if(id){
                const docRef = doc(db, "tasks", id );
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                  setInput(docSnap.data());
                }
            }
          }
    
          fetchtask();
          
        } catch (error) {
          console.log(error)
        }
      },[id])

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(input.name.trim() === ""){
            toast.error("Please Enter Task...");
            return;
        }
        if (input.priority.trim() === "") {
          toast.error("Please select Priority...");
          return;
        }
        if (input.date.trim() === "") {
          toast.error("Please Select Due Date...");
          return;
        }
        

        try {
            if(id){
                await updateDoc(doc(db, "tasks", id), input);
                toast.success("Task updated succesfully...");
            }else{
                await addDoc(collection(db, "tasks"), input);
                toast.success("Task Added succesfully...");
            }
            setInput({ name: "", priority: "", date: "" });
            navigate('/')
            
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div className="min-h-screen bg-zinc-800 flex justify-center ">
      <form
        className="mt-8 rounded-xl shadow-lg max-w-lg w-full"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-semibold pb-6 text-center text-gray-200">
          {id ? "Update Task" : "Add New Task"}
        </h2>

        <div className="mb-4">
          <label htmlFor="name" className="block text-gray-300 mb-2">
            Task Name :
          </label>
          <input
            type="text"
            id="name"
            placeholder="Task name"
            value={input.name}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <div className="mb-4">
          <label htmlFor="priority" className="block text-gray-300 mb-2">
            Priority :
          </label>
          <select
            id="priority"
            value={input.priority}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-200"
          >
            <option value="">Select Your priority </option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>

        <div className="mb-5">
          <label htmlFor="date" className="block text-gray-300 mb-2">
            Due Date:
          </label>
          <input
            type="date"
            id="date"
            value={input.date}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-2 rounded-lg px-3 hover:bg-blue-700 transition duration-300 mb-3"
        >
          {id ? "Update Task" : "Add Task"}
        </button>
        <button
        type='button'
          onClick={() => navigate("/")}
          className="w-full bg-teal-600 text-white py-2 rounded-lg px-3 hover:bg-teal-600 transition duration-300"
        >
          View Tasks
        </button>
      </form>
    </div>
  );
}

export default AddTask