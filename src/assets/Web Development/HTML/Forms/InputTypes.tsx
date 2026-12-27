import { type Components } from "../../../../components/Documentation"

export const HTMLInputTypes: Components[] = [
    {
        title: 'What is input?',
        definitions: [
            `HTML inputs are the building blocks of web forms, defining how users interact with and provide data to a webpage.`,
            `Each input type dictates the browser's visual widget and governs data formatting, ensuring high-quality user experiences across devices.`,
        ] 
    }, {
        title: 'Text Input Types',
        lists: [
            {
                title: 'text', definition: 'Accepts a single-line plain text input.',
                example: {
                    codeExample: {code: `<input type="text" name="username" placeholder="Enter your name">`},
                    outputExample: {outputHTML: <input type="text" name="username" placeholder="Enter your name"/>},
                    explanation: 'The default input type. Great for names, cities, or any unstructured short text.'
                }
            }, {
                title: 'password', definition: 'A single-line text input that masks characters for security.',
                example: {
                    codeExample: {code: `<input type="password" name="pwd" placeholder="Enter password">`},
                    outputExample: {outputHTML: <input type="password" name="pwd" placeholder="Enter password"/>},
                    explanation: 'Hides typed characters using asterisks or dots to prevent shoulder-surfing.'
                }
            }, {
                title: 'email', definition: 'Validates that the input matches the standard email format.',
                example: {
                    codeExample: {code: `<input type="email" name="email" placeholder="user@example.com">`},
                    outputExample: {outputHTML: <input type="email" name="email" placeholder="user@example.com"/>},
                    explanation: 'On mobile devices, this prompts the browser to display an email-optimized keyboard (showing the @ symbol).'
                }
            },  {
                title: 'tel', definition: 'Designed for telephone numbers.',
                example: {
                    codeExample: {code: `<input type="tel" name="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}">`},
                    outputExample: {outputHTML: <input type="tel" name="phone" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"/>},
                    explanation: 'Does not strictly enforce a format natively (unless paired with a pattern attribute), but brings up a telephone-specific keypad on mobile.'
                }
            }, {
                title: 'url', definition: 'Accepts standard web addresses.',
                example: {
                    codeExample: {code: `<input type="url" name="website" placeholder="https://google.com">`},
                    outputExample: {outputHTML: <input type="url" name="website" placeholder="https://google.com"/>},
                    explanation: 'Validates that the input is a correctly formatted URL. Mobile keyboards may optimize by providing .com or / shortcuts.'
                }
            }, {
                title: 'search', definition: 'A text field specifically designated for search queries.',
                example: {
                    codeExample: {code: `<input type="search" name="query" placeholder="Search...">`},
                    outputExample: {outputHTML: <input type="search" name="query" placeholder="Search..."/>},
                    explanation: 'Functions like text, but browsers often add a helpful "clear" (X) button inside the field and format it with rounded corners.'
                }
            }, {
                title: 'hidden', definition: 'An input field that is completely invisible to the user.',
                example: {
                    codeExample: {code: `<input type="hidden" name="user_id" value="12345">`},
                    outputExample: {outputHTML: <input type="hidden" name="user_id" value="12345"/>},
                    explanation: 'Used to store data that the server needs when the form is submitted (like a record ID or a security token), without the user needing to see or edit it.'
                }
            }
        ]
    }, {
        title: 'Number Input Types',
        lists: [
            {
                title: 'number', definition: 'Accepts only numeric values.',
                example: {
                    codeExample: {code: `<input type="number" name="age" min="18" max="99">`},
                    outputExample: {outputHTML: <input type="number" name="age" min="18" max="99"/>},
                    explanation: 'Usually renders with up/down spinner arrows and triggers a numeric keypad on mobile devices.'
                }
            }, {
                title: 'range', definition: 'A slider control for selecting a number within a given range.',
                example: {
                    codeExample: {code: `<input type="range" name="volume" min="0" max="100">`},
                    outputExample: {outputHTML: <input type="range" name="volume" min="0" max="100"/>},
                    explanation: 'Best used when the exact number isn\'t as critical as a relative value (like volume, brightness, or rating sliders).'
                }
            }
        ]
    }, {
        title: 'Date and Time Input Types',
        lists: [
            {
                title: 'date', definition: 'A calendar picker for selecting a date (Year, Month, Day).',
                example: {
                    codeExample: {code: `<input type="date" name="bday">`},
                    outputExample: {outputHTML: <input type="date" name="bday"/>},
                    explanation: 'Renders a native date-picker UI or a popup calendar, ensuring consistent formatting regardless of the user\'s location.'
                }
            }, {
                title: 'time', definition: 'Used to select a time (Hours, Minutes, and optional Seconds).',
                example: {
                    codeExample: {code: `<input type="time" name="appt_time">`},
                    outputExample: {outputHTML: <input type="time" name="appt_time"/>},
                    explanation: 'Displays a time picker, or brings up a scrolling wheel UI on mobile devices.'
                }
            }, {
                title: 'datetime-local', definition: 'Selects a specific date and local time (without a time zone).',
                example: {
                    codeExample: {code: `<input type="datetime-local" name="meeting">`},
                    outputExample: {outputHTML: <input type="datetime-local" name="meeting"/>},
                    explanation: 'Used for scheduling when a specific date and time are both required, regardless of where the user is physically located.'
                }
            }, {
                title: 'month', definition: 'Allows the user to select a specific month and year.',
                example: {
                    codeExample: {code: `<input type="month" name="expiry">`},
                    outputExample: {outputHTML: <input type="month" name="expiry"/>},
                    explanation: 'Perfect for credit card expiration dates or subscription billing terms.'
                }
            }, {
                title: 'week', definition: 'Allows the user to select a specific week and year.',
                example: {
                    codeExample: {code: `<input type="week" name="week_number">`},
                    outputExample: {outputHTML: <input type="week" name="week_number"/>},
                    explanation: 'Useful for scheduling tasks or reports tied to specific week numbers (e.g., Week 26 of 2026).'
                }
            }
        ]
    }, {
        title: 'Selection & Option Input Types',
        lists: [
            {
                title: 'checkbox', definition: 'Allows the user to select zero or more options from a set.',
                example: {
                    codeExample: {code: `<input type="checkbox" name="vehicle" value="Bike"> I have a bike`},
                    outputExample: {outputHTML: <><input type="checkbox" name="vehicle" value="Bike"/> I have a bike</>},
                    explanation: 'Independent toggle boxes. Multiple checkboxes can be selected at the same time.'
                }
            }, {
                title: 'radio', definition: 'Allows the user to select exactly one option from a group.',
                example: {
                    codeExample: {code: `<input type="radio" name="gender" value="male"> Male`},
                    outputExample: {outputHTML: <><input type="radio" name="gender" value="male"/> Male</>},
                    explanation: 'Grouped by sharing the exact same name attribute. Selecting one automatically deselects any other option in that same group.'
                }
            }, {
                title: 'file', definition: 'Allows the user to upload one or more files.',
                example: {
                    codeExample: {code: `<input type="file" name="resume" accept=".pdf,.doc">`},
                    outputExample: {outputHTML: <input type="file" name="resume" accept=".pdf,.doc"/>},
                    explanation: 'Renders a file selection button and allows the accept attribute to restrict what kind of files (e.g., only images or PDFs) the user can pick.'
                }
            }
        ]
    }, {
        title: 'Action & Button Input Types',
        lists: [
            {
                title: 'submit', definition: 'A clickable button that submits the entire form to the server.',
                example: {
                    codeExample: {code: `<input type="submit" value="Submit Form">`},
                    outputExample: {outputHTML: <input type="submit" value="Submit Form"/>},
                    explanation: 'Triggers the form\'s action URL, sending the compiled data. The button text is defined by the value attribute.'
                }
            }, {
                title: 'reset', definition: 'A clickable button that clears all form inputs back to their default states.',
                example: {
                    codeExample: {code: `<input type="reset" value="Reset Form">`},
                    outputExample: {outputHTML: <input type="reset" value="Reset Form"/>},
                    explanation: 'Instantly clears any data typed into the form.'
                }
            }, {
                title: 'button', definition: 'A generic clickable button.',
                example: {
                    codeExample: {code: `<input type="button" value="Click Me" onclick="alert('Hello!')">`},
                    outputExample: {outputHTML: <input type="button" value="Click Me" onClick={() => alert('Hello!')}/>},
                    explanation: 'Has no default behavior. It is meant to be hooked up to client-side JavaScript to perform custom, interactive tasks.'
                }
            }
        ]
    }, {
        title: 'Color Picker Input Type',
        lists: [
            {
                title: 'color', definition: 'A visual color picker.',
                example: {
                    codeExample: {code: `<input type="color" name="favcolor" value="#ff0000">`},
                    outputExample: {outputHTML: <input type="color" name="favcolor" value="#ff0000"/>},
                    explanation: 'Opens the device\'s native color palette, allowing users to select a color and returning its hex value.'
                }
            }
        ]
    }, {
        title: 'Image Input Type',
        lists: [
            {
                title: 'image', definition: 'Renders an image as a graphical submit button.',
                example: {
                    codeExample: {code: `<input type="image" src="submit-button.png" alt="Submit">`},
                    outputExample: {outputHTML: <input type="image" src="submit-button.png" alt="Submit"/>},
                    explanation: 'Functions identically to type="submit", but allows for custom visual styling.'
                }
            }
        ]
    }
]