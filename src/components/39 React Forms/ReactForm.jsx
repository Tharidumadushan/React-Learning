import { useState } from "react";

function ReactForm (){
    //#region States
    const [username,setUsername] = useState("Name");
    const [password,setPassword] = useState("123");
    const [email,setEmail] = useState("sh@gmail.com");
    const [age,setAge] = useState(25);
    const [gender,setGender] = useState("Male");
    const [country,setCountry] = useState("Select your Country");
    const [hobbies,setHobbies] = useState([])
    //#endregion

    //#region Input Handler Functions
    const usernameHandler = (e)=>{
        setUsername(e.target.value);
    }

    const passwordHandler = (e)=>{
        setPassword(e.target.value);
    }

    const emailHandler = (e)=>{
        setEmail(e.target.value);
    }

    const ageHandler = (e)=>{
        setAge(e.target.value);
    }

    const genderHandler = (e)=>{
        console.log(e.target.value);
        setGender(e.target.value);
    }

    const countryHandler = (e)=>{
        console.log(e.target.value);
        setCountry(e.target.value);
    }

    const hobbiesHandler = (e)=>{
        if(e.target.checked){
            if(!hobbies.includes(e.target.value)){
                setHobbies([...hobbies,e.target.value]);
            }
        }else{
            const newHobbies = hobbies.filter((hobby)=> hobby !==e.target.value);
            setHobbies(newHobbies);
        }
    }

    //#endregion
    
    console.log(hobbies)
    return(
        <>
        <h3> This is a React Form </h3>
        <hr/>
        <form>
            <div>
                <label htmlFor="username">User Name: </label>
                <input type="text" name="username" value={username} onChange={usernameHandler}/>
            </div>
            <div>
                <label htmlFor="password">Password: </label>
                <input type="password" name="password" value={password} onChange={passwordHandler}/>
            </div>
             <div>
                <label htmlFor="email">email: </label>
                <input type="email" name="password" value={email} onChange={emailHandler}/>
            </div>
            <div>
                <label htmlFor="age">Age: </label>
                <input type="number" name="age" value={age} onChange={ageHandler}/>
            </div>
            <hr/>
            <div>
                <label>Gender: </label>
                <label><input type="radio" name="gender" id="1" value='Male' onChange={genderHandler} checked={gender==="Male"} />Male</label>
                <label><input type="radio" name="gender" id="2" value='Female' onChange={genderHandler} checked={gender==="Female"}  />Female</label>
            </div>

            <div>
                <label>Country:  </label>
                <select name="country" value={country} onChange={countryHandler}>
                    <option value={null}>Select your Country</option>
                    <option value="Sri Lanka">Sri Lanka</option>
                    <option value="India">India</option>
                    <option value="USA">USA</option>
                    <option value="Canada">Canada</option>
                    <option value="Germany">Germany</option>
                </select>
            </div>

            <div>
                <label>Hobbies: </label>
                <br/>
                <label><input type="checkbox" name="hobbies" value="Reading" onChange={hobbiesHandler}/>Reading</label>
                <label><input type="checkbox" name="hobbies" value="Traveling" onChange={hobbiesHandler}/>Traveling</label>
                <label><input type="checkbox" name="hobbies" value="Gaming" onChange={hobbiesHandler}/>Gaming</label>
                <label><input type="checkbox" name="hobbies" value="Sleeping" onChange={hobbiesHandler}/>Sleeping</label>
            </div>
        </form>
        </>
    )
}

export default ReactForm;