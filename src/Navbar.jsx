import React from 'react'
import "./navbar.css"
import { FaGraduationCap } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='logo'> <FaGraduationCap size={30} color="#2563eb" /><div>EDULEARN</div></div>
      <div className='center'>
        <div className='center2'>
      <div>Explore</div>
      <div>Business</div>
      <div>Tech</div>
      <div>Design</div>
      </div>
      <div className='div-sub'>
      <div className='search'>  <input type="text" name="search" placeholder=" search"></input></div>
      <div className='center3'>
      <div>login</div>
      <div class="btn-join">join for free</div>
      </div>
      </div>
      </div>
    </div>
  )
}

export default Navbar
