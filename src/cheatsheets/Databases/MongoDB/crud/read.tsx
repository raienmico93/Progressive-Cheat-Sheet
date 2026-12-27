import { type Components } from "../../../../components/Documentation"

export const MDBRead: Components[] = [
    {
        title: 'Overview', definitions: [
            `Here is your go-to guide for pulling data out of MongoDB. `,
            'To keep things consistent, all the examples below assume we are querying a `users` collection where documents look like this:'
        ], 
        example: {codeExample: {code: `{\n  "_id": ObjectId("60c72b2f9b1d8b2bad7f1234"),\n  "name": "Alice",\n  "age": 28,
  "status": "active",\n  "hobbies": ["reading", "cycling"],\n  "address": { "city": "Boston", "state": "MA" }\n}`},}
    }, {
        title: 'Core Read Methods', lists: [
            {
                title: 'db.collection.find()', definitions: [
                    `Retrieves documents from a collection that match the specified query criteria.`,
                    `If no criteria are provided, it returns all documents in the collection.`,
                    `It returns a *cursor* (a pointer to the results), which you can iterate through.`
                ], 
                example: {
                    codeExample: {code: `db.users.find({ status: "active" })`}, 
                    explanation: 'This looks through the `users` collection and pulls every document where the `status` field is exactly `"active"`.'
                }
            }, {
                title: 'db.collection.findOne()', definitions: [
                    `Retrieves a single document that matches the specified query criteria.`,
                    `If multiple documents match, it returns the first one it encounters based on natural disk order.`,
                    'If no document matches, it returns `null`.'
                ], example: {
                    codeExample: {code: `db.users.findOne({ name: "Alice" })`},
                    explanations: [
                        'Instead of giving you a list or a cursor, this immediately returns the actual object for the first user named `"Alice"`.',
                        'It is perfect for lookups where you know the value is unique (like an ID or username).'
                    ]
                }
            }
        ]
    }, {
        title: 'Projections (Specifying Which Fields to Return)', 
        definitions: [
            `Projections allow you to limit the data that MongoDB sends back over the network by specifying exactly which fields to include or exclude.`,
            <>You pass a projection object as the second argument to `find()` or `findOne()`.<ul><li>Use `1` (or `true`) to include a field.</li><li>Use `0` (or `false`) to exclude a field.</li></ul></>
        ],example: {
            codeExample: {code: `db.users.find({ status: "active" }, { name: 1, age: 1, _id: 0 })`},
            explanations: [
                'This searches for active users, but the results will only contain the `name` and `age` fields.',
                'The `_id` field is included by default in MongoDB queries, so we explicitly set `_id: 0` to drop it from the final output.',
                'Rule of Thumb: You cannot mix inclusion (`1`) and exclusion (`0`) in the same projection argument, except when you are suppressing the `_id` field.'
            ]
        }
    }
]

export const MDBComparison: Components[] = [
    {
        title: 'What are Comparison Operators', definitions: [
            'MongoDB comparison operators are used to filter documents by comparing field values with specified values.',
            'They handle numbers, strings, and dates, making them essential for building precise data retrieval queries.'
        ], lists: [
            {
                title: '$eq (Equal)', definition: 'Matches documents where the value of a field is exactly equal to the specified value.', example: {
                    syntaxes: [{codeSyntax: `{ field: { $eq: value } }`}, {codeSyntax: `{ field: value }`}],
                    codeExample: {code: `db.users.find({ age: { $eq: 25 } })`},
                    explanation: 'Returns all documents in the users collection where the age is exactly 25.'
                }
            }, {
                title: '$ne (Not Equal)', definition: 'Matches all documents where the value of a field is not equal to the specified value.', example: {
                    syntax: {codeSyntax: `{ field: { $ne: value } }`},
                    codeExample: {code: `db.users.find({ status: { $ne: "active" } })`},
                    explanation: 'Returns documents where the status field\'s value is anything other than "active".'
                }
            }, {
                title: '$gt (Greater Than)', definition: 'Matches values that are strictly greater than a specified value.', example: {
                    syntax: {codeSyntax: `{ field: { $gt: value } }`},
                    codeExample: {code: `db.products.find({ price: { $gt: 50 } })`},
                    explanation: 'Retrieves documents where the product price is greater than $50.4.'
                }
            }, {
                title: '$gte (Greater Than or Equal To)', definition: 'Matches values that are greater than or equal to a specified value.', example: {
                    syntax: {codeSyntax: `{ field: { $gte: value } }`},
                    codeExample: {code: `db.students.find({ score: { $gte: 80 } })`},
                    explanation: 'Returns documents where the student\'s score is 80 or higher.'
                }
            }, {
                title: '$lt (Less Than)', definition: 'Matches values that are strictly less than a specified value.', example: {
                    syntax: {codeSyntax: `{ field: { $lt: value } }`},
                    codeExample: {code: `db.employees.find({ salary: { $lt: 3000 } })`},
                    explanation: 'Returns documents where the employee\'s salary is strictly less than 3000.'
                }
            }, {
                title: '$lte (Less Than or Equal To)', definition: 'Matches values that are less than or equal to a specified value.', example: {
                    syntax: {codeSyntax: `{ field: { $lte: value } }`},
                    codeExample: {code: `db.orders.find({ quantity: { $lte: 10 } })`},
                    explanation: 'Retrieves documents where the order quantity is 10 or fewer.'
                }
            }, {
                title: '$in (In)', definition: 'Matches documents where the value of a field equals any value in the specified array.', example: {
                    syntax: {codeSyntax: `{ field: { $in: [value1, value2, ...] } }`},
                    codeExample: {code: `db.users.find({ role: { $in: ["admin", "moderator"] } })`},
                    explanation: 'Returns users who have the role of either "admin" or "moderator".'
                }
            }, {
                title: '$nin (Not In)', definition: 'Matches documents where the value of a field is not equal to any value specified in the array.', example: {
                    syntax: {codeSyntax: `{ field: { $nin: [value1, value2, ...] } }`},
                    codeExample: {code: `db.users.find({ age: { $nin: [18, 21, 30] } })`},
                    explanation: 'Retrieves users who are not exactly 18, 21, or 30 years old.'
                }
            }, 
        ]
    }, {
        title: 'Range Combinations', definition: 'You can combine these operators to create bounds for ranges, such as finding values between two numbers.', example: {
            codeExample: {code: `db.students.find({ gpa: { $gt: 3.0, $lte: 4.0 } })`},
            explanation: 'Returns students whose gpa is strictly greater than 3.0 and less than or equal to 4.0.'
        }
    }
]

export const MDBLogical: Components[] = [
    {
        title: 'What are Logical Operators?', definitions: [
            `MongoDB logical operators are used to combine multiple conditions or invert expressions to filter documents based on boolean logic.`,
            `They allow you to structure complex queries for exact matches.`
        ], lists: [
            {
                title: '$and', definitions: [
                    `Joins query clauses and returns documents that match all the specified conditions.`,`Both (or all) conditions must be true.`
                ], example: {
                    syntax: {codeSyntax: `{ $and: [ { <expression1> }, { <expression2> } ] }`},
                    codeExample: {code: `db.users.find({ $and: [{ city: "Manila" }, { age: {$gte: 25} }] })`},
                    explanations: [
                        `This query returns all users who live in "Manila" AND are 25 years old or older.`,
                        `Note that MongoDB also supports an implicit $and when separating multiple conditions with a comma.`
                    ]
                }
            }, {
                title: '$or', definitions: [`Returns documents that match at least one of the specified conditions in an array.`,], example: {
                    syntax: {codeSyntax: `{ $or: [ { <expression1> }, { <expression2> } ] }`},
                    codeExample: {code: `db.users.find({ $or: [ { city: "Manila" }, { age: { $lt: 20 } } ] })`},
                    explanations: [
                        `This returns users who either live in "Manila" OR are younger than 20 years old.`,
                        `Documents meeting both conditions are also included.`
                    ]
                }
            }, {
                title: '$not', definitions: [`Inverts the effect of a query expression and returns documents that do not match the operator expression.`,], example: {
                    syntax: {codeSyntax: `{ <field>: { $not: { <operator-expression> } } }`},
                    codeExample: {code: `db.users.find({ age: { $not: { $gt: 30 } } })`},
                    explanations: [
                        `This matches all documents where the user's age is NOT greater than 30.`,
                        `This includes documents where the age field evaluates to null or does not exist.`
                    ]
                }
            }, {
                title: '$nor', definitions: [
                    `Joins query clauses and returns documents that fail to match all of the conditions.`,
                    `If any condition in the array evaluates to true, the document is excluded.`
                ], example: {
                    syntax: {codeSyntax: `{ $nor: [ { <expression1> }, { <expression2> } ] }`},
                    codeExample: {code: `db.users.find({ $nor: [ { city: "Manila" }, { status: "Inactive" } ] })`},
                    explanations: [
                        `This returns only the users who do NOT live in "Manila" AND do NOT have an "Inactive" status.`,
                        `If a document satisfies either of these conditions, it is completely skipped in the results.`
                    ]
                }
            }, 
        ]
    }
]

export const MDBArrayEmbeddedDocument: Components[] = [
    {
        title: 'Query Operators (Finding Documents)', lists: [
            {
                title: 'Dot Notation ("field.subfield")', definitions: [
                    `The syntax used to access fields within an embedded document or to query specific fields inside an array of documents.`,
                    `Always wrap dot notation paths in quotes.`
                ], example: {
                    codeExample: {code: `db.users.find({ "profile.location.city": "Chicago" })`},
                    explanation: `This searches a users collection for documents where the embedded profile document contains a location document, which in turn has a city field equal to "Chicago".`
                }
            },{
                title: '$all', definitions: [`Matches arrays that contain all the specified elements in the query, regardless of their order or other elements in the array.`,], example: {
                    codeExample: {code: `db.products.find({ tags: { $all: ["appliances", "kitchen"] } })`},
                    explanations: [
                        `This returns any product where the tags array contains both "appliances" and "kitchen".`,
                        `If a product only has one of them, it won't match.`
                    ]
                }
            },{
                title: '$elemMatch (Query)', definitions: [
                    `Matches documents containing an array field where at least one single element satisfies all the specified criteria.`,
                    `This is crucial for querying arrays of embedded documents.`
                ], example: {
                    codeExample: {code: `db.orders.find({\n  items: { $elemMatch: { product: "Laptop", quantity: { $gte: 2 } } } \n})`},
                    explanations: [
                        `This looks for an order where a single item in the items array is a "Laptop" and has a quantity of 2 or more.`,
                        `Peer Tip: Without $elemMatch, a query like { "items.product": "Laptop", "items.quantity": { $gte: 2 } } could match a document where one item is a Laptop (quantity 1) and a completely different item has a quantity of 5.`
                    ]
                }
            },{
                title: '$size', definitions: [`Matches any array that has the exact number of elements specified.`], example: {
                    codeExample: {code: `db.users.find({ languages: { $size: 3 } })`},
                    explanations: [
                        `Returns documents where the languages array contains exactly 3 elements.`,
                        `Note that $size does not accept ranges (like "greater than 3"); it requires an exact match.`
                    ]
                }
            }
        ]
    }
]

export const MDBCursorModifiers: Components[] = [
    {
        title: 'What are cursor modifiers?', definitions: [
            `Cursor modifiers are methods chained onto \`find()\` that change how database results are sorted, paged, filtered, or processed before they ever hit your application.`,
            `When you execute a query like \`db.collection.find()\`, MongoDB doesn't instantly pull all matching documents into memory.`,
            `Instead, it returns a **cursor**—a pointer to the result set.`
        ], lists: [
            {
                title: 'sort()', definition: 'Specifies the order in which the query returns matching documents.', example: {
                    syntax: {codeSyntax: `db.collection.find().sort({ field: 1 | -1 })`, explanations: [`1 is ascending`,`-1 is descending`]},
                    codeExample: {description: 'Find all active products and sort by price from highest to lowest', code: `db.products.find({ status: "active" }).sort({ price: -1 });`},
                    explanations: [
                        'This modifier tells MongoDB to order the documents by the `price` field in descending order (`-1`) before returning them.',
                        'If you wanted the cheapest products first, you would use `{ price: 1 }`.', 
                        'Performance Note: Sorting large datasets requires an index. If MongoDB has to sort more than 32 megabytes in memory without an index, the query will fail with an error.'
                    ]
                }
            }, {
                title: 'limit()', definition: 'Specifies the maximum number of documents the cursor will return.', example: {
                    syntax: {codeSyntax: `db.collection.find().limit(value)`},
                    codeExample: {description: 'Get only the top 5 most expensive active products', code: `db.products.find({ status: "active" }).sort({ price: -1 }).limit(5);`},
                    explanations: [
                        'By chaining `.limit(5)` after the sort modifier, MongoDB caps the result set.',
                        `Even if there are thousands of active products, the database stops processing and returns only the first 5 documents it finds based on your sort order.`,
                        'This saves massive amounts of network bandwidth and memory.'
                    ]
                }
            },{
                title: 'skip()', definition: 'Tells the cursor to bypass a specified number of leading documents and start returning results from that point forward.', example: {
                    syntax: {codeSyntax: `db.collection.find().skip(value)`},
                    codeExample: {description: 'Skip the first 10 documents and return the next 5 (Page 3 of results)', code: `db.products.find({ status: "active" }).sort({ price: -1 }).skip(10).limit(5);`},
                    explanations: [
                        `In this example, if each page displays 5 items, skipping 10 items means you bypass Page 1 and Page 2 entirely, pulling exactly the items meant for Page 3.`,
                        '`skip()` is most commonly paired with `limit()` to implement pagination.',
                        `Performance Note: Avoid using \`skip()\` for deep pagination (e.g., skipping 10,000 documents). 
                        MongoDB still has to read through all skipped documents from disk before discarding them, which causes performance to degrade rapidly.
                        For deep pagination, look into **keyset pagination** (using filters on a unique field like \`_id\` or a timestamp).`
                    ]
                }
            },{
                title: 'project()', definition: 'Limits the fields that MongoDB returns in each document, reducing the payload size.', example: {
                    syntax: {codeSyntax: `db.collection.find().project({ field: 1 | 0 })`, explanations: ['(where `1` includes a field and `0` excludes it).',]},
                    codeExample: {description: 'Return only the name and price of the products, explicitly excluding the _id field', code: `db.products.find({ status: "active" }).project({ name: 1, price: 1, _id: 0 });`},
                    explanations: [
                        'Instead of downloading massive documents containing manufacturing details, inventory history, and reviews, `.project()` ensures your application only receives the exact fields it needs (`name` and `price`).',
                        'By default, the `_id` field is always included unless you explicitly turn it off using `_id: 0`.'
                    ]
                }
            },{
                title: 'hint()', definition: `Forces MongoDB to use a specific index to run the query, overriding the database's default query optimizer.`, example: {
                    syntax: {codeSyntax: `db.collection.find().hint(indexNameOrSpec)`},
                    codeExample: {description: 'Force the query to use the compound index built on category and status', code: `db.products.find({ category: "Electronics", status: "active" }).hint({ category: 1, status: 1 });`},
                    explanations: [
                        `MongoDB usually chooses the best index automatically by running multiple query plans and seeing which one wins.`,
                        `However, if you know a specific index will perform better than the optimizer's choice—or if you want to prevent a bad query plan from running \`.hint()\` forces MongoDB's hand.`
                    ]
                }
            },{
                title: 'collation()', definition: 'Allows users to specify language-specific rules for string comparison, such as rules for letter case and accent marks.', example: {
                    syntax: {codeSyntax: `db.collection.find().collation({ locale: "string", strength: int })`},
                    codeExample: {description: 'Find products by category using case-insensitive matching', code: `db.products.find({ category: "electronics" }).collation({ locale: "en", strength: 2 });`},
                    explanations: [
                        `By default, MongoDB string matching is strictly case-sensitive ("Electronics" is not the same as "electronics").`,
                        'By adding a collation with a `strength` level of `2`, MongoDB ignores case variations and accent marks during comparisons, allowing "electronics", "Electronics", and "ELECTRONICS" to match cleanly.'
                    ]
                }
            },{
                title: 'batchSize()', definition: 'Controls how many documents MongoDB sends to the client application in a single network round-trip.', example: {
                    syntax: {codeSyntax: `db.collection.find().batchSize(value)`},
                    codeExample: {description: 'Fetch thousands of records, but stream them from the server in chunks of 100 at a time', code: `db.products.find().batchSize(100);`},
                    explanations: [
                        'If a query matches 10,000 documents, loading all of them across the network simultaneously could overwhelm application memory.',
                        '`.batchSize(100)` tells the MongoDB server to return the first 100 documents immediately, then pause.',
                        'As your application loops through and consumes those 100 items, the driver transparently requests the next batch of 100 behind the scenes.'
                    ]
                }
            }
        ]
    }
]
