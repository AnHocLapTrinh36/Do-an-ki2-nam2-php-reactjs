import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import config from "../../config";

const ProductDetails = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const brand=searchParams.get("brand");
  const [product, setProduct] = useState({});
  const [products,setProducts]=useState([]);
  useEffect(() => {
    fetch(`http://localhost/api/get-products.php?id=${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.error("loi khi fetch san pham", err));
    //---------------
    fetch( `http://localhost/api/get-products.php?brand_id=${brand}`)
    .then((res)=>res.json())
    .then((data)=>setProducts(data))
    .catch((err)=>console.error("loi khi fetch du lieu brand_id",err));
  }, [id]);
    return (
        <div className="p-6 w-full mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">chi tiết sản phẩm </h2>
        <div className="border p-6 rounded shadow bg-white text-center mb-12">
            {
            product.name ?(
            <div className="inner-one">
                <div className="product">
                <div className="mb-4 ">
                    <img 
                    src={`${config.imageBaseURL}${product.imageUrl}`} 
                    alt="" 
                    className="w-64 h-auto mx-auto rounded object-cover"/>
                </div>
                <div className="text-xl mb-2">tên sản phẩm: {product.name}</div>
                <div className="text-lg text-gray-700 mb-1">
                    giá: {product.price.toLocaleString()}VND
                </div>
                <div className="text-md text-gray-600">thương hiệu: {product.brand}</div>
                </div>
            </div>):(
                <div className="">sản phẩm không tồn tại </div>
            )
            }
            <div className="inner-tow">
                <div className="P-6">
                <h3>các sản phẩm cùng thương hiệu</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {
                        products.length>0?(
                            
                                products.filter(pds=>pds.id!=product.id).map(pds=>(
                                    <div key={pds.id} className="border p-4 rounded shadow bg-white text-center ">
                                        <div className="flex justify-center">
                                        <img src={`${config.imageBaseURL}${pds.imageUrl}`} alt="" />
                                        </div>
                                        <div className="inner-name">{pds.name}</div>
                                        <div className="text-sm text-gray-700">
                                            {pds.price.toLocaleString()}VND
                                        </div>
                                    </div>
                                ))
                            
                           
                        ):(<p>khong co san pham co cung thuong hieu </p>)
                    }
                </div>
                </div>
            </div>
        </div>
        </div>
    );
    };

    export default ProductDetails;
