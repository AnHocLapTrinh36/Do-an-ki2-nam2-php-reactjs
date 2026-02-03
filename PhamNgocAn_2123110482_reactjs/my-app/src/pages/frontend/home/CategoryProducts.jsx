// san pham theo danh muc
import React from 'react'
import image_cate_1 from "../../../assets/image_cate_1.webp";
import image_cate_2 from "../../../assets/image_cate_2.png";
import image_cate_3 from "../../..//assets/image_cate_3.webp";
import image_cate_4 from "../../../assets/image_cate_4.webp";
import image_cate_5 from "../../../assets/image_cate_5.webp";
import image_cate_6 from "../../../assets/image_cate_6.webp";
import image_cate_7 from "../../../assets/image_cate_7.png";
import image_cate_8 from "../../../assets/image_cate_8.webp";
import { Link } from 'react-router-dom';

const CategoryProducts = () => {
  return (
    <div className="category-grid">
      <div className="category-item">
        <img src={image_cate_1} alt="ao nu" />
        <Link to="/product?keyword=aoNu" className="category-title hover:bg-orange-500 ">ÁO NỮ </Link>
      </div>
      <div className="category-item">
        <img src={image_cate_2} alt="vay " />
        <Link to="/product?keyword=vay" className="category-title hover:bg-amber-500">VÁY </Link>
      </div>
      <div className="category-item">
        <img src={image_cate_3} alt="ao nam" />
        <Link to="/product?keyword=aoNam" className="category-title">ÁO NAM </Link>
      </div>
      <div className="category-item">
        <img src={image_cate_4} alt="so mi" />
        <Link to="/product?keyword=soMi" className="category-title">SƠ MI </Link>
      </div>
      <div className="category-item">
        <img src={image_cate_5} alt="quan" />
        <Link to="/product?keyword=quan" className="category-title">QUẦN </Link>
      </div>
      <div className="category-item">
        <img src={image_cate_6} alt="ao khoac" />
        <Link to="/product?keyword=aoKhoac" className="category-title">ÁO KHOÁC </Link>
      </div>
      <div className="category-item">
        <img src={image_cate_7} alt="giay dep" />
        <Link to="/product?keyword=giayDep" className="category-title">GIÀY DÉP </Link>
      </div>
      <div className="category-item">
        <img src={image_cate_8} alt="phu kien" />
        <Link to="/product?keyword=phuKien" className="category-title">PHỤ KIỆN </Link>
      </div>
    </div>
  )
}

export default CategoryProducts
