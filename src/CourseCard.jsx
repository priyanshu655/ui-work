import React from 'react'
import "./coursecard.css"

const CourseCard = ({image,title,description,price,rating,purchase}) => {
  return (
    <div className='card'>
     <div className='image' >
      <img src={image} />
     </div>
     <div className='sub-div'>
    <div className='sub-div-1'>
      <div> <div className='title'>{title}</div>
      <div className='p'>{description}</div></div>
     
      <div className='review'>
        <div r-1>{rating}</div>
        <div className='r-2'></div>
        <div className="r-3">{purchase}</div>
      </div>
      <div className='price'>{price}</div>
    </div>
     </div>
    </div>
  )
}

export default CourseCard
