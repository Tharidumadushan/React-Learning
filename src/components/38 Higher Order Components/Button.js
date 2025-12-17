function Button ({text,clickTrigger,HoverTrigger}){

    const mouseClick = (e)=>{
        if(clickTrigger){clickTrigger()}
    }

    const mouseHover = (e)=>{
        if(HoverTrigger){HoverTrigger()}
    }

    return(
        <div>
            <button onClick={mouseClick} onMouseOver={mouseHover}>{text}</button>
            <hr></hr>
        </div>
    )
}

export default Button;