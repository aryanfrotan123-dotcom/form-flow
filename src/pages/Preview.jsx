export function Preview(props){

    return(
        <div className="wrapper">
            <div id="preview">
                <div onClick={() => {setSelect(false)}}>
                    <h3>Your form preview</h3>
                    {props.fields.map((field, index) => {
                        if(field.type1 === "input"){
                            return <div key={index} className="fieldCon">
                                {/* <h3>Your form preview</h3> */}
                                <div>
                                    <label htmlFor="">{field.label}</label>
                                    <div>
                                        <input
                                        type={field.type}
                                        placeholder={field.placeholder}
                                        required={field.required === "yes" ? true : false}
                                        className="con con-input"/>
                                        {/* problem */}
                                        {/* {select && props.fields.length > 0 &&
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>} */}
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
                                        {/* {select && 
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>} */}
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
                                                <option key={opt.optValue} value={opt.optValue}>
                                                {opt.optLabel}
                                                </option>
                                            ))}
                                        </select>
                                        {/* {select && 
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>
                                        } */}
                                    </div>
                                </div>
                            </div>
                        }
                        else if(field.type1 === "button"){
                            return <div className="fieldCon">
                                <div>
                                    <div>
                                        <button type={field.type} className="con">{field.label}</button>
                                        {/* {select && 
                                        <FaTrash id="trash" onClick={() => handleDelete(index)}/>
                                        } */}
                                    </div>
                                </div>
                            </div>
                        }
                    })}
                </div>
                    {/* <button className="con button">Set Style</button> */}
            </div> 
        </div>
    )
}