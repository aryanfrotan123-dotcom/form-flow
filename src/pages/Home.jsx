import { useEffect, useState } from "react"
import './Pages1.css'
import { FaArrowDown, FaArrowUp, FaTrash } from "react-icons/fa"
import { Notice } from "../components/Notice"
import { MdExpandLess, MdExpandMore } from "react-icons/md"

export function Home(props){
    let [showNotice, setShowNotice] = useState(false)
    let [active, setActive] = useState("")
    let [option, setOption] = useState(false)
    let [modal, setModal] = useState(false)
    // let [options, setOptions] = useState([])
    // let [fields, setFields] = useState([])
    let [label, setLabel] = useState("")
    let [type, setType] = useState("")
    let [placeholder, setPlaceholder] = useState("")
    let [required, setRequired] = useState("")
    let [optValue, setOptValue] = useState("")
    let [optLabel, setOptLabel] = useState("")

    // console.log(fields)
    // problem
    let [select, setSelect] = useState(false)
    let [reorder, setReorder] = useState(false)

    // notice codes
    useEffect(() => {
        let seenNotice = sessionStorage.getItem("seen")
        if(!seenNotice){
            setShowNotice(true)
        }
    }, [])

    // input finction
    function addInput(){
        props.setFields([...props.fields, {type1: "input", label, type, placeholder}])
        setLabel("")
        setType("")
        setPlaceholder("")
        setRequired("")
        setActive("")
        setModal(false)
    }

    // textarea function
    function addTextarea(){
        props.setFields([...props.fields, {type1: "textarea", label, placeholder}])
        setLabel("")
        setPlaceholder("")
        setActive("")
        setModal(false)
    }

    // option function
    function addOption(){
        props.setOptions([...props.options, {type1: "select",optValue, optLabel}])
        setOptLabel("")
        setOptValue("")
        // setModal(false)
        // setOption("")
        // console.log(options)
    }

    // select function
    function addSelect(){
        props.setFields([...props.fields, {type1: "select", label}])
        setLabel("")
        setActive("")
        setModal(false)
    }

    // button function
    function addButton(){
        props.setFields([...props.fields, {type1: "button", label, type}])
        setLabel("")
        setType("")
        setActive("")
        setModal(false)
    }

    // delete
    function handleDelete(index){
        props.setFields(props.fields.filter((_, i) => i !== index))
        // temporary
        setSelect(true)
    }

    // move and reorder
    function moveField(ind, direction){
        setReorder(true)
        props.setFields((prev) => {
            let newFields = [...prev]
            let targetIndex = ind + direction

            if(targetIndex >= 0 && targetIndex < newFields.length){
                [newFields[ind], newFields[targetIndex]] = [newFields[targetIndex], newFields[ind]]
            }
            return newFields
        })
    }
    
    return(
        <div>
            {showNotice && <Notice/>}
            <h2 id="title">Choose type of your field.</h2>
            <div id="btnCon">
                <button className="mainBtn con orange" onClick={() => {
                    setActive("input");
                    setModal(true)
                }}>+ Input</button>
                <button className="mainBtn con orange" onClick={() => {
                    setActive("textarea")
                    setModal(true)
                    }}>+ Textarea</button>
                <button className="mainBtn con orange" onClick={() => {
                    setActive("select")
                    setModal(true)
                    }}>+ Select</button>
                <button className="mainBtn con orange" onClick={() => {
                    setActive("button")
                    setModal(true)
                    }}>+ Button</button>
            </div>

            {/* map codes */}
            {/* <div id="mapMainCon" className="con"> */}
                <div id="mapCon" className="con" onClick={() => {
                    setSelect(false)
                    setReorder(false)}}>
                    <h5>See how your form looks</h5>
                    {props.fields.map((field, index) => {
                        if(field.type1 === "input"){
                            return <div key={index} className="fieldCon">
                                <div>
                                    <label htmlFor="">{field.label}</label>
                                    <div>
                                        <input
                                        type={field.type}
                                        placeholder={field.placeholder}
                                        required={field.required === "yes" ? true : false}
                                        className="con con-input"/>
                                        {/* problem */}
                                        {select && props.fields.length > 0 &&
                                        // <button className="trash" id="trash" onClick={() => handleDelete(index)}>
                                        // </button>
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>}
                                        {reorder && props.fields.length > 0 &&
                                        <div className="reorder" id="trash">
                                            <div onClick={() => moveField(index, -1)}><MdExpandLess/></div>
                                            <div onClick={() => moveField(index, 1)}><MdExpandMore/></div>
                                        </div>}
                                    </div>
                                    
                                </div> 
                            </div>
                        }
                        else if(field.type1 === "textarea"){
                            return <div key={index} className="fieldCon">
                                <div>
                                    <label htmlFor="">{field.label}</label>
                                    <div>
                                        <textarea placeholder={field.placeholder} className="con con-input"></textarea>
                                        {select && 
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>}
                                        {reorder && props.fields.length > 0 &&
                                        <div className="reorder" id="trash">
                                            <div onClick={() => moveField(index, -1)}><MdExpandLess/></div>
                                            <div onClick={() => moveField(index, 1)}><MdExpandMore/></div>
                                        </div>}
                                    </div>
                                </div>
                            </div>
                        }
                        else if(field.type1 === "select"){
                            return <div className="fieldCon">
                                <div>
                                    <label htmlFor="">{field.label}</label>
                                    <div>
                                        <select className="con con-input">
                                            {props.options.map(opt => (
                                                <option key={opt.optValue} value={opt.optValue} className="con-input">
                                                {opt.optLabel}
                                                </option>
                                            ))}
                                        </select>
                                        {select && 
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>
                                        }
                                        {reorder && props.fields.length > 0 &&
                                        // <div className="reorder" id="trash">
                                        //     <div><MdExpandLess/></div>
                                        //     <div><MdExpandMore/></div>
                                        // </div>
                                        <MdExpandLess/>
                                        }
                                        
                                    </div>
                                </div>
                            </div>
                        }
                        else if(field.type1 === "button"){
                            return <div className="fieldCon">
                                <div>
                                    <div>
                                        <button type={field.type} className="con orange">{field.label}</button>
                                        {select && 
                                        // <button className="con" id="trash" onClick={() => handleDelete(index)}>
                                        //     <FaTrash/>
                                        // </button>
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>
                                        }
                                        {reorder && props.fields.length > 0 &&
                                        <div className="reorder" id="trash">
                                            <div onClick={() => moveField(index, -1)}><MdExpandLess/></div>
                                            <div onClick={() => moveField(index, 1)}><MdExpandMore/></div>
                                        </div>
                                        }
                                    </div>
                                </div>
                            </div>
                        }
                    })}
                </div>
            {/* </div> */}

            {/* problem */}
            <div className="fieldCon" id="editField">
                <button onClick={() => {
                    setSelect(true)
                    setReorder(false)}} className="con">Delete a field</button>

                <button onClick={() => {
                    setReorder(true)
                    setSelect(false)}} className="con orange">Reorder fields</button>
            </div>

            {modal &&
            <div id="overlay" className="overlay">
                <div id="modal" className="con modal">
                    {/* input codes */}
                    {active === "input" &&
                    <div id="inputCon" className="fieldCon">
                        <div>
                            <label htmlFor="label">Label:</label> 
                            <input
                            type="text"
                            placeholder="Enter the label"
                            required
                            value={label}
                            onChange={(e) => {setLabel(e.target.value)}}
                            className="con con-input"
                            />
                        </div>
                        

                        <div>
                            <label htmlFor="type">Type:</label>
                            <select name="type" id="type" onChange={(e) => {setType(e.target.value)}} className="con con-input">
                                <option value="text">Text</option>
                                <option value="number">Number</option>
                                <option value="email">Email</option>
                                <option value="password">Password</option>
                                <option value="tel">Telphone</option>
                                <option value="radio">Radio</option>
                                <option value="checkbox">Checkbox</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="placeholder">Placeholder:</label>
                            <input
                            type="text"
                            placeholder="Enter a placeholder"
                            name="placeholder"
                            value={placeholder}
                            onChange={(e) => {setPlaceholder(e.target.value)}}
                            className="con con-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="label">Required:</label> 
                            <input
                            type="text"
                            placeholder="Write 'yes' if required "
                            required
                            value={required}
                            onChange={(e) => {setRequired(e.target.value)}}
                            className="con con-input"
                            />
                        </div>
                        
                        <div className="btnCon">
                            <button onClick={() => {
                                setActive("")
                                setModal(false)
                                }} className="con">Cancel</button>
                            <button onClick={addInput} className="con orange">Save</button>
                        </div>
                    </div>}

                    {/* textarea codes */}
                    {active === "textarea" &&
                    <div className="fieldCon">
                        <div>
                            <label htmlFor="label">Label:</label>
                            <input
                            type="text"
                            placeholder="Enter the label"
                            required
                            value={label}
                            onChange={(e) => {setLabel(e.target.value)}}
                            className="con con-input"
                            />
                        </div>


                        <div>
                            <label htmlFor="placeholder">Placeholder:</label>
                            <input
                            type="text"
                            placeholder="Enter a placeholder"
                            name="placeholder"
                            value={placeholder}
                            onChange={(e) => {setPlaceholder(e.target.value)}}
                            className="con con-input"
                            />
                        </div>
                        
                        <div className="btnCon">
                            <button onClick={() => {
                                setActive("")
                                setModal(false)
                            }} className="con">Cancel</button>
                            <button onClick={addTextarea} className="con orange">Save</button>
                        </div>
                    </div>}

                    {/* select codes */}
                    {active === "select" && 
                    <div className="fieldCon">
                        <div>
                            <label htmlFor="label">Label:</label>
                            <input
                            type="text"
                            placeholder="Enter the label"
                            required
                            value={label}
                            onChange={(e) => {setLabel(e.target.value)}}
                            className="con con-input"
                            />
                        </div>
                        

                        {/* option codes */}
                        {option && 
                        <div className="fieldCon con" id="optionCon">
                            <div id="optionConDiv">
                                <label htmlFor="label">Value:</label>
                                <input
                                type="text"
                                placeholder="Enter the value"
                                required
                                value={optValue}
                                onChange={(e) => {setOptValue(e.target.value)}}
                                className="con con-input"
                                />
                            </div>


                            <div>
                                <label htmlFor="label">Label:</label>
                                <input
                                type="text"
                                placeholder="Enter the label"
                                required
                                value={optLabel}
                                onChange={(e) => {setOptLabel(e.target.value)}}
                                className="con con-input"
                                />
                            </div>
                            
                            <div className="btnCon" id="optionBtn">
                                <button onClick={() => {setOption(false)}} className="con button">Discard</button>
                                <button onClick={addOption} className="con orange button">Add</button>
                            </div>
                        </div>}

                        <button onClick={() => {setOption(true)}} style={{marginTop: "30px"}} className="con">Add option</button>

                        <div className="btnCon1">
                            <button onClick={() => {
                                setActive("")
                                setModal(false)
                                }} className="con">Cancel</button>
                            <button onClick={addSelect} className="con orange">Save</button>
                        </div>
                    </div>}

                    {/* button codes */}
                    {active === "button" &&
                    <div className="fieldCon">
                        <div>
                            <label htmlFor="label">Label:</label>
                            <input
                            type="text"
                            placeholder="Enter the label"
                            required
                            value={label}
                            onChange={(e) => {setLabel(e.target.value)}}
                            className="con con-input"
                            />
                        </div>

                        <div>
                            <label htmlFor="type">Type:</label>
                            <select name="type" id="type" onChange={(e) => {setType(e.target.value)}} className="con con-input">
                                <option value="submit">Submit</option>
                                <option value="reset">Reset</option>
                            </select>
                        </div>

                        <div className="btnCon">
                            <button onClick={() => {
                                setActive("")
                                setModal(false)
                                }} className="con">Cancel</button>
                            <button onClick={addButton} className="con orange">Save</button>
                        </div>
                    </div>}
                </div>
            </div>}
            
        </div>
    )
}
