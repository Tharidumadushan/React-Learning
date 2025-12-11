import { useState } from "react"

const ArraySom = ({nameList})=>{
    const [text,settext] = useState("")
    const status = nameList.some((name)=>(name.includes(text)))

    const search = (event)=>{
        settext(event.target.value)
    }

    return (
        <div>
            <h1>Check if any name includes </h1>
            <input id="input" placeholder="enter name" onChange={search}/>
            <table border={1} cellPadding={10}>
                {nameList.map((name,index)=>(
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}
            </table>
            <hr />
            <p>{status? "Yes":"No"}</p>
        </div>
    )
}

export default ArraySom