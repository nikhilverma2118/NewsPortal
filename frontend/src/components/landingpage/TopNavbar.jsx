import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { MdOutgoingMail } from "react-icons/md";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
function TopNavbar() {
    return (<>
        <div className="TopNav">
            <div className="a"><MdOutgoingMail />pulsepoint@gmail.com</div>
            <div className="b">
                <div className='socialIcon'>
                   <div>
                     <a href='https://github.com/nikhilverma2118'><i class="fa-brands text-light footerlogo ms-3 pt-2 fs-6 fa-github"></i></a>
                    <a href='https://www.instagram.com/er.nikhilverma/?hl=en'><i class="fa-brands text-light footerlogo ms-3 pt-2 fs-6 fa-instagram"></i></a>
                    <a href='https://www.facebook.com/nikhilverma2118/'><i class="fa-brands text-light footerlogo ms-3 pt-2 fs-6 fa-facebook"></i></a>
                    <a href='https://www.linkedin.com/in/nikhilverma2118/'><i class="fa-brands text-light footerlogo ms-3 pt-2 fs-6 fa-linkedin"></i></a>
                    <a href='https://www.youtube.com/@computerEngineering-ce049'><i class="fa-brands text-light footerlogo ms-3 pt-2 fs-6 fa-youtube"></i></a>
                   </div>
                </div>
            </div>
        </div>
    </>);
}
export default TopNavbar;