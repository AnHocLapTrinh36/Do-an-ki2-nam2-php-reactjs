import React from 'react'
import { Link } from 'react-router';
const Nav = () => {
  return (
  <nav className="mainMenu  py-4">
              <div className="container mx-auto">
                <ul className="flex justify-center gap-6 text-lg font-medium">
                  <li>
                    <Link to="/">Trang chủ</Link>{" "}
                  </li>
                  <li>
                    <a href="/article_show" className="hover:text-red-500">
                      Bài viết 
                    </a>
                  </li>
                  <li>
                    <a href="/introduce" className="hover:text-red-500">
                      Giới thiệu {" "}
                    </a>
                  </li>
                  <li>  
                    <Link to="/slider" className="hover:text-red-500">
                      Tin tức{" "}
                    </Link>
                  </li>
                  <li>
                    <Link to="/lienHe" className="hover:text-red-500">
                      Liên hệ{" "}
                    </Link>
                  </li>
                  <li>
                    <Link to="/heThongCuaHang" className="hover:text-red-500">
                      Hệ thống cửa hàng{" "}
                    </Link>
                  </li>
                  <li>
                    <a href="/brands" className="hover:text-red-500">
                      Thương hiệu {" "}
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:text-red-500">
                      Chi tiết sản phẩm{" "}
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
  )
}

export default Nav
