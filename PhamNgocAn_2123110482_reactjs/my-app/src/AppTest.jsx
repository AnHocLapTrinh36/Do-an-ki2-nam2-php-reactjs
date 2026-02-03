import "./styles.css";
import Logo from "./assets/logo.webp";
import slider_1 from "./assets/slider_1.webp";
import logo_footer from "./assets/logo-footer.webp";
import image_cate_1 from "./assets/image_cate_1.webp";
import image_cate_2 from "./assets/image_cate_2.png";
import image_cate_3 from "./assets/image_cate_3.webp";
import image_cate_4 from "./assets/image_cate_4.webp";
import image_cate_5 from "./assets/image_cate_5.webp";
import image_cate_6 from "./assets/image_cate_6.webp";
import image_cate_7 from "./assets/image_cate_7.png";
import image_cate_8 from "./assets/image_cate_8.webp";
import image_voucher_1 from "./assets/image_voucher_1.png";
import image_voucher_2 from "./assets/image_voucher_2.webp";
import image_voucher_3 from "./assets/image_voucher_3.webp";
import image_voucher_4 from "./assets/image_voucher_4.webp";
import image_UuDaiDacBiet_1 from "./assets/sp3-2-c140d0a9-b56c-4166-8f5b-3da0c917eba6.webp";
import image_UuDaiDacBiet_2 from "./assets/uudaidacbiet2.webp";
import image_UuDaiDacBiet_3 from "./assets/uudaidatbiet3.webp";
import image_UuDaiDacBiet_4 from "./assets/uudaidacbiet4.webp";
import image_GoiYHomNay_1 from "./assets/imgHangMoiVe1.webp";
import image_GoiYHomNay_2 from "./assets/imgHangMoiVe2.webp";
import image_GoiYHomNay_3 from "./assets/imgHangMoiVe3.webp";
import image_GoiYHomNay_4 from "./assets/imgHangMoiVe4.webp";
import image_GoiYHomNay_5 from "./assets/imgHangMoiVe5.webp";
import image_GoiYHomNay_6 from "./assets/imgHangMoiVe6.webp";
import image_GoiYHomNay_7 from "./assets/imgHangMoiVe7.webp";
import image_GoiYHomNay_8 from "./assets/imgHangMoiVe8.webp";
import image_banner_1 from "./assets/img_banner_1.webp"
import image_banner_2 from "./assets/img_banner_2.webp"
import image_banner_3 from "./assets/img_banner_3.webp"
import image_banner_4 from "./assets/img_banner_4.webp"
import { FcLikePlaceholder } from "react-icons/fc";
import {
  FaArrowRight,
  FaFacebookMessenger,
  FaInstagram,
  FaRegUserCircle,
  FaTiktok,
} from "react-icons/fa";
import { RiShoppingBag2Line } from "react-icons/ri";
import { GoSearch } from "react-icons/go";
import { SlEarphonesAlt, SlSocialTwitter } from "react-icons/sl";
import { BsBoxSeam } from "react-icons/bs";
import { CiDeliveryTruck } from "react-icons/ci";
import { PiHandCoinsLight } from "react-icons/pi";
import { ImFacebook } from "react-icons/im";
import { IoLogoYoutube } from "react-icons/io";
function AppTest() {
  return (
    <>
      <header className="myHeader ">
        <div className="container mx-auto">
          <div className="flex py-1 gap-5 items-center">
            <div className=" basis-3/12">
              <img src={Logo} className="max-w-[180px] h-auto" alt="" />
            </div>
            <div className=" basis-6/12">
              <form action="" className="w-10/12 relative">
                <input
                  type="search"
                  placeholder="Tìm kiếm..."
                  className="border border-red-200 h-12 w-full   rounded-full px-4 pr-12"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 h-10 w-10 rounded-full bg-red-400 flex items-center justify-center"
                >
                  <GoSearch className="text-2xl" />
                </button>
              </form>
            </div>
            <div className=" basis-3/12">
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <div className="flex flex-col items-center">
                    <FcLikePlaceholder className="text-3xl " />
                    <a href="#" className="whitespace-nowrap mt-1">
                      Yêu thích
                    </a>
                  </div>
                </div>
                <div className="">
                  <div className="flex flex-col items-center">
                    <FaRegUserCircle className="text-3xl text-red-400" />
                    <a href="#" className="whitespace-nowrap mt-1">
                      Tài khoản{" "}
                    </a>
                  </div>
                </div>
                <div className="">
                  <div className="flex flex-col items-center">
                    <RiShoppingBag2Line className="text-3xl text-red-400" />
                    <a href="#">Giỏ hàng</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <nav className="mainMenu  py-4">
        <div className="container mx-auto">
          <ul className="flex justify-center gap-6 text-lg font-medium">
            <li>
              <a href="#">Trang chủ</a>{" "}
            </li>
            <li>
              <a href="#" className="hover:text-red-500">
                Nữ
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500">
                Nam{" "}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500">
                Tin tức{" "}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500">
                Liên hệ{" "}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500">
                Hệ thống cửa hàng{" "}
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-red-500">
                Kiểm tra đơn hàng{" "}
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
      <main className="myMain">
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

        <div className="container mx-auto"></div>
        <div className="">
          <img src={slider_1} alt="" />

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
        </div>
        {/* cac san pham */}
        <div className="category-grid">
          <div className="category-item">
            <img src={image_cate_1} alt="ao nu" />
            <div className="category-title">ÁO NỮ </div>
          </div>
          <div className="category-item">
            <img src={image_cate_2} alt="vay " />
            <div className="category-title">VÁY </div>
          </div>
          <div className="category-item">
            <img src={image_cate_3} alt="ao nam" />
            <div className="category-title">ÁO NAM </div>
          </div>
          <div className="category-item">
            <img src={image_cate_4} alt="so mi" />
            <div className="category-title">SƠ MI </div>
          </div>
          <div className="category-item">
            <img src={image_cate_5} alt="quan" />
            <div className="category-title">QUẦN </div>
          </div>
          <div className="category-item">
            <img src={image_cate_6} alt="ao khoac" />
            <div className="category-title">ÁO KHOÁC </div>
          </div>
          <div className="category-item">
            <img src={image_cate_7} alt="giay dep" />
            <div className="category-title">GIÀY DÉP </div>
          </div>
          <div className="category-item">
            <img src={image_cate_8} alt="phu kien" />
            <div className="category-title">PHỤ KIỆN </div>
          </div>
        </div>
        {/* phan cach1 */}
        <h2 className="phanCach">
          <span className="space">DÀNH RIÊNG CHO BẠN </span>
        </h2>
        {/* khuyen mai danh rieng cho ban /*ta promotion:khuyen mai */}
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
        {/* uy dai dac biet:specialOffers*/}
        <div className="specialOffers">
          <h2 className="h2SpecialOffers">
            <span>Ưu đãi đặc biệt </span>
          </h2>
          <div className="divSpecialOffers">
            <div className="parentDivSpecialOffers">
              <div className="imgSpecialOffers">
                <img src={image_UuDaiDacBiet_1} alt="" />
              </div>
              <div className="textSpecialOffers">
                <span>abc</span>
                <span>123</span>
              </div>
            </div>
            <div className="parentDivSpecialOffers">
              <div className="imgSpecialOffers">
                <img src={image_UuDaiDacBiet_2} alt="" />
              </div>
              <div className="textSpecialOffers">
                <span>abc</span>
                <span>123</span>
              </div>
            </div>

            <div className="parentDivSpecialOffers">
              <div className="imgSpecialOffers">
                <img src={image_UuDaiDacBiet_3} alt="" />
              </div>
              <div className="textSpecialOffers">
                <span>abc</span>
                <span>123</span>
              </div>
            </div>

            <div className="parentDivSpecialOffers">
              <div className="imgSpecialOffers">
                <img src={image_UuDaiDacBiet_4} alt="" />
              </div>
              <div className="textSpecialOffers">
                <span>abc</span>
                <span>123</span>
              </div>
            </div>
          </div>

          <div className="xemTatCa">
            <button className="xemTatCaButton">
              XEM TẤT CẢ <FaArrowRight />
            </button>
          </div>
        </div>
        {/* goi y hom nay */}
        <h2 className="phanCach">
          <span className="space">GỢI Ý HÔM NAY </span>
        </h2>
        <div className="tab-container">
          <div className="tab">Hàng mới về </div>
          <div className="tab">Giá tốt </div>
          <div className="tab">Tim kiếm nhiều nhất </div>
          <div className="tab">Demo </div>
        </div>
        {/* anh goi y hom nay */}
        <div className="goiYHomNay">
          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_1} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>

          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_2} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>

          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_3} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>

          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_4} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>

          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_5} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>

          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_6} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>

          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_7} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>

          <div className="divFullAnh">
            <div className="imggoiYHomNay">
              <img src={image_GoiYHomNay_8} alt="" />
            </div>
            <div className="textgoiYHomNay">
              <span>abc</span>
              <span>123</span>
            </div>
          </div>
        </div>
        {/* banner1 */}
        <div className="bannerMain1">
          {/* banner lon ben trai */}
          <a href="#" className="banner-items big-banner">
            <img src={image_banner_1} alt="" />
          </a>
          {/* cot ben phai gom 3 banner  */}
          <div className="right-banner1">
              {/* banner phai tren */}
              <a href="#" className="banner-items top-banner">
              <img src={image_banner_2}alt="" />
              </a>
              {/* hai banner phia duoi */}
              <div className="bottom-banners">
                <a href="#"className="banner-items small-banner">
                  <img src={image_banner_3} alt="" />
                </a>
                <a href="#"className="banner-items small-banner">
                  <img src={image_banner_4} alt="" />
                </a>
              </div>
          </div>
        </div>
      </main>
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
                <p class="text-sm text-gray-600 mt-2">
                  <strong>Địa chỉ:</strong> 266 Đội Cấn, Ba Đình, Hà Nội
                </p>
                <p class="text-sm text-gray-600 mt-2">
                  <strong>Email:</strong> support@sapo.vn
                </p>
                <p class="text-sm text-gray-600 mt-2">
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
                    <a href="#" class="hover:text-orange-500">
                      Liên hệ
                    </a>
                  </li>
                  <li>
                    <a href="#" class="hover:text-orange-500">
                      Tin tức
                    </a>
                  </li>
                  <li>
                    <a href="#" class="hover:text-orange-500">
                      Hệ thống cửa hàng
                    </a>
                  </li>
                  <li>
                    <a href="#" class="hover:text-orange-500">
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
                    <a href="#" class="hover:text-orange-500">
                      Chính sách vận chuyển
                    </a>
                  </li>
                  <li>
                    <a href="#" class="hover:text-orange-500">
                      Chính sách đổi trả
                    </a>
                  </li>
                  <li>
                    <a href="#" class="hover:text-orange-500">
                      Bảo mật khách hàng
                    </a>
                  </li>
                  <li>
                    <a href="#" class="hover:text-orange-500">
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
    </>
  );
}

export default AppTest;
