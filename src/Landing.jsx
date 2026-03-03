import React from 'react'
import "./landing.css"
import Navbar from './Navbar'
import { MdDesignServices } from "react-icons/md";
import { HiOutlineDatabase } from "react-icons/hi";
import { FaBullhorn, FaBriefcase, FaHeartbeat, FaCode } from "react-icons/fa";
import SmallCards from './SmallCards';
import CourseCard from './CourseCard';
import { FaGraduationCap } from "react-icons/fa";

const Landing = () => {
  return (
   <>
   <Navbar />
   <section className='page-1'>
    <div className='sub-section'>
    <div className='ss1'>
        <div className='ss1-1'>Over 5,000+ courses</div>
        <div className='ss1-2'>Learn Without <span>Limits</span></div>
        <div className='ss1-3'>Start, switch, or advance your career with Professional <br/>
Certificates and degrees from world-class universities and<br/>
companies.</div>
        <div className='ss1-4'><input type="text" name="search-2" placeholder='  What do you want to learn' /><button>Search</button></div>
        <div className='ss1-5'>Trusted by : <div>google</div> <div>meta</div> <div>IBM</div></div>
    </div>
    <div className='ss2'></div>
    </div>
   </section>

   <section className='page-2'>
    <div className='main'>
      <div className="main2">
      <div className='sub-1'><h2>Explore Top Categories</h2></div>
      <div className='sub-2'>
        <div className='sub-2-1'>Discover courses across various domains</div>
        <div className='sub-2-2'>View all</div>
        </div>
      </div>
      <div className="sub-3">
        <SmallCards icons={<MdDesignServices size={30} /> } title="Design" />
        <SmallCards         icons={<HiOutlineDatabase size={30} />}
        title="Data & IT"
 />
 <SmallCards icons={<FaBullhorn size={30} />}
        title="Marketing"
 />
 <SmallCards icons={<FaBriefcase size={30} />}
        title="Business" />
        <SmallCards icons={<FaHeartbeat size={30} />}
        title="Health" />
        <SmallCards icons={<FaCode size={30} />}
        title="Development" />
      </div>
    </div>
   </section>

   <section className='page-3'>
    <div className='div'>
     <div className='div1'>
        <div  className='div1-1'><h2>Featured Courses</h2></div>
        <div className='div1-2'><p>Hand-picked selections to help you succeed</p></div>
      </div>
      <div className='div2'>
        <CourseCard image={"https://images.pexels.com/photos/159844/cellular-education-classroom-159844.jpeg"} title="The Complete JavaScript
Bootcamp 2024" description="helo this is and enroll" price="$12" rating="3.4" purchase="12.2k" />

<CourseCard 
  image="https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg" 
  title="Advanced React & Redux" 
  description="Master state management and build scalable apps." 
  price="$24.99" 
  rating="4.8" 
  purchase="8.5k" 
/>


<CourseCard 
  image="https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg" 
  title="Python for Data Science" 
  description="From basics to machine learning models." 
  price="$19.50" 
  rating="4.5" 
  purchase="15.1k" 
/>


<CourseCard 
  image="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg" 
  title="Mastering Figma: UI/UX" 
  description="Design modern interfaces with confidence." 
  price="$15" 
  rating="4.9" 
  purchase="9.2k" 
/>
      </div>
      </div>
   </section>

   <section className='page-4'>
    <div className='p4-1'>
    <div className='p4-1-1'>
      <div className='p4-1-11'>
      <div className='p4-2'>
        Become an<div> instructor and teach</div> <div>thousands.</div>
      </div>
      <div className='p4-2-1'>
        <button className='p4-btn-1'>Start Teaching Today</button>
        <button className='p4-btn-2'>How it works</button>
      </div>
      </div>
       <div p4-1-2>
      <div className='p4-img'></div>
    </div>
    <div className='recored-card'>
      <div className='rc-1'>$4.5M+</div>
      <div className='rc-2'>Paid to teachers</div>
    </div>
    </div>
   
    </div>
   </section>

   <section className='page-5'>
    <div className='p5-1'>
      <div className='p5-1-1'>
        <div className='p5-1-1-1'><FaGraduationCap size={30} color="#2563eb" /><div>EDULEARN</div></div>
        <div className='p5-1-1-2'>Empowering millions of learners around the
world through accessible, high-quality
education from top universities and industry
leaders.</div>
      </div>
      <div className='p5-12'>
      <div className='p5-1-2'>
        <div>PLATFORM</div>
        <div>
          <ul>
            <li>Courses</li>
            <li>Certificate</li>
            <li>Degree</li>
            <li>For Business</li>
          </ul>
        </div>
      </div>
      <div className='p5-1-3'>
        <div>COMPANY</div>
        <div>
          <ul>
            <li>About Us</li>
            <li>Contact</li>
            <li>Blog</li>
            <li>Careers</li>
          </ul>
        </div>
      </div>
      <div className='p5-1-4'>
        <div>SUPPORT</div>
        <div>
          <ul>
            <li>Help Center</li>
            <li>Terms of Service</li>
            <li>Privacy Policy</li>
            <li>Accessiblity</li>
          </ul>
        </div>
      </div>
    </div>
    </div>
    <div className='p5-2'></div>
    <div className='p5-3'></div>
   </section>
   </>
  )
}

export default Landing
