import { useState } from "react";

export function CC2Index(){
    const[gender,setGender] = useState("");
    const pronounList = {
        'Mr':'Male',
        'Ms':'Female',
        'Miss':'Female',
    }

    const changePronoun = (event)=>{
        const selectedPronoun = event.target.value;
        setGender(pronounList[selectedPronoun] || "");
    }

    return(
        <>
            <label htmlFor="pronoun">Select Pronoun</label>
            <select key={'pronoun'} onChange={changePronoun}>
                <option value={""}>Select your pronoun</option>
                <option value={"Mr"}>Mr</option>
                <option value={"Ms"}>Ms</option>
                <option value={"Miss"}>Miss</option>
            </select>
            <br />
            <input onPaste={e=>console.log("You cant past here !")} placeholder="First Name"/>
            <input placeholder="Last Name"/>

            <div>
                <label htmlFor="">Male</label>
                <input type="radio" value="Male" name="gender" checked={gender==="Male"}/>
            </div>
            <div>
                <label htmlFor="">Female</label>
                <input type="radio" value="FeMale" name="gender" checked={gender==="Female"}/>
            </div>
            <hr />
            <p>{gender}</p>
        </>
    )
}