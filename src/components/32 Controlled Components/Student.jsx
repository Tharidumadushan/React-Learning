import React from "react";
import PropTypes from "prop-types"

const Student = ({name,age,hometown}) =>{
    return(
        <div>
            <h3>{name}</h3>
            <h3>{age}</h3>
            <h3>{hometown}</h3>
        </div>
    )
}

Student.prototype = {
    name: PropTypes.string,
    age: PropTypes.number,
    hometown: PropTypes.string
}


export const text = 10;
export default Student; // This is the main export 