import { use, useState } from "react";

function ReactForm02 (){

    // One states for all field
    const [fieldData,setFieldData] = useState({
        username:"Your Name",
        password:"123",
        email:"sh@gmail.com",
        age:20,
        gender:"Male",
        country:"Select your Country",
        hobbies:[],
    })

    // One functin to update all fields
    const fieldHandler = (e)=>{
        const{name,value,checked,type} = e.target;

        console.log(value);
        if(type === "checkbox"){
            if(checked){
                if(!fieldData[name].includes(value)){
                    setFieldData({...fieldData,[name]:[...fieldData[name],value]});
                }
        }else{
            const newHobbies = fieldData[name].filter((hobby)=> hobby !==value);
            setFieldData({...fieldData,[name]:newHobbies});
        }
        }else{
            setFieldData({...fieldData,[name]:value});
        }
    }

    
    console.log(fieldData)
    return(
        <>
        <h3> This is a React Form </h3>
        <hr/>
        <form>
            <div>
                <label htmlFor="username">User Name: </label>
                <input type="text" name="username" value={fieldData.username} onChange={fieldHandler}/>
            </div>
            <div>
                <label htmlFor="password">Password: </label>
                <input type="password" name="password" value={fieldData.password} onChange={fieldHandler}/>
            </div>
             <div>
                <label htmlFor="email">email: </label>
                <input type="email" name="email" value={fieldData.email} onChange={fieldHandler}/>
            </div>
            <div>
                <label htmlFor="age">Age: </label>
                <input type="number" name="age" value={fieldData.age} onChange={fieldHandler}/>
            </div>
            <hr/>
            <div>
                <label>Gender: </label>
                <label><input type="radio" name="gender" id="1" value='Male' onChange={fieldHandler} checked={fieldData.gender==="Male"} />Male</label>
                <label><input type="radio" name="gender" id="2" value='Female' onChange={fieldHandler} checked={fieldData.gender==="Female"}  />Female</label>
            </div>

            <div>
                <label>Country:  </label>
                <select name="country" value={fieldData.country} onChange={fieldHandler}>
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
                <label><input type="checkbox" name="hobbies" value="Reading" onChange={fieldHandler}/>Reading</label>
                <label><input type="checkbox" name="hobbies" value="Traveling" onChange={fieldHandler}/>Traveling</label>
                <label><input type="checkbox" name="hobbies" value="Gaming" onChange={fieldHandler}/>Gaming</label>
                <label><input type="checkbox" name="hobbies" value="Sleeping" onChange={fieldHandler}/>Sleeping</label>
            </div>
        </form>
        </>
    )
}

export default ReactForm02;