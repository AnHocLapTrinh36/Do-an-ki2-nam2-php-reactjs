import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom';
import config from '../../../config';

const SearchProduct = () => {
    const [searchParams]=useSearchParams();
    const keyword=searchParams.get('keyword');
    const [results,setResults]=useState([]);

    useEffect(()=>{
        // alert(`${keyword}`);
        if(keyword)
        {
            fetch(`http://localhost/api/search.php?keyword=${encodeURIComponent(keyword)}`)
            .then(res=>res.json())
            .then((data)=>setResults(data))
            .catch((err)=>console.error("loi khi tim kiem: ",err))
        }
    },[keyword]);
  return (
    <div className='container mx-auto py-6'>   
        <h2 className="text-2xl font-bold mb-4">Kết quả tìm kiếm cho: "{keyword}"</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {results.length >0 ?(
                results.map(product=>(
                    <div key={product.id}className="border rounded-xl p-2 shadow">
                        <img src={`${config.imageBaseURL}${product.imageUrl}`} 
                        alt={product.name} 
                        className='w-full h-48 object-cover rounded'/>
                        <h3 className="mt-2 font-semibold">{product.name}</h3>
                        <p className='text-teal-500'>{Number(product.price)}VND</p>
                    </div>
                ))
                ):(
                    <p>không tìm thấy sản phẩm nào </p>
                )
            }
        </div>
    </div>
  )
}

export default SearchProduct
