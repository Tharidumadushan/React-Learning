const SearchBar = ({onSearch,searchText})=>{

    const handlerSearch = (event)=>{
        onSearch(event) // This is from app.js
    }

    return(
        <div className="form-container">
            <form className="form-wrapper">
                <input id="search" value={searchText} type="text" placeholder="Search for. . ." onChange={handlerSearch}/>
            </form>
        </div>
    )
}

export default SearchBar