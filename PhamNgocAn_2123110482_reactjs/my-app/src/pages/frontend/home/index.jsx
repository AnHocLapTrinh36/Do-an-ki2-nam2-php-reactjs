import React from "react";
import "../../../styles.css";
import slider_1 from "../../../assets/slider_1.webp";

import image_banner_1 from "../../../assets/img_banner_1.webp";
import image_banner_2 from "../../../assets/img_banner_2.webp";
import image_banner_3 from "../../../assets/img_banner_3.webp";
import image_banner_4 from "../../../assets/img_banner_4.webp";

import { FaArrowRight, FaFacebookMessenger, FaTiktok } from "react-icons/fa";
import SpecialOffers from "./SpecialOffers";
import PersonalizedOffers from "./PersonalizedOffers";
import CategoryProducts from "./CategoryProducts";
import Policy from "./Policy";
import SuggestedProductsToday from "./SuggestedProductsToday";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <>
      {/* hai  cai chat */}
      <div className="fixed  bottom-50 right-10">
        <div>
          <div className="absolte h-10 w-10 rounded-full bg-sky-50 flex items-center justify-center">
            <a href="#">
              <FaTiktok className="text-2xl" />
            </a>
          </div>
        </div>
      </div>

      <div className="fixed  bottom-36 right-10">
        <div>
          <div className="absolte h-10 w-10 rounded-full bg-sky-50 flex items-center justify-center">
            <a href="#">
              <FaFacebookMessenger className="text-2xl" />
            </a>
          </div>
        </div>
      </div>

      <div className="conpm ntainer mx-auto"></div>
      <div className="">
        <img src={slider_1} alt="" />
        <Policy />
      </div>
      {/* cac san pham */}
      {/* ==========================
    import de lay code 
    ========================== */}
      <CategoryProducts />
      {/* phan cach1 */}
      <h2 className="phanCach">
        <span className="space">DÀNH RIÊNG CHO BẠN </span>
      </h2>
      {/* khuyen mai danh rieng cho ban /*ta promotion:khuyen mai */}
      {/* ================================== */}
      {/* import o file khac de lay code */}
      {/* =================================== */}
      <PersonalizedOffers />
      {/* uy dai dac biet:specialOffers*/}
      <div className="specialOffers">
        <h2 className="h2SpecialOffers">
          <span>Ưu đãi đặc biệt </span>
        </h2>
        {/* =======================
      import file khac de lay code 
      ===========================*/}
        <SpecialOffers />
        <div className="xemTatCa">
          <Link to="/ProductList" className="xemTatCaButton">
            XEM TẤT CẢ <FaArrowRight />
          </Link>
        </div>
      </div>
      {/* goi y hom nay */}
      <h2 className="phanCach">
        <span className="space">GỢI Ý HÔM NAY </span>
      </h2>
      <div className="tab-container">
        <Link to="/product?keyword=newProduct" className="tab">Hàng mới về </Link>
        <Link to="/product?keyword=bestPrice"className="tab">Giá tốt </Link>
        <div className="tab">Tim kiếm nhiều nhất </div>
        <div className="tab">Demo </div>
      </div>
      {/* anh goi y hom nay */}
      {/* ========================
      san pham goi y hom nay */}
      <SuggestedProductsToday />
      {/* =======================      */}

      {/* banner1 */}
      <div className="banner-one">
        <div className="bannerMain1">
          {/* banner lon ben trai */}
          <a href="#" className="banner-items big-banner">
            <img src={image_banner_1} alt="" />
          </a>
        </div>
        {/* cot ben phai gom 3 banner  */}
        <div className="banner-one-child">
          <div className="right-banner1">
            {/* banner phai tren */}
            <a href="#" className="banner-items top-banner">
              <img src={image_banner_2} alt="" />
            </a>
          </div>
          {/* hai banner phia duoi */}

          <div className="bottom-banners">
            <a href="#" className="banner-items small-banner">
              <img src={image_banner_3} alt="" />
            </a>
            <a href="#" className="banner-items small-banner">
              <img src={image_banner_4} alt="" />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
