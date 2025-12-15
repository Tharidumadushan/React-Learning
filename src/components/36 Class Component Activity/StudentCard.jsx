import React, { Component } from "react";
import Student from "./Student";

class StudentCard extends Component{
    constructor(props){
        super(props);
    }

    render(){
        return(
        <div className="st-card">
            <img 
                src="https://cdn.pixabay.com/photo/2019/05/21/22/21/boy-4220282_1280.png"
                alt = ""
                className="student-image"
            />
            <Student name={this.props.name} age={this.props.age} hometown={this.props.hometown}/>
        </div>
    )
    }
}


export default StudentCard;