import React from "react";
import { BsShop } from "react-icons/bs";
import { FaPeopleGroup } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";
import "./styles2.css";
const HeThongCuaHang = () => {
  return (
    <>
      <div className="section-HTCH">
        <div className="container">
          <div className="inner-item">
            <div className="inner-icon">
              <BsShop />
            </div>
            <div className="inner-text">
              <p className="text">Hệ thống 8 cửa hàng</p>
              <p className="text">Trên toàn quốc</p>
            </div>
          </div>
          <div className="inner-item">
            <div className="inner-icon">
              <FaPeopleGroup />
            </div>
            <div className="inner-text">
              <p className="text">Hơn 100 nhân viên</p>
              <p className="text">Để phục vụ quý khách</p>
            </div>
          </div>
          <div className="inner-item">
            <div className="inner-icon">
              <IoTime />
            </div>
            <div className="inner-text">
              <p className="text">Mở cửa 8-22h</p>
              <p className="text">cả CN & Lễ tết</p>
            </div>
          </div>
        </div>
      </div>
      <div className="section-two">
        <div className="container">
          <div className="left-panel">
            <div className="select-group">
              <select name="" id="">
                <option value="">Chọn tỉnh thành </option>
                <option value="">Hà Nội </option>
                <option value="">Nghệ An</option>
                <option value="">Nam Định </option>
                <option value="">Hồ Chính Minh </option>
                <option value="">Đà Nẵng </option>
              </select>
              <select name="" id="">
                <option value="">Chọn quận/huyện</option>
              </select>
            </div>
            <div className="branch">
              <h4>ND Theme Hà Nội </h4>
              <p>
                <strong>Địa chỉ:</strong> Tầng 6, Tòa nhà Ladeco, 266 Đội Cấn,
                Ba Đình, Hà Nội
              </p>
              <p>
                <strong>Hotline:</strong> 1900 6750
              </p>
            </div>
            <div class="branch">
              <h4>ND Theme Nghệ An</h4>
              <p>
                <strong>Địa chỉ:</strong> Khối 2, Thị Trấn Tân Lạc, Quỳ Châu,
                Nghệ An
              </p>
              <p>
                <strong>Hotline:</strong> 1900 6750
              </p>
            </div>

            <div class="branch">
              <h4>ND Theme Hoàng Quốc Việt</h4>
              <p>
                <strong>Địa chỉ:</strong> 238 Hoàng Quốc Việt
              </p>
              <p>
                <strong>Hotline:</strong> 1900 6750
              </p>
            </div>

            <div class="branch">
              <h4>ND Theme Hồ Chí Minh</h4>
              <p>
                <strong>Địa chỉ:</strong> Lầu 5, Tòa Lữ Gia, Số 70 Lữ Gia, Quận
                11, TP HCM
              </p>
              <p>
                <strong>Hotline:</strong> 1900 6750
              </p>
            </div>
            <div class="branch">
              <h4>ND Theme Nam Định</h4>
              <p>
                <strong>Địa chỉ:</strong> Trực Ninh, Nam Định{" "}
              </p>
              <p>
                <strong>Hotline:</strong> 1900 6750
              </p>
            </div>
            <div class="branch">
              <h4>ND Theme Đà Nẵng </h4>
              <p>
                <strong>Địa chỉ:</strong>Số 83 Đường Xô Viết Nghệ Tĩnh, Phường
                Khuê Trung-Quận Cẩm Lệ-TP Đà Nẵng
              </p>
              <p>
                <strong>Hotline:</strong> 1900 6750
              </p>
            </div>
          </div>
          <div className="right-pannel">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d698410.5589129962!2d7.536712524733416!3d46.86010071246275!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c64ef6f596d61%3A0x5c56b5110fcb7b15!2zVGjhu6V5IFPEqQ!5e0!3m2!1svi!2s!4v1744038893350!5m2!1svi!2s"
              width="600"
              height="450"
              style={{border:0}}
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeThongCuaHang;
