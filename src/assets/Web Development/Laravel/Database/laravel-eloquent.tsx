import { type Components } from "../../../../components/Documentation"

export const LaravelEloquentORM: Components[] = [
    {
        title: 'What is Eloquent ORM?',
        definition: 'Eloquent ORM is Laravel’s built-in Object-Relational Mapper that allows you to interact with database tables using PHP objects instead of writing SQL queries.',
        definitions: [
            `Each model represents a database table and Each model instance represents a row`,
            `Uses clean, readable, chainable syntax`,
            `Automatically handles timestamps and relationships`
        ],
        example: {
            codeExamples: [
                {description: 'Instead of writing SQL', code: 'SELECT * FROM users WHERE id = 1;'},
                {description: 'You write', code: `use App\\Models\\User;\n\n$users = User::find(1);`}
            ],
            explanations: [
                `User is an Eloquent Model. `,
                `find(id) retrieves match id record from the users table.`,
                `Eloquent automatically maps database rows into PHP objects.`
            ]
        }
    }
]

export const LaravelModel: Components[] = [
    {
        title: 'What is Model?',
        definition: 'A model represents a database table and is used to interact with data using Laravel’s Eloquent ORM.',
        definitions: [
            `Each model maps to a database table.`,
            `Handles data retrieval, insertion, update, and deletion.`,
            `Stored in app/Models.`
        ],
    }, {
        title: 'Creating a Model',
        example: {
            codeExamples: [
                {isDark: true, 
                    description: 'Command', 
                    code: 'php artisan make:model User'},
                {isDark: true, 
                    description: 'Model with Migration: (Recommended to create the database table at the same time)', 
                    code: `php artisan make:model User -m`},
                {isDark: true,
                    description: 'Model with Migration, Factory, and Controller',
                    code: `php artisan make:model User -mfcs`,
                    explanations: [
                        <><strong>m</strong> - represents Migration</>,
                        <><strong>f</strong> - represents Factory</>,
                        <><strong>c</strong> - represents Controller</>,
                        <><strong>s</strong> - represents Seeding</>
                    ]
                }
            ]
        },
    }, {
        title: 'Folder Location',
        example: {
            codeExample: {isDark: true, description: 'Command', code: 'app/Models/User.php'}
        }
    }, {
        title: 'Basic Model Code',
        example: {
            codeExample: {
                code: `<?php
namespace App\\Models;\n
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Foundation\\Auth\User as Authenticatable;
use Illuminate\\Notifications\\Notifiable;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    protected $fillable = ['name', 'email', 'password'];

    protected $hidden = ['password', 'remember_token'];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}`
            },
            explanation: ` The model name is singular (User). Laravel automatically maps it to users table.`
        }
    }, {
        title: 'Table Configuration',
        lists: [
            {
                title: '$table',
                definitions: [
                    `Laravel uses naming conventions to map models to tables.`,
                    `Default table name is plural snake_case of model name.`
                ],
                example: {codeExample: {code: `protected $table = 'products';`, explanation: 'Useful when table naming does not follow Laravel conventions.'}}
            }, {
                title: '$primaryKey',
                definitions: [
                    `Defines the primary key of the table. `,
                    `Default primary key is id. Can be changed if needed.`
                ],
                example: {codeExample: {code: `protected $primaryKey = 'product_id';`, explanation: 'Default primary key is id.'}}
            }, {
                title: '$timestamps',
                definitions: [
                    `Controls automatic timestamp management.`,
                    `Enabled by default. Set to false if table has no timestamps.`
                ],
                example: {codeExample: {code: `protected $table = 'products';`, explanation: 'Disable when table does not contain timestamp columns.'}}
            }
        ]
    }, {
        title: 'Mass Assignment Protection',
        definition: 'Controls which attributes can be mass assigned.',
        lists: [
            {
                title: '$fillable',
                definitions: [
                    `It allows specific fields. Controls which fields can be filled in bulk.`,
                    `Prevents accidental or malicious data modification.`
                ],
                example: {codeExample: {code: `protected $fillable = ['name', 'email', 'password'];`}}
            }, {
                title: '$guarded',
                definitions: [
                    `Protects against mass assignment vulnerabilities.`,
                    `Any field listed here cannot be mass-assigned.`
                ],
                example: {codeExample: {code: `protected $guarded = ['id'];`}}
            }
        ]
    }, {
        title: 'Full Example of Model',
        example: {
            codeExample: {
                code: `<?php
namespace App\\Models;\n
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Database\\Eloquent\\Model;

class Students extends Model {
    use HasFactory;

    protected $table = 'personal_info';

    protected $primaryKey = 'personal_info_id';

    public $incrementing = true;

    protected $keyType = 'int';

    protected $fillable = [
        'personal_info_id', 'last_name', 'first_name', 
        'middle_name', 'gender', 'date_of_birth', 
        'address', 'naionality', 'religion'
    ];
}`
            }
        }
    }
]

/*export const LaravelQueryingAndDataManipulation: Components[] = [
    {
        title: 'What are CRUD Operations?',
        definitions: [
            `Create`,
            `Retrieve or Read`,
            `Update`,
            `Delete`
        ]
    }, {
        title: 'Creating Records',
        lists: [
            {
                title: 'Mass Assignment',
                definition: 'Insert new data into the database using the model. Requires $fillable to be defined. Automatically sets timestamps.',
                examples: [
                    {
                        codeExample: {
                            code: `$user = User::create([\n    'name' => 'Raien Mico',\n    'email' => raienmico@gmail.com,\n    'password' => '1234567890',\n]);`
                        },
                        explanations: [`Creates a new database row`,`Requires $fillable`,`Faster and cleaner syntax`]
                    }
                ]
            },{
                title: 'Manual Assignment',
                definition: 'Useful when assigning values conditionally. More control over each field.',
                examples: [
                    {
                        codeExample: {
                            code: `$user = new User();\n
$user->name = 'Raien Mico';
$user->email = 'raienmico@gmail.com';
$user->password = '12345678';
$user->save();\n
return $user;`
                        },
                        explanations: [`More flexible`,`Useful when modifying fields dynamically`]
                    }
                ]
            }
        ]
    }, {
        title: 'Retrieve Records',
        lists: [
            {
                title: 'Retrieve All Records',
                definition: 'Returns all records from the table. Use cautiously for large datasets.',
                example: {
                    codeExample: {code: '$product = Product::all();'}
                }
            }, {
                title: 'Retrieve Single Record by ID',
                definition: 'Returns null if not found. Common for viewing details. ',
                example: {
                    codeExample: {code: '$product = Product::find(1);'}
                }
            }, {
                title: 'Retrieve First Record',
                definition: 'Returns first record from the table.',
                example: {
                    codeExample: {code: '$product = Product::first();'}
                }
            }, {
                title: 'Retrieve or Fail',
                definition: 'Throws a 404 error if not found. Ideal for routes with IDs.',
                example: {codeExample: {code: '$product = Product::findOrFail(1);'}}
            }, {
                title: 'Retrieve with Conditions',
                definition: 'Filters records using conditions and supports chaining.',
                examples: [
                    {
                        codeExample: {code: `$product = Product::where('price', '>', 1000)->get();`}
                    }, {
                        codeExample: {code: `$product = Product::where('status', 'in_stock')\n    ->where('price', '>', 1000)\n    ->get();`}
                    }
                ]
            }, {
                title: 'orwhere()',
                definition: 'Retrieve Meet Conditions',
                example: {
                    codeExample: {code: `$product = Product::where('status', 'out_of_stock')\n    ->orWhere('price', '>', 1000)\n    ->get();`}
                }
            }, {
                title: 'orderBy()',
                definition: 'Retrieve Sorting',
                example: {
                    codeExample: {code: `$product = Product::orderBy('created_at', 'desc')->get();`}
                }
            }, {
                title: 'limit()',
                definition: 'Retrieve Limit',
                example: {
                    codeExample: {code: `$product = Product::limit(5)->get();`}
                }
            }, {
                title: 'select()',
                definition: 'Retrieve Specific Columns',
                example: {
                    codeExample: {code: `$product = Product::select('price')->get();`}
                }
            }, {
                title: 'pluck()',
                definition: 'Retrieve Single Column Values',
                example: {
                    codeExample: {code: `$product = Product::pluck('price');`}
                }
            }, {
                title: 'paginate()',
                definition: 'Retrieve Paginated Data with Page Metadata',
                example: {
                    codeExample: {code: `$product = Product::paginate(10);`}
                }
            }
        ]
    }, {
        title: 'Update Records',
        lists: [
            {
                title: 'Update Single Record',
                definition: 'Modify existing data in the database. Updates specified fields only. Automatically saves changes.',
                examples: [
                    {
                        codeExample: {
                            code: `$user = User::find(1);
$user->update([\n    name => 'Jane'\n]);`
                        }
                    }, {
                        codeExample: {
                            code: `$user = User::find(1);
$user->name = 'Jane';
$user->save();\n
return $user;`
                        }
                    }
                ]
            }, {
                title: 'Update Multiple Records',
                definition: 'Updates multiple rows at once. Does not trigger model events.',
                example: {
                    codeExample: {
                        code: `$user = Product::where('stock', 0)->update([\n    'status' => 'out'\n]);`
                    }
                }
            }
        ]
    }, {
        title: 'Delete Records',
        lists: [
            {
                title: 'Delete Single Records',
                definition: 'Remove data from the database. Deletes record by ID. Accepts multiple IDs.',
                example: {
                    codeExample: {code: `Product::destroy(1);`}
                }
            }, {
                title: 'Delete Using Model Instance',
                definition: 'Triggers model events. Preferred when logic depends on events.',
                example: {
                    codeExample: {code: `$product = Product::find(1);\n$product->delete();`}
                }
            }, {
                title: 'Delete Multiple Records',
                example: {
                    codeExample: {code: `Product::destroy([1,2,3]);`}
                }
            }, {
                title: 'Delete Matching Rows',
                example: {
                    codeExample: {code: `$product = Product::where('status', 'draft');\n$product->delete();`}
                }
            }, {
                title: 'Truncate Table',
                definition: 'Deletes ALL rows. Resets auto increment.',
                example: {
                    codeExample: {code: `Product::truncate();`}
                }
            }
        ]
    }, {
        title: 'Soft Deletes',
        lists: [
            {
                title: 'Enable Soft Deletes',
                examples: [
                    {description: 'Migration',codeExample: { code: '$table->softDeletes();'}},
                    {description: 'Model', codeExample: {code: `use Illuminate\\Database\\Eloquent\\SoftDeletes;\n
class Post extends Model\n{\n    use SoftDeletes;\n}`}, explanation: 'Adds deleted_at column instead of permanent deletion.'}
                ]
            }, {
                title: 'Soft Delete Record',
                definition: 'Record remains in database with timestamp.',
                example: {codeExample: {code: `Product::find(1)->delete();`}}
            }, {
                title: 'Retrieve Soft Deleted Records',
                definition: 'Includes deleted rows.',
                example: {codeExample: {code: `Product::withTrashed()->get();`}}
            }, {
                title: 'Restore Soft Deleted Record',
                definition: 'Restores deleted row.',
                example: {codeExample: {code: `Product::withTrashed()->find(1)->restore();`}}
            }, {
                title: 'Permanently Delete Record',
                definition: 'Completely removes row.',
                example: {codeExample: {code: `Product::withTrashed()->find(1)->forceDelete();`}}
            }, 
        ]
    }
]*/
