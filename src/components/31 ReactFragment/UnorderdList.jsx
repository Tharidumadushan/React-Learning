function UnorderdList({nameList}){
    return(
        // <Fragment> </Fragment>
        <>
        <h3>This will rendern directly without |div| tags</h3>
            <ul>
                {nameList.map((name,index)=>(<li key={index}>{name}</li>))}
            </ul>
        </>
    )

}

export default UnorderdList;