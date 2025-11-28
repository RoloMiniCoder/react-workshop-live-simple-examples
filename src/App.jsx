import { useState } from "react"
import Profile from "./Profile"

export default function App() {
  const [name, setName] = useState(null);

  function handleNameChange(e) {
    setName(e.target.value)
  }

  return (
    <>
      <form>
        <input type="text" onChange={handleNameChange} />
      </form>
      <Profile name={name} />
    </>
  )
}
