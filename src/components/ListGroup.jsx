import React, { useContext } from 'react'
import ListGroupItem from './ListGroupItem'
import TodoContext from '../context/TodoContext'

const ListGroup = ({editTodo}) => {

  const {todos} = useContext(TodoContext)


  return (
   
     <ul >        
          {
            todos.map(todo =>{
                return<ListGroupItem key={todo.id} todo={todo} editTodo={editTodo}/>
            })
          }       
    
        
     </ul>
  )
}

export default ListGroup
