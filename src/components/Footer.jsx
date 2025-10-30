import { FaFacebook, FaInstagram, FaRegCopyright, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaShop } from "react-icons/fa6";
import './Components1.css'
import logo from '/images/logo.PNG'

export function Footer(){

    return(
        <div>
            <div id="footer" className="con">
                <div className='footerdiv'>
                    <h3>About</h3>
                    <p>Help center</p>
                    <p>Careers</p>
                    <p></p>
                    <p></p>
                </div>

                <div className='footerdiv'>
                    <h3>Other</h3>
                    <p>Privacy policy</p>
                    <p>Terms and conditions</p>
                </div>

                <div className='footerdiv'>
                    <h3>Social</h3>
                    <div>
                        <p><FaInstagram/></p>
                        <p><FaFacebook/></p>
                        <p><FaYoutube/></p>
                        <p><FaTwitter/></p>
                    </div>
                </div>

                <hr />
                <div id="footerLogo">
                    <img src={logo} alt="" />
                    <h1>FormFlow</h1>
                </div>
                <p>Ar Yan. <FaRegCopyright/> Copyright 2025. All Rights Reserved.</p>
            </div>
        </div>
    )
}