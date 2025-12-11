const ArrayMap = ({nameList})=>{
    return(
        <div>
            <h1>Full Name List (map)</h1>
            <ul>
                {nameList.map((student,index)=>{ return <li key={index}>{student}</li>})}
            </ul>
            
        </div>
    )
}

export default ArrayMap;