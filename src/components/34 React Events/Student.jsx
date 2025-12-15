import React, { useState } from "react";
import PropTypes from "prop-types"

const Student = ({name,age,hometown}) =>{

    const hadleWheel = (event)=>{
        console.log(event.deltaY);
        // React pass the state value automatically into the function
        setNewAge(prev => (event.deltaY > 0 ? prev + 1 : prev - 1));
    }

    var [newAge,setNewAge] = useState(age);

    return(
        <div>
            <h3>{name}</h3>
            <h3 onWheelCapture={hadleWheel}>{newAge}</h3>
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