import { useState } from "react";

export default function TechItem({ name, img, handleClick }) {
    const [counter, setCounter] = useState(0)

    function clickHandler() {
        setCounter(counter + 1)
        console.log(`I love ${name} so much, I clicked it ${counter} times!`)
        handleClick();
    }

    return (
        <li>
            {name} was clicked {counter} times.
            <img onClick={clickHandler} src={img} alt={`${name} logo`} />
        </li>
    )
}