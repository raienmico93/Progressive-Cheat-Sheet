import type { Components } from "../../../../components/Documentation";

export const LaravelAccessorsAndMutators: Components[] = [
    {
        title: "Laravel Accessors and Mutators — Topic Overview",
        definitions: [
            "Core Definition: Laravel Accessors and Mutators are Eloquent model features used to transform attribute values when values are retrieved from a model or assigned to a model.",
            "Technical Definition: An accessor defines read-time transformation logic for an Eloquent attribute, while a mutator defines write-time transformation logic. In current Laravel, both are commonly expressed through a protected model method returning an Illuminate\\Database\\Eloquent\\Casts\\Attribute instance.",
            "Beginner-Friendly Explanation: An accessor changes how data looks when you read it, while a mutator changes or prepares data when you save it."
        ],

        lists: [
            {
        title: "1. Accessors", definitions: [
            "Core Definition: An accessor transforms an Eloquent attribute when that attribute is retrieved from a model.",
            "Technical Definition: In current Laravel, an accessor is defined as a protected model method whose name represents the attribute in camelCase and whose return type is Illuminate\\Database\\Eloquent\\Casts\\Attribute; the get closure determines the value returned to application code.",
            "Beginner-Friendly Explanation: An accessor lets you change the value you see when you read a model property without changing the original database value."
        ], sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "General accessor syntax using Attribute::make().",
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    // Define an accessor for the database column "first_name".
    protected function firstName(): Attribute
    {
        // Return the transformation rules for the attribute.
        return Attribute::make(

            // Receive the raw database value and transform it for reading.
            get: fn (string $value) => ucfirst($value),
        );
    }
}`,

                            explanations: [
                                "The namespace identifies this class as an Eloquent model.",
                                "Attribute is imported from Illuminate\\Database\\Eloquent\\Casts.",
                                "The firstName() method corresponds to the first_name database attribute.",
                                "The protected visibility follows the current documented Attribute-based accessor pattern.",
                                "The Attribute return type identifies the method as an accessor/mutator definition.",
                                "The get closure receives the original stored value.",
                                "ucfirst() changes the first character to uppercase.",
                                "The database value itself is not changed merely by reading it."
                            ]
                        },
                        {
                            description: "Accessor that computes a value from multiple attributes.",
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    // Build a full_name value from first_name and last_name.
    protected function fullName(): Attribute
    {
        return Attribute::make(

            // Access the other loaded model attributes.
            get: fn (mixed $value, array $attributes)
                => trim($attributes['first_name'] . ' ' . $attributes['last_name']),
        );
    }
}`,

                            explanations: [
                                "The accessor is called fullName(), which is serialized as full_name when appropriate.",
                                "The first argument represents the value associated with the computed attribute and may be unused.",
                                "The second argument provides the model's current attributes.",
                                "The accessor combines first_name and last_name.",
                                "No full_name database column is required for this computed property.",
                                "Using $attributes is useful when the computed value is derived from multiple persisted columns."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example 1 — Capitalize a stored first name.",
                        codeExample: {
                            code: `<?php
// app/Models/User.php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    // Transform "john" into "John" when the attribute is read.
    protected function firstName(): Attribute
    {
        return Attribute::make(
            get: fn (string $value) => ucfirst($value),
        );
    }
}

// Example usage.
$user = new User();

// Simulate the underlying model attribute.
$user->setRawAttributes([
    'first_name' => 'john',
]);

// Read the attribute through the accessor.
echo $user->first_name;`,
                            explanations: [
                                "The model is created without querying the database.",
                                "setRawAttributes() supplies an underlying first_name value for demonstration.",
                                "The stored raw value is john.",
                                "Reading $user->first_name causes Eloquent to invoke the accessor.",
                                "The accessor applies ucfirst().",
                                "The caller receives John."
                            ]
                        },
                        outputExample: {
                            outputCode: `John`,
                            explanations: [
                                "The raw model value is john.",
                                "The accessor converts the first character to uppercase.",
                                "Therefore the displayed value becomes John."
                            ]
                        }
                    },
                    {
                        description: "Example 2 — Create a computed full name.",
                        codeExample: {
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    // Compute full_name from first_name and last_name.
    protected function fullName(): Attribute
    {
        return Attribute::make(
            get: fn (mixed $value, array $attributes)
                => trim($attributes['first_name'] . ' ' . $attributes['last_name']),
        );
    }
}

// Create the model for demonstration.
$user = new User();

// Provide source attributes.
$user->setRawAttributes([
    'first_name' => 'Maria',
    'last_name' => 'Santos',
]);

// Read the computed accessor.
echo $user->full_name;`,

                            explanations: [
                                "The model contains first_name and last_name.",
                                "fullName() does not represent a physical full_name database column.",
                                "The get closure reads both source attributes.",
                                "The values are joined with a space.",
                                "trim() removes unwanted leading or trailing whitespace.",
                                "The model exposes the result as $user->full_name."
                            ]
                        },
                        outputExample: {
                            outputCode: `Maria Santos`,
                            explanations: [
                                "first_name contains Maria.",
                                "last_name contains Santos.",
                                "The accessor combines the two values.",
                                "The resulting computed value is Maria Santos."
                            ]
                        }
                    },
                    {
                        description: "Example 3 — Convert a stored price from cents to a decimal display value.",
                        codeExample: {
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class Product extends Model
{
    // Convert an integer number of cents into a formatted amount.
    protected function price(): Attribute
    {
        return Attribute::make(
            get: fn (int $value) => number_format($value / 100, 2, '.', ''),
        );
    }
}

$product = new Product();

$product->setRawAttributes([
    'price' => 2599,
]);

echo $product->price;`,

                            explanations: [
                                "The stored value is assumed to represent cents.",
                                "2599 cents becomes 25.99 after division by 100.",
                                "number_format() guarantees two decimal places.",
                                "The accessor changes the value returned to application code.",
                                "This example demonstrates presentation transformation rather than data validation."
                            ]
                        },
                        outputExample: {
                            outputCode: `25.99`,
                            explanations: [
                                "2599 / 100 equals 25.99.",
                                "The accessor formats the number to exactly two decimal places.",
                                "The displayed model value is therefore 25.99."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A user profile can expose first_name as a consistently formatted display value.",
                    "An e-commerce product can expose a human-readable price from a persisted numeric representation.",
                    "An employee model can provide a full_name property from separate name columns.",
                    "A report model can expose a calculated status label from stored state information."
                ]
            },
        ]
    },
    {
        title: "2. Mutators",
        definitions: [
            "Core Definition: A mutator transforms an attribute value when the value is assigned to an Eloquent model.",
            "Technical Definition: In current Laravel, a mutator is commonly defined using the set closure of an Attribute instance. The set callback receives the incoming value and returns the value or values that should be assigned to the model's underlying attributes.",
            "Beginner-Friendly Explanation: A mutator is a preparation step that changes data when you give a value to the model before it is saved."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "General mutator syntax.",
                            code: `<?php

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;

protected function firstName(): Attribute
{
    return Attribute::make(

        // Transform the incoming value before it is stored on the model.
        set: fn (string $value) => strtolower(trim($value)),
    );
}`,

                            explanations: [
                                "firstName() corresponds to the first_name attribute.",
                                "Attribute::make() defines the attribute behavior.",
                                "set receives the assigned value.",
                                "trim() removes leading and trailing whitespace.",
                                "strtolower() normalizes the value to lowercase.",
                                "The transformed result is assigned to the model's underlying attribute."
                            ]
                        },
                        {
                            description: "Mutator that writes multiple attributes.",
                            code: `<?php

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;

protected function fullName(): Attribute
{
    return Attribute::make(

        set: function (string $value): array {

            // Split the incoming full name into separate pieces.
            $parts = preg_split('/\\s+/', trim($value), 2);

            // Return the underlying database attributes to update.
            return [
                'first_name' => $parts[0] ?? '',
                'last_name'  => $parts[1] ?? '',
            ];
        },
    );
}`,
                            explanations: [
                                "The set closure receives one application-level full-name string.",
                                "preg_split() divides the name on whitespace.",
                                "The limit of 2 prevents unnecessary splitting into more than two pieces.",
                                "The return value is an associative array.",
                                "Each key corresponds to an underlying model attribute.",
                                "The model can therefore accept one logical fullName assignment while maintaining two physical columns."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example 1 — Normalize a name before saving.",
                        codeExample: {
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    protected function firstName(): Attribute
    {
        return Attribute::make(

            // Normalize incoming input before model persistence.
            set: fn (string $value) => strtolower(trim($value)),
        );
    }
}

$user = new User();

// Assign an unnormalized value.
$user->first_name = '  ALICE  ';

// Inspect the model's current value.
echo $user->getAttribute('first_name');`,

                            explanations: [
                                "The input contains leading and trailing spaces.",
                                "The input is uppercase.",
                                "The set closure executes during assignment.",
                                "trim() removes unnecessary whitespace.",
                                "strtolower() converts the value to lowercase.",
                                "The model now contains alice before save() is called."
                            ]
                        },
                        outputExample: {
                            outputCode: `alice`,
                            explanations: [
                                "The original input was '  ALICE  '.",
                                "trim() produces 'ALICE'.",
                                "strtolower() produces 'alice'.",
                                "Therefore the model holds alice."
                            ]
                        }
                    },
                    {
                        description: "Example 2 — Normalize an email address.",
                        codeExample: {
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    protected function email(): Attribute
    {
        return Attribute::make(

            // Remove surrounding spaces and normalize case.
            set: fn (string $value) => strtolower(trim($value)),
        );
    }
}

$user = new User();

// Assign user input.
$user->email = '  STUDENT@EXAMPLE.COM  ';

// Read the normalized model value.
echo $user->email;`,
                            explanations: [
                                "The mutator executes when email is assigned.",
                                "trim() removes surrounding spaces.",
                                "strtolower() normalizes the textual representation.",
                                "The normalized result is retained by the model.",
                                "Validation should still be performed separately to ensure the input is a syntactically valid email address."
                            ]
                        },
                        outputExample: {
                            outputCode: `student@example.com`,
                            explanations: [
                                "The surrounding spaces are removed.",
                                "All alphabetic characters are converted to lowercase.",
                                "The resulting model value is student@example.com."
                            ]
                        }
                    },
                    {
                        description: "Example 3 — Set multiple attributes from one logical value.",
                        codeExample: {
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    protected function fullName(): Attribute
    {
        return Attribute::make(

            set: function (string $value): array {

                // Normalize the complete name.
                $value = trim($value);

                // Split into first name and remaining last name.
                $parts = preg_split('/\\s+/', $value, 2);

                // Return the underlying attributes.
                return [
                    'first_name' => $parts[0] ?? '',
                    'last_name'  => $parts[1] ?? '',
                ];
            },
        );
    }
}

$user = new User();

// Assign one logical value.
$user->full_name = 'Maria Santos';

// Display the underlying attributes.
echo $user->first_name . PHP_EOL;
echo $user->last_name;`,
                            explanations: [
                                "The application assigns full_name as one logical value.",
                                "The mutator receives Maria Santos.",
                                "The string is split into two components.",
                                "The first component becomes first_name.",
                                "The second component becomes last_name.",
                                "The mutator returns both underlying attributes.",
                                "The physical model data is therefore separated into two columns."
                            ]
                        },
                        outputExample: {
                            outputCode: `Maria
Santos`,
                            explanations: [
                                "The first returned array entry becomes first_name.",
                                "The second returned array entry becomes last_name.",
                                "The resulting model contains Maria and Santos separately."
                            ]
                        }
                    }

                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A registration model can normalize email addresses before persistence.",
                    "An e-commerce system can standardize product codes before storing them.",
                    "A customer model can trim and normalize contact information.",
                    "A profile model can map one logical full-name input into separate first-name and last-name columns."
                ]
            },
        ]
    },
    {
        title: "3. Combined Accessor and Mutator with Attribute::make()",
        definitions: [
            "Core Definition: A combined accessor and mutator uses one Attribute definition to control both how a model attribute is read and how it is written.",
            "Technical Definition: Attribute::make() accepts named get and set closures, allowing a model attribute to have a read transformation and a write transformation within the same attribute definition.",
            "Beginner-Friendly Explanation: One method can say both 'how this value should look when I read it' and 'how this value should be prepared when I save it.'"
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Combined get and set definition.",
                            code: `<?php

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;

protected function firstName(): Attribute
{
    return Attribute::make(

        // Read-time transformation.
        get: fn (string $value) => ucfirst($value),

        // Write-time transformation.
        set: fn (string $value) => strtolower(trim($value)),
    );
}`,
                            explanations: [
                                "The method describes one logical attribute.",
                                "The get closure runs when the value is retrieved.",
                                "The set closure runs when the value is assigned.",
                                "The database can store the normalized lowercase form.",
                                "The application can receive a more presentable capitalized form."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example — Store normalized text while displaying formatted text.",
                        codeExample: {
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    protected function firstName(): Attribute
    {
        return Attribute::make(
            // Convert stored "alice" into display value "Alice".
            get: fn (string $value) => ucfirst($value),

            // Convert assigned "  ALICE  " into stored value "alice".
            set: fn (string $value) => strtolower(trim($value)),
        );
    }
}

$user = new User();

$user->first_name = '  ALICE  ';

echo "Stored model value: " . $user->getAttribute('first_name') . PHP_EOL;
echo "Accessor value: " . $user->first_name;`,
                            explanations: [
                                "Assignment first triggers the set closure.",
                                "The input is trimmed and converted to lowercase.",
                                "The model contains alice.",
                                "Reading first_name triggers the get closure.",
                                "The displayed result becomes Alice."
                            ]
                        },
                        outputExample: {
                            outputCode: `Stored model value: alice
Accessor value: Alice`,
                            explanations: [
                                "The set closure produces the canonical value alice.",
                                "The get closure produces the display value Alice.",
                                "This demonstrates different representations for storage and retrieval."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A username can be stored in a normalized form while being displayed with consistent capitalization.",
                    "A product code can be canonicalized for storage while formatted for display.",
                    "A measurement can be stored in one standard unit while the application exposes a domain-friendly representation."
                ]
            },
        ]
    },
    {
        title: "4. Accessors Using Multiple Attributes and Value Objects",
        definitions: [
            "Core Definition: Laravel accessors can construct a single logical value from multiple underlying model attributes.",
            "Technical Definition: The get closure may accept both the current attribute value and an attributes array containing the model's current attributes; the resulting value can be a value object representing a domain concept.",
            "Beginner-Friendly Explanation: Several database columns can be combined into one useful object or property when the model is read."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Accessor returning a value object from two columns.",
                            code: `<?php

// app/ValueObjects/Address.php

namespace App\\ValueObjects;

class Address
{
    public function __construct(
        public string $lineOne,
        public string $lineTwo,
    ) {}
}

// app/Models/User.php

namespace App\\Models;

use App\\ValueObjects\\Address;
use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    protected function address(): Attribute
    {
        return Attribute::make(
            get: fn (mixed $value, array $attributes) => new Address(
                $attributes['address_line_one'],
                $attributes['address_line_two'],
            ),
        );
    }
}`,

                            explanations: [
                                "Address represents a domain-level value object.",
                                "The model's address accessor reads two physical database attributes.",
                                "The get closure receives the complete attribute array.",
                                "A new Address instance is returned.",
                                "Application code can then use $user->address->lineOne and $user->address->lineTwo."
                            ]
                        },
                        {
                            description: "Value object with both get and set transformations.",
                            code: `<?php

protected function address(): Attribute
{
    return Attribute::make(

        // Build the value object from existing model attributes.
        get: fn (mixed $value, array $attributes) => new Address(
            $attributes['address_line_one'],
            $attributes['address_line_two'],
        ),

        // Convert the value object back into persisted attributes.
        set: fn (Address $value): array => [
            'address_line_one' => $value->lineOne,
            'address_line_two' => $value->lineTwo,
        ],
    );
}`,
                            explanations: [
                                "get builds the Address object.",
                                "set receives an Address object.",
                                "set returns the physical model attributes that should be updated.",
                                "This provides a bidirectional domain-value transformation."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example — Address value object.",
                        codeExample: {
                            code: `<?php

namespace App\\ValueObjects;

class Address
{
    public function __construct(
        public string $lineOne,
        public string $lineTwo,
    ) {}
}

// In User model:

protected function address(): Attribute
{
    return Attribute::make(
        get: fn (mixed $value, array $attributes) => new Address(
            $attributes['address_line_one'],
            $attributes['address_line_two'],
        ),
    );
}

// Example model usage:
$user = new \\App\\Models\\User();

$user->setRawAttributes([
    'address_line_one' => '123 Main Street',
    'address_line_two' => 'Manila',
]);

echo $user->address->lineOne . PHP_EOL;
echo $user->address->lineTwo;`,
                            explanations: [
                                "Two database-oriented attributes are represented by one logical Address object.",
                                "The accessor creates the object when the address property is read.",
                                "The caller can work with address.lineOne and address.lineTwo rather than raw attribute names."
                            ]
                        },
                        outputExample: {
                            outputCode: `123 Main Street
Manila`,
                            explanations: [
                                "lineOne comes from address_line_one.",
                                "lineTwo comes from address_line_two.",
                                "The value object preserves the relationship between the two fields."
                            ]
                        }
                    }

                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A billing address can combine several address columns into one Address value object.",
                    "Latitude and longitude columns can be represented as a Coordinate object.",
                    "Money-related columns can be represented as a Money value object.",
                    "A person's first and last names can form a dedicated Name value object."
                ]
            },
        ]
    },
    {
        title: "5. Mutating Multiple Attributes",
        definitions: [
            "Core Definition: A mutator can transform one logical input into multiple underlying model attributes.",
            "Technical Definition: The Attribute set closure may return an associative array where each key represents a model attribute that should receive a resulting value.",
            "Beginner-Friendly Explanation: One value assigned by your program can be split into several database fields automatically."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "General multiple-attribute mutator.",
                            code: `protected function fullName(): Attribute
{
    return Attribute::make(
        set: function (string $value): array {

            $parts = preg_split('/\\s+/', trim($value), 2);

            return [
                'first_name' => $parts[0] ?? '',
                'last_name'  => $parts[1] ?? '',
            ];
        },
    );
}`,
                            explanations: [
                                "fullName() represents a logical attribute.",
                                "The incoming string is normalized.",
                                "The input is divided into at most two parts.",
                                "The first part maps to first_name.",
                                "The second part maps to last_name.",
                                "The array return value tells Eloquent which model attributes to update."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example — Split a full name.",
                        codeExample: {
                            code: `<?php

$user = new \\App\\Models\\User();

// The fullName mutator converts this into multiple attributes.
$user->full_name = 'Juan Dela Cruz';

echo $user->first_name . PHP_EOL;
echo $user->last_name;`,
                            explanations: [
                                "The application supplies one full-name value.",
                                "The set closure splits only once.",
                                "first_name receives Juan.",
                                "last_name receives Dela Cruz.",
                                "This demonstrates why the set closure can return multiple attributes."
                            ]
                        },
                        outputExample: {
                            outputCode: `Juan
Dela Cruz`,
                            explanations: [
                                "The first token becomes the first name.",
                                "All remaining text becomes the last name."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A shipping address object can update multiple address columns.",
                    "A name value object can update first_name and last_name columns.",
                    "A coordinate value object can update latitude and longitude columns.",
                    "A money value object can update amount and currency columns."
                ]
            },
        ]
    },
    {
        title: "6. Accessor Caching",
        definitions: [
            "Core Definition: Accessor caching allows Laravel to retain values returned by accessors and reuse them on subsequent accesses.",
            "Technical Definition: Laravel automatically retains objects returned from accessors and can synchronize modifications back to the model before saving; primitive values can explicitly use shouldCache(), while object caching can be disabled with withoutObjectCaching().",
            "Beginner-Friendly Explanation: Laravel can remember an accessor result so it does not need to build the same value again every time the property is accessed."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Cache an expensive primitive accessor.",
                            code: `protected function expensiveValue(): Attribute
{
    return Attribute::make(
        get: fn (string $value) => expensiveTransformation($value),
    )->shouldCache();
}`,
                            explanations: [
                                "The accessor computes a primitive result.",
                                "The transformation is assumed to be expensive.",
                                "shouldCache() tells Laravel to cache the primitive accessor result."
                            ]
                        },
                        {
                            description: "Disable object caching.",
                            code: `protected function address(): Attribute
{
    return Attribute::make(
        get: fn (mixed $value, array $attributes)
            => new Address(
                $attributes['address_line_one'],
                $attributes['address_line_two'],
            ),
    )->withoutObjectCaching();
}`,
                            explanations: [
                                "The accessor returns an Address object.",
                                "Laravel normally retains object values from accessors.",
                                "withoutObjectCaching() disables that behavior for this attribute."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example — Cache a primitive calculation.",
                        codeExample: {
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

class Product extends Model
{
    protected function normalizedCode(): Attribute
    {
        return Attribute::make(
            get: fn (string $value) => strtoupper(trim($value)),
        )->shouldCache();
    }
}`,
                            explanations: [
                                "The accessor normalizes a string.",
                                "shouldCache() requests caching of the primitive result.",
                                "This is useful when the transformation is expensive relative to repeated model reads.",
                                "Caching should only be used when repeated access is expected and the cached lifecycle is acceptable."
                            ]
                        },
                        outputExample: {
                            outputCode: `ABC-100`,
                            explanations: [
                                "An underlying value such as ' abc-100 ' is trimmed and uppercased.",
                                "The resulting cached primitive value is ABC-100."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A computationally expensive formatting operation may benefit from primitive accessor caching.",
                    "A value object representing an address can be retained so repeated property reads use the same object instance."
                ]
            },
        ]
    },
    {
        title: "7. Accessors and Mutators vs Attribute Casting",
        definitions: [
            "Core Definition: Attribute casting converts model attributes to and from supported common data types, while accessors and mutators provide custom application-specific transformations.",
            "Technical Definition: Laravel's casts configuration defines standard conversions such as boolean, integer, decimal, date, datetime, array, encrypted values, and other supported cast types; Attribute accessors/mutators are better suited to custom transformation behavior.",
            "Beginner-Friendly Explanation: Use a cast when you only need a normal type conversion; use an accessor or mutator when you need custom behavior."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Standard casting.",
                            code: `protected function casts(): array
{
    return [
        'is_admin' => 'boolean',
        'price'    => 'decimal:2',
        'options'  => 'array',
    ];
}`,
                            explanations: [
                                "casts() returns the model's cast definitions.",
                                "is_admin is converted to a boolean.",
                                "price is represented as a decimal with two decimal places.",
                                "options is converted between a JSON representation and a PHP array."
                            ]
                        },
                        {
                            description: "Custom transformation using Attribute.",
                            code: `protected function displayName(): Attribute
{
    return Attribute::make(
        get: fn (string $value) => ucwords($value),
    );
}`,
                            explanations: [
                                "displayName() defines custom logic rather than a standard scalar cast.",
                                "ucwords() applies application-specific formatting.",
                                "An Attribute is therefore more appropriate than a simple cast."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example — Boolean data should normally use casting.",
                        codeExample: {
                            code: `<?php

class User extends Model
{
    protected function casts(): array
    {
        return [
            'is_admin' => 'boolean',
        ];
    }
}

// Laravel returns is_admin as a boolean.
$user = User::find(1);

var_dump($user->is_admin);`,
                            explanations: [
                                "The database may store is_admin as 0 or 1.",
                                "The cast converts the attribute into a PHP boolean.",
                                "No custom accessor is required merely for this standard conversion."
                            ]
                        },
                        outputExample: {
                            outputCode: `bool(true)`,
                            explanations: [
                                "If the persisted value represents true, Eloquent exposes the value as a PHP boolean."
                            ]
                        }
                    }
                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "Use casts for boolean flags such as is_active.",
                    "Use casts for JSON columns that should appear as arrays.",
                    "Use accessors for a human-readable status label.",
                    "Use mutators for custom normalization rules such as canonicalizing domain-specific codes."
                ]
            },
        ]
    },
    {
        title: "8. Serialization, Appending, and Computed Accessors",
        definitions: [
            "Core Definition: Serialization converts Eloquent models into arrays or JSON, and computed accessors can be explicitly appended to those representations.",
            "Technical Definition: Laravel allows accessor-derived values to be included in model array/JSON output through the model's Appends attribute or runtime append, mergeAppends, and setAppends operations.",
            "Beginner-Friendly Explanation: A computed property can exist on your model without automatically appearing in API JSON; you must explicitly include it when needed."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Always append a computed accessor.",
                            code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Attributes\\Appends;
use Illuminate\\Database\\Eloquent\\Casts\\Attribute;
use Illuminate\\Database\\Eloquent\\Model;

#[Appends(['is_admin'])]
class User extends Model
{
    protected function isAdmin(): Attribute
    {
        return Attribute::make(
            get: fn () => 'yes',
        );
    }
}`,

                            explanations: [
                                "Appends is an attribute class provided by Laravel.",
                                "isAdmin() defines the computed accessor.",
                                "The serialized name is is_admin.",
                                "The Appends attribute causes is_admin to be included in array and JSON output."
                            ]
                        },

                        {
                            description: "Append an accessor for a single model instance.",

                            code: `return $user
    ->append('is_admin')
    ->toArray();`,

                            explanations: [
                                "append() adds the computed accessor for this model instance.",
                                "toArray() then serializes the model.",
                                "This avoids making the accessor globally appended for every serialization."
                            ]
                        }
                    ],
                }
            },
            {
                header: "Examples",

                examples: [

                    {
                        description: "Example — Runtime append.",

                        codeExample: {

                            code: `<?php

$user = User::find(1);

// Add the computed is_admin property to this serialized instance.
$result = $user
    ->append('is_admin')
    ->toArray();

print_r($result);`,

                            explanations: [
                                "The model contains a computed is_admin accessor.",
                                "append() explicitly includes the accessor in serialization.",
                                "toArray() produces the final array representation."
                            ]
                        },

                        outputExample: {

                            outputCode: `Array
(
    [id] => 1
    [name] => Maria
    [is_admin] => yes
)`,

                            explanations: [
                                "The ordinary persisted attributes remain in the array.",
                                "The explicitly appended computed property is added as is_admin."
                            ]
                        }
                    }

                ]
            },

            {
                header: "Real-World Cases",

                definitions: [
                    "An API can append a computed account status to a user response.",
                    "An e-commerce API can expose an accessor such as formatted_price.",
                    "A frontend response can include a computed display_name without requiring a database column."
                ]
            },
        ]
    },
    {
        title: "9. Legacy Accessor and Mutator Syntax — Version Awareness",
        definitions: [
            "Core Definition: Earlier Laravel versions documented accessors and mutators using getFooAttribute() and setFooAttribute() methods.",
            "Technical Definition: The historical Eloquent API used naming conventions such as getFirstNameAttribute() and setFirstNameAttribute(), while current Laravel 13 documentation presents the Attribute class API as the standard accessor/mutator definition mechanism.",
            "Beginner-Friendly Explanation: Older Laravel tutorials may show getXAttribute() and setXAttribute(); current Laravel learning material should primarily use Attribute::make()."
        ],
        sublists: [
            {
                header: "Syntax",
                syntax: {
                    codeExamples: [
                        {
                            description: "Historical accessor syntax.",
                            code: `// Historical Laravel-style syntax
public function getFirstNameAttribute($value)
{
    return ucfirst($value);
}`,
                            explanations: [
                                "The method name identifies the first_name attribute.",
                                "The method receives the stored value.",
                                "The method directly returns the transformed value.",
                                "This syntax is documented in older Laravel versions."
                            ]
                        },
                        {
                            description: "Current Attribute-based equivalent.",
                            code: `protected function firstName(): Attribute
{
    return Attribute::make(
        get: fn (string $value) => ucfirst($value),
    );
}`,
                            explanations: [
                                "The method uses camelCase.",
                                "The method returns an Attribute object.",
                                "The transformation is moved into the get closure.",
                                "This is the current Laravel documentation style."
                            ]
                        }
                    ]
                }
            },
            {
                header: "Examples",
                examples: [
                    {
                        description: "Example — Historical versus modern implementation.",
                        codeExample: {
                            code: `// Historical:

public function getFirstNameAttribute($value)
{
    return ucfirst($value);
}

// Current style:

protected function firstName(): Attribute
{
    return Attribute::make(
        get: fn (string $value) => ucfirst($value),
    );
}`,

                            explanations: [
                                "Both examples express the same conceptual read-time transformation.",
                                "The first uses the historical method naming convention.",
                                "The second uses the modern Attribute-based API.",
                                "The modern style is the preferred form for current Laravel documentation and new Laravel 13 development."
                            ]
                        },
                        outputExample: {
                            outputCode: `Stored value: john\nDisplayed value: John`,
                            explanations: [
                                "Regardless of the syntax style used, the conceptual accessor transformation changes john into John when read."
                            ]
                        }
                    }

                ]
            },
            {
                header: "Real-World Cases",
                definitions: [
                    "A Laravel 8 application may contain getFirstNameAttribute() methods that need to be understood during maintenance.",
                    "A Laravel 13 project should normally use the Attribute class API for new accessors and mutators.",
                    "A framework upgrade may require testing model transformations carefully because attribute behavior affects application data."
                ]
            },
        ]
    },]}
];