import './Components1.css'
import logo from '/images/logo.PNG'

export function Header(){
    
    return (
        <div>
            <div id="header" className="con">
                <div>
                    <img src={logo} alt="min" />
                    <h1>Form<span>Flow</span></h1>
                </div>
            </div>

            <div id="space">

            </div>
        </div>
    )
}