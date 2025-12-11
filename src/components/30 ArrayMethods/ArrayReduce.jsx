const ArrayReduce = ({numberList})=>{

    const sum = numberList.reduce((total,num)=>(total+num),10);
    return(
        <div>
            <h1>Number List (Reduce)</h1>
            <ul>
                {numberList.map((student,index)=> (<li key={index}>{student}</li>))}
            </ul>
            <hr/>
            <p>Total = {sum}</p>
        </div>
    )
}

export default ArrayReduce;