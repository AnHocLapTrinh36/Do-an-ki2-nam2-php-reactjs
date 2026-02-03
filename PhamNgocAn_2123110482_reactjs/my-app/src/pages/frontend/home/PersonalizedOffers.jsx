import React from 'react'
// UU DAI CA NHAN HOA 
import image_voucher_1 from "../../../assets/image_voucher_1.png";
import image_voucher_2 from "../../../assets/image_voucher_2.webp";
import image_voucher_3 from "../../../assets/image_voucher_3.webp";
import image_voucher_4 from "../../../assets/image_voucher_4.webp";

const PersonalizedOffers = () => {
  return (
    <div className="promotion">
    <div className="imgPromotion">
      <img src={image_voucher_1} alt="" />
    </div>
    <div className="imgPromotion">
      <img src={image_voucher_2} alt="" />
    </div>
    <div className="imgPromotion">
      <img src={image_voucher_3} alt="" />
    </div>
    <div className="imgPromotion">
      <img src={image_voucher_4} alt="" />
    </div>
  </div>
  )
}

export default PersonalizedOffers
