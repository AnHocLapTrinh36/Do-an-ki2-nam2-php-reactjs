import React from 'react'
import './styles.css';
import imageTomAndJerry from '../../assets/image_tomAnhJerry.jpg'
import { CiSearch } from 'react-icons/ci';
import { Link, useNavigate } from 'react-router-dom';
import config from '../../config';
const Header = () => {
  const navigate=useNavigate();
  const handleExit=()=>
  {
    config.ok=false;
    navigate("/login");
  }
  return (
    <div>
        <header className='header'>
            <div className="inner-header">
                <img src={imageTomAndJerry} className="inner-image"alt="" />
                <h1 className='text-xl font-bold title'>Admin Dashboard</h1>
            </div>
            {/* <form className="search">
              <div className="input-container">
                <input type="text"placeholder='search...'className='inner-search'/>
                <button type='submit' className='search-icon'><CiSearch /></button>
                </div>
            </form> */}
            {/* <div className="logout">
              <div className="inner-logout">
                <Link to="/login">Đăng xuất</Link>
              </div>
            </div> */}
            <div className="logout">
              <div className="inner-logout">
                <button onClick={handleExit} className='bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 px-4 rounded transition duration-300'>Đăng xuất </button>
              </div>
            </div>
        </header>
    </div>
  )
}

export default Header
