import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Form from './components/Form'
import ListGroup from './components/ListGroup'
import { TodoProvider } from './context/TodoContext'

const App = () => {

  return (

   <TodoProvider>
     <Navbar/>
     <h1 className='text-2xl text-center font-bold py-4'>Todo App</h1>
     <Form />
     <ListGroup />
     
  </TodoProvider>
  )
}

export default App
