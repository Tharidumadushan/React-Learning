import { Component } from "react";
import TextField from "./TextField";
import LabeldTextField from "./LabeldTextField";
import Button from "./Button";
import ClickButton from "./ClickButton";
import HoverButton from "./HoverButton";
import AdvancedButton from "./AdvancedButton";

class HigherOrderComponent extends Component{

    render(){
        const NewLabeldTextField = LabeldTextField(TextField,"First Name");
        const NewClickButton = ClickButton(Button);
        const NewHoverButton = HoverButton(Button);

        const NewAdvancedButon = AdvancedButton(Button,false,true)
        const NewAdvancedButon02 = AdvancedButton(Button,true)

        return(
            <>
            <TextField></TextField>
            <br></br>
            <NewLabeldTextField/>
            <hr></hr>
            <Button text={"Normal Button"} />
            <NewClickButton text={"New Button"}/>
            <NewHoverButton text={"New Hover Button"}/>
            <hr></hr>
            <NewAdvancedButon text={"Advanced Click"}/>
            <hr></hr>
            <NewAdvancedButon02 text={"Advanced Hover"}/>
            </>
        )
    }
}

export default HigherOrderComponent;