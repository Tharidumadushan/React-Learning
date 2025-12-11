function ArrayFlat({nameList}){

    var arr1 = [...nameList,nameList[0],nameList[2]]

    // convert multivalue arrays into one array
    var arr2 = arr1.flat();

    return (
        <div>
            <h1>Array Flat </h1>
            <table border={1} cellPadding={10}>
                <tr>
                    <td>{JSON.stringify(arr1)}</td>
                </tr>
            </table>
            <hr />
            <h3>After Flat</h3>
            <table border={1} cellPadding={10}>
                <tr>
                    <td>{JSON.stringify(arr2)}</td>
                </tr>
            </table>
        </div>
    )
}

export default ArrayFlat