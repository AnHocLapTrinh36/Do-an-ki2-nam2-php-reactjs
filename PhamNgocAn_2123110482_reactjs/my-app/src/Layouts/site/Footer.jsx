import React from 'react'
import logo_footer from "../../assets/logo-footer.webp";
import { ImFacebook } from "react-icons/im";
import { IoLogoYoutube } from "react-icons/io";
import { SlSocialTwitter } from "react-icons/sl";

import {
    FaArrowRight,
    FaFacebookMessenger,
    FaInstagram,
    FaRegUserCircle,
    FaTiktok,
  } from "react-icons/fa";
const Footer = () => {
  return (
    <div>
      <footer className="myfooter bg-white mt-10 border-t border-red-400">
            <section className="w-full h-[200px] mb-7">
              <div className="max-w-6xl mx-auto px-4 ">
                <div className="flex">
                  {/* cot 1:logo va mang xa hoi */}
                  <div className="text-center md:text-left bg-amber-500 basis-4/12 rounded-b-3xl h-[210px]">
                    <div>
                      <img src={logo_footer} alt="" className="mx-auto" />
                    </div>
                    <div className="border-t border-dashed border-white mt-4 mb-4"></div>
                    <p className=" text-gray-700 font-semibold text-center">
                      KẾT NỐI{" "}
                    </p>
                    <div className="flex justify-center space-x-4 mt-2">
                      <a href="#">
                        <FaTiktok className="text-2xl" />
                      </a>
                      <a href="#">
                        <FaInstagram className="text-2xl" />
                      </a>
                      <a href="#">
                        <ImFacebook className="text-2xl" />
                      </a>
                      <a href="#">
                        <IoLogoYoutube className="text-2xl" />
                      </a>
                      <a href="#">
                        <SlSocialTwitter className="text-2xl" />
                      </a>
                    </div>
                  </div>
    
                  {/* cot 2: thong tin cong ty */}
                  <div className="3/ pl-[10px]">
                    <h3 className="font-bold text-gray-800">CÔNG TY ND THEME</h3>
                    <p className="text-sm text-gray-600 mt-2">
                      Số ĐKKD 0135792468 cấp ngày 30/05/2023 tại Sở Kế hoạch Đầu tư
                      TP. Hà Nội
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      <strong>Địa chỉ:</strong> 266 Đội Cấn, Ba Đình, Hà Nội
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      <strong>Email:</strong> support@sapo.vn
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      <strong>Hotline:</strong> 1900 6750
                    </p>
                  </div>
    
                  {/* cot3: lien ket */}
                  <div className="basis-2/12">
                    <h3 className="font-bold text-gray-800">VỀ CHÚNG TÔI </h3>
                    <ul className="text-sm text-gray-600 mt-2 space-y-2">
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Giới thiệu
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Liên hệ
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Tin tức
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Hệ thống cửa hàng
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Sản phẩm
                        </a>
                      </li>
                    </ul>
                  </div>
    
                  {/* cot4 */}
                  <div className="basis-3/12">
                    <h3 className="font-bold text-gray-800">DỊCH VỤ KHÁCH HÀNG </h3>
                    <ul className="text-sm text-gray-600 mt-2 space-y-2">
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Kiểm tra đơn hàng{" "}
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Chính sách vận chuyển
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Chính sách đổi trả
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Bảo mật khách hàng
                        </a>
                      </li>
                      <li>
                        <a href="#" className="hover:text-orange-500">
                          Đăng ký tài khoản
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
            <section>
              <div className="container mx-auto border-t-2 border-dashed border-red-400 text-center p-2">
                Thiết kế bởi: Phạm Ngọc An 2123110482
              </div>
            </section>
          </footer>
    </div>
  )
}

export default Footer
