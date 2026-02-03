    
import OrderList from "../pages/backend/product/OrderList";
import ProductCreate from "../pages/backend/product/ProductCreate";
import Edit from "../pages/backend/product/Edit";
import ProductList from "../pages/backend/product/ProductList";
import Dashboard from './../pages/backend/dashboard/index';
import Customers from './../pages/backend/product/Customers';
import chinhSachBaoMat from './../pages/backend/footer/chinhSachBaoMat';
import dieuKhoanSuDung from './../pages/backend/footer/dieuKhoanSuDung';
import lienHe from './../pages/backend/footer/lienHe';
import brand from "../pages/backend/band/brand";
import brandCreate from "../pages/backend/band/brandCreate";
import brandEdit from "../pages/backend/band/brandEdit";
import article from "../pages/backend/article/article";
import detailBrand from "../pages/backend/band/detailBrand";
import productDetail from "../pages/backend/product/productDetail";
import category from "../pages/backend/category/category";
import categoryCreate from "../pages/backend/category/categoryCreate";
import categoryEdit from "../pages/backend/category/categoryEdit";
import detailCategory from "../pages/backend/category/detailCategory";
import detailOrder from "../pages/backend/product/detailOrder";
import article_topic from "../pages/backend/article_topic/article_topic";
import article_topCreate from "../pages/backend/article_topic/article_topCreate";
import detailArticle_topic from "../pages/backend/article_topic/detailArticle_topic";
import article_topicEdit from "../pages/backend/article_topic/article_topicEdit";
import articleList from "../pages/backend/article/articleList";
import articleEdit from "../pages/backend/article/articleEdit";
import detailArticle from "../pages/backend/article/detailArticle";
import slider from "../pages/backend/slider/slider";
import sliderCreate from "../pages/backend/slider/sliderCreate";

const RouterAdmin=[
    {path:'/admin',component:Dashboard},
    {path:'/admin/product',component:ProductList},
    {path:'/admin/product/create',component:ProductCreate},
    {path:'/admin/edit/:id',component:Edit},
    {path:'/admin/product/orderList',component:OrderList},
    {path:'/admin/customers',component:Customers},
    {path:'/admin/Footer/dieuKhoanSuDung',component:dieuKhoanSuDung},
    {path:'/admin/Footer/chinhSachBaoMat',component:chinhSachBaoMat},
    {path:'/admin/Footer/lienHe',component:lienHe},
    {path:'/admin/brand',component:brand},
    {path:'/admin/band/brandCreate',component:brandCreate},
    {path:'/admin/band/brandEdit/:id',component:brandEdit},
    {path:'/admin/article',component:article},
    {path:'/admin/detailBrand',component:detailBrand},
    {path:'/admin/product/productDetail',component:productDetail},
    {path:'/admin/category',component:category},
    {path:'/admin/categoty/categoryCreate',component:categoryCreate},
    {path:'/admin/category/categoryEdit/:id',component:categoryEdit},
    {path:'/admin/category/categoryDetail',component:detailCategory},
    {path:'/admin/order/detailOrder',component:detailOrder},
    {path:'/admin/article_topic',component:article_topic},
    {path:'/admin/article_topic/article_topCreate',component:article_topCreate},
    {path:'/admin/article_topic/detailArticle_topic',component:detailArticle_topic},
    {path:'/admin/article_topic/article_topicEdit',component:article_topicEdit},
    {path:'/admin/articleList',component:articleList},
    {path:'/admin/article/articleEdit',component:articleEdit},
    {path:'/admin.article/detailArticle',component:detailArticle},
    {path:'/admin/slider',component:slider},
    {path:'/admin/slider/sliderCreate',component:sliderCreate},
];
export default RouterAdmin;     