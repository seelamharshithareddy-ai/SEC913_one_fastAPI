import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { imgurl } from './lib';
import './App.css';

const App = () => {
    const [isSignin, setIsSignIn] = useState(true);
    const finput = useRef();

    // 🔹 States
    const [name, setName] = useState("");
    const [mobile, setMobile] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    useEffect(()=>{
        finput.current.focus();
    },[]);

    function switchWindow(){
        setIsSignIn(prev => !prev);
        finput.current.focus();
    }

    // 🔥 LOGIN (same as reference)
    const signin = async () => {
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/login",
                {
                    email: email,
                    password: password
                }
            );

            console.log(response.data);

            if(response.data.status === 1){
                alert("Login Success: " + response.data.name);
            } else {
                alert("Invalid Credentials");
            }

        } catch (error) {
            console.error(error);
            alert("Login Error");
        }
    };

    // 🔥 REGISTER (same as reference)
    const signup = async () => {
        try {
            const response = await axios.post(
                "http://127.0.0.1:8000/register",
                {
                    name: name,
                    mobile: mobile,
                    email: email,
                    password: password
                }
            );

            console.log(response.data);

            alert(response.data.message); // ✅ success message

            setIsSignIn(true); // switch to login

        } catch (error) {
            console.error(error);

            if (error.response) {
                alert(error.response.data.detail); // 👉 "Email already exists"
            } else {
                alert("Something went wrong!");
            }
        }
    };

    return (
        <div className='app'>
            <div className='container' key={isSignin ? "signin" : "signup"}>
                <div className='container-header'>
                    <label>{isSignin ? "Login": "Create Account"}</label>
                    <img src={imgurl + "logo.png"} alt='' />
                </div>

                <div className='container-content'>
                    {isSignin? 
                        <>
                        <label>Username*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input 
                                type='text'
                                ref={finput}
                                placeholder='Enter email id'
                                onChange={(e)=>setEmail(e.target.value)}
                            />
                        </div>

                        <label>Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "padlock.png"} />
                            <input 
                                type='password'
                                placeholder='Enter password'
                                onChange={(e)=>setPassword(e.target.value)}
                            />
                        </div>

                        <button onClick={signin}>Let's start</button>

                        <label onClick={switchWindow}>
                            Don't have an account? <span>Sign up</span>
                        </label>
                        </>
                    :
                        <>
                        <label>Full Name*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input 
                                type='text'
                                ref={finput}
                                placeholder='Enter full name'
                                onChange={(e)=>setName(e.target.value)}
                            />
                        </div>

                        <label>Mobile Number*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input 
                                type='text'
                                placeholder='Enter mobile number'
                                onChange={(e)=>setMobile(e.target.value)}
                            />
                        </div>

                        <label>Email Address*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input 
                                type='text'
                                placeholder='Enter email id'
                                onChange={(e)=>setEmail(e.target.value)}
                            />
                        </div>

                        <label>Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input 
                                type='password'
                                placeholder='Enter password'
                                onChange={(e)=>setPassword(e.target.value)}
                            />
                        </div>

                        <label>Re-type Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input type='password' placeholder='Re-type password' />
                        </div>

                        <button onClick={signup}>Register</button>

                        <label onClick={switchWindow}>
                            Already have an account? <span>Sign in</span>
                        </label>
                        </>
                    }
                </div>

                <div className='container-footer'>
                    Copyright s9_80052 @ 2026. All rights reserved.
                </div>
            </div>
        </div>
    );
};

export default App;