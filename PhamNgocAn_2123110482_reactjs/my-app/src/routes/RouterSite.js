import article_show from "../pages/frontend/article_show";
import articleDetail from "../pages/frontend/articleDetail";
import brands from "../pages/frontend/brands";
import Contact from "../pages/frontend/Contact";
import HeThongCuaHang from "../pages/frontend/HeThongCuaHang";
import account_infomation from "../pages/frontend/home/account_infomation";
import ProductList from "../pages/frontend/home/ProductList";
import SearchProduct from "../pages/frontend/home/SearchProduct";
import shoppingCart from "../pages/frontend/home/shoppingCart";
import introduce from "../pages/frontend/introduce";
import Product from "../pages/frontend/Product";
import ProductDetails from "../pages/frontend/ProductDetails";
import regester from "../pages/frontend/regester";
import slider from "../pages/frontend/slider";
import Home from './../pages/frontend/home/index';
import LienHe from './../pages/frontend/LienHe';
import login from './../pages/frontend/login';
const RouterSite=[
    {path:'/',component:Home},
    {path:'/product',component:Product},
    {path:'contact',component:Contact},
    {path:'/lienHe',component:LienHe},
    {path:'/heThongCuaHang',component:HeThongCuaHang},
    {path:'/login',component:login},
    {path:'/ProductList',component:ProductList},
    {path:'/SearchProduct',component:SearchProduct},
    {path:'/slider',component:slider},
    {path:'/article_show',component:article_show},
    {path:'/introduce',component:introduce},
    {path:'/brands',component:brands},
    {path:'/productDetails',component:ProductDetails},
    {path:'/shoppingCart',component:shoppingCart},
    {path:'/article_show/articleDetail',component:articleDetail},
    {path:'/login/regester',component:regester},
    {path:'/login/account_infomation',component:account_infomation},
];  
export default RouterSite;