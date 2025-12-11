import { useState } from "react"

const ArrayFilter = ({nameList})=>{

    const [text,settext] = useState("");
    const filterList = (event)=>{
        settext(event.target.value)
    }

    const filterdList = nameList.filter((name)=>( name.startsWith(text)))

    return(
        <div>
            <h1>Filterd Name List (Filter)</h1>
            <input id="inputText" placeholder="Filter names" onChange={filterList}/>
            <ul>
                {filterdList.map((student,index)=> (<li key={index}>{student}</li>))}
            </ul>
        </div>
    )
}

export default ArrayFilter;