import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './components/navbar';
import {v4 as uuidv4} from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

// import './App.css'

function App() {
  const [count, setCount] = useState(0)
  //input text h
  const [todo, settodo] = useState("")

  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    //ek baar chala ga sara todos ko load karaga
    let todoString=localStorage.getItem("todos")
    if(todoString){
    let todos =JSON.parse(todoString)
    
    settodos(todos)
    }
  }, [])
  

  //yeah sara todos ko hold karta h
  const [todos, settodos] = useState([])

  //local storage bnao ga
  const saveToLS=(params) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  
  const toggleFinished =(e) => {
    setshowFinished(!showFinished)
  }
  

  const handleedit = (e,id) => {
    let t=todos.filter(i=>i.id===id)
      settodo(t[0].todo)
      let newtodos=todos.filter(item=>{
      return item.id !== id
    });
    // newtodos[index].isCompleted=!newtodos[index].isCompleted
    settodos(newtodos)
    saveToLS()
  }

  const handledelete = (id) => {
        
    let newtodos=todos.filter(item=>{
      return item.id !== id
    });
    // newtodos[index].isCompleted=!newtodos[index].isCompleted
    settodos(newtodos)
    saveToLS()

  }

  const handleadd = () => {
    settodos([...todos, { id:uuidv4(), todo, isCompleted: false }])
    settodo("")
    saveToLS()
  }

  const handlechange = (e) => {
    settodo(e.target.value)
  }
  const handlecheckbox = (e) => {
    let id=e.target.name;
    let index=todos.findIndex(item=>{
      return item.id===id;
    })
    let newtodos=[...todos];
    newtodos[index].isCompleted=!newtodos[index].isCompleted
    settodos(newtodos)
    saveToLS()
  }

  
  return (
    <>

      <Navbar />



      <div className=" mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-1/2">
      <h1 className='font-bold text-center text-lg'>iTask-manage your todos at one place</h1>
        <div className="addTodo my-5  flex flex-col gap-4">
          <h2 className='text-lg font-bold'>Add a Todo</h2>
          <input  onChange={handlechange} value={todo} className='w-full  rounded-full p-5 py-1' type="text"  />
          <button onClick={handleadd} disabled={todo.length<=3}  className='bg-violet-800 hover:bg-violet-950 disabled:bg-violet-500 p-2 py-1 text-sm text-white rounded-md '>Save</button>
        </div>
      <input className='my-4' onChange={toggleFinished} type="checkbox" checked={showFinished}  /> show finished
        <h2 className='text-lg font-bold'>Your Todos</h2>

        <div className="todos">
          {todos.length===0 &&<div className='m-5' >No Todos To Display </div> }
          {todos.map(item => {
            
         return (showFinished ||!item.isCompleted) &&  <div key={item.id} className="todo flex md:w-1/2 my-3 justify-between">

          <div className='flex gap-5'>
          <input name={item.id} onChange={handlecheckbox} type="checkbox" checked={item.isCompleted}  id="" />

            <div className={item.isCompleted?"line-through":""}>{item.todo}</div>
             </div>

            <div className="buttons flex h-full">
              <button onClick={(e)=>handleedit(e,item.id)} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm text-white rounded-md mx-2'><FaEdit /></button>

              <button onClick={(e)=>{handledelete(item.id)}} className='bg-violet-800 hover:bg-violet-950 p-2 py-1 text-sm text-white rounded-md mx-2'><MdDelete /></button>

            </div>

          </div>
})}
        </div>

      </div>
    </>
  )
}

export default App
