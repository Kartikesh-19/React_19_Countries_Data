// import React, { useState } from "react";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { IoClose } from "react-icons/io5";
// import { NavLink } from "react-router-dom";

// const Headers = () => {
//   const [show, setShow] = useState(false);

//   const handleButtonToggle = () => {
//     setShow(!show);
//   };

//   const closeMenu = () => {
//     setShow(false);
//   };

//   return (
//     <header className="header">
//       <div className="container">
//         <div className="navbar-grid">

//           {/* Logo */}
//           <div className="Logo">
//             <NavLink to="/" onClick={closeMenu}>
//               <span>Explore</span> Countries
//             </NavLink>
//           </div>

//           {/* Navigation */}
//           <nav className={show ? "menu-mobile" : "menu-web"}>
//             <ul>
//               <li>
//                 <NavLink
//                   to="/"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive ? "active_tab" : "tab"
//                   }
//                 >
//                   Home
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink
//                   to="/about"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive ? "active_tab" : "tab"
//                   }
//                 >
//                   About
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink
//                   to="/country"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive ? "active_tab" : "tab"
//                   }
//                 >
//                   Countries
//                 </NavLink>
//               </li>

//               <li>
//                 <NavLink
//                   to="/contact"
//                   onClick={closeMenu}
//                   className={({ isActive }) =>
//                     isActive ? "active_tab" : "tab"
//                   }
//                 >
//                   Contact
//                 </NavLink>
//               </li>
//             </ul>
//           </nav>

//           {/* Hamburger */}
//           <div className="ham-menu">
//             <button onClick={handleButtonToggle} aria-label="Toggle menu">
//               {show ? <IoClose /> : <GiHamburgerMenu />}
//             </button>
//           </div>

//         </div>
//       </div>
//     </header>
//   );
// };

// export default Headers;


import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { NavLink } from "react-router-dom";

const Headers = () => {
  const [show, setShow] = useState(false)
  const handleButtonToggle=()=>{
setShow(!show)
  }
  
  return (
    <header>

    <div className="container">
      <div className="grid navbar-grid">
        <div className="Logo">
          <NavLink to={"/"} style={{textDecoration:'none'}}>
            <h1>Explore Countries</h1>
          </NavLink>
        </div>
        <nav className={show?"menu-mobile":"menu-web"} >
          <ul >
            <li>
              <NavLink to="/"  className={({isActive})=>isActive?"active_tab":"tab"}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/about"  className={({isActive})=>isActive?"active_tab":"tab"}>About</NavLink>
            </li>
            <li>
              <NavLink to="/country"  className={({isActive})=>isActive?"active_tab":"tab"} >Country</NavLink>
            </li>
            <li>
              <NavLink to="/contact"  className={({isActive})=>isActive?"active_tab":"tab"}>Contact</NavLink>
            </li>
          </ul>
        </nav>
        <div className="ham-menu">
          <button onClick={handleButtonToggle}>
      {show ? <IoClose /> : <GiHamburgerMenu />}

          </button>
        </div>
      </div>
    </div>
    </header>
  );
};

export default Headers; 
