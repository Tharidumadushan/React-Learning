function ArraySplice({nameList}){

    // Add a values to array at a given index
    var arr1 = [...nameList]
    arr1.splice(3,0,"TestName")

    // Delete a value and add another into that index
    var arr2 = [...nameList]
    arr2.splice(2,1,"Replace")

    return (
        <div>
            <h1>Name list </h1>
            <table border={1} cellPadding={10}>
                {arr1.map((name,index)=>(
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}
            </table>
            <hr />
            <h3>Sorted List</h3>
            <table border={1} cellPadding={10}>
                {arr2.map((name,index)=>(
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}

export default ArraySplice