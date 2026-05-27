import { useState } from "react";

function Login(){
    const [username,setUsername]=useState("");
    const [password,setPassword]=useState("");

    const handleLogin=(e)=>{
        e.preventDefault();

        alert("Login functionality not implemented yet")
    };

    return(
        <div className="flex items-center justify-center h-screen">
            <form onSubmit={handleLogin} className="bg-white p-6 rounded shadow-md w-80">
                <h1 className="text-2xl font-bold mb-4">
                    Login
                </h1>
                <input type="text" placeholder="Username" value={username} onChange={(e)=>setUsername(e.target.value)} className="w-full p-2 mb-4 border rounded"/>
                <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} className="w-full p-2 mb-4 border rounded"/>
                <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Login</button> 
             </form>
             </div>
    )
}
export default Login;