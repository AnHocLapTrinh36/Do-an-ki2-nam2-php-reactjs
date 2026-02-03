import React, { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom';

const account_infomation = () => {
    const[user,setUser]=useState({});
    const[searchParams]=useSearchParams();
    const userName=searchParams.get('userName');
    const navigate=useNavigate();
    useEffect(()=>{
        if(!userName)
        {   alert("vui long dang nhap");
            navigate("/login?user=1");
            return ;
        }
        fetch(`http://localhost/api/get-user.php?userName=${userName}`)
        .then((res=>res.json()))
        .then((data)=>{
            setUser(data)
        })
        .catch((err)=>console.log("loi khi fetch du lieu",err))
    },[userName]);
  return (
    <div className='p-6 min-h-screen bg-gray-100'>
        <h2 className='text-2xl font-bold mb-6 text-blue-600'>Thông tin tài khoản </h2>
        {
            user?(
                <div className="bg-white p-4 rounded-lg shadow-md space-y-4">
                    <div className=""><strong>UserName: </strong>{user.username}</div>
                    <div className=""><strong>Password: </strong>{user.PASSWORD}</div>
                    <div className=""><strong>Email: </strong>{user.email}</div>
                    <div className=""><strong>full_name: </strong>{user.full_name}</div>
                </div>
            ):(<p>đang tải thông tin ....</p>)
        }
    </div>
  )
}

export default account_infomation
