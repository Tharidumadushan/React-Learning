import React from "react";
import Student from "./Student";
import PropTypes from "prop-types"

const StudentCard = ({name,age,hometown})=>{
    return(
        <div className="st-card">
            <img 
                src="https://cdn.pixabay.com/photo/2019/05/21/22/21/boy-4220282_1280.png"
                alt = ""
                className="student-image"
            />
            <Student name={name} age={age} hometown={hometown}/>
        </div>
    )
}
 // Add with prop type library. only use with js
StudentCard.prototype = {
    name: PropTypes.string,
    age: PropTypes.number,
    hometown: PropTypes.string
}

export default StudentCard;