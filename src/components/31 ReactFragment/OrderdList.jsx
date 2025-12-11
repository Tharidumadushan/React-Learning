function OrderdList({nameList}){
    return(
        <div>
            <h3>This will render in a |div|</h3>
            <ol>
                {nameList.map((name,index)=>(<li key={index}>{name}</li>))}
            </ol>
        </div>
    )

}

export default OrderdList;