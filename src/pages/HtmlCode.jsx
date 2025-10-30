import { useState } from "react";
import { FaCheck } from "react-icons/fa";

export function HtmlCode(props){
    let [codeHTML, setCodeHTML] = useState("")
    let [showCode, setShowCode] = useState(false)

    // to change color and text of copy option
    let [color, setColor] = useState("black")
    let [copy, setCopy] = useState("Copy")
    function generateHTML(fields){
        return props.fields.map(field => {
            if(field.type1 === "input"){
                return `<label htmlFor="">${field.label}</label> 
                <input type="${field.type}" placeholder="${field.placeholder}"/> \n`
            } else if (field.type1 === "textarea"){
                return `<label htmlFor="">${field.label}</label> \n
                <textarea placeholder="${field.placeholder}"></textarea> \n`
            } else if (field.type1 === "select"){
                return `<label htmlFor="">${field.label}</label> \n
                <select placeholder="${field.placeholder}">
                ${props.options.map(opt => (
                    `<option value="${opt.optValue}">
                    ${opt.optLabel}
                    </option> \n`
                ))}
                <select/> \n`
            } else if (field.type1 === "button"){
                return `<button type="${field.type}">${field.label}<button/> \n`
            }
        }
    )}

    function copyCode(){
        if(props.fields.length > 0){
            setShowCode(true)
        }
        const code = generateHTML(props.fields);
        setCodeHTML(code)
    }

    return(
        <div className="wrapper">
            <div id="htmlCode">
                <h2>Click to get your form's HTML code.</h2>
                <button className="con button orange" onClick={copyCode}>Get Code</button>
            </div>

            {!showCode && 
            <div>
                <p id="copyGuide">Please create some fields to make their HTML markup available for copying.</p>
            </div>}

            {showCode &&
            <div id="copyCon" className="con">
                <div>
                    <p>HTML code</p>
                    <p onClick={() => {
                        setColor("orange")
                        setCopy("Copied")
                        const code = generateHTML(props.fields)
                        navigator.clipboard.writeText(code)
                    }} style={{color: color}}>{copy}</p>
                </div>
                
                <p className="type">{codeHTML}</p>
            </div>
            }

        </div>
    )
}

