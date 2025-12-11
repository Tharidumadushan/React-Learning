function ArraySlice({nameList}){

    // Easy slice a array
    const NormalSlice = [nameList[3],nameList[4],nameList[5]];
    const slicedNames = nameList.slice(3,6);

    return (
        <div>
            <h1>Name list </h1>
            <table border={1} cellPadding={10}>
                {NormalSlice.map((name,index)=>(
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}
            </table>
            <hr />
            <h3>Sorted List</h3>
            <table border={1} cellPadding={10}>
                {slicedNames.map((name,index)=>(
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}

export default ArraySlice