import React, { useState } from 'react'

const regester = () => {
    const [formData,setFormData]=useState({
        userName:'',
        password:'',
        password_two:'',
        email:'',
        fullName:''
    })
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }));
    };
    const handleSubmit=(e)=>{
        e.preventDefault();
        const formToSend=new FormData();
        formToSend.append("userName",formData.userName);
        formToSend.append("password",formData.password);
        formToSend.append("password_two",formData.password_two);
        formToSend.append("email",formData.email);
        formToSend.append("fullName",formData.fullName);
        fetch("http://localhost/api/regester_user.php",{
            method:"POST",
            body:formToSend
        })
        .then((res)=>res.json())
        .then(data=>{
            if(data.success)
            {
                alert("dang ki thanh cong");
            }
            else
            {
                alert("dang ki khong thanh cong "+data.message);

            }
        })
        .catch((err)=>console.log("loi khi fecth du lieu",err));
    }
  return (
    <form onSubmit={handleSubmit}className='p-6 bg-gray-100 min-h-screen'>
    <h2 className='text-2xl font-bold mb-6 text-orange-300'>Đăng kí tài khoản </h2>
        <div className="mb-3">
        <label htmlFor="userName">UserName: </label>
        <input type="text" name='userName' id='userName'onChange={handleChange} className='p-2 border rounded-xl w-full' required/>
        </div>
        <div className="mb-3">
        <label htmlFor="password">Password: </label>
        <input type="password" name='password' id='password'onChange={handleChange} className='p-2 border rounded-xl w-full' required/>
        </div>
        <div className="mb-3">
        <label htmlFor="password_two">confirm password: </label>
        <input type="password" name='password_two' id='password_two'onChange={handleChange} className='p-2 border rounded-xl w-full' required/>
        </div>
        <div className="mb-3">
        <label htmlFor="email">Email: </label>
        <input type="email" name='email' id='email'onChange={handleChange} className='p-2 border rounded-xl w-full' required/>
        </div>
        <div className="mb-3">
        <label htmlFor="fullName">fullName: </label>
        <input type="text" name='fullName' id='fullName'onChange={handleChange} className='p-2 border rounded-xl w-full' required/>
        </div>
        <div className="button  flex justify-center">
        <button type='submit'className='bg-green-600 hover:bg-red-600 text-white px-6 py-2 rounded-xl'>Đăng kí </button>
        </div>
    </form>
  )
}

export default regester
