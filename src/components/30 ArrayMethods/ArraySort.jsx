
const ArraySort = ({nameList})=>{

    const sortedNames = [...nameList].sort((a,b)=>(a.localeCompare(b)))

    return (
        <div>
            <h1>Name list </h1>
            <table border={1} cellPadding={10}>
                {nameList.map((name,index)=>(
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}
            </table>
            <hr />
            <h3>Sorted List</h3>
            <table border={1} cellPadding={10}>
                {sortedNames.map((name,index)=>(
                    <tr>
                        <td key={index}>{index}</td>
                        <td>{name}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}

export default ArraySort