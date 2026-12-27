import { type Components } from "../../../../components/Documentation"

export const LaravelEloquentRelationships: Components[] = [
    {
        title: 'What is Eloquent Relationships?', definitions: [
            '**Eloquent Relationships** are features of Laravel\'s Eloquent ORM (Object-Relational Mapper) that allow developers to define, access, and manage relationships between database tables through PHP model classes.',
            <><ul>In a Laravel application, database tables often contain related information. For example:
                <li>A user can have one profile.</li>
                <li>A user can have many posts.</li>
                <li>A post can have many comments.</li>
                <li>A student can enroll in many courses.</li>
                <li>A course can have many students.</li>
            </ul></>,
            'Instead of manually writing complex SQL queries to retrieve related records, Eloquent provides relationship methods that make database interactions easier.',
            '**Main purpose:** Eloquent Relationships simplify the process of connecting database tables, retrieving related records, and managing associated data using PHP.'
        ]
    }, {
        title: 'Basic Syntax of Eloquent Relationships', definition: 'Eloquent relationships are defined inside Laravel model classes as methods.', example: {
            syntax: {codeSyntax: `public function relationshipName()\n{\n    return $this->relationshipType(RelatedModel::class);\n}`},
            codeExamples: [{code: `public function posts()\n{\n    return $this->hasMany(Post::class);\n}`, explanations: [
                '**`public`** - Makes the relationship method publicly accessible.',
                '**`function`** - Defines a PHP method.',
                '**`relationshipName()`** - Name of the relationship method.',
                '**`$this`** - Refers to the current model instance.',
                '**`relationshipType()`** - Defines the type of relationship.',
                '**`Post::class`** - Identifies the related model class.',
                '**`return`** - Returns the relationship object.',
                '**Important:** Relationship methods return relationship objects that can also be used as query builders.'
            ]}, {
                description: '**Important:** Relationship methods return relationship objects that can also be used as query builders.', 
                code: `$user->posts()->where('published', true)->get();`,
                explanation: 'This retrieves the user\'s posts that satisfy the specified condition.'
            }]
        }
    }, {
        title: 'Types of Laravel Eloquent Relationships', definitions: [
            'Laravel supports several relationship types.',
            <><ul>Main Eloquent relationship types
                <li>**1. One to One** - hasOne / belongsTo</li>
                <li>**2. One to Many** - hasMany / belongsTo</li>
                <li>**3. Many to Many** - belongsToMany</li>
                <li>**4. Has One Through** - hasOneThrough</li>
                <li>**5. Has Many Through** - hasManyThrough</li>
                <li>**6. Polymorphic** - morphOne / morphMany / morphTo</li>
            </ul></>,
            'These are the major relationship families. Polymorphic relationships have one-to-one, one-to-many, and many-to-many variations.'
        ]
    }, {
        title: 'One-to-One Relationship (**`hasOne` and `belongsTo`**)', 
        definitions: [
            'A **One-to-One Relationship** is a relationship in which one record in a table is associated with exactly one record in another table.',
            <ul>For Example: <li>One user has one profile.</li><li>One profile belongs to one user.</li></ul>
        ], examples: [{
            description: 'Database structure', codeExamples: [
                {description: 'users table', code: `| id | name  |\n| -- | ----- |\n| 1  | John  |\n| 2  | Maria |`},
                {description: 'profiles table', code: `| id | user_id | address      |\n| -- | ------- | ------------ |\n| 1  | 1       | Angeles City |\n| 2  | 2       | Quezon City  |`,
                    explanation: 'The `user_id` column in the `profiles` table is the foreign key that references the `id` column in the `users` table.'
                }
            ]
        }, {
            syntaxes: [
                {description: 'Syntax 1: `hasOne() - Define this relationship inside the `User` model. (`User.php`)', 
                    codeSyntax: `public function profile()\n{\n    return $this->hasOne(Profile::class);\n}`, explanations: [
                    '`profile()` – Relationship method name.',
                    '`$this` – Current User model.',
                    '`hasOne()` – Defines a one-to-one relationship.',
                    '`Profile::class` – Related model.'
                ]}, {description: 'Syntax 2: `belongsTo()` - Define the inverse relationship inside the `Profile` model. (`Profile.php`)', 
                    codeSyntax: `public function user()\n{\n    return $this->belongsTo(User::class);\n}`, explanations: [
                    '`user()` – Relationship method name.',
                    '`belongsTo()` – Indicates that the current model belongs to another model.',
                    '`User::class` – Parent or related model.'
                ]}
            ],
            codeExample: {code: `$user = User::find(1);\n\necho $user->profile->address;`},
            outputExample: {outputCode: `Angeles City`},
            explanations: [
                '`User::find(1)` retrieves the user with ID 1.',
                '`$user->profile` retrieves the associated profile.',
                '`->address` accesses the profile\'s address.',
                '`echo` displays the result.'
            ]
        }]
    }, {
        title: 'One-to-Many Relationship (**`hasMany` and `belongsTo`**)**', 
        definitions: [
            'A **One-to-Many Relationship** is a relationship in which one record in a parent table can be associated with multiple records in a child table.',
            <ul>For example:<li>One user can have many posts.</li><li>One post belongs to one user.</li></ul>
        ], 
        examples: [{
            description: 'Database structure', codeExamples: [
                {description: 'users table', code: `| id | name  |\n| -- | ----- |\n| 1  | John  |\n| 2  | Maria |`},
                {description: 'posts table', code: `| id | user_id | title           |\n| -- | ------- | --------------- |
| 1  | 1       | Laravel Basics  |\n| 2  | 1       | PHP Tutorial    |\n| 3  | 2       | Web Development |`, 
                    explanation: 'The `user_id` foreign key in the `posts` table identifies the owner of each post.'}
            ]
        }, {
            syntaxes: [
                {description: 'Syntax 1: `hasMany()` (User.php)', codeSyntax: `public function posts()\n{\n    return $this->hasMany(Post::class);\n}`, 
                    explanations: [
                    '- `posts()` – Relationship method.', 
                    '- `hasMany()` – Defines a one-to-many relationship.', 
                    '- `Post::class` – Related model.'
                ]}, {description: 'Syntax 2: `belongsTo()` (Post.php)', codeSyntax: `\npublic function user()\n{\n    return $this->belongsTo(User::class);\n}`}
            ],
            description: 'Example 1: Retrieve all posts belonging to a user',
            codeExample: {code: `$user = User::find(1);\n\nforeach ($user->posts as $post) {\n    echo $post->title . "<br>";\n}`},
            outputExample: {outputCode: `Laravel Basics\nPHP Tutorial`},
            explanations: [
                '`User::find(1)` retrieves John.',
                '`$user->posts` retrieves all posts associated with John.',
                '`foreach` loops through the returned collection.',
                '`$post->title` retrieves each post\'s title.'
            ]
        }, {
            description: 'Example 2: Retrieve the owner of a post',
            codeExample: {code: `$post = Post::find(1);\n\necho $post->user->name;`},
            outputExample: {outputCode: `John`},
            explanation: 'The `belongsTo()` relationship allows a post to retrieve the user associated with its `user_id`.'
        }]
    }, {
        title: 'Many-to-Many Relationship (**`belongsToMany`**)', definitions: [
            'A **Many-to-Many Relationship** is a relationship in which multiple records in one table can be associated with multiple records in another table.',
            <ul><li>One student can enroll in many courses.</li><li>One course can have many students.</li></ul>,
            'Unlike one-to-many relationships, this relationship requires an additional table called a **pivot table** or intermediate table.'
        ], 
        examples: [{
            description: 'Database structure (Three tables are required)', codeExamples: [
                {description: 'students table', code: `| id | name  |\n| -- | ----- |\n| 1  | John  |\n| 2  | Maria |`},
                {description: 'courses table', code: `| id | course_name |\n| -- | ----------- |\n| 1  | Laravel     |\n| 2  | PHP         |\n| 3  | JavaScript  |`},
                {description: 'course_student table (pivot table)', code: `| student_id | course_id |
| ---------- | --------- |\n| 1          | 1         |\n| 1          | 2         |\n| 2          | 1         |\n| 2          | 3         |`}
            ], explanation: `The pivot table connects students and courses using their foreign keys.`
        }, {
            syntaxes: [
                {description: 'Syntax 1: `belongsToMany()` (`Student.php`)', 
                    codeSyntax: `public function courses()\n{\n    return $this->belongsToMany(Course::class);\n}`, explanations: [
                    '`courses()` – Relationship method.', 
                    '`belongsToMany()` – Defines a many-to-many relationship.', 
                    '`Course::class` – Related model.'
                ]}, {description: 'Syntax 2: Inverse `belongsToMany()` (`Course.php`)', 
                    codeSyntax: `public function students()\n{\n    return $this->belongsToMany(Student::class);\n}`, 
                    explanation: 'The relationship is defined in both models so that students can retrieve courses and courses can retrieve students.'}
            ],
            description: 'Example 1: Retrieve all courses of a student',
            codeExample: {code: `$student = Student::find(1);\n\nforeach ($student->courses as $course) {\n    echo $course->course_name . "<br>";\n}`},
            outputExample: {outputCode: `Laravel\nPHP`},
            explanations: [
                '`Student::find(1)` retrieves John.',
                '`$student->courses` retrieves the courses associated with John.',
                '`foreach` loops through the courses.',
                '`$course->course_name` displays each course name.'
            ]
        }, {
            description: 'Example 2: Retrieve all students enrolled in a course',
            codeExample: {code: `$course = Course::find(1);\n\nforeach ($course->students as $student) {\n    echo $student->name . "<br>";\n}`},
            outputExample: {outputCode: `John\nMaria`},
            explanation: 'The `students()` relationship retrieves all students connected to the selected course through the pivot table.',
        }, {
            description: 'Example 3: Attach a course to a student',
            codeExample: {code: `$student = Student::find(1);\n\n$student->courses()->attach(3);`},
            outputExample: {description: 'A new record is inserted into the `course_student` table', outputCode: `| student_id | course_id |\n| ---------- | --------- |\n| 1          | 3         |`},
            explanations: [
                '`attach(3)` associates course ID 3 with student ID 1.',
                'Laravel inserts the association into the pivot table.',
                'It does not create a new course.'
            ],
        }], lists: [{
            title: 'Other useful many-to-many methods', table: {
                th: ['Method', 'Purpose'], td: [
                    ['attach()', 'Adds a relationship.'],
                    ['detach()', 'Removes a relationship.'],
                    ['sync()', 'Makes the pivot associations match the supplied IDs.'],
                    ['toggle()', 'Attaches missing associations and detaches existing ones.'],
                    ['syncWithoutDetaching()', 'Adds associations without removing existing ones.'],
                ]
            }
        }, {
            example: {
                codeExample: {code: `$student->courses()->sync([1, 2]);`},
                explanation: 'This synchronizes the student\'s course associations so that only courses with IDs 1 and 2 remain attached.'
            }
        }]
    }, {
        title: 'Has-One-Through Relationship (**`hasOneThrough`**)', definitions: [
            'A **Has-One-Through Relationship** allows a model to access one related record through an intermediate model.',
            'It is useful when two models are indirectly connected through another model.',
            <ul>Example:<li>A mechanic has one car.</li><li>A car has one owner.</li><li>A mechanic can access the car's owner through the car.</li></ul>
        ], examples: [{
            description: `Database structure`, codeExamples: [
                {description: 'mechanics table', code: `| id | name |\n| -- | ---- |\n| 1  | John |`},
                {description: 'cars table', code: `| id | mechanic_id | model  |\n| -- | ----------- | ------ |\n| 1  | 1           | Toyota |`},
                {description: 'owners table', code: `| id | car_id | owner_name |\n| -- | ------ | ---------- |\n| 1  | 1      | Maria      |`}
            ]
        }, {
            syntaxes: [
                {description: 'Mechanic.php', codeSyntax: `public function carOwner()\n{\n    return $this->hasOneThrough(\n        Owner::class,\n        Car::class\n    );\n}`, 
                    explanations: [
                    '**`carOwner()`** - Relationship method name.', 
                    '**`hasOneThrough()`** - Defines a has-one-through relationship.', 
                    '**`Owner::class`** - Final related model.',
                    '**`Car::class`** - Intermediate model.'
                ]}
            ],
            codeExample: {code: `$mechanic = Mechanic::find(1);\n\necho $mechanic->carOwner->owner_name;`},
            outputExample: {outputCode: `Maria`},
            explanations: [
                '1. Laravel retrieves the mechanic with ID 1.',
                '2. It accesses the associated car.',
                '3. It uses the car\'s foreign key to locate the owner.',
                '4. It displays the owner\'s name.'
            ]
        }]
    }, {
        title: 'Has-Many-Through Relationship (**`hasManyThrough`**)', definitions: [
            'A **Has-Many-Through Relationship** allows a model to access multiple related records through an intermediate model.',
            <ul>Example:<li>A country has many users.</li><li>Each user can have many posts.</li><li>A country can access all posts belonging to its users.</li></ul>
        ], examples: [{
            description: `Database structure`,
            codeExamples: [
                {description: 'countries table', code: `| id | name        |\n| -- | ----------- |\n| 1  | Philippines |`},
                {description: 'users table', code: `| id | country_id | name  |\n| -- | ---------- | ----- |\n| 1  | 1          | John  |\n| 2  | 1          | Maria |`},
                {description: 'posts table', code: `| id | user_id | title           |\n| -- | ------- | --------------- |\n| 1  | 1       | Laravel Basics  |\n| 2  | 1       | PHP Tutorial    |\n| 3  | 2       | Web Development |`}
            ]
        }, {
            syntaxes: [
                {description: 'Country.php', codeSyntax: `public function posts()\n{\n    return $this->hasManyThrough(\n        Post::class,\n        User::class\n    );\n}`, 
                    explanations: [
                    '`posts()` – Relationship method.', 
                    '`hasManyThrough()` – Defines a has-many-through relationship.', 
                    '`Post::class` – Final related model.',
                    '`User::class` – Intermediate model.'
                ]}
            ],
            codeExample: {code: `$country = Country::find(1);\n\nforeach ($country->posts as $post) {\n    echo $post->title . "<br>";\n}`},
            outputExample: {outputCode: `Laravel Basics\nPHP Tutorial\nWeb Development`},
            explanations: [
                'Laravel retrieves the Philippines record.',
                'It finds all users associated with that country.',
                'It retrieves all posts belonging to those users.',
                'It displays the titles of the retrieved posts.'
            ]
        }]
    }, {
        title: 'Polymorphic Relationships', definitions: [
            'A **Polymorphic Relationship** allows one model to belong to multiple different types of models using a single relationship.',
            'In ordinary relationships, a comment may belong to a post. With polymorphic relationships, the same comment model can belong to a post or a video.',
            <ul>Example:<li>A post can have many comments.</li><li>A video can have many comments.</li><li>A comment can belong to either a post or a video.</li></ul>,
            'This avoids creating separate comment tables for different content types.'
        ], example: {
            description: 'Database structure', codeExamples: [
                {description: 'posts table', code: `| id | title            |\n| -- | ---------------- |\n| 1  | Laravel Tutorial |`},
                {description: 'videos table', code: `| id | title              |\n| -- | ------------------ |\n| 1  | PHP Tutorial Video |`},
                {description: 'comments table', code: `| id | commentable_id | commentable_type | content        |\n| -- | -------------- | ---------------- | -------------- |
| 1  | 1              | App\\Models\\Post  | Great article! |
| 2  | 1              | App\\Models\\Video | Great video!   |`}
            ], explanation: <><ul>The polymorphic relationship uses two important columns:
                <li>`commentable_id` – Stores the ID of the related record.</li>
                <li>`commentable_type` – Stores the model type of the related record.</li>
            </ul></>
        }, lists: [
            {
                title: 'A. One-to-Many Polymorphic (**`morphMany` and `morphTo`**)', definition: 'Allows multiple records from one child model to belong to different parent model types.', 
                examples: [{
                    syntaxes: [
                        {description: 'Syntax 1: Post.php', codeSyntax: `public function comments()\n{\n    return $this->morphMany(\n        Comment::class,\n        'commentable'\n    );\n}`},
                        {description: 'Syntax 2: Video.php', codeSyntax: `public function comments()\n{\n    return $this->morphMany(\n        Comment::class,\n        'commentable'\n    );\n}`},
                        {description: 'Syntax 3: Comment.php', codeSyntax: `public function commentable()\n{\n    return $this->morphTo();\n}`}
                    ], explanations: [
                        '**`comments()`** - Relationship method on parent models.',
                        '**`morphMany()`** - Defines a one-to-many polymorphic relationship.',
                        '**`Comment::class`** - Related child model.',
                        '**`\'commentable\'`** - Polymorphic relationship name.',
                        '**`commentable()`** - Relationship method on the child model.',
                        '**`morphTo()`** - Identifies which parent model the child belongs to.'
                    ]
                }, {
                    description: 'Retrieve comments from a post',
                    codeExample: {code: `$post = Post::find(1);\n\nforeach ($post->comments as $comment) {\n    echo $comment->content . "<br>";\n}`},
                    outputExample: {outputCode: `Great article!`}
                }, {
                    description: 'Retrieve the parent model of a comment',
                    codeExample: {code: `$comment = Comment::find(1);\n\necho $comment->commentable->title;`},
                    outputExample: {outputCode: `Laravel Tutorial`},
                    explanation: 'The `morphTo()` method allows the comment to identify whether its parent is a post, video, or another model that uses the same polymorphic relationship.'
                }]
            }, {
                title: 'B. One-to-One Polymorphic (**`morphOne`**)', definition: 'Allows a model to have one associated record that can also belong to different model types.',
                example: {
                    description: 'A post and a user can each have one image.', codeExamples: [
                        {description: 'Post.php', code: `public function image()\n{\n    return $this->morphOne(Image::class, 'imageable');\n}`},
                        {description: 'User.php', code: `public function image()\n{\n    return $this->morphOne(Image::class, 'imageable');\n}`},
                        {description: 'Image.php', code: `public function imageable()\n{\n    return $this->morphTo();\n}`},
                        {code: `$post = Post::find(1);\n\necho $post->image->url;`}
                    ],
                    outputExample: {outputCode: `images/laravel.jpg`},
                    explanation: 'The post retrieves its associated image through the polymorphic relationship.'
                }
            }, {
                title: 'C. Many-to-Many Polymorphic (**`morphToMany`**)', definition: 'Allows multiple records from different model types to share many records of another model through a polymorphic intermediate table.',
                example: {
                    description: 'Posts and videos can both have multiple tags, and each tag can be associated with multiple posts and videos.',
                    codeExamples: [
                        {description: 'Post.php', code: `public function tags()\n{\n    return $this->morphToMany(Tag::class, 'taggable');\n}`},
                        {description: 'Video.php', code: `public function tags()\n{\n    return $this->morphToMany(Tag::class, 'taggable');\n}`},
                        {description: 'Tag.php', code: `public function posts()\n{\n    return $this->morphedByMany(Post::class, 'taggable');\n}\n
public function videos()\n{\n    return $this->morphedByMany(Video::class, 'taggable');\n}`},
                        {code: `$post = Post::find(1);\n\nforeach ($post->tags as $tag) {\n    echo $tag->name . "<br>";\n}`},
                    ],
                    outputExample: {outputCode: `Laravel\nProgramming\nTutorial`},
                    explanation: 'The post retrieves its associated tags through a polymorphic pivot table, allowing the same tags to be shared by different content types.'
                }
            }
        ]
    }, {
        title: 'Relationship Methods vs. Dynamic Relationship Properties', definitions: [
            'This is an important concept when working with Eloquent.',
            'Eloquent provides two ways to access relationships: by calling the relationship method or by accessing the relationship as a dynamic property.'
        ], examples: [
            {
                description: 'Syntax 1: Relationship method',
                codeExamples: [
                    {code: `$user = User::find(1);\n\n$posts = $user->posts()->get();`, explanation: 'The relationship method returns a relationship query builder. You can add conditions before retrieving the records.'},
                    {code: `$posts = $user->posts()\n    ->where('published', true)\n    ->get();`, explanation: 'This retrieves only published posts.'}
                ]
            }, {
                description: 'Syntax 2: Dynamic relationship property',
                codeExample: {code: `$user = User::find(1);\n\n$posts = $user->posts;`, explanation: 'The dynamic property retrieves the related records directly.'}
            },
        ], table: {
            caption: `Differences`, th: ['Relationship method', 'Dynamic property posts'], td: [
                ['Returns a relationship object.', 'Returns related model data.'],
                ['Used for building queries.', 'Used for accessing related records.'],
                ['Can chain where(), orderBy(), etc.', 'Accesses the retrieved collection.'],
                ['Usually requires get() to retrieve a collection.', 'Eloquent retrieves the relationship automatically when accessed.'],
                ['$user->posts();', '$user->posts;']
            ]
        }
    }, {
        title: 'Eager Loading (**`with()`**)', definitions: [
            '**Eager Loading** is a technique used to retrieve a model and its related models in advance to reduce unnecessary database queries.',
            'It helps prevent the N+1 query problem.'
        ], examples: [{
            description: 'Example without eager loading', codeExample: {code: `$users = User::all();\n\nforeach ($users as $user) {\n    echo $user->posts->count();\n}`},
            explanations: [
                'Laravel retrieves the users first. When each user\'s posts are accessed, additional queries may be executed.',
                'If there are 10 users, this could result in 11 queries: one for users and one for each user\'s posts.'
            ]
        }, {
            description: 'Example with eager loading',
            codeExample: {code: `$users = User::with('posts')->get();\n\nforeach ($users as $user) {\n    echo $user->posts->count();\n}`},
            outputExample: {outputCode: `2\n3\n1`}, explanations: [
                '`with(\'posts\')` tells Laravel to retrieve the posts associated with the users in advance.',
                '`get()` executes the query.',
                '`$user->posts` accesses the already-loaded relationship.'
            ]
        }], lists: [{
            definition: 'For 10 users, this normally requires only two queries: one for users and another for their posts.', examples: [
                {description: 'Eager loading multiple relationships', codeExample: {code: `$users = User::with(['posts', 'profile'])->get();`}, explanation: 'This retrieves users together with their posts and profiles.'},
                {description: 'Lazy eager loading (**`load()`**) - You can also load relationships after retrieving the model.', 
                    codeExample: {code: `$user = User::find(1);\n\n$user->load('posts');`}, explanation: '`load()` retrieves the posts after the user has already been retrieved.'},
            ]
        }]
    }, {
        title: 'Querying Relationships (**`whereHas()`**)', definitions: [
            '`whereHas()` is used to retrieve models based on whether their related models satisfy specified conditions.',
            'It is useful when you only want parent records that have related records matching certain criteria.'
        ], example: {
            syntax: {codeSyntax: `Model::whereHas('relationshipName', function ($query) {\n    $query->where('column', 'value');\n})->get();`},
            codeExamples: [
                {
                    description: 'Retrieve users who have posts with the title `Laravel Basics`', 
                    code: `$users = User::whereHas('posts', function ($query) {\n    $query->where('title', 'Laravel Basics');\n})->get();\n
foreach ($users as $user) {\n    echo $user->name . "<br>";\n}`
                }, 
                {description: 'Sample database', code: `| User  | Post title     |\n| ----- | -------------- |\n| John  | Laravel Basics |\n| Maria | PHP Tutorial   |\n| James | Laravel Basics |`}
            ], 
            outputExample: {outputCode: `John\nJames`}, explanations: [
                '`whereHas(\'posts\')` checks the users\' related posts.',
                'The closure defines the condition.',
                '`where(\'title\', \'Laravel Basics\')` filters the related posts.',
                '`get()` retrieves only users who satisfy the condition.'
            ]
        }, lists: [
            {
                table: {
                    caption: 'Other useful relationship queries', th: ['Method', 'Purpose'], td: [
                        ['`has()`', 'Retrieves models that have related records.'],
                        ['`whereHas()`', 'Retrieves models whose related records satisfy conditions.'],
                        ['`doesntHave()`', 'Retrieves models without related records.'],
                        ['`whereDoesntHave()`', 'Retrieves models whose related records do not satisfy specified conditions.'],
                        ['`withCount()`', 'Retrieves models with the count of their related records.'],
                    ]
                }
            }, {
                example: {
                    description: '`withCount()`',
                    codeExample: {code: `$users = User::withCount('posts')->get();\n
foreach ($users as $user) {\n    echo $user->name . ": " . $user->posts_count . "<br>";\n}`},
                    outputExample: {outputCode: `John: 2\nMaria: 1\nJames: 3`},
                    explanation: '`withCount(\'posts\')` adds a `posts_count` attribute to each retrieved user, containing the number of related posts.'
                }
            }
        ]
    }, {
        title: 'Creating and Saving Related Models', definition: 'Eloquent also provides methods for creating related records through relationships.', lists: [
            {
                title: 'A. `create()`', definition: 'Creates a new related model and saves it to the database.', example: {
                    syntax: {codeSyntax: `$parent->relationshipName()->create([\n    'column' => 'value'\n]);`},
                    codeExample: {code: `$user = User::find(1);

$user->posts()->create([
    'title' => 'Laravel Advanced Tutorial',
    'content' => 'Learning Eloquent Relationships'
]);`},
                    outputExample: {outputCode: `| id | user_id | title                     |\n| -- | ------- | ------------------------- |\n| 4  | 1       | Laravel Advanced Tutorial |`},
                    explanations: [
                        '`posts()` accesses the user\'s relationship.',
                        '`create()` creates a new post.',
                        'Laravel automatically associates the new post with the user by setting `user_id`.',
                        'The new record is saved to the database.',
                        'The model must permit the assigned attributes through its mass-assignment configuration.'
                    ]
                }
            }, {
                title: 'B. `save()`', definition: 'Saves an existing model instance through a relationship.', example: {
                    codeExample: {code: `$user = User::find(1);

$post = new Post([
    'title' => 'Laravel Fundamentals'
]);

$user->posts()->save($post);`},
                    outputExample: {outputCode: `| id | user_id | title                |\n| -- | ------- | -------------------- |\n| 5  | 1       | Laravel Fundamentals |`},
                    explanation: 'The `save()` method saves the post and associates it with the selected user.'
                }
            }, {
                title: 'C. `createMany()`', definition: 'Creates multiple related records using one relationship.', example: {
                    codeExample: {code: `$user->posts()->createMany([\n    ['title' => 'Laravel Basics'],\n    ['title' => 'PHP Fundamentals'],\n    ['title' => 'Eloquent Tutorial']\n]);`},
                    outputExample: {outputCode: `| user_id | title             |\n| ------- | ----------------- |\n| 1       | Laravel Basics    |\n| 1       | PHP Fundamentals  |\n| 1       | Eloquent Tutorial |`},
                    explanation: '`createMany()` creates multiple posts and associates all of them with the same user.'
                }
            }, 
        ]
    }, {
        title: 'Pivot Table Methods', definitions: [
            'A **Pivot Table** is an intermediate database table that connects two models in a many-to-many relationship.',
            'It stores the foreign keys of both related models and may also contain additional information about their association.',
            'For example, a student-course relationship might store the enrollment date and grade.'
        ], example: {
            outputExample: {
                description: 'course_student table', 
                outputCode: `| student_id | course_id | grade |\n| ---------- | --------- | ----- |\n| 1          | 1         | 95    |\n| 1          | 2         | 90    |`
            }
        }, lists: [
            {
                title: 'A. `withPivot()`', definition: 'Retrieves additional columns from the pivot table.', example: {
                    syntax: {codeSyntax: `return $this->belongsToMany(Course::class)\n    ->withPivot('grade');`},
                    codeExamples: [
                        {description: 'Student.php', code: `public function courses()\n{\n    return $this->belongsToMany(Course::class)\n        ->withPivot('grade');\n}`},
                        {description: 'Retrieve the student\'s courses and grades', code: `$student = Student::find(1);\n
foreach ($student->courses as $course) {\n    echo $course->course_name . " - ";\n    echo $course->pivot->grade . "<br>";\n}`}
                    ],
                    outputExample: {outputCode: `Laravel - 95\nPHP - 90`},
                    explanations: [
                        '`withPivot(\'grade\')` retrieves the additional pivot column.',
                        '`$course->pivot` accesses the intermediate table data.',
                        '`grade` displays the student\'s grade for the course.'
                    ]
                }
            }, {
                title: 'B. `withTimestamps()`', definition: 'Automatically maintains the pivot table\'s `created_at` and `updated_at` columns when managing the relationship.', example: {
                    syntax: {codeSyntax: `return $this->belongsToMany(Course::class)\n    ->withTimestamps();`},
                    explanation: 'The pivot table must contain both timestamp columns.'
                }
            }, 
        ]
    }, {
        title: 'Laravel Eloquent Relationships Quick Reference', definition: 'This table summarizes the major relationship methods and their purposes.', 
        table: {
            th: ['Relationship', 'Method', 'Purpose'], td: [
                ['One-to-One', 'hasOne()', 'One parent has one related model.'],
                ['Inverse One-to-One', 'belongsTo()', 'Child belongs to one parent.'],
                ['One-to-Many', 'hasMany()', 'One parent has multiple related models.'],
                ['Inverse One-to-Many', 'belongsTo()', 'Child belongs to one parent.'],
                ['Many-to-Many', 'belongsToMany()', 'Multiple models relate to multiple models.'],
                ['Has-One-Through', 'hasOneThrough()', 'Access one related model through an intermediate model.'],
                ['Has-Many-Through', 'hasManyThrough()', 'Access multiple related models through an intermediate model.'],
                ['Polymorphic One-to-One', 'morphOne()', 'One related model can belong to different model types.'],
                ['Polymorphic One-to-Many', 'morphMany()', 'Multiple related models can belong to different model types.'],
                ['Polymorphic Inverse', 'morphTo()', 'Identifies the parent model of a polymorphic child.'],
                ['Polymorphic Many-to-Many', 'morphToMany()', 'Multiple model types share related records.'],
                ['Inverse Polymorphic Many-to-Many', 'morphedByMany()', 'Retrieves parent models associated through a polymorphic pivot table.'],
            ],
        },
    }, {
        title: 'Comparison of Eloquent Relationship Types', table: {
            th: ['Relationship', 'Example', 'Foreign key location'], td: [
                ['One-to-One', 'User → Profile', 'profiles.user_id'],
                ['One-to-Many', 'User → Posts', 'posts.user_id'],
                ['Many-to-Many', 'Student ↔ Courses', 'course_student pivot table'],
                ['Has-One-Through', 'Mechanic → Owner through Car', 'cars.mechanic_id, owners.car_id'],
                ['Has-Many-Through', 'Country → Posts through Users', 'users.country_id, posts.user_id'],
                ['Polymorphic', 'Post/Video → Comments', 'comments.commentable_id, comments.commentable_type'],
            ],
        },
    }, {
        title: 'Important Eloquent Relationship Terms', table: {
            th: ['Term', 'Definition'], td: [
                ['Eloquent ORM', 'Laravel\'s object-relational mapper for interacting with databases.'],
                ['Model', 'PHP class representing a database table.'],
                ['Relationship', 'Connection between two or more models.'],
                ['Parent Model', 'Model that owns or has related records.'],
                ['Child Model', 'Model associated with a parent model.'],
                ['Foreign Key', 'Column that references another table\'s primary key.'],
                ['Primary Key', 'Column that uniquely identifies a database record.'],
                ['Pivot Table', 'Intermediate table used in many-to-many relationships.'],
                ['Intermediate Model', 'Model connecting two other models in through relationships.'],
                ['Polymorphic Relationship', 'Relationship allowing a model to belong to different model types.'],
                ['Eager Loading', 'Retrieving related models in advance to reduce database queries.'],
                ['Lazy Loading', 'Retrieving related models when their dynamic properties are accessed.'],
                ['Relationship Query', 'Query built through an Eloquent relationship method.'],
            ],
        },
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'Eloquent Relationships connect database tables through Laravel model classes.',
            'Relationships are defined as methods inside models.',
            '`hasOne()` defines a one-to-one relationship.',
            '`hasMany()` defines a one-to-many relationship.',
            '`belongsTo()` defines the inverse relationship.',
            '`belongsToMany()` defines a many-to-many relationship.',
            'Pivot tables connect models in many-to-many relationships.',
            '`hasOneThrough()` and `hasManyThrough()` access records through intermediate models.',
            'Polymorphic relationships allow one model to belong to different model types.',
            '`with()` performs eager loading.',
            '`whereHas()` filters models based on related records.',
            '`create()` and `save()` create and associate related records.'
        ]
    }, {
        title: 'References', references: [
            '**Laravel 13 – Eloquent Relationships:** [Official Laravel Relationships Documentation](https://laravel.com/php/docs/13.x/eloquent-relationships.?utm_source=chatgpt.com)',
            '**Laravel 13 – Relationship Definitions:** [Relationship Types and Definitions](https://github.com/laravel/docs/blob/13.x/eloquent-relationships.md?utm_source=chatgpt.com)',
            '**Laravel 13 – Inverse Relationships and Foreign Keys:** [Relationship Keys and Inverse Relationships](https://laravel.com/php/docs/eloquent-relationships?utm_source=chatgpt.com)',
            '**Laravel 12 – Eloquent Relationships:** [Previous Version Documentation](https://laravel.com/php/docs/12.x/eloquent-relationships?utm_source=chatgpt.com)'
        ]
    }
]
