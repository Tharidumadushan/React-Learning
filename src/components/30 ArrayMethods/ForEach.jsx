const ForEach = ({nameList})=>{
    // For each does not return a elements. use to do calculations and not used in frontend 

    const newNameList = [];
    nameList.forEach((name,index)=>(newNameList.push(<li key={index}>{name}</li>)));

    return(
        <div>
            <h1>Name List (forEach)</h1>
            <ul>
                {nameList.forEach((name,index)=> (<li key={index}>{name}</li>))}
            </ul>
            <ul>
                {newNameList}
            </ul>
        </div>
    )
}

export default ForEach;