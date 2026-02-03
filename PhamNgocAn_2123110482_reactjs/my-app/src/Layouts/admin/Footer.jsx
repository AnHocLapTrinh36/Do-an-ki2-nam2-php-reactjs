import React from 'react'
import './styles.css';
import { Link } from 'react-router';
const Footer = () => {
  return (
    <footer className='admin-footer'>
      <div className="footer-content">
        <p>shop tam.thap.luc</p>
        <div className="footer-links">
          <Link to="/admin/Footer/dieuKhoanSuDung" className="footer-link">Điều khoản sử dụng </Link>
          <Link to="/admin/Footer/chinhSachBaoMat"className="footer-link">Chính sách bảo mật </Link>
          <Link to="/admin/Footer/lienHe"className="footer-link">Liên hệ </Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
