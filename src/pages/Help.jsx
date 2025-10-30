export function Help(){

    return(
        <div className="wrapper" id="help">
            <h1>Guidance of using FormFlow</h1>
            <h2>Adding new field</h2>
            <p>From the top meni in home page, you can choose one of the following fields:
            <ul>
                <li>Input (Single-line text field)</li>
                <li>Textarea (Multi-line text box)</li>
                <li>Select (Dropdown list)</li>
                <li>Button</li>
            </ul></p>

            <h2>Managing fields</h2>
            <p>There are two buttons to manage the fields, one of which is to change order of the fields, by pressing that; icons will be shown, use the move up and move down buttons.
            The other one is to delete a field, click the delete button.
            </p>

            <h2>Previewing the form</h2>
            <p>Use the "preview" section to see how the final form will look.</p>

            <h2>Copying the form code</h2>
            <p>Click the "Get Code" button to copy the HTML code of your created form. You can then use it in your own project.</p>
        </div>
    )
}