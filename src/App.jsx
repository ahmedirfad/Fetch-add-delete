import axios from 'axios'
import React, { useEffect, useState } from 'react'

function App() {

  const [text,setText] = useState("")
  const [user,setUser] = useState([])

  useEffect(() => {
    axios.
    get("https://jsonplaceholder.typicode.com/users")
    .then((res) => setUser(res.data))
  }, [])

  const handleAdd = () => {
    if(!text) return 

    const newText = {
      id: Date.now(),
      name: text,
    }
    setUser([...user,newText])
    setText("")
  }

  const deleteTodo = (id) => {
    setUser(user.filter((t) => t.id !== id))
  }
  return (
    <div>
      <h2> Users </h2>

      <input 
      value={text}
      onChange={(e) => setText(e.target.value)}/>

      <button onClick={handleAdd}>Add </button>

<ul>
    {user.map ((t) => (
      <li key={t.id}> 
      {t.name}
      <button onClick={() =>deleteTodo(t.id)}>Delete</button>
      </li>
    ))}
    </ul>
    </div>
  )
}

export default App

