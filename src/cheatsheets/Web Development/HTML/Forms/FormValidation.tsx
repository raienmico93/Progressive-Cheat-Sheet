import type { Components } from "../../../../components/Documentation";

export const HTMLFormValidation: Components[] = [
    {
        title: 'What is Form Validation?', definitions: [
            "HTML form validation is a built-in browser feature that ensures users enter the correct data format before a form is submitted.",
            "It acts as the first line of defense against incomplete or incorrect data, improving user experience without needing external JavaScript."
        ]
    }, {
        title: 'The `required` Attribute', definitions: [
            "The `required` attribute specifies that an input field must be filled out before the form can be submitted.",
            "If left blank, the browser will block the submission and display a default tooltip asking the user to fill the field."
        ], example: {
            codeExample: {
                code: `<form>
    <label for="username">Username:</label>
    <input type="text" id="username" name="username" required>
    <button type="submit">Submit</button>
</form>`
            },
            explanations: [
                "By adding `required` to the `<input>` tag, the browser knows this field is mandatory.",
                'It is a boolean attribute, meaning you don\'t need to assign a value to it (like `required="true"`); its mere presence activates the validation.'
            ]
        }
    }, {
        title: 'Length Constraints (`minlength` and `maxlength`)', 
        definition: 'These attributes restrict the number of characters a user can type into a text-based input field (like text, email, password, or textarea).', example: {
            codeExample: {
                code: `<form>
    <label for="password">Password (8-20 characters):</label>
    <input type="password" id="password" name="password" minlength="8" maxlength="20" required>
    <button type="submit">Submit</button>
</form>`
            },
            explanations: [
                '`minlength="8"`: The form will not submit if the user enters fewer than 8 characters. The browser will show a warning.',
                '`maxlength="20"`: The browser physically prevents the user from typing more than 20 characters into the box.'
            ]
        }
    }, {
        title: 'Numerical Constraints (`min`, `max`, and `step`)', 
        definition: 'Used primarily with `type="number"` or `type="date"`, these attributes define the lowest allowed value, the highest allowed value, and the legal number intervals.', example: {
            codeExample: {
                code: `<form>
    <label for="age">Age (Must be 18+):</label>
    <input type="number" id="age" name="age" min="18" max="120" step="1">
    <button type="submit">Submit</button>
</form>`
            },
            explanations: [
                '`min="18"`: Prevents submission if the number is less than 18.',
                '`max="120"`: Prevents submission if the number is greater than 120.',
                '`step="1"`: Ensures the user can only enter whole numbers. If you wanted to allow decimals (like prices), you would use `step="0.01"`.'
            ]
        }
    }, {
        title: 'Regular Expressions (`pattern`)', definitions: [
            'The `pattern` attribute allows you to define your own validation rule using a Regular Expression (Regex).',
            'If the input doesn\'t match the regex, the form won\'t submit.'
        ], example: {
            codeExample: {
                code: `<form>
    <label for="zipcode">US Zip Code:</label>
    <input type="text" id="zipcode" name="zipcode" pattern="[0-9]{5}" title="Please enter exactly 5 digits">
    <button type="submit">Submit</button>
</form>`
            },
            explanations: [
                '`pattern="[0-9]{5}"`: This regex instructs the browser to only accept exactly five characters, all of which must be numbers from 0 to 9.',
                '`title="..."`: When using `pattern`, you should always include a `title` attribute. ',
                'The browser takes the text inside the `title` and adds it to the default error tooltip so the user knows *why* their input failed.'
            ]
        }
    }
]
