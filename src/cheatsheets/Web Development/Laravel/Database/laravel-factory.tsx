import { type Components } from "../../../../components/Documentation"

export const LaravelFactory: Components[] = [
    {
        title: 'What is Laravel Database Factories?', definitions: [
            '**Laravel Database Factories** are classes used to generate sample or fake data for Eloquent models. They allow developers to create multiple database records without manually entering every value.',
            <><ul>Factories are commonly used for:
                <li>Database testing: Creating sample records to test application functionality.</li>
                <li>Database seeding: Populating database tables with sample data.</li>
                <li>Generating fake data: Producing realistic names, email addresses, dates, and other information.</li>
                <li>Testing relationships: Creating related records between database tables.</li>
                <li>Bulk record creation: Generating multiple records efficiently.</li>
            </ul></>,
            'Laravel uses the `Illuminate\\Database\\Eloquent\\Factories\\Factory` class as the foundation for model factories.',
            '**Example:** Instead of manually inserting 100 users into a database, you can use a User Factory to generate 100 sample user records automatically.'
        ]
    }, {
        title: 'Location and Structure of Database Factories', example: {
            syntax: {
                description: 'Laravel stores model factory classes in',
                codeSyntax: `database/\n    factories/\n        UserFactory.php`,
                explanation: 'A factory is usually associated with an Eloquent model.'
            }
        }, table: {
            th: ['Factory', 'Associated model', 'Database table'], td: [
                ['UserFactory', 'User', 'users'],
                ['PostFactory', 'Post', 'posts'],
                ['ProductFactory', 'Product', 'products'],
                ['CategoryFactory', 'Category', 'categories']
            ], explanation: 'The factory defines the default attributes that Laravel uses when generating model instances.'
        }
    }, {
        title: 'Creating a Database Factory', definition: 'Creating a database factory means generating a factory class that defines the default data for an Eloquent model.', 
        examples: [{
            syntax: {codeSyntax: `php artisan make:factory FactoryName`},
            codeExample: {code: `php artisan make:factory UserFactory`},
            outputExample: {outputCode: `Factory [database/factories/UserFactory.php]\ncreated successfully.`},
            explanations: [
                '`php artisan` executes a Laravel command.',
                '`make:factory` tells Laravel to generate a factory.',
                '`UserFactory` specifies the name of the factory class.',
                'Laravel creates the file inside `database/factories`.'
            ]
        }, {
            description: 'You can also generate a factory associated with a model', 
            codeExample: {code: `php artisan make:factory UserFactory --model=User`},
            explanation: 'This associates the factory with the `User` model.'
        }]
    }, {
        title: 'Basic Structure of a Database Factory', 
        definition: 'A factory class contains a `definition()` method that returns an array of default attributes used to generate model data.', example: {
            codeExample: {code: `<?php

namespace Database\\Factories;

use Illuminate\\Database\\Eloquent\\Factories\\Factory;

class UserFactory extends Factory
{
    public function definition(): array
    {
        return [
            'column_name' => fake()->value(),
        ];
    }
}`, explanations: [
                '**`namespace Database\Factories`** - Identifies the namespace where factory classes are stored.',
                '**`use Factory`** - Imports Laravel\'s base Factory class.',
                '**`class UserFactory`** - Declares the factory class.',
                '**`extends Factory`** - Inherits functionality from Laravel\'s Factory class.',
                '**`definition()`** - Defines the default attributes for generated records.',
                '**`array`** - Specifies that the method returns an array.',
                '**`return`** - Returns the generated attribute values.',
                '**`fake()`** - Provides access to Faker for generating sample data.'
            ]},
        }
    }, {
        title: 'Using Faker to Generate Fake Data', definitions: [
            'Faker is a data-generation library used by Laravel factories to create realistic sample information.',
            'Laravel provides the `fake()` helper to generate different types of fake data.'
        ], table: {
            th: ['Faker method', 'Description', 'Example output'], td: [
                ['fake()->name()', 'Generates a full name.', 'John Smith'],
                ['fake()->firstName()', 'Generates a first name.', 'John'],
                ['fake()->lastName()', 'Generates a last name.', 'Smith'],
                ['fake()->email()', 'Generates an email address.', 'john@example.com'],
                ['fake()->phoneNumber()', 'Generates a phone number.', 'Format varies'],
                ['fake()->address()', 'Generates an address.', '123 Main Street'],
                ['fake()->city()', 'Generates a city.', 'New York'],
                ['fake()->sentence()', 'Generates a sentence.', 'The quick brown fox jumps.'],
                ['fake()->paragraph()', 'Generates a paragraph.', 'A randomly generated paragraph.'],
                ['fake()->numberBetween(1, 100)', 'Generates a number within a range.', '45'],
                ['fake()->date()', 'Generates a date.', '2026-05-12'],
                ['fake()->boolean()', 'Generates a Boolean value.', 'true'],
                ['fake()->randomElement([...])', 'Selects a random array element.', 'Active']
            ], explanation: 'Note: Faker results are randomly generated. The outputs above are illustrative, not guaranteed values.'
        }, lists: [{
            example: {
                codeExample: {code: `public function definition(): array
{
    return [
        'name' => fake()->name(),
        'email' => fake()->email(),
        'age' => fake()->numberBetween(18, 60),
    ];
}`},
                outputExample: {outputCode: `[\n    'name' => 'John Smith',\n    'email' => 'john@example.com',\n    'age' => 25,\n]`},
                explanations: [
                    '`name` receives a randomly generated full name.',
                    '`email` receives a randomly generated email address.',
                    '`age` receives a random integer between 18 and 60.',
                    'The returned array represents the attributes that Laravel will use when creating a User model.'
                ]
            }
        }]
    }, {
        title: 'Complete UserFactory Example', definition: '**Scenario:** Generate sample user information containing a name, email, password, and email verification date.', example: {
            codeExample: {description: 'File: `database/factories/UserFactory.php`', code: `<?php

namespace Database\\Factories;

use Illuminate\\Database\\Eloquent\\Factories\\Factory;
use Illuminate\\Support\\Facades\\Hash;
use Illuminate\\Support\\Str;

class UserFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => fake()->name(),
            'email' => fake()->unique()->safeEmail(),
            'email_verified_at' => now(),
            'password' => Hash::make('password'),
            'remember_token' => Str::random(10),
        ];
    }
}`,         explanations: [
    '**`fake()->unique()`** - Generates a value that is unique within the Faker generator\'s unique-value tracking.',
    '**`safeEmail()`** - Generates a safe example email address.',
    '**`now()`** - Retrieves the current date and time using Laravel.',
    '**`Hash::make()`** - Hashes a password before storing it.',
    '**`Str::random(10)`** - Generates a random string of 10 characters.'
]},
            outputExample: {outputCode: `[
    'name' => 'John Smith',
    'email' => 'john@example.org',
    'email_verified_at' => '2026-12-13 19:00:00',
    'password' => '$2y$12$hashed_password_example',
    'remember_token' => 'aB12cD34eF',
]`},
            explanations: [
                'The factory generates a different set of sample attributes whenever it creates a new user. The password is hashed rather than stored as plain text.',
                'The actual output depends on Faker, the current date and time, and Laravel\'s hashing configuration.'
            ]
        }
    }, {
        title: 'Connecting a Factory to an Eloquent Model', 
        definition: 'A factory is connected to an Eloquent model through Laravel\'s `HasFactory` trait. This trait provides the `factory()` method used to generate model instances.', example: {
            syntax: {codeSyntax: `use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;\n
class ModelName extends Model\n{\n    use HasFactory;\n}`},
            codeExample: {description: 'File: `app/Models/User.php`', code: `<?php\n
namespace App\\Models;\n
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

class User extends Model
{
    use HasFactory;
}`},
            explanations: [
                '`HasFactory` imports the factory functionality.',
                '`use HasFactory;` enables the model to access its factory.',
                '`User::factory()` creates a factory instance associated with the User model.',
                'Laravel\'s default User model may already include this trait.'
            ]
        }
    }, {
        title: 'Creating Model Instances Using Factories', definition: 'Laravel provides several methods for generating model instances.', lists: [
            {
                title: 'A. `make()` – Generate Without Saving to the Database', definition: 'Creates an Eloquent model instance using factory-generated attributes without inserting it into the database.', example: {
                    syntax: {codeSyntax: `ModelName::factory()->make();`},
                    codeExample: {code: `$user = User::factory()->make();\n\ndd($user);`},
                    outputExample: {outputCode: `App\\Models\\User {\n    name: "John Smith"\n    email: "john@example.org"\n}`},
                    explanations: [
                        '`User::factory()` accesses the User factory.',
                        '`make()` generates a User model instance.',
                        '`dd()` displays the model and stops execution.',
                        '**Important:** The generated model is not saved in the database.'
                    ]
                }
            }, {
                title: 'B. `create()` – Generate and Save to the Database', definition: 'Generates an Eloquent model instance and saves it to the database', example: {
                    syntax: {codeSyntax: `ModelName::factory()->create();`},
                    codeExample: {code: `$user = User::factory()->create();\n\ndd($user);`},
                    outputExample: {outputCode: `App\\Models\\User {
    id: 1
    name: "John Smith"
    email: "john@example.org"
    created_at: "2026-12-13 19:00:00"
    updated_at: "2026-12-13 19:00:00"
}`},
                    explanations: [
                        '`create()` generates the model using factory attributes.',
                        'Laravel saves the generated model in the corresponding database table.',
                        'The `id` is assigned by the database.',
                        '`created_at` and `updated_at` are automatically populated when timestamps are enabled.'
                    ]
                }
            }, {
                title: 'Difference Between `make()` and `create()`', table: {
                    th: ['Method', 'Generates model', 'Saves to database'], td: [
                        ['make()', 'Yes', 'No'],
                        ['create()', 'Yes', 'Yes']
                    ]
                }
            }
        ]
    }, {
        title: 'Generating Multiple Records Using `count()`', definition: 'The `count()` method specifies how many model instances a factory should generate.', example: {
            syntax: {codeSyntax: `ModelName::factory()->count(number)->create();`},
            codeExample: {code: `$users = User::factory()\n    ->count(5)\n    ->create();\n\ndd($users);`},
            outputExamples: [{outputCode: `Illuminate\\Database\\Eloquent\\Collection {
    #items: array:5 [
        0 => App\\Models\\User { id: 1, name: "John Smith" }
        1 => App\\Models\\User { id: 2, name: "Mary Johnson" }
        2 => App\\Models\\User { id: 3, name: "David Brown" }
        3 => App\\Models\\User { id: 4, name: "Anna Wilson" }
        4 => App\\Models\\User { id: 5, name: "Michael Davis" }
    ]
}`,             explanations: [
                    '`count(5)` specifies five records.',
                    '`create()` generates and saves those records.',
                    '`$users` stores the resulting Eloquent collection.',
                    'Each generated user receives its own database record.'
                ] 
            }, {
                description: 'Expected database result', outputCode: `5 records created\n
| ID | Name          |
| -- | ------------- |
| 1  | John Smith    |
| 2  | Mary Johnson  |
| 3  | David Brown   |
| 4  | Anna Wilson   |
| 5  | Michael Davis |\n
*Names and IDs are illustrative.*`
            }],
        }
    }, {
        title: 'Overriding Factory Attributes', definition: 'Overriding attributes means replacing the factory\'s default generated values with specific values supplied by the developer.', 
        examples: [{
            syntax: {codeSyntax: `ModelName::factory()->create([\n    'column_name' => 'custom_value',\n]);`},
            codeExample: {code: `$user = User::factory()->create([\n    'name' => 'Juan Dela Cruz',\n    'email' => 'juan@example.com',\n]);\n\ndd($user);`},
            outputExample: {outputCode: `App\\Models\\User {\n    id: 1\n    name: "Juan Dela Cruz"\n    email: "juan@example.com"\n}`},
            explanations: [
                '`name` is replaced with `Juan Dela Cruz`.',
                '`email` is replaced with `juan@example.com`.',
                'Other attributes retain their default factory-generated values.'
            ]
        }, {
            description: 'You can also override attributes when using `make()`', codeExample: {code: `$user = User::factory()->make([
    'name' => 'Juan Dela Cruz',
]);`}, explanation: 'The model is generated but not saved to the database.'
        }]
    }, {
        title: 'Factory States', definitions: [
            'Factory States are methods that allow developers to define alternative sets of attributes for a model.',
            'They are useful when a model has different conditions or statuses.',
            'For example, a user may have an active or suspended account.'
        ], examples: [{
            syntax: {codeSyntax: `public function stateName(): Factory
{
    return $this->state(function (array $attributes) {
        return [
            'column_name' => 'value',
        ];
    });
}`},
            codeExamples: [
                {description: 'File: `database/factories/UserFactory.php`', code: `public function suspended(): Factory
{
    return $this->state(function (array $attributes) {
        return [
            'account_status' => 'suspended',
        ];
    });
}`},
                {description: 'Using the state', code: `$user = User::factory()\n    ->suspended()\n    ->create();`}
            ],
            outputExample: {outputCode: `App\\Models\\User {
    id: 1
    name: "John Smith"
    account_status: "suspended"
}`},
            explanations: [
                '`suspended()` defines a custom factory state.',
                '`$this->state()` modifies the default factory attributes.',
                '`account_status` is assigned the value `suspended`.',
                '`create()` saves the resulting user in the database.'
            ]
        }, {
            description: 'You can define other states, such as', codeExample: {
                code: `public function active(): Factory\n{\n    return $this->state([\n        'account_status' => 'active',\n    ]);\n}`
            }
        }, {
            description: 'Using multiple factory states', codeExample: {
                code: `$users = User::factory()\n    ->count(5)\n    ->active()\n    ->create();`
            }, explanation: 'This creates five users with an active account status.'
        }]
    }, {
        title: 'Factory Sequences', definitions: [
            'A Sequence allows factory-generated records to receive different attribute values in a repeating order.',
            'It is useful when generating records with alternating values.'
        ], example: {
            syntax: {codeSyntax: `use Illuminate\\Database\\Eloquent\\Factories\\Sequence;\n
ModelName::factory()
    ->count(number)
    ->sequence(
        ['column_name' => 'value1'],
        ['column_name' => 'value2'],
    )
    ->create();`},
            codeExample: {code: `$users = User::factory()
    ->count(4)
    ->sequence(
        ['account_status' => 'active'],
        ['account_status' => 'pending'],
    )
    ->create();`},
            outputExample: {outputCode: `| ID | Account status |
| -- | -------------- |
| 1  | active         |
| 2  | pending        |
| 3  | active         |
| 4  | pending        |`},
            explanations: [
                '`count(4)` generates four users.',
                '`sequence()` defines two alternating attribute sets.',
                'The first record receives `active`.',
                'The second record receives `pending`.',
                'The sequence repeats for the remaining records.'
            ]
        }
    }, {
        title: 'Factory Relationships', definitions: [
            'Factory Relationships allow developers to generate related model records automatically based on Eloquent relationships.',
            <><ul>For example:
                <li>One user can have many posts.</li>
                <li>One post belongs to one user.</li>
                <li>A user can have many roles through a many-to-many relationship.</li>
            </ul></>
        ], lists: [
            {
                title: 'A. `has()` – Create Related Models', definition: 'The `has()` method creates related records for the parent model.', example: {
                    syntax: {codeSyntax: `ParentModel::factory()\n    ->has(RelatedModel::factory()->count(number))\n    ->create();`},
                    codeExample: {description: 'Suppose one user can have multiple posts.', code: `$user = User::factory()\n    ->has(Post::factory()->count(3))\n    ->create();`},
                    outputExample: {outputCode: `Users table:

| ID | Name       |
| -- | ---------- |
| 1  | John Smith |

Posts table:

| ID | User ID | Title       |
| -- | ------- | ----------- |
| 1  | 1       | First Post  |
| 2  | 1       | Second Post |
| 3  | 1       | Third Post  |`},
                    explanations: [
                        '`User::factory()` generates the parent user.',
                        '`has()` specifies the related records.',
                        '`Post::factory()->count(3)` generates three posts.',
                        'Laravel associates those posts with the created user.'
                    ]
                }
            }, {
                title: 'B. `for()` – Associate a Model With Its Parent', definition: 'The `for()` method creates a relationship between a generated model and an existing or factory-generated parent model.', example: {
                    syntax: {codeSyntax: `RelatedModel::factory()\n    ->count(number)\n    ->for($parentModel)\n    ->create();`},
                    codeExample: {code: `$user = User::factory()->create();\n\n$posts = Post::factory()\n    ->count(3)\n    ->for($user)\n    ->create();`},
                    outputExample: {outputCode: `User ID: 1\n\nPosts:\nPost ID: 1 | User ID: 1\nPost ID: 2 | User ID: 1\nPost ID: 3 | User ID: 1`},
                    explanations: [
                        'A user is created first.',
                        'Three posts are generated.',
                        '`for($user)` associates the posts with that user.',
                        'The `user_id` foreign key connects each post to the parent user.'
                    ]
                }
            }, {
                title: 'C. Magic Relationship Methods', definition: 'Laravel provides convenient relationship methods that automatically identify the relationship name using naming conventions.', 
                examples: [{
                    syntax: {codeSyntax: `ParentModel::factory()\n    ->hasRelatedModels(number)\n    ->create();`},
                    codeExample: {code: `$user = User::factory()\n    ->hasPosts(3)\n    ->create();`},
                    outputExample: {outputCode: `1 user created\n3 related posts created`}
                }, {
                    description: '`hasPosts(3)` is a convenient alternative to', 
                    codeExample: {code: `->has(Post::factory()->count(3))`},
                    explanation: 'Both create three posts associated with the user.'
                }]
            }, 
        ]
    }, {
        title: 'Defining Relationships Inside a Factory', definitions: [
            'A factory can automatically generate a related model when generating another model.',
            'For example, creating a post can automatically create its associated user.'
        ], example: {
            syntax: {codeSyntax: `return [\n    'foreign_key' => RelatedModel::factory(),\n];`},
            codeExamples: [{description: 'File: `database/factories/PostFactory.php`', code: `use App\\Models\\User;\n
public function definition(): array\n{\n    return [\n        'user_id' => User::factory(),\n        'title' => fake()->sentence(),\n        'content' => fake()->paragraph(),\n    ];\n}`
            }, {
                description: 'Using the factory', code: `$post = Post::factory()->create();`
            }],
            outputExample: {outputCode: `Users table:

| ID | Name       |
| -- | ---------- |
| 1  | John Smith |

Posts table:

| ID | User ID | Title                        |
| -- | ------- | ---------------------------- |
| 1  | 1       | Learning Laravel Development |`},
            explanations: [
                '`User::factory()` automatically generates a related user.',
                '`user_id` receives the generated user\'s ID.',
                '`fake()->sentence()` generates a sample post title.',
                '`fake()->paragraph()` generates sample post content.',
                '`create()` saves the post and its associated user.',
                'This is useful for automatically satisfying foreign key relationships.'
            ]
        }
    }, {
        title: 'Factory Callbacks', definitions: [
            'Factory Callbacks are functions executed at specific stages of the factory creation process.',
            'Laravel provides callbacks that allow developers to perform additional operations when creating model instances.',
            <><ul>Common Factory Callbacks
                <li><code>afterMaking</code> - Executes after a model is generated but before it is saved.</li>
                <li><code>afterCreating</code> - Executes after a model has been saved.</li>
            </ul></>
        ], example: {
            codeExamples: [
                {code: `public function configure(): static
{
    return $this->afterCreating(function (User $user) {
        $user->posts()->create([
            'title' => 'Welcome Post',
        ]);
    });
}`},
                {description: 'Using the factory', code: `$user = User::factory()->create();`},
            ],
            outputExample: {outputCode: `Users table:

| ID | Name       |
| -- | ---------- |
| 1  | John Smith |

Posts table:

| ID | User ID | Title        |
| -- | ------- | ------------ |
| 1  | 1       | Welcome Post |`},
            explanations: [
                '`configure()` configures the factory.',
                '`afterCreating()` runs after the user has been saved.',
                '`$user` represents the newly created user.',
                '`posts()->create()` creates a related post.',
                'This is useful when additional records must be generated after the parent model is created.'
            ]
        }
    }, {
        title: 'Database Seeding Using Factories', definitions: [
            'Database Seeding is the process of inserting sample or initial data into database tables using Laravel Seeder classes.',
            <><ul>Factories and seeders are commonly used together:
                <li>Factories define what the generated data looks like.</li>
                <li>Seeders determine when and how much data is inserted.</li>
            </ul></>
        ], lists: [
            {
                header: 'Step 1: Create a Seeder', example: {
                    codeExample: {code: `php artisan make:seeder UserSeeder`},
                    outputExample: {outputCode: `Seeder [database/seeders/UserSeeder.php]\ncreated successfully.`},
                }
            }, {
                header: 'Step 2: Define the Seeder', example: {
                    codeExample: {description: 'File: `database/seeders/UserSeeder.php`', code: `<?php\n
namespace Database\\Seeders;\n\nuse App\\Models\\User;\nuse Illuminate\\Database\\Seeder;\n
class UserSeeder extends Seeder\n{\n    public function run(): void\n    {\n        User::factory()->count(10)->create();\n    }\n}`},
                    explanations: [
                        '`UserSeeder` is the seeder class.',
                        '`run()` contains the database seeding instructions.',
                        '`User::factory()` accesses the User factory.',
                        '`count(10)` specifies ten user records.',
                        '`create()` generates and saves the records.'
                    ],
                }
            }, {
                header: 'Step 3: Register the Seeder', example: {
                    codeExample: {
                        description: 'File: `database/seeders/DatabaseSeeder.php`', 
                        code: `public function run(): void\n{\n    $this->call([\n        UserSeeder::class,\n    ]);\n}`},
                    explanation: 'The `call()` method executes the specified seeder class when the main database seeder runs.',
                }
            }, {
                header: 'Step 4: Execute the Seeder', example: {
                    codeExample: {code: `php artisan db:seed`},
                    outputExample: {outputCode: `INFO  Seeding database.\n\nDatabase seeding completed.`},
                }
            }, {
                header: 'Step 5: Expected Database Output', example: {
                    outputExample: {outputCode: `10 sample users generated

| ID  | Name          | Email                 |
| --- | ------------- | --------------------- |
| 1   | John Smith    | john1\@example.com    |
| 2   | Mary Johnson  | mary2\@example.com    |
| 3   | David Brown   | david3\@example.com   |
| 4   | Anna Wilson   | anna4\@example.com    |
| 5   | Michael Davis | michael5\@example.com |
| ... | ...           | ...                   |
| 10  | Sample User   | user10\@example.com   |

*Illustrative data only. Actual Faker-generated values will differ.*`},
                    explanation: 'Laravel executes the `UserSeeder`, which uses `UserFactory` to generate ten users and save them in the `users` table.'
                }
            }, 
        ]
    }, {
        title: 'Laravel Database Factories Syntax Summary', 
        definition: 'This is a quick-reference table of the most important factory commands and methods.', 
        table: {
            th: ['Method / Command', 'Syntax', 'Purpose'], td: [
                ['Create factory', 'php artisan make:factory UserFactory', 'Generate factory class'],
                ['Factory for model', 'User::factory()', 'Access User factory'],
                ['definition()', 'public function definition(): array', 'Define default attributes'],
                ['fake()', 'fake()->name()', 'Generate fake data'],
                ['make()', 'User::factory()->make()', 'Generate without saving'],
                ['create()', 'User::factory()->create()', 'Generate and save'],
                ['count()', 'User::factory()->count(5)', 'Generate multiple records'],
                ['Override', "create(['name' => 'John'])", 'Replace default values'],
                ['state()', '$this->state([...])', 'Define attribute changes'],
                ['sequence()', '->sequence([...], [...])', 'Alternate attribute values'],
                ['has()', '->has(Post::factory())', 'Create related models'],
                ['for()', '->for($user)', 'Associate a parent model'],
                ['hasPosts()', '->hasPosts(3)', 'Create related posts'],
                ['afterMaking()', '->afterMaking(fn ($model) => ...)', 'Execute after model generation'],
                ['afterCreating()', '->afterCreating(fn ($model) => ...)', 'Execute after saving'],
                ['Create seeder', 'php artisan make:seeder UserSeeder', 'Generate seeder'],
                ['Run seeders', 'php artisan db:seed', 'Populate database']
            ]
        }
    }, {
        title: 'Differences Between Important Factory Methods', table: {
            th: ['Method', 'Main function', 'Saves records?'], td: [
                ['make()', 'Generates model instances', 'No'],
                ['create()', 'Generates model instances', 'Yes'],
                ['count()', 'Sets the number of instances', 'Depends on subsequent method'],
                ['state()', 'Modifies default attributes', 'Depends on subsequent method'],
                ['sequence()', 'Alternates attributes', 'Depends on subsequent method'],
                ['has()', 'Creates related models', 'When used with create()'],
                ['for()', 'Associates models with a parent', 'When used with create()']
            ]
        }
    }, {
        title: 'Complete Laravel Database Factory Example', definition: '**Scenario:** Create a simple application that generates users and their associated posts.', lists: [
            {
                header: 'Step 1. Create the factories', example: {
                    codeExample: { 
                        code: `php artisan make:factory UserFactory\n\nphp artisan make:factory PostFactory`
                    },
                }
            }, {
                header: 'Step 2. Define UserFactory', example: {
                    codeExample: {
                        description: 'File: `database/factories/UserFactory.php`', 
                        code: `public function definition(): array
{
    return [
        'name' => fake()->name(),
        'email' => fake()->unique()->safeEmail(),
        'password' => bcrypt('password'),
    ];
}`
                    },
                }
            }, {
                header: 'Step 3. Define PostFactory', example: {
                    codeExample: {
                        description: 'File: `database/factories/PostFactory.php`', 
                        code: `use App\\Models\\User;\n
public function definition(): array\n{\n    return [\n        'user_id' => User::factory(),\n        'title' => fake()->sentence(),\n        'content' => fake()->paragraph(),\n    ];\n}`
                    },
                }
            }, {
                header: 'Step 4. Define the model relationships', example: {
                    codeExamples: [
                        {description: 'User.php', code: `public function posts()\n{\n    return $this->hasMany(Post::class);\n}`}, 
                        {description: 'Post.php', code: `public function user()\n{\n    return $this->belongsTo(User::class);\n}`}
                    ], explanation: 'Both models should use the `HasFactory` trait.'
                }
            }, {
                header: 'Step 5. Generate records using Tinker', example: {
                    codeExamples: [
                        {isDark: true, description: 'Run', code: `php artisan tinker`}, 
                        {description: 'Execute',  code: `$user = User::factory()\n    ->hasPosts(3)\n    ->create();`}
                    ], outputExample: {outputCode: `App\\Models\\User {\n    id: 1\n    name: "John Smith"\n    email: "john@example.org"\n}`}
                }
            }, {
                header: 'Step 6. Retrieve the generated posts', example: {
                    codeExample: {code: `$user->posts;`},
                    outputExamples: [{outputCode: `Illuminate\\Database\\Eloquent\\Collection {
    #items: array:3 [
        0 => Post {\n            id: 1\n            user_id: 1\n            title: "Learning Laravel"\n        }\n
        1 => Post {\n            id: 2\n            user_id: 1\n            title: "Understanding PHP"\n        }\n
        2 => Post {\n            id: 3\n            user_id: 1\n            title: "Database Fundamentals"\n        }\n
    ]
}`,  
                        explanations: [
                            '`User::factory()` accesses the User factory.',
                            '`hasPosts(3)` generates three related posts.',
                            '`create()` saves the user and posts.',
                            '`$user->posts` retrieves the posts associated with that user.',
                            'The `user_id` column connects each post to the user.'
                        ]
                    }, {
                        outputCode: `**users table**\n\nid: 1 | John Smith\n
One-to-many relationship\n\n**posts table**\n
Post 1 — user_id: 1\nPost 2 — user_id: 1\nPost 3 — user_id: 1`
                    }]
                }
            },
        ]
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Database Factories generate fake or sample data for Eloquent models.',
            'Factory classes are stored in `database/factories`.',
            'The `definition()` method specifies default model attributes.',
            'Faker generates realistic sample information.',
            'The `HasFactory` trait enables models to use factories.',
            '`make()` generates model instances without saving them.',
            '`create()` generates and saves model instances.',
            '`count()` specifies how many records to generate.',
            'Factory States define alternative attribute values.',
            'Sequences allow generated records to have alternating values.',
            'Factory Relationships generate associated records.',
            'Seeders use factories to populate database tables.',
            'Factory Callbacks execute additional operations during model generation.'
        ]
    }, {
        title: 'References', references: [
            '[Laravel 13 – Eloquent: Factories](https://laravel.com/php/docs/13.x/eloquent-factories?utm_source=chatgpt.com) — Factory creation, Faker, states, sequences, relationships, and model generation.',
            '[Laravel 13 – Database Seeding](https://github.com/laravel/docs/blob/13.x/seeding.md?utm_source=chatgpt.com) — Seeder creation and execution.',
            '[Laravel Eloquent Factory States and Model Creation](https://laravel.com/php/docs/eloquent-factories?utm_source=chatgpt.com) — Additional factory examples.',
            '[Laravel Database Seeding with Factories](https://laravel.com/php/docs/13.x/seeding?utm_source=chatgpt.com) — Using factories inside seeders.'
        ]
    }
]
