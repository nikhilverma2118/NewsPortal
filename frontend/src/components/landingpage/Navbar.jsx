import React, { useEffect, useState } from 'react'
import { FaHome,FaRegUser } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { IoNewspaper } from "react-icons/io5";
import { GrGallery } from "react-icons/gr";
import { IoLogInSharp,IoLogOut } from "react-icons/io5";
import { IoIosContacts,IoIosContact } from "react-icons/io";
import { MdOutlineAppRegistration } from "react-icons/md";
import { Link, useNavigate } from 'react-router-dom';
function Navbar() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null)
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('userInfo'));
    setUserInfo(userData)

  }, [])

  const logOut = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');

  }
  if (userInfo?.userType == "user") {
    return (
      <>
        <nav className="navbar navbar-expand-lg shadow-lg bg-body-tertiary" >
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              <img className='navLogo' src="/pulsePointLogo.jpeg" alt="" />
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation">
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse navSecond" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto ulNavbar mb-2 mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/user-alllist">
                    <IoNewspaper/>All News
                  </Link>
                </li>
                <li className="nav-item" >

                  <Link className="nav-link active" aria-current="page" to="/user-profile">
                    <FaRegUser />Profile
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/user-addnews">
                    Post
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/user-list">
                    <IoNewspaper/>Your News
                  </Link>
                </li>

                <li className="nav-item" onClick={logOut}>
                  <Link className="nav-link active" aria-current="page" >
                    <IoLogOut />Logout
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </>
    )
  }

  else if (userInfo?.userType == "admin") {
    return (
      <>
        <nav className="navbar navbar-expand-lg shadow-lg bg-body-tertiary">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              <img className='navLogo' src="/pulsePointLogo.jpeg" alt="" />
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation">
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse navSecond nav" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 ulNavbar mb-lg-0">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/admin-newslist">
                   <IoNewspaper/> News
                  </Link>
                </li>
                <li className="nav-item">

                  <Link className="nav-link active" aria-current="page" to="/admin-profile">
                    <FaRegUser />Profile
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/admin-ContactUS">
                    <IoIosContact />ContactUs
                  </Link>
                </li>
                <li className="nav-item" onClick={logOut}>
                  <Link className="nav-link active" aria-current="page" >
                   <IoLogOut /> LogOut
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </>
    )
  }

  else {
    return (
      <>
        <nav className="navbar navbar-expand-lg shadow-lg my-1 bg-body-tertiary">
          <div className="container-fluid ps-4">
            <Link className="navbar-brand" to="/">
              <img className='navLogo' src="/pulsePointLogo.jpeg" alt="" />
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation">
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse navSecond " id="navbarSupportedContent">
              <ul className="navbar-nav mt-0 mb-2 ulNavbar mb-lg-0 bg-">
                <li className="nav-item">
                  <Link className="nav-link" aria-current="page" to="/">
                    <FaHome /> Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about">
                    < FcAbout /> About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/gallery">
                    <GrGallery /> Gallery
                  </Link>
                </li>


                <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                    < IoIosContacts /> Contact
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/UserSignUp">
                    <MdOutlineAppRegistration />  UserSignUp
                  </Link>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    <IoLogInSharp /> Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </>
    )
  }

}
export default Navbar
