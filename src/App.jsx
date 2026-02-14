import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import AddTask from './pages/AddTask'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Toaster />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/add-task' element={<AddTask />} />
          <Route path="/add-task/:id" element={<AddTask />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App