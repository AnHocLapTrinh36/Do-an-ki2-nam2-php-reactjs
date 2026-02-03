import React, { useEffect, useState } from "react";
import "./styles2.css";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
const LienHe = () => {
  const [contact,setContact]=useState({});
  useEffect(()=>{
    fetch("http://localhost/api/get-contact.php")
    .then((res)=>res.json())
    .then(data=>setContact(data))
    .catch(err=>console.error("loi khi fetch contact",err))
  },[])
  return (
    <>
      <div className="session">
        <div className="container2">
          <div className="title">
            <h1 className="inner-title">Thông tin liên hệ</h1>
            <p className="inner-desc">
              Chúng tôi vinh hạnh vì đã có cơ hội đồng hành với hơn 10.000 khách
              hàng trên khắp thế giới.
            </p>
          </div>
          <div className="inner-list">
            <div className="inner-item">
              <div className="icon">
                <FaLocationDot />
              </div>
              <div className="inner-icon">Địa chỉ</div>
              <span className="inner-desc">{contact.diaChi}</span>
            </div>
            <div className="inner-item">
              <div className="icon">
                <MdEmail />
              </div>
              <div className="inner-icon">Email</div>
              <span className="inner-desc">{contact.email}</span>
            </div>
            <div className="inner-item">
              <div className="icon">
                <FaPhoneAlt />
              </div>
              <div className="inner-icon">Hotline</div>
              <span className="inner-desc">{contact.hotline}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="secssion-two">
        <div className="container3">
          <div className="map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d79203.59149913996!2d103.95664819091003!3d10.25000260159583!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31a7890c16cba5c1%3A0xa470ecd8a18474b0!2zS2h1IGR1IGzhu4tjaCBzaW5oIHRow6FpIChTdeG7kWkgxJDDoSBCw6BuKQ!5e1!3m2!1svi!2s!4v1744013779076!5m2!1svi!2s"
              width="600"
              height="450"
              style={{border: 0 }}
              allowfullscreen
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          <div className="form">
            <form action="">
              <input type="text" placeholder="Họ và tên" required />
              <input type="email" placeholder="Email" required />
              <input type="text" placeholder="Điện thoại" required />
              <textarea placeholder="Nội dung" row="5" required></textarea>
              <button type="submit">Gửi thông tin</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default LienHe;
