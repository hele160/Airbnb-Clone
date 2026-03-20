import { memo } from "react"
import { EntireWrapper } from "./style"


const Entire = memo(() => {
  return (
    <EntireWrapper>
      <div className="filter">filter-section</div>
      <div className="rooms">room-section</div>
      <div className="paginatioin">room-section</div>
    </EntireWrapper>
  )
})

export default Entire