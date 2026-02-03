import React, { useState } from 'react'
import slider1 from "../../assets/slider1.jpg"
import slider2 from "../../assets/images (1).jpg"
import slider3 from "../../assets/images.jpg"
import "./styles2.css";
const slider = () => {
const [index,setIndex]=useState(0);
const sliders=[
    slider1,
    slider2,
    slider3,
];
const moveSlide =(direction)=>{//direction:phuong huong
    const totalSlides=sliders.length;
    setIndex(
        prev=>{
            let newSlide=prev+direction;
            if(newSlide>=totalSlides)
            {
                newSlide=0;
            }
            else if(newSlide<0)
            {
                newSlide=totalSlides-1;
            }
            return newSlide;
        }
    )
}
  return (
    <div className='slider-container'>
        <div className="slider">
            <div className="slide">
                <img src={sliders[index]} alt="" />
            </div>
        </div>
 
    <button className="prev" onClick={()=>moveSlide(-1)}>&#10094;</button>
    <button className="next" onClick={()=>moveSlide(1)}>&#10095;</button>
    </div>
  )
}

export default slider
