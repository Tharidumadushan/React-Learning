import { Component } from "react";

function LabeldTextField(NormalTextField,labelText){
    class finaleTextField extends Component{
        render(){
            return(
                <>
                <div>{labelText}</div>
                <NormalTextField color='red'/>
                </>
                
            )
        }
    }

    return finaleTextField;
}

export default LabeldTextField;