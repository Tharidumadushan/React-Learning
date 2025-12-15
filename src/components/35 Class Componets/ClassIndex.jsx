import { Component } from "react";
import Student from "./Student";
import Search from "./Search";

class ClassComponentApp extends Component{
    //This must need to use props
    constructor(props){
        super(props);

        // State in class component
        this.state = {
          name:"Tharindu",
          age:28
        };
    }

    onSearch = (event)=>{
      this.setState({name:event.target.value})
    }

    // This will render the display HTML Elements
    render(){
      const {name,age} = this.state;
        return(<div className="App">
              <Student name={name} age={age} />
              <Search onSearch={this.onSearch}/>
            </div>)
    }
}

export default ClassComponentApp;