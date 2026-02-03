import React, { useEffect, useState } from "react";
import { MdOutlineDelete } from "react-icons/md";

const shoppingCart = () => {
  const [shopping, setShoppping] = useState([]);
  useEffect(() => {
    fetch("http://localhost/api/get-shopping.php")
      .then((res) => res.json())
      .then((data) => setShoppping(data))
      .catch((err) => console.error("loi khi fetch du lieu", err));
  }, []);
  const handleSubmit=(id)=>{
    fetch(`http://localhost/api/delete-shopping.php?id=${id}`)
    .then((res)=>res.json())
    .then(data=>{
      if(data.success)
      {
        console.log("thanh cong");
      }
      else
      {
        console.log("that bai");
      }
    })
    .catch(err=>console.log("loi khi fetch delete-shopping",err));
  }
  return (
    <div className="p-6">
      <div className="border p-6 rounded shadow bg-white text-left">
        {shopping.length >0?(
            shopping.map((sp) => (
              <div className="container flex gap-10 mb-4 text-2xl" key={sp.id}>
                <div className="inner-name">{sp.name}</div>
                <div className="inner-price">{sp.price}</div>
                <div className="inner-edit cursor-pointer" onClick={()=>handleSubmit(sp.id)}><MdOutlineDelete /></div>
              </div>
            ))
          ):(<p>chưa có đơn hàng nào </p>)
          }
      </div>
    </div>
  );
};

export default shoppingCart;
