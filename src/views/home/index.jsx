import { memo, useEffect,useState } from "react"
import RayRequest from "@/services"


const Home = memo(() => {
  const [highscore ,setHighScore] = useState([])
  useEffect(()=>{
    RayRequest.get({ url: "/home/highscore"}).then(res => {
      setHighScore(res)
    })
  },[])
  return (
    <div>
      <h2>{highscore.title}</h2>
      <h4>{highscore.subtitle}</h4>
    </div>
  )
})

export default Home