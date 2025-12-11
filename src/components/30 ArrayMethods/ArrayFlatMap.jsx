function ArrayFlatMap({nameList}){

    var arr1 = nameList.map((name)=>(name.split("")));

     var arr2 = nameList.flatMap((name)=>(name.split("")));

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

export default ArrayFlatMap