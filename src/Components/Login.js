import { useState } from 'react';
import Input from './Input';
import Button from "./Button";

function Login(props) {
  const [password,setPassword]= useState('');
  const[confirmPassword,setConfirmPassword]=useState('');
  const[error,setError]=useState('');

  const handleSignup=()=> {
    if(password!==confirmPassword){
      setError('Password doesnt match');
      return;
    }
    setError('');
    alert('signUp successful');
  };
  
  return (
   <div className="login-box flex items-center justify-center bg-gradient-to-br from-purple-600 to-pink-500">
     <div className="w-96 bg-white p-6 rounded-xl shadow-lg"></div>
      <h2>{props.title}</h2>

      <Input
        label="Username"
        type="text"
        placeholder="Enter username"
        
      />

      <Input
        label="Password"
        type="password"
        placeholder="Enter password"
        onChange={(e)=>setPassword(e.target.value)}
      />
      <Input
        label="confirm Password"
        type="password"
        placeholder="Confirm your password"
        onChange={(e)=>setConfirmPassword(e.target.value)}
      />
      {error && <p className='error'>{error}</p>}

      <Button onClick={handleSignup}  text="Sign Up"></Button> 
    </div>
  );
}

export default Login;
