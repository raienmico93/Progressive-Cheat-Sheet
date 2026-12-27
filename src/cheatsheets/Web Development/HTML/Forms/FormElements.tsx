import { type Components } from "../../../../components/Documentation"

export const HTMLFormElements: Components[] = [
    {
        title: '<form> (The Container)', definition: 'Creates a document section to collect and submit user input.',
        example: {
            syntax: {codeSyntax: `<form action="/submit-data" method="POST">\n    <!-- Form inputs go here -->\n</form>`,},
            codeExample: {code: `<form action="/submit" method="post">\n    <input type="text" name="username">\n    <button type="submit">Submit</button>\n</form>`,},
            explanations: [
                `The action attribute specifies where to send the data.`,
                `The method attribute determines the HTTP request type (GET or POST).`
            ]
        }
    }, {
        title: '<input> (The Standard Input Field)', definition: 'A versatile element that changes behavior based on its type attribute.',
        example: {
            codeExample: {code: `<input type="text" id="username" name="username" placeholder="Enter username">`},
            explanations: [
                `The type="text" creates a single-line text field.`,
                `name is the key sent to the server.`,
                `placeholder shows hint text.`
            ]
        }
    }, {
        title: '<label> (The Input Label)', definition: 'Defines a text caption for a specific form element.',
        example: {
            codeExample: {code: `<label for="email">Email Address:</label>\n<input type="email" id="email" name="email">`},
            explanations: [
                `The for attribute must match the id of the target input.`,
                `This improves accessibility and allows users to click the text to focus the input.`
            ]
        }
    }, {
        title: '<textarea> (The Multi-line Text Input)', definition: 'Provides a scrollable, multi-line text input field for longer text.',
        example: {
            codeExample: {code: `<textarea id="bio" name="bio" rows="4" cols="50">Type your bio here...</textarea>`},
            explanations: [
                `Unlike standard inputs, it requires a closing tag.`,
                `rows sets the visible height, and cols sets the visible width.`
            ]
        }
    }, {
        title: '<select> & <option> (The Dropdown Menu)', definition: '<select> creates a drop-down list, while <option> defines the individual items.',
        example: {
            codeExample: {code: `<label for="cars">Choose a car:</label>
<select id="cars" name="cars">
    <option value="volvo">Volvo</option>
    <option value="saab">Saab</option>
</select>`},
            explanations: [
                `The user sees the text between the option tags.`,
                `The server receives the data inside the value attribute.`
            ]
        }
    }, {
        title: '<optgroup> (The Option Group)', definition: 'Groups related choices inside a <select> dropdown menu.',
        example: {
            codeExample: {code: `<select name="animals">
    <optgroup label="Mammals">
        <option value="dog">Dog</option>
    </optgroup>
    <optgroup label="Reptiles">
        <option value="snake">Snake</option>
    </optgroup>
</select>`},
            explanation: `The label attribute creates a bold, non-clickable heading inside the dropdown to organize long lists.`
        }
    }, {
        title: '<button> (The Action Trigger)', definition: 'Creates a clickable button to submit forms or trigger scripts.',
        example: {
            codeExample: {code: `<button type="submit">Save Changes</button>`},
            explanation: `The type="submit" tells the browser to send the form data. Use type="button" for custom JavaScript actions.`
        }
    }, {
        title: '<fieldset> & <legend> (The Grouping Elements)', definition: '<fieldset> draws a border around related fields. <legend> sets a caption for that border.',
        example: {
            codeExample: {code: `<fieldset>\n    <legend>Contact Info</legend>\n    <input type="text" name="phone">\n</fieldset>`},
            explanation: `This pair groups related fields visually and logically, which helps screen readers understand form structure.`
        }
    }, {
        title: '<datalist> (The Autocomplete List)', definition: 'Provides a list of pre-defined autocomplete options for an <input> element.',
        example: {
            codeExample: {code: `<input list="browsers" name="browser">
<datalist id="browsers">
    <option value="Chrome">
    <option value="Firefox">
</datalist>`},
            explanations: [
                `The input's list attribute must match the datalist's id.`,
                `Users can type custom values or pick from the dropdown.`
            ]
        }
    }, {
        title: '<output> (The Calculation Result)', definition: 'Displays the results of a calculation or user action.',
        example: {
            codeExample: {code: `<form oninput="x.value=parseInt(a.value)+parseInt(b.value)">
    <input type="number" id="a" value="10"> +
    <input type="number" id="b" value="20"> =
    <output name="x" for="a b">30</output>
</form>`},
            explanation: `The for attribute links the output to the input elements used in the calculation script.`
        }
    }
]

/*
, {
        title: '', definition: '',
        example: {
            codeExample: {code: ``},
            explanations: [
                ``,
                ``
            ]
        }
    }
*/