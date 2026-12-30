const { useState } = React;

export default function App() {

  const [query, setQuery] = useState("")
  const [todos, setTodos] = useState([])
  const [newText, setNewText] = useState("")

  const addTodoHandler = ()=>{
    setTodos(prev=>[...prev, {id: Date.now(), text: query, isComplete: false, isEdit: false}])
    setQuery("")
  }

  const completeHandler = (id)=>{
    setTodos(prev=> prev.map(item=>item.id === id ? {...item, isComplete:!item.isComplete} : item))
  }

    const editHandler = (id)=>{
    setTodos(prev=> prev.map(item=>item.id === id ? {...item, isEdit: true} : item))
     const editedTodo = todos.filter(item=> item.id=== id)
    setNewText(editedTodo[0].text)
  }


    const saveHandler = (id)=>{
    setTodos(prev=> prev.map(item=>item.id === id ? {...item, text: newText, isEdit: false} : item))
  }

    const cancelHandler = (id)=>{
    setTodos(prev=> prev.map(item=>item.id === id ? {...item, isEdit: false} : item))
  }

  const deleteHandler = (id) => {
    setTodos(todos.filter(item=>item.id !== id))
  }


  return(
    <>
    <input type="text" value={query} onChange={(e)=> setQuery(e.target.value)} />
    <button disabled={query.trim()===""} onClick={()=> addTodoHandler()}>add todo</button>
    {todos.map(todo=> (
      <div key={todo.id} style={{display:'flex'}}>
     <input type="checkbox" value={todo.isComplete} onChange={()=> completeHandler(todo.id)} /> 
     {todo.isEdit ?
      (
        <>
        <input type="text" value={newText} onChange={(e)=>setNewText(e.target.value)} />
        <button onClick={()=>saveHandler(todo.id)}>Save</button>
        <button onClick={()=>cancelHandler(todo.id)}>Cancel</button>
        </>
      ) : 
      <p  style={{textDecoration: todo.isComplete ? 'line-through': 'none'}}>{todo.text} <button onClick={()=> deleteHandler(todo.id)}>Delete todo</button></p>}
     <button onClick={()=> editHandler(todo.id)}>Edit todo</button>
     
     </div>
      
      ))}
    </>
  )
}

