import { useContext } from "react"
import { ExampleContext } from "../Contexts"

export default function DeeplyNestedComponent() {

    const data = useContext(ExampleContext)

    return (
        <>
            {data && <p>{data}</p>}
        </>)
}