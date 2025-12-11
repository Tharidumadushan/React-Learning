const ArrayFindIndex = ({nameList,numberList})=>{

    // itarate throu the list and get first items that statisfy the condition
    const max = numberList.findIndex((num)=>(num > 3));

    const text = nameList.findIndex((name)=>(name.includes('h')));

    return(
        <div>
            <h1>First Number (index) {">"} 5</h1>
            <table border={1} cellPadding={5}>
                <tr>
                    {numberList.map((name,index)=> (<td key={index}>{name}</td>))}
                </tr>
            </table>
            <hr></hr>
            <p>{max}</p>

            <hr></hr>
            <hr></hr>
            <h1>First (index) with "h"</h1>
            <table border={1} cellPadding={5}>
                <tr>
                    {nameList.map((name,index)=> (<td key={index}>{name}</td>))}
                </tr>
            </table>
            <hr></hr>
            <p>Name... {text}</p>
        </div>
    )
}

export default ArrayFindIndex;