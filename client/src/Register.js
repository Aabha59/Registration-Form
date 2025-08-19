import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import './App.css'

function Register() {


  const  [name,setname]=useState();
  const [email,setemail]=useState();
  const [password,setpassword]=useState();

      
    const handleChangeName=(event)=>{
        setname(event.target.value);
        console.log(event.target.value);
    }


    const handleChangeEmail=(event)=>{
        setemail(event.target.value);
    }

    const handleChangePassword=(event)=>{
        setpassword(event.target.value);
    }

    const handleClick=(event)=>{
        event.preventDefault();
        try{
        const regdata=axios.post("http://localhost:5000/register",{name,email,password});
       
        alert("Registered Success");
        console.log("registered");

        }catch(error){
          console.log("Error");
        }       
    }

  return (

    <div>

          <input type="text" className="form-control" placeholder="First Name" onChange={handleChangeName} />
          <input type="email" className="form-control" placeholder="name@example.com" onChange={handleChangeEmail}/>
          <input type="password" className="form-control" placeholder="Password" onChange={handleChangePassword}/>
      <button type="button"  id="form " onClick={handleClick}>Register</button>


    </div>
   

  );
}

export default Register;
