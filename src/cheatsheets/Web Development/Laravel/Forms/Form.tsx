import { type Components } from "../../../../components/Documentation"

export const LaravelForm: Components[] = [
    {
        title: 'What is Laravel Forms?', definitions: [
            'A **form** in Laravel is a user interface component that allows users to enter and submit information to a web application. ',
            'Forms are commonly used for registration, login, contact pages, searching, updating profiles, and submitting records.',
            'Laravel uses standard HTML forms together with its Blade templating engine, routing system, Request class, and validation features to process submitted information.',
            <ul>
                <li>Collect information from users.</li>
                <li>Send submitted data to Laravel routes.</li>
                <li>Process information through controllers.</li>
                <li>Validate user input.</li>
                <li>Store or update information in a database.</li>
                <li>Display success messages or validation errors.</li>
            </ul>
        ], table: {
            caption: 'Related definitions', th: ['Term', 'Definition'], td: [
                ['HTML Form', 'An HTML element used to collect user input.'],
                ['Blade', "Laravel's templating engine for creating dynamic views."],
                ['Form Action', 'The URL or route where submitted form data is sent.'],
                ['Form Method', 'Specifies how form data is submitted, commonly GET or POST.'],
                ['CSRF Token', 'A security token used to help protect forms against cross-site request forgery.'],
                ['Validation', 'The process of checking whether submitted data meets specified rules.'],
                ['Controller', 'A class responsible for handling application requests and processing data.'],
                ['Request', "Laravel's object for accessing incoming HTTP request information."]
            ]
        }
    }, {
        title: 'Basic HTML Form Syntax in Laravel', example: {
            syntaxes: [{description: 'Laravel forms are commonly written in Blade files located in:', codeSyntax: `resources/views/`}, {
                codeSyntax: `<form action="URL" method="HTTP_METHOD">\n    <!-- Form fields -->\n    <button type="submit">Submit</button>\n</form>`,
                explanations: [
                    '**`<form>`** - Defines the form.',
                    '**`action`** - Specifies where the form data will be submitted.',
                    '**`method`** - Specifies the HTTP submission method.',
                    '**`<input>`** - Creates an input field.',
                    '**`name`** - Identifies the submitted field.',
                    '**`type`** - Defines the kind of input.',
                    '**`<button>`** - Creates a button.',
                    '**`type="submit"`** - Submits the form data.',
                    '**`</form>`** - Closes the form element.'
                ]
            }]
        }
    }, {
        title: 'Common Form Methods', definition: 'HTML forms primarily use two submission methods: GET and POST.', lists: [
            {
                title: 'A. GET Method', 
                definition: 'The GET method submits form data through URL query parameters. It is commonly used for searching, filtering, and retrieving information.', example: {
                    codeExamples: [
                        {code: `<form action="/search" method="GET">\n    <input type="text" name="keyword">\n    <button type="submit">Search</button>\n</form>`},
                        {description: 'Sample input', code: `keyword = Laravel`}
                    ],
                    outputExampleWithURL: {url: 'http://localhost:8000/search?keyword=Laravel', outputCode: `Search keyword: Laravel`},
                    explanations: [
                        '1. The user enters `Laravel`.',
                        '2. The browser submits the form using GET.',
                        '3. The value is included in the URL as a query parameter.',
                        '4. Laravel retrieves the value using `$request->query(\'keyword\')`.',
                        'GET is appropriate for retrieving information, not submitting sensitive information such as passwords.'
                    ]
                }
            }, {
                title: 'B. POST Method', definition: 'The POST method submits form data in the HTTP request body. It is commonly used for registration, login, and creating records.', example: {
                    codeExamples: [
                        {code: `<form action="/register" method="POST">\n    @csrf\n\n    <input type="text" name="name">\n    <button type="submit">Register</button>\n</form>`},
                        {description: 'Sample input', code: `name = John`}
                    ],
                    outputExample: {outputCode: `Registration submitted successfully!`},
                    explanations: [
                        'The user enters their name.',
                        'The form sends the data using POST.',
                        '`@csrf` generates a hidden CSRF token field.',
                        'Laravel receives the submitted information.',
                        'The controller processes the information and returns a response.'
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel Form Components and Syntaxes', definition: 'The following are common HTML form elements used in Laravel Blade templates.', lists: [
            {
                title: 'A. Text Input', definition: 'A text input allows users to enter a single line of text.', example: {
                    syntax: {codeSyntax: `<input type="text" name="name">`},
                    codeExamples: [
                        {code: `<label>Name:</label>\n<input type="text" name="name">`},
                        {description: 'Sample input', code: `$request->input('name');`}
                    ],
                    outputExample: {outputCode: `John`},
                    explanations: [
                        '`type="text"` defines a text field.',
                        '`name="name"` identifies the submitted value.',
                        '`input(\'name\')` retrieves the value in the controller.'
                    ]
                }
            }, {
                title: 'B. Email Input', definition: 'An email input allows users to enter an email address. Browsers provide basic email-format checking.', example: {
                    syntax: {codeSyntax: `<input type="email" name="email">`},
                    codeExamples: [
                        {code: `<label>Email:</label>\n<input type="email" name="email">`},
                        {description: 'Sample input', code: `john@gmail.com`}
                    ],
                    outputExample: {outputCode: `john@gmail.com`},
                    explanation: 'The email input provides browser-level format checking. Laravel should still validate the submitted email on the server.'
                }
            }, {
                title: 'C. Password Input', definition: 'A password input allows users to enter a password while masking the displayed characters.', example: {
                    codeExamples: [
                        {code: `<label>Password:</label>\n<input type="password" name="password">`},
                        {description: 'Sample input', code: `[User-entered password]`}
                    ],
                    outputExample: {outputCode: `••••••••`},
                    explanations: [
                        '`type="password"` masks the characters displayed in the browser.',
                        '`name="password"` identifies the submitted field.',
                        'The password is still transmitted as request data, so HTTPS is essential.',
                        'Passwords must be securely hashed before database storage.'
                    ]
                }
            }, {
                title: 'D. Number Input', definition: 'A number input allows users to enter numeric values.', example: {
                    codeExamples: [
                        {code: `<label>Age:</label>\n<input type="number" name="age">`},
                        {description: 'Sample input', code: `20`}
                    ],
                    outputExample: {outputCode: `20`},
                    explanation: 'The number input provides a numeric entry interface. Server-side validation is still needed to ensure that the submitted value meets the application\'s requirements.'
                }
            }, {
                title: 'E. Radio Button', definition: 'A radio button allows users to select one option from a group of related choices.', example: {
                    codeExamples: [
                        {code: `<label>\n    <input type="radio" name="gender" value="Male">\n    Male\n</label>\n
<label>\n    <input type="radio" name="gender" value="Female">\n    Female\n</label>`},
                        {description: 'Sample selection', code: `Male`},
                        {description: 'Submitted data', code: `$request->input('gender');`}
                    ],
                    outputExample: {outputCode: `Male`},
                    explanation: 'Both radio buttons have the same `name`, meaning they belong to the same group. The selected option\'s `value` is submitted.'
                }
            }, {
                title: 'F. Checkbox', definition: 'A checkbox allows users to select or deselect an option. Multiple checkboxes with the same array-style name can submit multiple values.', example: {
                    codeExamples: [
                        {code: `<label>\n    <input type="checkbox" name="skills[]" value="PHP">\n    PHP\n</label>\n
<label>\n    <input type="checkbox" name="skills[]" value="Laravel">\n    Laravel\n</label>\n
<label>\n    <input type="checkbox" name="skills[]" value="HTML">\n    HTML\n</label>`},
                        {description: 'Sample selection', code: `PHP\nLaravel`},
                        {description: 'Submitted data', code: `$request->input('skills');`}
                    ],
                    outputExample: {outputCode: `[\n    "PHP",\n    "Laravel"\n]`},
                    explanations: [
                        '`skills[]` indicates that multiple values can be submitted as an array.',
                        'Each checkbox has a different value.',
                        'Only checked checkboxes are included in the submitted data.'
                    ]
                }
            }, {
                title: 'G. Select Dropdown', definition: 'A dropdown allows users to choose an option from a predefined list.', example: {
                    codeExamples: [
                        {code: `<label>Course:</label>\n
<select name="course">
    <option value="BSIT">BS Information Technology</option>
    <option value="BSCS">BS Computer Science</option>
    <option value="BSIS">BS Information Systems</option>
</select>`},
                        {description: 'Sample selection', code: `BSIT`}
                    ],
                    outputExample: {outputCode: `BSIT`},
                    explanation: 'The dropdown displays readable course names, while Laravel receives the corresponding option value.'
                }
            }, {
                title: 'H. Textarea', definition: 'A textarea allows users to enter multiple lines of text. It is useful for descriptions, comments, and messages.', example: {
                    codeExamples: [
                        {code: `<label>Message:</label>\n<textarea name="message"></textarea>`},
                        {description: 'Sample input', code: `I want to learn Laravel.`}
                    ],
                    outputExample: {outputCode: `I want to learn Laravel.`},
                    explanation: 'The textarea allows longer text input compared with a standard text field.'
                }
            }, {
                title: 'I. File Input', definition: 'A file input allows users to select a file from their device for uploading.', example: {
                    codeExamples: [
                        {code: `<form action="/upload" method="POST" enctype="multipart/form-data">
    @csrf\n
    <label>Choose a photo:</label>
    <input type="file" name="photo">\n
    <button type="submit">Upload</button>
</form>`},
                        {description: 'Sample selected file', code: `profile.jpg`},
                        {description: 'Controller retrieval', code: `$file = $request->file('photo');\n\necho $file->getClientOriginalName();`}
                    ],
                    outputExample: {outputCode: `profile.jpg`},
                    explanations: [
                        '`type="file"` creates a file selector.',
                        '`enctype="multipart/form-data"` enables file transmission.',
                        '`file(\'photo\')` retrieves the uploaded file.',
                        '`getClientOriginalName()` returns its original filename.',
                        'File uploads should be validated for permitted file types and sizes before storage.'
                    ]
                }
            }, {
                title: 'J. Submit Button', definition: 'A submit button sends the form\'s information to the URL specified in the form\'s `action` attribute.', example: {
                    codeExample: {code: `<form action="/contact" method="POST">\n    @csrf\n\n    <input type="text" name="name">\n    <button type="submit">Send Message</button>\n</form>`},
                    outputExample: {explanation: `The form is submitted to /contact.`},
                    explanation: 'The `submit` type triggers form submission when clicked.'
                }
            }, {
                title: 'K. Reset Button', definition: 'A reset button restores the form controls to their initial values.', example: {
                    codeExamples: [
                        {code: `<form>\n    <input type="text" name="name" value="John">\n\n    <button type="reset">Clear Form</button>\n</form>`},
                        {description: 'Initial', code: `Name: John`},
                        {description: 'Typing before clicking', code: `Name: Jon`},
                        {description: 'After clicking', code: `Name: John`, explanation: 'In this example, the field returns to its original value of `John`, rather than becoming empty.'}
                    ],
                    explanation: 'The reset button restores the original form state. It does not submit information to Laravel.'
                }
            }, {
                title: 'L. Hidden Input', definition: 'A hidden input stores a value that is submitted with the form but is not displayed as an ordinary visible field.', example: {
                    codeExamples: [
                        {code: `<form action="/order" method="POST">\n    @csrf\n\n    <input type="hidden" name="product_id" value="101">\n    <button type="submit">Submit Order</button>\n</form>`},
                        {description: 'Submitted data', code: `$productId = $request->input('product_id');`}
                    ],
                    outputExample: {outputCode: `101`},
                    explanation: 'The hidden field submits the product ID without requiring the user to type it. However, hidden fields are not secure storage: users can modify their values, so Laravel must verify submitted IDs and permissions on the server.'
                }
            }
        ]
    }, {
        title: 'Important Laravel Blade Form Directives', definition: 'Blade directives are special Laravel statements that simplify common form-related tasks.', lists: [
            {
                title: 'A. `@csrf` – CSRF Protection', definition: 'The `@csrf` directive generates a hidden CSRF token field used by Laravel\'s request-forgery protection.', example: {
                    codeExample: {code: `<form action="/register" method="POST">\n    @csrf\n\n    <input type="text" name="name">\n    <button type="submit">Register</button>\n</form>`},
                    outputExample: {outputCode: `<input type="hidden" name="_token" value="generated-token">`},
                    explanation: 'Laravel generates the token automatically. The middleware checks request-forgery protections when processing the request. A form submitted through the `web` middleware should include the CSRF protection required by the application.'
                }
            }, {
                title: 'B. `@method` – HTTP Method Spoofing', definition: 'The `@method` directive generates a hidden input that allows an HTML form to simulate HTTP methods that standard HTML forms do not directly support, such as PUT, PATCH, and DELETE.', example: {
                    syntax: {codeSyntax: `@method('PUT')`},
                    codeExamples: [
                        {code: `<form action="/users/1" method="POST">\n    @csrf\n    @method('PUT')\n\n    <input type="text" name="name">\n    <button type="submit">Update</button>\n</form>`},
                        {description: 'Generated hidden field', code: `<input type="hidden" name="_method" value="PUT">`}],
                    explanations: [
                        'Although the browser submits a POST request, Laravel interprets the `_method` field as a PUT request.',
                        'This is commonly used for updating and deleting records.'
                    ]
                }
            }, {
                title: 'C. `old()` – Retrieve Previous Form Input', definition: 'The `old()` helper retrieves previously submitted input from the session, commonly used to repopulate form fields after a validation failure.', example: {
                    syntax: {codeSyntax: `old('field_name');`},
                    codeExample: {code: `<input type="text" name="name" value="{{ old('name') }}">`},
                    outputExamples: [
                        {description: 'Previous submitted input', outputCode: `name = John`},
                        {description: 'Expected form display after validation failure', outputCode: `Name: John`}
                    ],
                    explanations: [
                        'Laravel can flash previous input to the session when redirecting after a validation failure. The `old()` helper retrieves that value so the user does not have to re-enter it.',
                        'For passwords, do not repopulate the field using `old()`.'
                    ]
                }
            }, {
                title: 'D. `@error` – Display Validation Errors', definition: 'The `@error` directive checks whether a validation error exists for a particular field and allows the application to display its message.', example: {
                    syntax: {codeSyntax: `@error('field_name')\n    {{ $message }}\n@enderror`},
                    codeExample: {code: `<input type="email" name="email">\n\n@error('email')\n    <p>{{ $message }}</p>\n@enderror`},
                    outputExamples: [
                        {description: 'Sample invalid input', outputCode: `email = john`},
                        {outputCode: `The email field must be a valid email address.`}
                    ],
                    explanations: [
                        '`@error(\'email\')` checks for an email validation error.',
                        '`$message` contains the validation message.',
                        '`@enderror` closes the directive.'
                    ]
                }
            }, {
                title: 'E. `@if` – Display Conditional Form Messages', definition: 'The `@if` directive displays content depending on whether a specified condition is true.', example: {
                    syntax: {codeSyntax: `@if(condition)\n    // Display content\n@endif`},
                    codeExamples: [
                        {code: `@if(session('success'))\n    <p>{{ session('success') }}</p>\n@endif`},
                        {description: 'Sample session value', code: `session(['success' => 'Registration successful!']);`}
                    ],
                    outputExample: {outputCode: `Registration successful!`},
                    explanation: 'If a success message exists in the session, Blade displays it. Otherwise, the paragraph is not rendered.'
                }
            }
        ]
    }, {
        title: 'Laravel Form Validation', definitions: [
            'Form validation is the process of checking submitted form data to ensure that it follows the application\'s requirements before the data is processed or stored.',
            'Laravel provides built-in validation rules that can be applied to incoming form submissions.'
        ], table: {
            caption: 'Common validation rules', th: ['Validation rule', 'Definition'], td: [
                ['required', 'The field must be present and non-empty.'],
                ['string', 'The value must be a string.'],
                ['integer', 'The value must be an integer.'],
                ['numeric', 'The value must be numeric.'],
                ['email', 'The value must have a valid email format.'],
                ['min:5', 'Specifies a minimum value or length, depending on the field type.'],
                ['max:255', 'Specifies a maximum value or length, depending on the field type.'],
                ['unique:users,email', 'Requires the email to be unique in the users table.'],
                ['confirmed', 'Requires a matching confirmation field.'],
                ['date', 'Requires a valid date.']
            ]
        }, lists: [
            {
                example: {
                    syntax: {codeSyntax: `$request->validate([\n    'field_name' => 'validation_rules',\n]);`},
                    codeExample: {code: `public function store(Request $request)
{
    $validated = $request->validate([\n        'name' => 'required|string|max:255',\n        'email' => 'required|email',\n        'age' => 'required|integer|min:18',\n    ]);\n
    return "Form submitted successfully!";
}`},
                    outputExamples: [
                        {description: 'Sample valid input', outputCode: `Name: John\nEmail: john@gmail.com\nAge: 20\n\nValidation successful`},
                        {outputCode: `Form submitted successfully!`},
                        {description: 'Sample invalid input', outputCode: `Name: [empty]\nEmail: john\nAge: 15`},
                        {outputCode: `Validation failed`, explanation: <><ul>Possible validation errors:
                            <li>The name field is required.</li>
                            <li>The email field must be a valid email address.</li>
                            <li>The age field must be at least 18.</li>
                        </ul></>}
                    ], explanations: [
                        'Laravel checks each submitted field against the specified rules. ',
                        'If all rules pass, the controller continues executing. ',
                        'Otherwise, Laravel redirects back with validation errors for a traditional web form or returns a JSON validation response when JSON is expected.'
                    ]
                }
            }
        ]
    }, {
        title: 'Complete Laravel Form Example', definitions: [
            'This example demonstrates how to create a student registration form using Laravel.',
            '**Scenario:** A student enters their name, email address, course, and year level. Laravel receives the submitted information, validates it, and displays the result.'
        ], lists: [
            {
                header: 'Step 1: Create the route', example: {
                    codeExample: {
                        description: 'File: `routes/web.php`',
                        code: `use App\\Http\\Controllers\\StudentController;\nuse Illuminate\\Support\\Facades\\Route;\n
Route::get('/student', [StudentController::class, 'create']);\n\nRoute::post('/student', [StudentController::class, 'store']);`,
                        explanations: [
                            '**`Route::get()`** - Displays the student registration form.',
                            '**`Route::post()`** - Processes the submitted information.',
                            '**`/student`** - URL used to access the form.',
                            '**`StudentController::class`** - Identifies the controller.',
                            '**`create`** - Controller method that displays the form.',
                            '**`store`** - Controller method that processes the submission.'
                        ]
                    }
                }
            }, {
                header: 'Step 2: Create the controller', example: {
                    codeExamples: [{
                        description: 'Run the Artisan command', code: `php artisan make:controller StudentController`
                    }, {
                        description: 'File: `app/Http/Controllers/StudentController.php`',
                        code: `<?php\n\nnamespace App\\Http\\Controllers;\n\nuse Illuminate\\Http\\Request;\n
class StudentController extends Controller
{
    public function create()\n    {\n        return view('student');\n    }\n
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'email' => 'required|email',
            'course' => 'required',
            'year' => 'required|integer',
        ]);\n
        return view('result', compact('validated'));
    }
}`
                    }], explanations: [
                        '`create()` displays the student registration form.',
                        '`store(Request $request)` receives the submitted information.',
                        '`$request->validate()` checks the submitted data.',
                        '`$validated` stores the validated information.',
                        '`compact(\'validated\')` passes the validated data to the result view.',
                        '`view(\'result\')` displays the result page.'
                    ]
                }
            }, {
                header: 'Step 3: Create the registration form', example: {
                    codeExample: {
                        description: 'File: `resources/views/student.blade.php`',
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Student Registration</title>
</head>
<body>
    <h2>Student Registration Form</h2>
    <form action="/student" method="POST">
        @csrf

        <label>Name:</label>
        <input type="text" name="name" value="{{ old('name') }}">
        @error('name')
            <p>{{ $message }}</p>
        @enderror
        <br><br>

        <label>Email:</label>
        <input type="email" name="email" value="{{ old('email') }}">
        @error('email')
            <p>{{ $message }}</p>
        @enderror
        <br><br>

        <label>Course:</label>
        <select name="course">
            <option value="">Select Course</option>
            <option value="BSIT">BSIT</option>
            <option value="BSCS">BSCS</option>
            <option value="BSIS">BSIS</option>
        </select>
        @error('course')
            <p>{{ $message }}</p>
        @enderror
        <br><br>

        <label>Year Level:</label>
        <input type="number" name="year">
        @error('year')
            <p>{{ $message }}</p>
        @enderror
        <br><br>

        <button type="submit">Register</button>
        <button type="reset">Clear</button>
    </form>
</body>
</html>`
                    }, explanations: [
                        '`@csrf` provides CSRF protection.',
                        '`action="/student"` specifies the submission destination.',
                        '`method="POST"` specifies the HTTP submission method.',
                        '`name` identifies each form field.',
                        '`old()` restores previous input after validation errors.',
                        '`@error` displays validation messages.',
                        '`submit` sends the form.',
                        '`reset` restores the form\'s initial values.'
                    ]
                }
            }, {
                header: 'Step 4: Create the result page', example: {
                    codeExample: {
                        description: 'File: `resources/views/result.blade.php`',
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Registration Result</title>
</head>
<body>
    <h2>Registration Successful!</h2>
    
    <p>Name: {{ $validated['name'] }}</p>
    <p>Email: {{ $validated['email'] }}</p>
    <p>Course: {{ $validated['course'] }}</p>
    <p>Year Level: {{ $validated['year'] }}</p>
</body>
</html>`
                    }, explanations: [
                        '`$validated` contains the validated student information.',
                        '`{{ }}` displays the values using Blade\'s escaped output syntax.',
                        'Each array key identifies a particular form field.'
                    ]
                }
            }, {
                header: 'Step 5: Sample user input', example: {
                    outputExample: {
                        description: '',
                        outputCode: `## **Student Registration Form**

Name: John
Email: john\@gmail.com
Course: BSIT
Year Level: 2`
                    }, explanation: 'Sample submitted information'
                }
            }, {
                header: 'Step 6: Expected output', example: {
                    outputExample: {
                        outputCode: `**Registration Successful!**

**Student Information**

| Field      | Value           |
| ---------- | --------------- |
| Name       | John            |
| Email      | john\@gmail.com |
| Course     | BSIT            |
| Year Level | 2               |

All submitted information passed validation.`
                    }, explanations: [
                        'The student opens `/student`.',
                        'Laravel displays the registration form.',
                        'The student enters the required information.',
                        'The browser submits the form using POST.',
                        'Laravel receives the information through the Request object.',
                        'Laravel validates the submitted fields.',
                        'If validation succeeds, the controller passes the data to the result view.',
                        'The result page displays the student\'s information.',
                        '**Important:** This example displays the submitted information but does not save it to a database. Database storage would require a Student model and an appropriate database table.'
                    ]
                }
            }
        ]
    }, {
        title: 'Laravel Form Cheat Sheet – Quick Reference', lists: [
            {
                title: 'HTML form elements', table: {
                    th: ['Element', 'Syntax', 'Purpose'], td: [
                        ['Text', '<input type="text">', 'Enter text'],
                        ['Email', '<input type="email">', 'Enter email'],
                        ['Password', '<input type="password">', 'Enter password'],
                        ['Number', '<input type="number">', 'Enter numbers'],
                        ['Radio', '<input type="radio">', 'Select one option'],
                        ['Checkbox', '<input type="checkbox">', 'Select one or more options'],
                        ['Dropdown', '<select>', 'Choose from a list'],
                        ['Textarea', '<textarea>', 'Enter multiple lines'],
                        ['File', '<input type="file">', 'Select a file'],
                        ['Submit', '<button type="submit">', 'Submit the form'],
                        ['Reset', '<button type="reset">', 'Reset form values'],
                        ['Hidden', '<input type="hidden">', 'Submit hidden data']
                    ]
                }
            }, {
                title: 'Laravel Blade directives and helpers', table: {
                    th: ['Directive / Helper', 'Syntax', 'Purpose'], td: [
                        ['CSRF', '@csrf', 'Generate CSRF field'],
                        ['Method', "@method('PUT')", 'Specify HTTP method override'],
                        ['Old', "old('name')", 'Retrieve previous input'],
                        ['Error', "@error('name')", 'Display validation errors'],
                        ['If', '@if(condition)', 'Conditional display'],
                        ['Endif', '@endif', 'Close conditional'],
                        ['Session', "session('success')", 'Retrieve session data'],
                        ['Escape output', '{{ $variable }}', 'Display escaped output']
                    ]
                }
            }, {
                title: 'Laravel form processing methods', table: {
                    th: ['Method', 'Syntax', 'Purpose'], td: [
                        ['Retrieve input', "$request->input('name')", 'Get submitted value'],
                        ['Get all input', '$request->all()', 'Retrieve all input'],
                        ['Validate', '$request->validate([...])', 'Validate submitted data'],
                        ['Get validated data', '$request->validated()', 'Retrieve validated data from a Form Request'],
                        ['Retrieve file', "$request->file('photo')", 'Get uploaded file'],
                        ['Check file', "$request->hasFile('photo')", 'Check uploaded file presence']
                    ]
                }
            }
        ]
    }, {
        title: 'Important Differences to Remember', table: {
            th: ['Concept', 'Difference'], td: [
                ['GET vs. POST', 'GET sends parameters through the URL; POST sends data in the request body.'],
                ['Submit vs. Reset', 'Submit sends data; Reset restores initial form values.'],
                ['Radio vs. Checkbox', 'Radio selects one option per group; checkboxes allow multiple selections.'],
                ['Input vs. Textarea', 'Input is generally for one line; textarea supports multiple lines.'],
                ['@csrf vs. @method', '@csrf provides a security token; @method specifies an HTTP method override.'],
                ['HTML validation vs. Laravel validation', 'HTML validation runs in the browser; Laravel validation runs on the server.'],
                ['old() vs. $request->input()', 'old() retrieves flashed previous input; input() retrieves current request input.']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Laravel Forms are used to collect and submit user information.',
            'Forms are generally created using HTML inside Blade templates.',
            'The `action` attribute specifies the destination of submitted data.',
            'The `method` attribute specifies how information is submitted.',
            'GET is commonly used for retrieving information, while POST is commonly used for submitting information.',
            '`@csrf` helps protect forms against cross-site request forgery.',
            '`@method` allows forms to simulate PUT, PATCH, and DELETE requests.',
            'Laravel Request retrieves submitted form information.',
            'Validation ensures that submitted information follows specified rules.',
            'Blade directives such as `@error` and `old()` help manage form errors and previously entered values.',
            'Controllers process submitted information.',
            'Laravel can return views, redirects, or JSON responses after form submission.'
        ]
    }, {
        title: 'References', references: [
            '[Laravel 13 – Blade Templates](https://laravel.com/php/docs/13.x/blade?utm_source=chatgpt.com) — HTML forms, CSRF directives, method fields, and validation errors.',
            '[Laravel 13 – CSRF Protection](https://laravel.com/php/docs/csrf?utm_source=chatgpt.com) — CSRF tokens and request-forgery protection.',
            '[Laravel 13 – Routing](https://github.com/laravel/docs/blob/13.x/routing.md?utm_source=chatgpt.com) — Form method spoofing and HTTP routes.',
            '[Laravel 13 – Validation](https://laravel.com/php/docs/validation?utm_source=chatgpt.com) — Validation rules, examples, and Form Requests.'
        ]
    }
]