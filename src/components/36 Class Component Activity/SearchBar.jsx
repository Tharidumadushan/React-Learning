import { Component } from "react"

class SearchBar extends Component{
    constructor(props){
        super(props)
    }

    handlerSearch = (event)=>{
        this.props.onSearch(event) // This is from app.js
    }

    render(){
        return(
        <div className="form-container">
            <form className="form-wrapper">
                <input id="search" value={this.props.searchText} type="text" placeholder="Search for. . ." onChange={this.handlerSearch}/>
            </form>
        </div>
    )
    }

}

export default SearchBar