import { useState } from "react"

const AdvancedButton = (Wrapper,hover=false,click=false)=>{

    const FinalButton = (props)=>{
        const [count,setCount] = useState(0)

        const HoverTrigger = () => {
            setCount(prev => prev + 1);
        };

        const clickTrigger = () => {
        setCount(prev => prev + 1);
        };

        return(
            <>
            <Wrapper clickTrigger = {click? clickTrigger:null} HoverTrigger = {hover? HoverTrigger:null} {...props}/>
            <h4>{count}</h4>
            </>
        )
    }

    return FinalButton;
}

export default AdvancedButton;