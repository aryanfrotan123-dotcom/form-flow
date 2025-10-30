import { FaCheck, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import heroImg from '/images/hero.jpg'
import WCU from "/images/WCU.jpg"
import faq from "/images/faq.PNG"

export function Landing(){

    return (
        <div>
            <div id="hero">
                <img src={heroImg} alt="" />
                <h1>Create forms in seconds</h1>
                <p>Create fields by selecting buttons, nocoding required. Delete fields, rearrange them and preview your form and if it looks just the way you want, copy the HTML code to use directly in your project without writing a single line of code.</p>
                <Link to={"/home"}>
                <button className="con button">Start</button>
                </Link>
            </div>

            <div id="features">
                <img src="" alt="" />
                <h1>Features</h1>
                <div id="featuresdiv">
                    <p><FaCheck className="check"/> Works on all devices</p>
                    <p><FaCheckCircle className="check"/> No coding required</p>
                    <p><FaCheck className="check"/> Fully customizable</p>
                    <p><FaCheckCircle className="check"/> Easily delete or rearrange fields</p>
                    <p><FaCheck className="check"/> Live preview</p>
                    <p><FaCheckCircle className="check"/> Export clean HTML code</p>
                </div>
            </div>

            <div id="wcu">
                <img src={WCU} alt="" />
            </div>

            <div id="faq" className="con">
                <img src={faq} alt="" />
                <div>
                    <h2>❓ Do I need programming knowledge to use this form builder?</h2>
                    <p>No, you don’t need any coding skills. Our form builder is fully drag-and-drop and user-friendly. You can create forms visually without writing a single line of code.</p>
                </div>
                ⸻
                <div>
                    <h2>❓ How can I add the form I built to my own website?</h2>
                    <p>Once your form is ready, you can copy the generated embed code and paste it into your website. It will instantly appear and work on your site without extra setup.</p>
                </div>
                ⸻
                <div>
                    <h2>❓ Does it work on mobile devices?</h2>
                    <p>Yes, all forms are fully responsive. They automatically adjust to different screen sizes and work perfectly on mobile phones, tablets, and desktops.</p>
                </div>
            </div>

            <div id="cta">
                <div>
                    <h1>Ready</h1>
                    <h1>to get started?</h1>
                </div>
                {/* <h1>Readey to get started?</h1> */}
                <p>Create your first form and see why users around the world trust FormFlow.</p>
                <Link to={"/home"}>
                <button className="button">Create your form</button>
                </Link>
            </div>
        </div>
    )
}