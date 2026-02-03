import React, { useEffect, useState } from "react";
import { FaSave } from "react-icons/fa";
import { useLocation } from "react-router-dom";

const sliderCreate = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const id = queryParams.get("id");
  //laybrand
  const [brand, setbrand] = useState([]);
  // const[idEdit,setIdEdit]=useState({id:0});
  const [formData, setFormData] = useState({
    thumbnail: null,
  });
  //đoạn code này kiểm tra mảng có phần tử nào không, nếu có thì lấy id và name của phần tử đầu tiên để gán gía trị mặc định

  useEffect(() => {
    if (id) {
      fetch(`http://localhost/api//get-slider.php?id=${id}`)
        .then((res) => res.json())
        .then((data) => {
          setFormData({
            thumbnail: data.imageUrl,
          });
        })
        .catch((err) => console.log("loi khi tai du lieu", err));
      //xu li brand
    }
  }, [id]);

  const handleChange = (e) => {
    const {  files } = e.target;
    setFormData( (prev)=>({...prev,thumbnail:files[0]}));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (id) {
      fetch(`http://localhost/api/update-slider.php`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, ...formData }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            alert("cap nhat thanh cong");
          } else {
            alert("cap nhat that bai");
          }
        })
        .catch((err) => console.log("loi khi cap nhat s", err));
    } else {
      const formToSend = new FormData();
      formToSend.append("thumbnail", formData.thumbnail);
      fetch("http://localhost/api/slider-create.php", {
        method: "POST",
        body: formToSend,
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            alert("them thanh cong ");
          } else {
            alert("loi " + data.message);
          }
        })
        .catch((err) => console.error("loi gui du lieu", err));
    }
  }
    return (
      <>
        <form onSubmit={handleSubmit} className="p-6 bg-gray-100 min-h-screen">
          <h2 className="text-2xl font-bold mb-6 text-orange-300">
            {id ? "CHỈNH SỬA SẢN PHẨM" : "THÊM SẢN PHẨM"}
          </h2>
          <div className="mb-4 flex justify-end gap-2">
            <button
              type="submit"
              className="bg-green-600 hover:bg-red-600 text-white px-6 py-2 rounded-xl"
            >
              <FaSave className="inline" /> Lưu
            </button>
            <button
              type="submit"
              className="bg-green-400 hover:bg-green-500 text-white px-4 py-2 rounded-full flex items-center gap-2"
            >
              Chỉnh sửa
            </button>
          </div>
          <div className="p-4 border border-[#cccccccc] bg-white rounded-xl">
            <div className="basis-3/12">
              <div className="mb-3">
                <label className="block font-medium mb-1">Hình ảnh </label>
                <input
                  type="file"
                  name="thumbnail"
                  onChange={handleChange}
                  className="p-2 border rounded-xl w-full"
                />
              </div>
            </div>
          </div>
        </form>
      </>
    );
  };
export default sliderCreate;
