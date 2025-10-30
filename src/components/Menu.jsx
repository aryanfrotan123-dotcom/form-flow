import { FaHistory, FaHome, FaShoppingCart } from "react-icons/fa";
import { MdSettings } from "react-icons/md";
import { Link } from "react-router-dom";
import './Components1.css'

export function Menu(){

    return (
        <div>
            {/* <ul id="menu">
                <Link to={"/home"} className="noUnderline"><li>Home</li></Link>
                <Link to={"/"} className="noUnderline"><li>Cart</li></Link>
                <Link to={"/purchaseHistory"} className="noUnderline"><li>Purchase history</li></Link>
                <Link to={"/settings"} className="noUnderline"><li>Settings</li></Link>   
            </ul> */}

            <div id="menu" className="con">
                <Link to={"/home"} className="noUnderline">
                <div className="menuIcons">
                    <li>Home</li>
                </div>
                </Link>

                <Link to={"/preview"} className="noUnderline">
                <div className="menuIcons">
                    <li>Preview</li>
                </div>
                </Link>

                <Link to={"/htmlcode"} className="noUnderline">
                <div className="menuIcons">
                    <li>HTML code</li>
                </div>
                </Link>

                <Link to={"/help"} className="noUnderline">
                <div className="menuIcons">
                    <li>Help</li>
                </div>
                </Link>
            </div>
            <div id="space1"></div>
        </div>
    )
}

