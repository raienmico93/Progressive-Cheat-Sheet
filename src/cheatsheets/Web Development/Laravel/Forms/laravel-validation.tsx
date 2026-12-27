import { type Components } from "../../../../components/Documentation"

export const LaravelValidation: Components[] = [
    {
        title: 'What is Laravel Validation?', definitions: [
            '**Laravel Validation** is a built-in feature of the Laravel framework used to check, verify, and ensure that data submitted by users meets specified requirements before the application processes or stores it.',
            'It helps developers ensure that incoming data is valid, complete, and follows the expected format.',
            <><ul>For example, when a user registers an account, Laravel Validation can check whether:
                <li>The name field is not empty.</li>
                <li>The email address has a valid email format.</li>
                <li>The password meets the required length.</li>
                <li>The age is a valid number.</li>
                <li>The password confirmation matches the original password.</li>
            </ul></>,
            <><ol>Purpose of Laravel Validation:
                <li>Prevent invalid or incomplete data from being processed.</li>
                <li>Ensure that submitted information follows specific rules.</li>
                <li>Improve application reliability and data consistency.</li>
                <li>Provide error messages when users submit invalid information.</li>
                <li>Protect database operations from improperly formatted input.</li>
            </ol></>
        ]
    }, {
        title: 'Basic Laravel Validation Syntax', definition: 'Laravel provides a `validate()` method through the `Illuminate\Http\Request` class.', example: {
            syntaxes: [
                {description: 'Required import', codeSyntax: `use Illuminate\\Http\\Request;`},
                {codeSyntax: `public function store(Request $request)\n{\n    $validated = $request->validate([\n        'field_name' => 'validation_rule',\n    ]);\n}`, explanations: [
                    '**`public`** - Defines a publicly accessible method.',
                    '**`store`** - Controller method that processes submitted information.',
                    '**`Request`** - Laravel class that handles incoming HTTP requests.',
                    '**`$request`** - Variable containing the request object.',
                    '**`validate()`** - Method that checks submitted data against validation rules.',
                    '**`$validated`** - Variable that stores the validated data.',
                    '**`field_name`** - Name of the input field being validated.',
                    '**`validation_rule`** - Condition that the submitted field must satisfy.',
                    '**`[ ]`** - Array containing the validation rules.'
                ]}
            ], explanation: '**Important:** If validation succeeds, Laravel continues executing the controller method. If validation fails, Laravel automatically generates the appropriate validation error response.'
        }
    }, {
        title: 'Common Laravel Validation Rules',
        definition: 'The following are commonly used validation rules, including their definitions, syntax, examples, outputs, and explanations.',
        example: {
            syntax: {codeSyntax: '\'field_name\' => \'rule\''},
            codeExample: {code: `$request->validate([\n    'name' => 'required',\n]);`},
            outputExamples: [
                {description: 'Sample input', outputCode: `name = John`},
                {description: 'Expected output', outputCode: `Validation successful.`},
                {description: 'If the name field is empty', outputCode: `The name field is required.`}
            ], explanation: 'The required rule ensures that the user provides a value for the name field before the application continues processing the request.'
        }, table: {
            th: ['Rule', 'Syntax', 'Purpose'], td: [
                ['required', 'required', 'Field must not be empty.'],
                ['string', 'string', 'Must be a string.'],
                ['email', 'email', 'Must have a valid email format.'],
                ['min', 'min:8', 'Minimum size or value.'],
                ['max', 'max:50', 'Maximum size or value.'],
                ['numeric', 'numeric', 'Must be numeric.'],
                ['integer', 'integer', 'Must be an integer.'],
                ['unique', 'unique:users,email', 'Must not already exist in the database.'],
                ['exists', 'exists:users,id', 'Must exist in the database.'],
                ['confirmed', 'confirmed', 'Must match its confirmation field.'],
                ['same', 'same:password', 'Must match another field.'],
                ['different', 'different:username', 'Must differ from another field.'],
                ['in', 'in:admin,user', 'Must match an allowed value.'],
                ['not_in', 'not_in:admin,guest', 'Must not match specified values.'],
                ['nullable', 'nullable', 'Allows null values.'],
                ['date', 'date', 'Must be a valid date.'],
                ['url', 'url', 'Must have a valid URL format.'],
                ['alpha', 'alpha', 'Alphabetic characters only.'],
                ['alpha_num', 'alpha_num', 'Letters and numbers only.'],
                ['alpha_dash', 'alpha_dash', 'Letters, numbers, hyphens, and underscores.'],
                ['regex', 'regex:/pattern/', 'Must match a regular expression.'],
                ['image', 'image', 'Must be an image file.'],
                ['mimes', 'mimes:pdf,jpg', 'Must have an allowed detected MIME type.'],
                ['before', 'before:end_date', 'Must be before another date.'],
                ['after', 'after:start_date', 'Must be after another date.'],
                ['boolean', 'boolean', 'Must be Boolean-compatible.'],
                ['accepted', 'accepted', 'Must accept a condition.'],
                ['digits', 'digits:6', 'Must contain exactly six digits.'],
                ['between', 'between:18,60', 'Must fall within a specified range.'],
                ['bail', 'bail', 'Stop after the first failure for a field.'],
                ['sometimes', 'sometimes', 'Validate only when the field is present.'],
                ['exclude_if', 'exclude_if:status,0', 'Exclude a field under a condition.']
            ]
        }
    }, {
        title: 'Laravel Validation Syntax Using Multiple Rules', 
        definition: 'Laravel allows developers to combine multiple validation rules for one input field using the pipe (`|`) symbol.',
        example: {
            syntax: {codeSyntax: `'field_name' => 'rule1|rule2|rule3'`},
            codeExample: {
                code: `$request->validate([\n    'name' => 'required|string|min:3|max:50',\n    'email' => 'required|email|unique:users,email',\n    'password' => 'required|string|min:8|confirmed',\n]);`
            }, outputExamples: [
                {description: 'Sample input', outputCode: `name = John\nemail = john@gmail.com\npassword = example123\npassword_confirmation = example123`},
                {description: 'Expected output', outputCode: `Validation successful.`}
            ]
        }, table: {
            th: ['Field', 'Validation rules', 'Purpose'], td: [
                ['name', 'required', 'Must be provided.'],
                ['name', 'string', 'Must be a string.'],
                ['name', 'min:3', 'Must contain at least 3 characters.'],
                ['name', 'max:50', 'Must not exceed 50 characters.'],
                ['email', 'required', 'Must be provided.'],
                ['email', 'email', 'Must have a valid email format.'],
                ['email', 'unique:users,email', 'Must not already exist in the users table.'],
                ['password', 'required', 'Must be provided.'],
                ['password', 'string', 'Must be a string.'],
                ['password', 'min:8', 'Must contain at least 8 characters.'],
                ['password', 'confirmed', 'Must match its confirmation field.']
            ], explanation: 'The validation succeeds only when all applicable rules pass.'
        }
    }, {
        title: 'Additional Laravel Validation Rules', definition: 'Here are other useful rules worth remembering.', table: {
            th: ['Validation rule', 'Definition / Purpose', 'Syntax'], td: [
                ['accepted', 'Requires acceptance of a condition, such as terms and conditions.', "'terms' => 'accepted'"],
                ['boolean', 'Accepts Boolean-compatible values.', "'active' => 'boolean'"],
                ['digits', 'Requires an exact number of digits.', "'code' => 'digits:6'"],
                ['digits_between', 'Requires a number of digits within a range.', "'code' => 'digits_between:4,8'"],
                ['between', 'Requires a value or size within a range.', "'age' => 'between:18,60'"],
                ['lowercase', 'Requires lowercase characters.', "'username' => 'lowercase'"],
                ['uppercase', 'Requires uppercase characters.', "'code' => 'uppercase'"],
                ['ip', 'Requires a valid IP address.', "'address' => 'ip'"],
                ['json', 'Requires valid JSON data.', "'data' => 'json'"],
                ['starts_with', 'Requires the value to start with specified text.', "'code' => 'starts_with:PH'"],
                ['ends_with', 'Requires the value to end with specified text.', "'filename' => 'ends_with:pdf'"],
                ['not_in', 'Rejects specified values.', "'role' => 'not_in:guest,banned'"],
                ['active_url', 'Requires a valid active URL.', "'website' => 'active_url'"],
                ['uuid', 'Requires a valid UUID.', "'id' => 'uuid'"],
                ['ulid', 'Requires a valid ULID.', "'id' => 'ulid'"],
                ['file', 'Requires an uploaded file.', "'document' => 'file'"],
                ['max_digits', 'Sets the maximum number of digits in an integer.', "'code' => 'max_digits:10'"],
                ['min_digits', 'Sets the minimum number of digits in an integer.', "'code' => 'min_digits:4'"]
            ]
        }
    }, {
        title: 'Laravel Validation Methods and Modifiers', 
        definition: 'Apart from validation rules, Laravel provides additional methods and modifiers that control how validation works.',
        lists: [
            {
                title: 'A. `bail()` / `bail` – Stop Validation After the First Failure', 
                definition: 'Stops checking additional validation rules for a particular field after its first failed rule.', example: {
                    syntax: {codeSyntax: `'field_name' => 'bail|rule1|rule2'`},
                    codeExample: {code: `$request->validate([\n    'email' => 'bail|required|email|unique:users,email',\n]);`},
                    outputExamples: [
                        {description: 'Sample input', outputCode: `email = ""`},
                        {outputCode: `The email field is required.`}
                    ], explanation: 'Once `required` fails, Laravel does not continue checking the remaining rules for that field.'
                }
            }, {
                title: 'B. `sometimes` – Validate Only When Present', definition: 'Applies validation rules only when a specified field is included in the submitted data.', example: {
                    syntax: {codeSyntax: `'field_name' => 'sometimes|rule'`},
                    codeExample: {code: `$request->validate([\n    'email' => 'sometimes|required|email',\n]);`},
                    outputExamples: [
                        {description: 'Sample input', outputCode: `name = John`, explanation: `The email field is not included.`},
                        {outputCode: `Validation successful.`}
                    ], explanations: [
                        'Because the email field was not submitted, its validation rules are skipped. If it is submitted, it must satisfy the remaining rules.',
                        'This is useful when updating existing records.'
                    ]
                }
            }, {
                title: 'C. `exclude_if` – Exclude a Field Conditionally', definition: 'Excludes a field from validation data when another field matches a specified value.', example: {
                    syntax: {codeSyntax: `'field_name' => 'exclude_if:another_field,value'`},
                    codeExample: {code: `$request->validate([
    'has_appointment' => 'required|boolean',
    'appointment_date' => 'exclude_if:has_appointment,false|required|date',
]);`},
                    outputExamples: [
                        {description: 'Sample input', outputCode: `has_appointment = false\nappointment_date = ""`},
                        {outputCode: `Validation successful.`}
                    ], explanation: 'When `has_appointment` is false, Laravel excludes `appointment_date` from validation data.'
                }
            }, {
                title: 'D. `nullable` – Allow Empty or Null Values', definition: 'Allows a field to have a null value without failing its other validation rules.', example: {
                    syntax: {codeSyntax: `'field_name' => 'nullable|rule'`},
                    codeExample: {code: `$request->validate([\n    'middle_name' => 'nullable|string',\n]);`},
                    outputExamples: [
                        {description: 'Sample input', outputCode: `middle_name = null`},
                        {outputCode: `Validation successful.`}
                    ], explanation: 'The field is optional and can contain a null value. If a non-null value is provided, it must satisfy the `string` rule.'
                }
            }, {
                title: 'E. `validated()` – Retrieve Validated Data', definition: 'Retrieves the data that successfully passed the validation process.', example: {
                    syntax: {codeSyntax: `$validated = $request->validated();`,
                        explanation: 'This method is available on the Validator instance and Form Request objects. When using the controller\'s `$request->validate()` method, the validated data is returned directly.'
                    },
                    codeExample: {description: 'Example using a Validator instance', code: `use Illuminate\\Support\\Facades\\Validator;\n
$validator = Validator::make($request->all(), [
    'name' => 'required|string',
    'email' => 'required|email',
]);\n
$validated = $validator->validated();\n\ndd($validated);`},
                    outputExamples: [
                        {description: 'Sample input', outputCode: `name = John\nemail = john@gmail.com\nage = 20`},
                        {outputCode: `array:2 [\n    "name" => "John"\n    "email" => "john@gmail.com"\n]`}
                    ], explanation: 'Only the fields defined in the validation rules are returned as validated data. The unvalidated `age` field is not included.'
                }
            }, 
        ]
    }, {
        title: 'Laravel Validation Using the Validator Facade', definitions: [
            'The Validator facade provides another way to validate submitted data without directly using the Request object\'s `validate()` method.',
            'It is useful when developers need more control over validation, such as manually checking whether validation succeeds or fails.'
        ], examples: [{
            syntax: {codeSyntax: `use Illuminate\\Support\\Facades\\Validator;\n
$validator = Validator::make(\n    $data,\n    [\n        'field_name' => 'validation_rule',\n    ]\n);`},
            codeExample: {
                code: `use Illuminate\\Support\\Facades\\Validator;\n
$data = [\n    'name' => 'John',\n    'email' => 'john@gmail.com',\n];\n
$validator = Validator::make($data, [\n    'name' => 'required|string',\n    'email' => 'required|email',\n]);\n
if ($validator->passes()) {
    echo "Validation successful.";
} else {
    echo "Validation failed.";

    dd($validator->errors());
}`
            }, outputExample: {
                outputCode: `Validation successful.`
            }
        }, {
            description: 'Example with invalid input', 
            codeExample: {code: `$data = [\n    'name' => '',\n    'email' => 'invalid-email',\n];`},
            outputExample: {outputCode: `Validation failed.`, explanation: <><ul>The errors can contain messages similar to:
                <li>The name field is required.</li>
                <li>The email field must be a valid email address.</li>
            </ul></>},
            explanations: [
                '**`Validator`** - Laravel facade for creating validators.',
                '**`make()`** - Creates a validator instance.',
                '**`$data`** - Input data being validated.',
                '**`passes()`** - Returns true if validation succeeds.',
                '**`fails()`** - Returns true if validation fails.',
                '**`errors()`** - Retrieves validation error messages.'
            ]
        }, {
            description: 'Other useful Validator methods', 
            codeExample: {code: `$validator->passes();\n$validator->fails();\n$validator->errors();\n$validator->validated();\n$validator->validate();`}
        }]
    }, {
        title: 'Custom Laravel Validation Error Messages', definitions: [
            'Custom validation messages allow developers to replace Laravel\'s default error messages with their own messages.',
            'This makes validation errors easier for users to understand.'
        ], example: {
            syntax: {codeSyntax: `$request->validate(
    ['field_name' => 'validation_rule'],
    ['field_name.validation_rule' => 'Custom error message.']
);`},
            codeExample: {code: `$request->validate(
    [
        'name' => 'required',
        'email' => 'required|email',
    ], [
        'name.required' => 'Please enter your name.',
        'email.required' => 'Email address is required.',
        'email.email' => 'Please enter a valid email address.',
    ]
);`},
            outputExamples: [
                {description: 'Sample input', outputCode: `name = ""\nemail = invalid`},
                {outputCode: `Please enter your name.\nPlease enter a valid email address.`}
            ], explanations: [
                '`name.required` customizes the error message for the required rule on the name field.',
                '`email.required` customizes the required error message for the email field.',
                '`email.email` customizes the email format error message.',
                'Laravel displays the custom messages instead of the corresponding default messages.'
            ]
        }
    }, {
        title: 'Displaying Validation Errors in Blade', definition: 'Laravel allows developers to display validation errors in Blade templates so users can identify and correct invalid form entries.', lists: [
            {
                title: 'A. Display All Validation Errors', example: {
                    syntax: {codeSyntax: `@if ($errors->any())\n    @foreach ($errors->all() as $error)\n        {{ $error }}\n    @endforeach\n@endif`},
                    codeExample: {code: `@if ($errors->any())
    <div>
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    </div>
@endif`},
                    outputExample: {outputCode: `The name field is required.\nThe email field must be a valid email address.`}, 
                    explanations: [
                        '`$errors->any()` checks whether validation errors exist.',
                        '`$errors->all()` retrieves all error messages.',
                        '`@foreach` loops through each error.',
                        '`{{ $error }}` displays an individual error message.'
                    ]
                }
            }, {
                title: 'B. Display an Error for a Specific Field', example: {
                    syntax: {codeSyntax: `@error('field_name')\n    {{ $message }}\n@enderror`},
                    codeExample: {code: `<input type="text" name="email">\n\n@error('email')\n    <span>{{ $message }}</span>\n@enderror`},
                    outputExample: {outputCode: `The email field must be a valid email address.`}, 
                    explanation: 'The `@error` directive checks whether the email field has a validation error. If an error exists, Laravel displays its message.'
                }
            }, {
                title: 'C. Preserve Previously Submitted Input', definition: 'Laravel\'s `old()` helper retrieves previously submitted input after a validation failure and redirect.', example: {
                    syntax: {codeSyntax: `old('field_name')`},
                    codeExample: {code: `<input type="text" name="name" value="{{ old('name') }}">`},
                    outputExamples: [
                        {description: 'Sample input', outputCode: `name = John`, explanation: 'Suppose another field fails validation and the form is redirected back.'},
                        {outputCode: `<input type="text" name="name" value="John">`}
                    ], explanation: 'The `old()` helper restores the previously submitted name so the user does not have to enter it again.'
                }
            }, 
        ]
    }, {
        title: 'Laravel Form Request Validation', definitions: [
            'Form Request Validation is a Laravel feature that separates validation and authorization logic from the controller.',
            'It is especially useful when an application has multiple fields and complex validation requirements.'
        ], lists: [
            {
                header: 'Step 1: Create a Form Request', example: {
                    codeExample: {
                        description: 'Run the Artisan command',
                        code: `php artisan make:request StoreUserRequest`
                    }, outputExample: {outputCode: `app/Http/Requests/StoreUserRequest.php`}
                }
            }, {
                header: 'Step 2: Define the validation rules', example: {
                    codeExample: {
                        description: 'File: `app/Http/Requests/StoreUserRequest.php`',
                        code: `<?php

namespace App\\Http\\Requests;

use Illuminate\\Foundation\\Http\\FormRequest;

class StoreUserRequest extends FormRequest
{
    public function authorize(): bool\n    {\n        return true;\n    }\n
    public function rules(): array
    {
        return [
            'name' => 'required|string|max:50',
            'email' => 'required|email',
            'age' => 'required|integer|min:18',
        ];
    }
}`
                    }
                }
            }, {
                header: 'Step 3: Use the Form Request in a controller', example: {
                    codeExample: {
                        code: `use App\\Http\\Requests\\StoreUserRequest;\n
public function store(StoreUserRequest $request)
{
    $validated = $request->validated();\n
    return response()->json($validated);
}`
                    }, outputExamples: [
                        {description: 'Sample input', outputCode: `name = John\nemail = john@gmail.com\nage = 20`},
                        {outputCode: `{\n    "name": "John",\n    "email": "john@gmail.com",\n    "age": "20"\n}`}
                    ], explanations: [
                        '**`make:request`** - Artisan command that generates a Form Request class.',
                        '**`FormRequest`** - Laravel class used as the foundation for customized request validation.',
                        '**`authorize()`** - Determines whether the request is authorized.',
                        '**`rules()`** - Defines the validation rules.',
                        '**`StoreUserRequest`** - Name of the custom Form Request class.',
                        '**`validated()`** - Retrieves successfully validated data.',
                        '**Important:** When `authorize()` returns `false`, Laravel denies the request. Returning `true` allows it to proceed to validation.'
                    ]
                }
            }
        ]
    }, {
        title: 'Complete Laravel Validation Example', definition: '**Scenario:** A student registration system that accepts a student\'s name, email, age, and course.', lists: [
            {
                header: 'Step 1: Create a route', example: {
                    codeExample: {
                        description: 'File: `routes/web.php`',
                        code: `use App\\Http\\Controllers\\StudentController;
use Illuminate\\Support\\Facades\\Route;

Route::get('/students/create', [StudentController::class, 'create']);\n
Route::post('/students', [StudentController::class, 'store']);`
                    }
                }
            }, {
                header: 'Step 2: Create a controller', example: {
                    codeExamples: [{
                        isDark: true, 
                        description: 'Run',
                        code: `php artisan make:controller StudentController`
                    }, {
                        description: 'File: `app/Http/Controllers/StudentController.php`',
                        code: `<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;

class StudentController extends Controller
{
    public function create()
    {
        return view('students.create');
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|min:3|max:50',
            'email' => 'required|email',
            'age' => 'required|integer|min:18',
            'course' => 'required|in:BSIT,BSCS,BSED',
        ]);

        return response()->json([
            'message' => 'Student registered successfully!',
            'student' => $validated,
        ]);
    }
}`
                    }]
                }
            }, {
                header: 'Step 3: Create the Blade form', example: {
                    codeExample: {
                        description: 'File: `resources/views/students/create.blade.php`',
                        code: `<!DOCTYPE html>
<html>
<head>
    <title>Student Registration</title>
</head>
<body>
    <h2>Student Registration Form</h2>

    @if ($errors->any())
        <ul>
            @foreach ($errors->all() as $error)
                <li>{{ $error }}</li>
            @endforeach
        </ul>
    @endif

    <form action="/students" method="POST">
        @csrf

        <label>Name:</label>
        <input type="text" name="name" value="{{ old('name') }}">
        <br><br>

        <label>Email:</label>
        <input type="email" name="email" value="{{ old('email') }}">
        <br><br>

        <label>Age:</label>
        <input type="number" name="age" value="{{ old('age') }}">
        <br><br>

        <label>Course:</label>

        <select name="course">
            <option value="BSIT">BSIT</option>
            <option value="BSCS">BSCS</option>
            <option value="BSED">BSED</option>
        </select>

        <br><br>

        <button type="submit">Register</button>
    </form>
</body>
</html>`
                    }
                }
            }, {
                header: 'Step 4: Sample input', example: {
                    codeExample: {
                        code: `| Field  | Submitted value |
| ------ | --------------- |
| Name   | John            |
| Email  | john\@gmail.com |
| Age    | 20              |
| Course | BSIT            |`
                    }
                }
            }, {
                header: 'Step 5: Expected output', example: {
                    outputExample: {
                        description: 'Validation successful',
                        outputCode: `{
    "message": "Student registered successfully!",
    "student": {
        "name": "John",
        "email": "john@gmail.com",
        "age": "20",
        "course": "BSIT"
    }
}`
                    }
                }
            }, {
                header: 'Step 6: Example of invalid input', example: {
                    outputExamples: [{
                        description: 'Suppose the user submits',
                        outputCode: `| Field  | Submitted value |
| ------ | --------------- |
| Name   | Jo              |
| Email  | invalid-email   |
| Age    | 16              |
| Course | BSIT            |`
                    }, {
                        description: 'Expected validation errors',
                        outputCode: `The name field must be at least 3 characters.
The email field must be a valid email address.
The age field must be at least 18.`, explanations: [
                            '1. `name` fails because it contains fewer than three characters.',
                            '2. `email` fails because it does not have a valid email format.',
                            '3. `age` fails because the value is below 18.',
                            '4. `course` passes because BSIT is included in the accepted values.'
                        ]
                    }], explanations: [
                        'Since validation fails, Laravel does not execute the remaining statements in the controller method. For a traditional form submission, it redirects back and makes the validation errors available to the Blade view.',
                        '**Note:** This example demonstrates validation only. It does not save the student record to the database.'
                    ]
                }
            }, 
        ]
    }, {
        title: 'Important Differences Between Laravel Validation Concepts', table: {
            th: ['Concept', 'Main function'], td: [
                ['$request->validate()', 'Validates incoming request data directly.'],
                ['Validator::make()', 'Creates a validator instance manually.'],
                ['passes()', 'Checks whether validation succeeds.'],
                ['fails()', 'Checks whether validation fails.'],
                ['errors()', 'Retrieves validation errors.'],
                ['validated()', 'Retrieves validated data.'],
                ['Form Request', 'Separates validation and authorization logic into a dedicated class.'],
                ['authorize()', 'Determines whether the request is authorized.'],
                ['rules()', 'Defines the validation rules.'],
                ['@error', 'Displays an error for a particular field in Blade.'],
                ['$errors->all()', 'Retrieves all validation error messages.'],
                ['old()', 'Retrieves previously submitted input.']
            ]
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Laravel Validation checks whether user-submitted data meets specified requirements.',
            'Validation rules determine which values are accepted or rejected.',
            'Multiple validation rules can be combined using the pipe (`|`) symbol.',
            'The `required` rule ensures that a field is provided.',
            'The `unique` rule prevents duplicate database values.',
            'The `exists` rule checks whether a database value exists.',
            'The `confirmed` rule compares a field with its confirmation field.',
            'The `nullable` rule allows optional null values.',
            'The `Validator` facade provides manual validation control.',
            'Form Requests organize validation and authorization logic.',
            'Laravel automatically handles validation failures and provides error messages.',
            'The `validated()` method retrieves data that passed validation.'
        ]
    }, {
        title: 'References', references: [
            '1. [Laravel 13 – Validation Documentation](https://laravel.com/php/docs/validation?utm_source=chatgpt.com) – Validation rules, custom messages, conditional validation, Form Requests, and error handling.',
            '2. [Laravel – Available Validation Rules](https://laravel.com/php/docs/validation?utm_source=chatgpt.com#available-validation-rules) – Detailed explanations of individual rules.',
            '3. [Laravel – Form Request Validation](https://laravel.com/php/docs/validation?utm_source=chatgpt.com#form-request-validation) – Creating and using dedicated validation classes.'
        ]
    }
]

export const LaravelValidationRules: Components[] = [
    {
        title: 'What are the Validation Rules', definitions: [
            `Laravel validation rules check incoming data to make sure it is clean and safe.`,
            `You define rules in your controller or form request. If data fails, Laravel sends the user back with error messages.`
        ]
    }, {
        title: 'Text and Strings', lists: [
            {title: 'email', definition: 'Checks that the value is a valid email address format according to RFC specifications.', example: {codeExample: {code: `$request->validate(['email' => 'required|email']);`}, 
                outputExample: {explanations: [`Valid: "user@example.com"`, `Invalid: "user-at-example.com"`]}, explanation: 'Use Case: User registration or contact forms.'
            }},{title: 'string', definition: 'Ensures the input value evaluates to a standard text string.', example: {
                codeExample: {code: `$request->validate(['bio' => 'nullable|string']);`}, 
                outputExample: {explanations: [`Valid: "Hello world" or 123 (coerced to string)`, `Invalid: ["not", "a", "string"] (array input)`]}, explanation: 'Use Case: General text fields, comments, or descriptions.'
            }},{title: 'alpha', definition: 'Requires the field to consist entirely of Unicode alphabetic characters (\pL).', example: {codeExample: {code: `$request->validate(['first_name' => 'required|alpha']);`}, 
                outputExample: {explanations: [`Valid: "José", "Marie"`, `Invalid: "John123", "John Doe" (contains space)`]}, explanation: 'Use Case: First or last names without numbers or punctuation.'
            }},{title: 'alpha_num', definition: 'Requires the field to contain only Unicode alphanumeric characters (\pL and \pN).', example: {codeExample: {code: `$request->validate(['username' => 'required|alpha_num']);`}, 
                outputExample: {explanations: [`Valid: "Player1", "User2026"`, `Invalid: "Player-1", "User Name"`]}, explanation: 'Use Case: Simple usernames or alphanumeric codes.'
            }},{title: 'alpha_dash', definition: 'Permits alphanumeric characters, dashes (-), and underscores (_).', example: {codeExample: {code: `$request->validate(['slug' => 'required|alpha_dash']);`}, 
                outputExample: {explanations: [`Valid: "my-first-post", "user_profile_2"`, `Invalid: "my first post", "post/1"`]}, explanation: 'Use Case: URL slugs, database handles, or machine names.'
            }},{title: 'regex:/(^[\\pL0-9 ]+$)/u', definition: 'Matches custom patterns using regular expressions. This example allows letters, numbers, and spaces with Unicode support.', 
                example: {codeExample: {code: `$request->validate(['title' => ['required', 'regex:/(^[\\pL0-9 ]+$)/u']]);`}, 
                outputExample: {explanations: [`Valid: "Chapter 1", "Café 2026"`, `Invalid: "Chapter-1!" (symbols not allowed)`]}, explanation: 'Use Case: Titles or names that allow spaces and digits but block special symbols.'
            }},{title: 'regex:[0-9] (Alternative Syntax)', definition: 'Enforces that a specific digit pattern exists within the string.', example: {codeExample: {code: `$request->validate(['code' => ['required', 'regex:/[0-9]/']]);`}, 
                outputExample: {explanations: [`Valid: "ABC9XYZ"`, `Invalid: "ABCDEF" (no numbers present)`]}, explanation: 'Use Case: Ensuring a password or code contains at least one number.'
            }}
        ] 
    }, {
        title: 'Numbers and Numeric', lists: [
            {title: 'integer', definition: 'Checks if the field is a whole number. It accepts both strings and numbers, but not decimals.', example: {codeExample: {code: `$request->validate(['age' => 'integer']);`}, 
                outputExample: {explanations: [`Passes for 25, 0, -5.`, `Fails for 12.34 or "abc".`]}, explanation: 'Use Case: Age, item counts, or IDs.'
            }},{title: 'numeric', definition: 'Checks if the field is a number. It accepts whole numbers, negative numbers, and decimals.', example: {codeExample: {code: `$request->validate(['price' => 'numeric']);`}, 
                outputExample: {explanations: [`Passes for 10, 4.5, -3.2.`, `Fails for text strings like "ten".`]}, explanation: 'Use Case: Prices, weights, or measurements.'
            }},{title: 'digits:value', definition: 'Checks if the number has an exact number of digits. It does not check value size, just the length of digits.', example: {codeExample: {code: `$request->validate(['otp' => 'digits:4']);`}, 
                outputExample: {explanations: [`Passes only if the length equals the exact number given.`, `Fails if shorter or longer.`]}, explanation: 'Use Case: PIN codes, OTP tokens, or zip codes.'
            }},{title: 'digits_between:min,max', definition: 'Checks if the length of a numeric value falls within a minimum and maximum digit range.', example: {codeExample: {code: `$request->validate(['phone_ext' => 'digits_between:2,4']);`}, 
                outputExample: {explanations: [`Passes if digit length is between min and max inclusive.`, `Fails otherwise.`]}, explanation: 'Use Case: International phone extensions or variable-length ID numbers.'
            }},{title: 'boolean', definition: 'Checks if the field is true or false. It accepts true, false, 1, 0, "1", and "0".', example: {codeExample: {code: `$request->validate(['is_active' => 'boolean']);`}, 
                outputExample: {explanations: [`Passes for boolean and binary representations of true/false.`, `Fails for strings like "yes".`]}, explanation: 'Use Case: Checkboxes, status flags, or toggles.'
            }},{title: 'min:value, max:value', definition: 'Checks the size limit. For numeric values, it checks value size. For strings, it checks character length.', 
                example: {codeExample: {code: `$request->validate([\n    'score' => 'min:1|max:100', // Input: 45 (Pass)\n    'name'  => 'min:3|max:25',  // Input: "John" (Pass)\n]);`}, 
                outputExample: {explanations: [`Passes if the number or string length meets the minimum`, `Fails if does not go over the maximum.`]}, explanation: 'Use Case: Score ranges, password lengths, or text limits.'
            }}
        ]
    }, {
        title: 'Date and Time', lists: [
            {title: 'date', definition: 'Checks if the field is a valid, non-false date according to strtotime.', example: {codeExample: {code: `$request->validate(['birthday' => 'date']);`}, 
                outputExample: {explanations: [`Passes for "2026-06-05" or "June 5, 2026".`, `Fails for "not-a-date".`]}, explanation: 'Use Case: General birthdate or appointment day inputs.'
            }},{title: 'date_equals', definition: 'Ensures the date matches a specific given date (Y-m-d).', example: {codeExample: {code: `$request->validate(['event_day' => 'date_equals:2026-12-25']);`}, 
                outputExample: {explanations: [`Passes only if the input is "2026-12-25".`]}, explanation: 'Use Case: Limiting submissions or sign-ups to a single event day.'
            }},{title: 'after / after_or_equal', definition: 'Validates that a date is after or equal to another field or a flat date value.', example: {codeExample: {code: `$request->validate([\n    'start_date' => 'date',\n    'end_date' => 'date|after:start_date',\n]);`}, 
                outputExample: {explanations: [`Passes if end_date is "2026-06-10" and start_date is "2026-06-05".`, `Fails if it is before or equal.`]}, explanation: 'Use Case: Booking check-out dates or project deadlines.'
            }},{title: 'before / before_or_equal', definition: 'Validates that a date is before or equal to another field or date string.', example: {codeExample: {code: `$request->validate(['birth_date' => 'before_or_equal:today']);`}, 
                outputExample: {explanations: [`Passes for any past date or today's date.`, `Fails for future dates.`]}, explanation: 'Use Case: Ensuring a birthdate or past milestone is not set in the future.'
            }},{title: 'date_format', definition: 'Forces the input to match an exact custom date/time format.', example: {codeExample: {code: `$request->validate(['appointment' => 'date_format:H:i']);`}, 
                outputExample: {explanations: [`Passes for "14:30".`, `Fails for "2:30 PM" or "14:30:00".`]}, explanation: 'Use Case: Restricting time inputs to precise 24-hour hour/minute structures.'
            }},{title: 'before:tomorrow / after:yesterday', definition: 'Validates strict relative boundaries using dynamic expressions.', example: {codeExample: {code: `$request->validate(['reservation' => 'after:now']);`}, 
                outputExample: {explanations: [`Passes if the time given is later than the exact current timestamp.`, `Fails for past timestamps.`]}, explanation: 'Use Case: Preventing users from booking appointments in the past.'
            }},
        ]
    }, {
        title: 'Formats and Identifiers', lists: [
            {title: 'json', definition: 'Ensures the input is a valid JSON string.', example: {codeExample: {code: `$request->validate(['settings' => 'json']);`}, 
                outputExample: {explanations: [`Valid: '{"theme":"dark","notifications":true}' passes.`, `Invalid: 'not-json' fails with "The settings must be a valid JSON string."`]}, explanation: 'Use Case: Validating raw JSON payloads sent via API requests.'
            }},{title: 'accepted', definition: 'The field must be yes, on, 1, true, or on.', example: {codeExample: {code: `$request->validate(['terms' => 'accepted']);`}, 
                outputExample: {explanations: [`Valid: 1, true, or 'yes' passes.`, `Invalid: 0 or false fails with "The terms must be accepted."`]}, explanation: 'Use Case: Ensuring users check terms of service boxes.'
            }},{title: 'active_url', definition: 'Uses PHP\'s dns_get_record to check if the domain has a valid A or AAAA record.', example: {codeExample: {code: `$request->validate(['website' => 'active_url']);`}, 
                outputExample: {explanations: [`Valid: 'https://google.com' passes because the domain exists.`, `Invalid: 'https://fake-domain-name-12345.com' fails because DNS lookup fails.`]}, explanation: 'Use Case: Verifying that a company website or profile link actually exists online.'
            }},{title: 'url', definition: 'Validates that the field is a properly formatted URL.', example: {codeExample: {code: `$request->validate(['profile_url' => 'url:http,https']);`}, 
                outputExample: {explanations: [`Valid: 'https://example.com' passes.`, `Invalid: 'ftp://example.com' fails if restricted to http,https.`]}, explanation: 'Use Case: Collecting properly formatted web links from users.'
            }},{title: 'recaptcha', definition: 'Validates Google reCAPTCHA response tokens against Google\'s API.', example: {codeExample: {code: `$request->validate(['g-recaptcha-response' => 'required|captcha']);`}, 
                outputExample: {explanations: [`Valid: A valid token verified by Google passes.`, `Invalid: An expired or fake token fails validation.`]}, explanation: 'Use Case: Stopping bots on public registration and contact forms.'
            }},{title: 'ip', definition: 'Validates that the value is an IPv4 or IPv6 address.', example: {codeExample: {code: `$request->validate(['ip_address' => 'ip']);`}, 
                outputExample: {explanations: [`Valid: '192.168.1.1' or '2001:db8::1' passes.`, `Invalid: '999.999.999.999' fails.`]}, explanation: 'Use Case: Logging client IP addresses or restricting network access.'
            }},{title: 'ipv4', definition: 'Validates that the value is strictly an IPv4 address.', example: {codeExample: {code: `$request->validate(['server_ip' => 'ipv4']);`}, 
                outputExample: {explanations: [`Valid: '127.0.0.1' passes.`, `Invalid: '2001:db8::1' fails because it is IPv6.`]}, explanation: 'Use Case: Systems or databases that only support legacy IPv4 networking.'
            }},{title: 'ipv6', definition: 'Validates that the value is strictly an IPv6 address.', example: {codeExample: {code: `$request->validate(['node_ip' => 'ipv6']);`}, 
                outputExample: {explanations: [`Valid: '::1' passes.`, `Invalid: '192.168.1.1' fails because it is IPv4.`]}, explanation: 'Use Case: Modern infrastructure tracking IPv6-only nodes.'
            }}
        ]
    }, {
        title: 'Arrays and Collections', lists: [
            {title: 'array', definition: 'Ensures the input field is a valid PHP array.', example: {codeExample: {code: `$request->validate(['tags' => ['array']]);`}, 
                outputExample: {explanations: [`Passes if ['php', 'laravel'] is provided.`, `Fails if a string or integer is passed.`]}, explanation: 'Use Case: Validating multi-select checkboxes or repeating input fields from a form.'
            }},{title: 'distinct', definition: 'Ensures there are no duplicate values inside an array being validated.', example: {codeExample: {code: `$request->validate([\n    'emails' => ['array'],\n    'emails.*' => ['distinct'], // No duplicate email values allowed\n]);`}, 
                outputExample: {explanations: [`Passes for ['a@test.com', 'b@test.com'].`, `Fails if a@test.com appears twice.`]}, explanation: 'Use Case: Preventing a user from entering the same email address or option multiple times in a list.'
            }},
        ]
    }, {
        title: 'Comparisons & Logical Bounds', lists: [
            {title: 'lt (Less Than)', definition: 'The field under validation must be less than the given field or value.', example: {codeExample: {code: `$request->validate(['tickets_sold' => 'lt:tickets_available']);`}, 
                outputExample: {explanations: [`Passes if tickets_sold is 5 and tickets_available is 10.`, `Fails with "The tickets sold must be less than tickets available." if tickets_sold is 10 or more.`]}, explanation: 'Use Case: Comparing quantity sold against stock limits.'
            }},{title: 'lte (Less Than or Equal)', definition: 'The field must be less than or equal to another field or value.', example: {codeExample: {code: `$request->validate(['current_score' => 'lte:high_score']);`}, 
                outputExample: {explanations: [`Passes if current_score is 50 and high_score is 50.`, `Fails if current_score is higher.`]}, explanation: 'Use Case: Validating a score that cannot exceed a record.'
            }},{title: 'gt (Greater Than)', definition: 'The field must be greater than another field or value.', example: {codeExample: {code: `$request->validate(['min_price' => 'gt:0']);`}, 
                outputExample: {explanations: [`Passes if min_price is 5.`, `Fails if it is 0 or negative.`]}, explanation: 'Use Case: Ensuring a minimum price is positive.'
            }},{title: 'gte (Greater Than or Equal)', definition: 'The field must be greater than or equal to another field or value.', example: {codeExample: {code: `$request->validate(['age' => 'gte:18']);`}, 
                outputExample: {explanations: [`Passes if age is 18 or 80.`, `Fails if age is 17.`]}, explanation: 'Use Case: Age verification for adult services.'
            }},{title: 'between', definition: 'The field must have a size between the given minimum and maximum (inclusive).', example: {codeExample: {code: `$request->validate(['age' => 'between:18,65']);`}, 
                outputExample: {explanations: [`Passes for numeric 25, string length 18-65, or array count.`, `Fails if outside the range.`]}, explanation: 'Use Case: Validating numbers, string lengths, or array item counts within a range.'
            }},{title: 'confirmed', definition: ' The field must match a field named {field}_confirmation.', example: {codeExample: {code: `// Form needs 'password' and 'password_confirmation'\n$request->validate(['password' => 'required|confirmed']);`}, 
                outputExample: {explanations: [`Passes if password equals password_confirmation.`, `Fails if they do not match.`]}, explanation: 'Use Case: Password or email verification inputs.'
            }},{title: 'different', definition: 'The field must have a different value than another field.', example: {codeExample: {code: `$request->validate(['new_password' => 'different:current_password']);`}, 
                outputExample: {explanations: [`Passes if new_password is not equal to current_password.`, `Fails if they are the same.`]}, explanation: 'Use Case: Forcing users to pick a new password that differs from the old one.'
            }},{title: 'same', definition: 'The field must match the exact value of another field.', example: {codeExample: {code: `$request->validate(['token' => 'same:saved_token']);`}, 
                outputExample: {explanations: [`Passes if both fields contain identical values.`, `Fails otherwise.`]}, explanation: 'Use Case: Ensuring user confirmation fields match original data values.'
            }},{title: 'size', definition: 'The field must match a specific size constraint (numeric value, string length, or file size in kilobytes).', example: {codeExample: {code: `$request->validate(['pin_code' => 'size:4',]);`}, 
                outputExample: {explanations: [`Passes if pin_code has exactly 4 characters (e.g., "1234").`, `Fails for 3 or 5 characters.`]}, explanation: 'Use Case: Exact length constraints like postal codes, PIN numbers, or file uploads'
            }}
        ]
    }, {
        title: 'File and Image Validation', lists: [
            {title: 'image', definition: 'Verifies that the uploaded file is an image file (jpeg, png, bmp, gif, svg, or webp).', example: {codeExample: {code: `// Ensures the uploaded file is a valid image format\n$validated = $request->validate(['avatar' => 'required|image']);`}, 
                outputExample: {explanations: [`Validation passes; the file is processed.`, `Fails with: "The avatar must be an image."`]}, explanation: 'Use Case: Profile picture uploads, photo galleries, or avatar updates.'
            }},{title: 'dimensions', definition: 'Verifies image pixel dimensions based on constraints like minimum/maximum width, height, or exact ratios.', 
                example: {codeExample: {code: `// Image must be exactly 600x400 pixels, or maintain a 3/2 ratio with min size limits\n$validated = $request->validate(['banner' => 'required|image|dimensions:min_width=600,min_height=400,max_width=1200,max_height=800',]);`}, 
                outputExample: {explanations: [`Validation passes if the file dimensions fit within 600x400 and 1200x800 pixels.`, `Fails with: "The banner image dimensions are invalid."`]}, explanation: 'Use Case: Banner ads or header images that require exact pixel sizes or aspect ratios.'
            }},{title: 'mimes', definition: 'Verifies the file extension matches a given list of allowed MIME types based on the file contents/extension check.', example: {codeExample: {code: `// Only allows files with pdf, doc, or docx extensions\n$validated = $request->validate(['document' => 'required|mimes:pdf,doc,docx']);`}, 
                outputExample: {explanations: [`Validation passes if document.pdf is uploaded.`, `Fails with: "The document field must be a file of type: pdf, doc, docx."`]}, explanation: 'Use Case: Restricting document uploads to specific formats like PDF or Word.'
            }},{title: 'mimetypes', definition: 'Validates the actual MIME type of the file via the file header content rather than just the extension.', 
                example: {codeExample: {code: `// Ensures the actual underlying file format is a real video stream\n$validated = $request->validate(['video' => 'required|mimetypes:video/mp4,video/avi,video/mpeg']);`}, 
                outputExample: {explanations: [`Validation passes if the file header matches video/mp4.`, `Fails with: "The video field must be a file of type: video/mp4, video/avi, video/mpeg."`]}, explanation: 'Use Case: Advanced media verification where file extensions can be easily spoofed.'
            }}
        ]
    }, {
        title: 'Conditional & Requirement Rules', lists: [
            {title: 'in', definition: 'Ensures the field value exists in a given list of values.', example: {codeExample: {code: `$request->validate(['role' => ['required', 'in:admin,editor,user']]);`,explanation:"in:admin,editor,user checks if the submitted role matches one of the three strings."}, 
                outputExample: {explanations: [`Passes if input is 'admin'.`, `Fails with "The selected role is invalid." if input is 'superadmin'.`]}, explanation: 'Use Case: Restricting a user role selection to predefined system options.'
            }},{title: 'not_in (Listed as not)', definition: 'Ensures the field value is not present in a given list of values.', example: {codeExample: {code: `$request->validate(['username' => ['required', 'not_in:admin,root,superuser']]);`,explanation:'Prevents users from registering protected or reserved system usernames.'}, 
                outputExample: {explanations: [`Passes if input is 'john_doe'.`, `Fails if input is 'admin'.`]}, explanation: 'Use Case: Blacklisting restricted words or reserved names.'
            }},{title: 'sometimes', definition: 'Validates the field only if it is present in the input data array.', example: {codeExample: {code: `$request->validate(['email' => ['sometimes', 'required', 'email']]);`,explanation:'If \'email\' is missing from the request entirely, validation passes. If it is present, it must be a valid email.'}, 
                outputExample: {explanations: [`Passes on {} (empty input).`, `Fails on {'email': 'invalid-email'}.`]}, explanation: 'Use Case: Optional profile update forms where fields are updated only when provided.'
            }},{title: 'required', definition: 'The field under validation must be present in the input data and not empty.', example: {codeExample: {code: `$request->validate(['title' => ['required', 'string', 'max:255'],]);`,explanation:'Fails if the field is null, an empty string, or an empty array/file.'}, 
                outputExample: {explanations: [`Passes if {'title': 'Hello World'}.`, `Fails if {'title': ''} or field is omitted.`]}, explanation: 'Use Case: Mandatory fields like post titles, names, or passwords during registration.'
            }},{title: 'required_if', definition: 'Field is required only if another field equals a specific value.', example: {codeExample: {code: `$request->validate([\n    'payment_type' => 'required|string',\n    'credit_card_number' => 'required_if:payment_type,cc',\n]);`,
                explanation:'credit_card_number is mandatory only when payment_type has the value cc.'}, 
                outputExample: {explanations: [`Passes if payment_type is cash and credit_card_number is missing.`, `Fails if payment_type is cc and credit_card_number is empty.`]}, explanation: 'Use Case: Checkout pages showing specific payment input fields based on the selected payment method.'
            }},{title: 'required_unless', definition: 'Field is required unless another field equals a specific value.', example: {codeExample: {code: `$request->validate([\n    'role' => 'required|string',\n    'manager_approval_code' => 'required_unless:role,admin',\n]);`,
                explanation:'manager_approval_code is required for every role except when the role is admin.'}, 
                outputExample: {explanations: [`Passes for an admin role without the code.`, `Fails for a user role if manager_approval_code is missing`]}, explanation: 'Use Case: Permission-based form inputs where higher-tier privileges bypass secondary verification.'
            }},{title: 'required_with', definition: 'Field is required only if any of the other specified fields are present and not empty.', example: {codeExample: {code: `$request->validate([\n    'emergency_contact_name' => 'required_with:emergency_contact_phone',\n    'emergency_contact_phone' => 'nullable|string',\n]);`,
                explanation:'If the user fills out emergency_contact_phone, then emergency_contact_name becomes required.'}, 
                outputExample: {explanations: [`Fails if emergency_contact_phone is provided as "555-0199" but emergency_contact_name is blank.`]}, explanation: 'Use Case: Optional section forms where entering one detail necessitates filling out a related field'
            }},{title: 'required_with_all', definition: 'Field is required only if all of the other specified fields are present and not empty.', example: {codeExample: {code: `$request->validate([\n    'billing_address' => 'required_with_all:billing_city,billing_zip',\n]);`,
                explanation:'billing_address is required only if both billing_city and billing_zip are present.'}, 
                outputExample: {explanations: [`Passes if only one or neither of the conditional fields are filled.`, `Fails if city and zip are filled out, but address is left blank.`]}, explanation: 'Use Case: Multi-field address components where partial secondary data forces completion of the primary address line.'
            }},{title: 'required_without', definition: 'Field is required only if any of the other specified fields are missing or empty.', example: {codeExample: {code: `$request->validate([\n    'email' => 'required_without:phone',\n    'phone' => 'nullable|string',\n]);`,
                explanation:'email is required if phone is missing or empty.'}, 
                outputExample: {explanations: [`Passes if phone is provided.`, `Fails if both phone and email are absent.`]}, explanation: 'Use Case: Contact forms requiring at least one contact channel (either email or phone number).'
            }},{title: 'required_without_all', definition: 'Field is required only if all of the other specified fields are missing or empty.', example: {codeExample: {code: `$request->validate([\n    'twitter_handle' => 'required_without_all:email,phone',\n]);`,
                explanation:'twitter_handle becomes mandatory only if both email and phone are left empty.'}, 
                outputExample: {explanations: [`Passes if email is provided.`, `Fails if email, phone, and twitter_handle are all missing.`]}, explanation: 'Fallback contact methods where a user must provide an alternative communication link if primary ones are blank.'
            }}
        ]
    }, {
        title: 'Database and Authentication', lists: [
            {title: 'unique', definition: 'Verifies that a field does not already exist in a database table.', example: {codeExample: {code: `$request->validate(['email' => 'unique:users,email_address,'.$user->id]);`,explanation:'Checks the users table to ensure the email is unique, ignoring the current user\'s ID for updates.'}, 
                outputExample: {explanations: [`Passes if unique"`, `Fails with "The email has already been taken.if it exists elsewhere.`]}, explanation: 'Use Case: User registration or profile email updates.'
            }},{title: 'exists', definition: 'Verifies that a field value exists within a specific database table column.', example: {codeExample: {code: `$request->validate(['role_id' => 'exists:roles,id']);`,explanation:'Confirms that the submitted role_id exists in the id column of the roles table.'}, 
                outputExample: {explanations: [`Passes if found`, `Fails with "The selected role id is invalid." if missing.`]}, explanation: 'Use Case: Assigning foreign key relations or valid categories during data creation.'
            }},{title: 'current_password', definition: 'Confirms that the input matches the authenticated user\'s current password.', example: {codeExample: {code: `$request->validate(['current_password' => 'current_password']);`,
                explanation:'Uses the default guard to verify that the typed current password matches the logged-in user\'s stored hash.'}, 
                outputExample: {explanations: [`Passes if correct`, `Fails with "The provided password does not match your current password."`]}, explanation: 'Use Case: Security checkpoints like changing an account password or deleting an account.'
            }},{title: 'confirmed', definition: 'Validates that a matching _confirmation field is present in the input data.', example: {codeExample: {code: `$request->validate(['password' => 'required|confirmed']);`,
                explanation:'Requires a corresponding password_confirmation field in the request that matches the password field.'}, 
                outputExample: {explanations: [`Passes if both fields match`, `Fails with "The password confirmation does not match."`]}, explanation: 'Use Case: Registration or password reset forms to prevent typos.'
            }}
        ]
    }
]
