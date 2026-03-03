import React from 'react'
import "./smallcard.css"

const SmallCards = ({icons,title}) => {
  return (
    <>
    <div className='smallcard'>
    <div>
    {icons}
    </div>
    <p>{title}</p>
    </div>
    </>
  )
}

export default SmallCards
