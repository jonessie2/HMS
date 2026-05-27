import { useState } from "react";

import api from "../services/api";

function Register(){
    const [user,setUser]=useState({
        username:"",
        password:""
    });

    const handleSubmit= async(e)=>{
        e.preventDefault();

        await api.post("/auth/register",user);
        alert("Registration successful! Please login.");
    };  

    return(
        <div className="flex items-center justify-center h-screen">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow-md w-80">
                <h1 className="text-2xl font-bold mb-4">
                    Register
                </h1>
                <input type="text" placeholder="Username" value={user.username} onChange={(e)=>setUser({...user, username:e.target.value})} className="w-full p-2 mb-4 border rounded"/>
                <input type="password" placeholder="Password" value={user.password} onChange={(e)=>setUser({...user, password:e.target.value})} className="w-full p-2 mb-4 border rounded"/>
                <button type="submit" className="w-full bg-green-500 text-white p-2 rounded">Register</button>
            </form>
        </div>
    )
}
export default Register;