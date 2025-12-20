import React,{useState} from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {register} from '../services/authService.js'

const Register = ()=>{
    const [form,setForm] =useState({
        name:"",
        age:"",
        email:"",
        password:""
    })
    const navigate=useNavigate();

    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})

    }
    const handleSubmit =async(e)=>{
        try {
            e.preventDefault();
           register(form);
           navigate("/login");
            
        } catch (error) {
            toast.error.response.data.msg;
        }
       


    }

    return(
        <div>
            <div>
                <h3>Register form</h3>
                <form onSubmit={handleSubmit} >
                    <div><input onChange={handleChange} type="text" name="name" id="name" placeholder="Enter Name"/></div>
                    <div><input onChange={handleChange} type="number"  name="age" id="age" placeholder="Enter Age" /></div>
                    <div><input onChange={handleChange} type="email" name="email" id="email" placeholder="Enter Email"  /></div>
                    <div><input onChange={handleChange} type="password" name="password" id="password" placeholder="Enter Password"/></div>
                    <button type="submit">Register</button>
                </form>
            </div>
        </div>
    )
}

export default Register;