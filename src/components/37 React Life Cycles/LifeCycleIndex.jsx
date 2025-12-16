import { Component } from "react";
import Students from "./Students";
import Search from "./Search";

class LifeCycleIndex extends Component{
    constructor(props){
        super(props);
        this.state = {
            name:"Ruwan",
            age: 28,
            searchText: ''
        };
    }
    onSearch = (event)=>{
        this.setState({name: event.target.value })
    }

    render(){
        const {name,age} = this.state

        return(
            <div>
                <h1>React - LIfe Cycles</h1>
                <Search search={this.onSearch}/> 
            <hr />
            <Students name={name} age={age}/>
            </div>
        )
    }
}

export default LifeCycleIndex;