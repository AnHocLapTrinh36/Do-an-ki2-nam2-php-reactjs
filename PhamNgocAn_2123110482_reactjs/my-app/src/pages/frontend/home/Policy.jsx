// chinh sach chung
import React from 'react'
import { SlEarphonesAlt, SlSocialTwitter } from "react-icons/sl";
import { BsBoxSeam } from "react-icons/bs";
import { CiDeliveryTruck } from "react-icons/ci";
import { PiHandCoinsLight } from "react-icons/pi";
const Policy = () => {
  return (
    
          <div className="flex justify-center mt-10 absolute top-130 left-60">
            <div className="w-11/12 max-w-6xl bg-white shadow-lg rounded-2xl p-6 flex justify-around item-center">
              <div className="flex items-center space-x-3">
                <div className="bg-red-200 p-3 rounded-xl w-12 h-12">
                  <SlEarphonesAlt className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    Giao hàng toàn quốc
                  </h3>
                  <p className="text-gray-500 text-sm">
                    Thanh toán (COD) khi nhận hàng{" "}
                  </p>
                </div>
              </div>
    
              <div className="flex items-center space-x-3">
                <div className="bg-red-200 p-3 rounded-xl w-12 h-12">
                  <BsBoxSeam className="text-2xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    Miễn phí giao hàng
                  </h3>
                  <p className="text-gray-500 text-sm">Theo chính sách </p>
                </div>
              </div>
    
              <div className="flex items-center space-x-3">
                <div className="bg-red-200 p-3 rounded-xl w-12 h-12">
                  <CiDeliveryTruck className="text-3xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    Đổi trả trong 7 ngày{" "}
                  </h3>
                  <p className="text-gray-500 text-sm">Kể từ ngày mua hàng</p>
                </div>
              </div>
    
              <div className="flex items-center space-x-3">
                <div className="bg-red-200 p-3 rounded-xl w-12 h-12">
                  <PiHandCoinsLight className="text-3xl" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Hỗ trợ 24/7</h3>
                  <p className="text-gray-500 text-sm">Theo chính sách </p>
                </div>
              </div>
            </div>
          </div>
  )
}

export default Policy
