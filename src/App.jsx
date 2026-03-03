import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Signup from "./Signup"
import Login from "./Login"
import Dashboard from './Dashboard';
import Navbar from './Navbar';
import Landing from './Landing';

const App = () => {
  return (
    <div>
      <Landing />
    </div>
    
  //  <BrowserRouter>
  //  <Routes>
  //   <Route path="/signup" element={<Signup />} />
  //   <Route path="/login" element={<Login />} />
  //   <Route path="/dashboard" element={<Dashboard />}/>
  //  </Routes>
  //  </BrowserRouter>
/* <div>
  <Navbar />
</div> */

  )
}

export default App
