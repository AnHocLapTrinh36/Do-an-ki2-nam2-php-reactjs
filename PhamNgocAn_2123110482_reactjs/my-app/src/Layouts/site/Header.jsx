import React, { useState } from 'react'
import Logo from "../../assets/logo.webp";
import { FaRegUserCircle } from "react-icons/fa";


import { RiShoppingBag2Line } from "react-icons/ri";
import { GoSearch } from "react-icons/go";
import { FcLikePlaceholder } from "react-icons/fc";
import { Link, useNavigate } from 'react-router-dom';
const Header = () => {
  const navigate=useNavigate();
  const [keyword,setKeyword]=useState('');
  const handleSearch=(e)=>{
    e.preventDefault();
    if(keyword.trim()!=='')
    {
      navigate(`/SearchProduct?keyword=${encodeURIComponent(keyword)}`);
    }
  };
  return (
    <>
      <header className="myHeader ">
            <div className="container mx-auto">
              <div className="flex py-1 gap-5 items-center">
                <Link to="/login" className=" basis-3/12">
                  <img src={Logo} className="max-w-[180px] h-auto" alt="" />
                </Link>
                <div className=" basis-6/12">
                  <form onSubmit={handleSearch} className="w-10/12 relative">
                    <input
                      type="search"
                      value={keyword}
                      onChange={(e)=>setKeyword(e.target.value)}
                      placeholder="Tìm kiếm..."
                      className="border border-red-200 h-12 w-full   rounded-full px-4 pr-12"
                    />
                    <button
                      type="submit"
                      className="absolute right-1 top-1 h-10 w-10 rounded-full bg-red-400 flex items-center justify-center"
                    >
                      <GoSearch className="text-2xl" />
                    </button>
                  </form>
                </div>
                <div className=" basis-3/12">
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <div className="flex flex-col items-center">
                        <FcLikePlaceholder className="text-3xl " />
                        <Link to="#" className="whitespace-nowrap mt-1">
                          Yêu thích
                        </Link>
                      </div>
                    </div>
                    <div className="">
                      <div className="flex flex-col items-center">
                        <Link to="/login?user=1">
                        <FaRegUserCircle className="text-3xl text-red-400" />
                        </Link>
                        <Link to="/login?user=1" className="whitespace-nowrap mt-1">
                          Tài khoản
                        </Link>
                      </div>
                    </div>
                    <div className="">
                      <Link to="/shoppingCart" className="flex flex-col items-center">
                        <RiShoppingBag2Line className="text-3xl text-red-400" />
                        <span>Giỏ hàng</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>
    </>
  )
}

export default Header
