import { type Components } from "../../../../components/Documentation"

export const HTMLForms: Components[] = [
    {
        title: 'What is HTML Form?',
        definitions: [
            `An HTML form is a section of a web page designed to collect information from users.`,
            `The data entered into a form can be sent to a server for processing, storage, authentication, or other purposes.`,
            `Forms are one of the most important features of web development 
            because they allow websites to interact with users by gathering information such as names, email addresses, passwords, feedback, survey responses, and uploaded files.`
        ]
    }, {
        title: 'What Are HTML Forms?',
        definitions: [
            <>HTML forms are collections of interactive controls used to gather user input. These controls include:<ul>
                <li>Text fields</li>
                <li>Password fields</li>
                <li>Email inputs</li>
                <li>Radio buttons</li>
                <li>Checkboxes</li>
                <li>Drop-down lists</li>
                <li>Text areas</li>
                <li>Buttons</li>
                <li>File upload controls</li>
            </ul></>,
            `All form controls are placed inside the HTML <form> element, which acts as a container for collecting and submitting user data.`,
        ]
    }, {
        title: 'The <form> Element',
        definition: 'The <form> element defines a form in an HTML document.',
        example: {
            syntax: {codeSyntax: `<form>\n    <!-- Form Elements -->\n</form>`},
            codeExample: {code: `<form action="url"\n      method="method_type"\n      target="target_value"\n      enctype="enctype_value">\n
      <!-- Form Elements -->\n
</form>`}
        },
        table: {
            equalWidth: true,
            caption: 'Purpose of Form Attributes',
            th: ['Attribute', 'Purpose'],
            td: [
                ['action', 'Specifies where the form data will be sent after submission.'],
                ['method', 'Defines how the data is sent (GET or POST).'],
                ['target', 'Specifies where to display the response.'],
                ['enctype', 'Determines how form data is encoded before being sent.'],
                ['autocomplete', 'Enables or disables automatic suggestions.'],
                ['novalidate', 'Disables browser validation during submission.'],
            ]
        }
    }, {
        title: 'Why Use HTML Forms?',
        definition: 'HTML forms are widely used for:',
        definitions: [
            <><strong>User Registration</strong> - Allow users to create accounts by entering personal information.</>,
            <><strong>User Login</strong> - Collect usernames and passwords for authentication.</>,
            <><strong>Surveys and Feedback</strong> - Gather opinions, ratings, and responses from users.</>,
            <><strong>Contact Forms</strong> - Enable visitors to send messages directly through a website.</>,
            <><strong>File Uploads</strong> - Allow users to upload documents, resumes, images, and other files.</>,
            <><strong>Online Applications</strong> - Collect information for registrations, memberships, and applications.</>,
        ]
    }, {
        title: 'Creating an HTML Form', definition: 'To create a form, use the <form> element and place form controls inside it.',
        example: {
            codeExample: {
                code: `<!DOCTYPE html>
<html>
<head>
    <title>HTML Form Example</title>
</head>
<body>
    <h1>HTML Form Example</h1>
    
    <form>
    
        <!-- Name -->
        <label for="name"><strong>Name:</strong></label>
        <input type="text" id="name" name="name" placeholder="Enter your name" required>
        <br><br>
    
        <!-- Gender -->
        <label><strong>Gender:</strong></label>
    
        <input type="radio" id="male" name="gender" value="male">
        <label for="male">Male</label>
    
        <input type="radio" id="female" name="gender" value="female">
        <label for="female">Female</label>
        <br><br>
    
        <!-- Hobbies -->
        <label><strong>Hobbies:</strong></label>
    
        <input type="checkbox" id="reading" name="hobbies" value="reading">
        <label for="reading">Reading</label>
    
        <input type="checkbox" id="traveling" name="hobbies" value="traveling">
        <label for="traveling">Traveling</label>
    
        <input type="checkbox" id="sports" name="hobbies" value="sports">
        <label for="sports">Sports</label>
        <br><br>
    
        <button type="submit">Submit</button>
    
    </form>
</body>
</html>`
            }
        }
    }, {
        title: 'Form Submission and Redirection',
        definition: 'When a user clicks the submit button, the browser sends the form data to the URL specified in the action attribute.',
        example: {
            codeExample: {code: `<form action="/process.php" method="post">`},
            explanations: [
                `The form data is sent to process.php.`,
                `The POST method is used.`,
                `The server-side script processes the submitted information.`,
                `The form will not be submitted if required fields are empty because the browser validates them first.`
            ]
        }
    }
]
