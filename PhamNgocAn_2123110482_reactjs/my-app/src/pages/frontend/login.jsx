import React, { useState } from 'react'
import './styles2.css';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import config from '../../config/index';
const login = () => {
    const navigate=useNavigate();
    const [username,setUsername]=useState('');
    const [password,setPassword]=useState('');
    const[searchParams]=useSearchParams();
    const user=searchParams.get('user');
    const handleSubmit=(e)=>{
        config.userName=username;
        config.password=password;
        e.preventDefault();
        if(user){
            fetch("http://localhost/api/loginUser.php",
            {
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({username,password})
            }
        )
        .then(res=>res.json())
        .then(data=>{
            if(data.success)
            {
                console.log("ok");
                navigate("/");
                config.okUser=true;
            }
            else
            {
                alert(data['message']);
            }
        })
        .catch(err=>console.error("loi dang nhap",err));
        }else{
     
        fetch("http://localhost/api/login.php",
            {
                method:'POST',
                headers:{
                    'Content-Type':'application/json'
                },
                body:JSON.stringify({username,password})
            }
        )
        .then(res=>res.json())
        .then(data=>{
            if(data.success)
            {
                config.ok=true;
                navigate('/admin?ok=1');
            }   
            else{
                alert("tai khoan hoac mat khau khong dung");
            }
        })
        .catch(err=>console.log("loi khong the dang nhap",err));
    }
    };
  return (
    <div className="loginForm">
    <div className="login-container">
        <h2>Đăng Nhập </h2>
        <form onSubmit={handleSubmit}>
            <div className="input-group">
                <label htmlFor="username">Tên đăng nhập </label>
                <input type="text"
                       id="username"
                       name="username"
                       value={username}
                       onChange={(e)=>setUsername(e.target.value)}
                       required
                 />
            </div>
            <div className="input-group">
                <label htmlFor="password">Mật khẩu</label>
                <input type="password" 
                 value={password}
                 id="password"
                 name="password"
                 onChange={(e)=>setPassword(e.target.value)} />
            </div>
            <button type="submit" className='btn-submit'>Đăng nhập</button>
        </form>
        <div className="dangKi mb-2">
        <Link to="/login/regester" className="dangKi pb-2">{user?("đăng kí tài khoản"):("")} </Link>
        </div>  
        <Link to={`/login/account_infomation?userName=${config.userName}`} className="dangKi pb-2">{user?("thông tin tài khoản "):("")} </Link>
    </div>
    </div>
  )
}

export default login
