import { useEffect, useState } from "react"
import TechItem from "./TechItem"
import NestedComponent from "./NestedComponent"
import { ExampleContext } from "../Contexts"

const technologyInfo = [
    { name: 'Node', img: 'node-logo.png' },
    { name: 'React', img: 'react-logo.png' },
    { name: 'Javascript', img: 'javascript-logo.png' },
]

export default function Profile(props) {
    const [followers, setFollowers] = useState(null)
    const [favorite, setFavorite] = useState(null);

    useEffect(() => {
        (async function fetchData() {
            const response = await fetch(`https://api.github.com/users/rolominicoder`)
            const parsed = await response.json()
            setFollowers(parsed.followers)
        })()
    }, [])

    return (
        <>
            <h1>My webpage</h1>
            <p>My name is {props.name} and I'm learning some:</p>
            <ul>
                {technologyInfo.map(item => <TechItem key={item.name} name={item.name} img={item.img} handleClick={() => setFavorite(item.name)} />)}
            </ul>
            <ExampleContext value={favorite}>
                <NestedComponent />
            </ExampleContext>
            <ExampleContext value='This is another Context with the same name but different value!'>
                <NestedComponent />
            </ExampleContext>
            <NestedComponent />
            {followers && <p>I have like {followers} followers on Github!</p>}
        </>
    )
}