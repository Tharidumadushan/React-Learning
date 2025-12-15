import React, { Component } from "react";

class Student extends Component{
    constructor(props){
        super(props)
    }

    render(){
        const {name,age,hometown} = this.props
        
        return(
        <div>
            <h3>{name}</h3>
            <h3>{age}</h3>
            <h3>{hometown}</h3>
        </div>
       )
    }
}

export default Student; // This is the main export 