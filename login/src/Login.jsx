import React, { useState } from 'react'
import axios from 'axios'
function Login() {
    const [email,setemail] = useState('');
    const [password,setpassword]  = useState('');
    const [msg,setmsg] = useState('');
    const handlesubmit = async()=>{
        try{
        // Gmail validation
        if (!email.endsWith("@gmail.com")) {
            setmsg("Email must end with @gmail.com");
            return;
        }

        // Strong password validation
        const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

        if (!passwordRegex.test(password)) {
            setmsg("Password must be at least 6 characters and include letters & numbers");
            return;
        }
            const res = await axios.post('http://localhost:3005/login',{
                email,password,});
                console.log(res.data); 
                setmsg(res.data.message); }
                catch (err) 
                { console.log(err); }
            }
  return (
    <div className='login-container'>
    
        <div className='login_box'>
            <p>Email</p>
            <input type="text"
            onChange={(e)=>setemail(e.target.value)}
             />
             
        
        
              <p>Password</p>
              <input type="text" 
              onChange={(e)=>setpassword(e.target.value)}/>
         <p className='text-center'>{msg}</p>
        <button className='btn btn-primary'
        onClick={handlesubmit} >Submit</button>
       
        </div>
        
    </div>
  )
}

export default Login