import React from 'react'
import { Link } from 'react-router-dom';



const Nav = () => {
  return (
   <>
    <nav className="admin-nav">
      <div className="logo">
        <h2>Admin Panel</h2>
      </div>
      <ul className="nav-links">
        <li><Link to="/admin">Home </Link></li>
        <li><Link to="/admin/product/orderList">Order  </Link></li>
        <li><Link to="/admin/product">Product </Link></li>
        <li><Link to="/admin/brand">Brand </Link></li> 
        <li><Link to="/admin/customers">Customers</Link></li>
        <li><Link to="/admin/edit/:id">Edit </Link></li>  
        <li><Link to="/admin/articleList">Article </Link></li>  
        <li><Link to="/admin/category">Category </Link></li>  
        <li><Link to="/admin/article_topic">article_topic </Link></li>  
        <li><Link to="/admin/slider">Slide </Link></li>  
         
      </ul>
    </nav>
   </>
  )
}

export default Nav
