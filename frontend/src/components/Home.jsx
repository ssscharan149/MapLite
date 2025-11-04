import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'

function Home() {
  const [data,setData] = useState('')
  useEffect(() => {
    axios.get("http://localhost:5000/api")
    .then((res) => setData(res.data))
    .catch((err) => console.error("error while connecting backend to frontend"))
  },[])
  return (
    <div>
      {data}
    </div>
  )
}
export default Home