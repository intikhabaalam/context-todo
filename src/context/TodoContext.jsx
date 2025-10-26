import { createContext, useState } from "react"

const TodoContext = createContext()


export const TodoProvider = ({children}) =>{


     
const [todos,setTodos]= useState(
[{id:1,text:"WakeUp"},
 {id:2,text:"Eat"},
 {id:3,text:"Code"},
 {id:4,text:"Sleep"},
 {id:5,text:"Wakeup"},
 {id:6,text:"Repeat"}
])

const[edit,setEdit]=useState({
  todo:{},
  isEidt:false
})
   
const removeTodo =(id)=>{
setTodos(todos.filter(todo =>todo.id !== id))
}

const addTodo = (text)=>{
  setTodos([{id:crypto.randomUUID(),text:text},...todos])
}

const editTodo = (todo)=>{

  setEdit({
    todo:todo,
    isEdit:true
  })


}
  const updateTodo = (updatedTodo)=>{
    setTodos(todos.map(todo =>
      {
        if (todo.id === updatedTodo.id){
          return updatedTodo
        }else{
          return todo
        }
    }))

    setEdit({todo :{}, isEdit: false})
  }


    return(

        <TodoContext.Provider value={{todos,edit,addTodo,removeTodo,editTodo,updateTodo}}>
            {children}
        </TodoContext.Provider>
    )

}

export default TodoContext

