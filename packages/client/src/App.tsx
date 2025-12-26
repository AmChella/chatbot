import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("")

  useEffect(() => {
    fetch("/api/health")
      .then(response => response.json())
      .then(data => setMessage(data.status));
  }, []);

  return (
    <>
      <p className='font-bold p-4 text-4xl'>{message}</p>
    </>
  )
}

export default App
