import { useState } from "react"

export function Notice(){
    let [modal, setModal] = useState(true)

    // close notice
    function closeNotice(){
        sessionStorage.setItem("seen", "true")
        setModal(false)
    }
    return(
        <div>
            {modal &&
            <div>
                <div className="overlay">
                    <div className="modal con" id="notice">
                        <h2>Notice</h2>
                        <p>This form builder is a sample project. Form submission or data saving will not actually accur. Only the HTML structure of the form is generated.</p>
                        <button className="con button orange" onClick={closeNotice}>Understood</button>
                    </div>
                </div>
            </div>}
            
        </div>
    )
}