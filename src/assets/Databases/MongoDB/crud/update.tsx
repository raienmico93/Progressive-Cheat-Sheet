import { type Components } from "../../../../components/Documentation"

export const MDBUpdate: Components[] = [
    {
        title: 'The Core Update Methods', lists: [
            {
                title: 'updateOne()', definitions: [`Modifies the first document that matches your search filter.`,`Even if multiple documents match the criteria, only one is altered.`], example: {
                    codeExample: {code: `db.products.updateOne(\n  { name: "Laptop" },\n  { $set: { price: 950 } }\n)`},explanations: [
                        'MongoDB searches the `products` collection for a document where `name` is exactly `"Laptop"`.',
                        'It takes the first one it finds and changes its `price` field to `950`. If the `price` field didn\'t exist, it would create it.'
                    ]
                }
            }, {
                title: 'updateMany()', definitions: [`Modifies all documents that match your search filter simultaneously.`], example: {
                    codeExample: {code: `db.products.updateMany(\n  { price: { $gte: 1000 } },\n  { $set: { premium: true } }\n)`},explanations: [
                        'This scans the collection for *every* product with a price greater than or equal to (`$gte`) `1000`.',
                        'It then adds or updates the field `premium` to `true` across all of them.'
                    ]
                }
            }, {
                title: 'replaceOne()', definitions: [`Completely overwrites a single matching document with an entirely new document.`], example: {
                    codeExample: {code: `db.products.replaceOne(\n  { _id: ObjectId("60c72b2f9b1d8b2bad123456") },\n  { name: "Ultra Laptop", price: 1500, stock: 10 }\n)`},explanations: [
                        'This completely swaps out the old document for the new object provided.',
                        'Note: The unique `_id` stays exactly the same, but any old fields not explicitly included in the new object (like `tags` or `clearance`) are completely wiped out.',
                        'Do not use update operators (like `$set`) inside `replaceOne()`.'
                    ]
                }
            }
        ]
    },
]

export const MDBUpdateOperators: Components[] = [
     {
        title: 'Essential Field Update Operators', 
        definition: 'When using `updateOne()` or `updateMany()`, you must use atomic update operators to tell MongoDB *how* to change the fields.', 
        lists: [
            {
                title: '$set', definition: `Replaces the value of a field with a specified value, or creates the field if it doesn't exist.`, example: {
                    codeExample: {code: `db.users.updateOne(\n  { email: "alice@example.com" },\n  { $set: { status: "active", "profile.theme": "dark" } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{ "_id": 1,\n  "name": "Alice",\n  "email": "alice@example.com",\n  "status": "pending",\n  "profile": {\n    "theme": "light"\n    }\n}`},
                        {description: 'After',  outputCode: `{ "_id": 1,\n  "name": "Alice",\n  "email": "alice@example.com",\n  "status": "active", \n  "profile": {\n    "theme": "dark" \n    }\n}`},
                    ], explanation: `Updates the status field to "active" and profile.theme to "dark" for the user with email: "alice@example.com"`
                },
            }, {
                title: '$unset', definition: `Deletes a specific field from a document.`, example: {
                    codeExample: {code: `db.users.updateOne(\n  { username: "johndoe" },\n  { $unset: { temporaryToken: "" } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{\n  "_id": 1,\n  "username": "johndoe",\n  "email": "johndoe@example.com",\n  "temporaryToken": "xyz123456789secret"\n}`},
                        {description: 'After',  outputCode: `{\n  "_id": 1,\n  "username": "johndoe",\n  "email": "johndoe@example.com" \n }`},
                    ], explanation: `Removes the temporaryToken field from the document entirely. The value "" is a placeholder.`
                }
            }, {
                title: '$inc', definition: 'Increments or decrements a numeric field by a specified amount.', example: {
                    codeExample: {code: `db.products.updateOne(\n  { sku: "XYZ123" },\n  { $inc: { stock: -1, views: 1 } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{\n  _id: 1,\n  sku: "XYZ123",\n  name: "Premium Widget",\n  stock: 10,\n  views: 100\n }`},
                        {description: 'After',  outputCode: `{\n  _id: 1,\n  sku: "XYZ123",\n  name: "Premium Widget",\n  stock: 9, \n  views: 101\n }`},
                    ], explanation: "Perfect for inventory or analytics. This decreases the `stock` count by `1` and increases the `views` count by `1` in a single atomic operation."
                }
            }, {
                title: '$mul', definition: 'Multiplies the field\'s current value by a given number.', example: {
                    codeExample: {code: `db.users.updateOne(\n  { "_id": 1 },\n  { $mul: { price: 1.10 } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{ "_id": 1, "item": "Shield", "price": 100 }`},
                        {description: 'After',  outputCode: `{ "_id": 1, "item": "Shield", "price": 110 }`},
                    ], explanation: "Multiplies the price field by 1.1 (increasing it by 10%)."
                }
            }, {
                title: '$rename', definition: 'Changes a field\'s key name without altering its underlying value.', example: {
                    codeExample: {code: `db.users.updateOne(\n  { "_id": 1 },\n  { $rename: { nickname: "alias" } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{\n  "_id": 1,\n  "username": "Alex",\n  "nickname": "Al"\n }`},
                        {description: 'After',  outputCode: `{\n  "_id": 1,\n  "username": "Alex",\n  "alias": "Al"   \n}`},
                    ], explanation: `Renames the field "nickname" to "alias".`
                }
            }, {
                title: '$min', definition: 'Replaces the field value only if the new value is smaller than the current value.', example: {
                    codeExample: {code: `db.users.updateOne(\n  { "_id": 1 },\n  { $min: { highscore: 150 } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{\n  "_id": 1,\n  "highscore": 200\n}`},
                        {description: 'After',  outputCode: `{\n  "_id": 1,\n  "highscore": 150\n}`},
                    ], explanation: "If you input greater highscore was 250, the $min operation would ignore the update."
                }
            }, {
                title: '$max', definition: 'Replaces the field value only if the new value is greater than the current value.', example: {
                    codeExample: {code: `db.users.updateOne(\n  { "_id": 1 },\n  { $max: { topSpeed: 120 } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{\n  "_id": 1,\n  "topSpeed": 100\n}`},
                        {description: 'After',  outputCode: `{\n  "_id": 1,\n  "topSpeed": 120\n}`},
                    ], explanation: "If you input less topSpeed was 80, the $min operation would ignore the update."
                }
            }, {
                title: '$currentDate', definition: 'Sets the field to the current timestamp or date.', example: {
                    codeExample: {code: `db.users.updateOne(\n  { "_id": 1 },\n  { $currentDate: { updatedAt: true } }\n)`}, 
                    outputExamples: [
                        {description: 'Before', outputCode: `{\n  "_id": 1,\n  "status": "Active",\n  "updatedAt": "2023-01-01T00:00:00Z"\n}`},
                        {description: 'After',  outputCode: `{\n  "_id": 1,\n  "status": "Active",\n  "updatedAt": "2026-07-05T13:57:11Z"\n}`},
                    ], explanation: ": Updates the updatedAt field to the exact current date/time."
                }
            }, {
                title: '$setOnInsert', definition: 'Assigns a value only if an upsert operation results in a brand-new document being inserted. It does nothing if an existing document is simply being updated.', example: {
                    codeExample: {code: `db.users.updateOne(\n  { "_id": 1 },\n  { $setOnInsert: { createdAt: new Date() } }\n)`}, 
                    outputExample: {outputCode: `{\n  "_id": 123,\n  "createdAt": "2026-07-05T13:57:11Z"\n}`}, 
                    explanation: ": If a new user is created during the update, the createdAt timestamp is added. If the user already exists, it is ignored."
                }
            }
        ]
    }, {
        title: 'Essential Array Update Operators', 
        definition: 'MongoDB documents often contain arrays. These operators let you manipulate array elements cleanly.', lists: [
            {
                title: '$push', definitions: ['Appends a specified value to the end of an array.'], example: {
                    codeExample: {code: `db.users.updateOne(\n  { username: "alex" },\n  { $push: { roles: "admin" } }\n)`},
                    explanations: [
                        'Finds Alex and adds `"admin"` to the end of his `roles` array.',
                        'If `"admin"` was already in the array, it will add it again (allowing duplicates).'
                    ]
                }
            }, {
                title: '$addToSet', definitions: ['Adds a value to an array only if the value does not already exist in that array.',], example: {
                    codeExample: {code: `db.users.updateOne(\n  { username: "alex" },\n  { $addToSet: { roles: "admin" } }\n)`},
                    explanations: [
                        'This acts just like `$push`, but treats the array like a unique Set.',
                        'If Alex is already an `"admin"`, MongoDB will safely do absolutely nothing, preventing duplicate entries.'
                    ]
                }
            }, {
                title: '$pull', definitions: ['Removes all instances of a value or values that match a specific condition from an array.'], example: {
                    codeExample: {code: `db.products.updateOne(\n  { tags: "out-of-season" },\n  { $pull: { tags: "out-of-season" } }\n)`},
                    explanations: ['This looks at the `tags` array and strips out the string `"out-of-season"`, keeping the rest of the array intact.',]
                }
            }
        ]
    }, {
        title: 'The `upsert` Option', definitions: [
            'A mix of "Update" and "Insert". You can pass `{ upsert: true }` as a third argument to `updateOne()` or `updateMany()`.',
            'If a document matches your filter, it updates it normally.',
            'If no document matches, MongoDB will automatically insert a brand-new document combining your filter criteria and your update operators.'
        ], example: {
            codeExample: {code: `db.analytics.updateOne(\n  { date: "2026-06-29" },\n  { $inc: { pageViews: 1 } },\n  { upsert: true }\n)`},explanations: [
                'If a document for `2026-06-29` already exists, its `pageViews` increases by 1.',
                'If it\'s the very first visit of the day and no document exists yet, MongoDB creates a document that looks like this: `{ date: "2026-06-29", pageViews: 1 }`.'
            ]
        }
    }, 
]

/*
$set
Replaces the value of a field with a specified value, or creates the field if it doesn't exist.
Example:
Input:

db.users.updateOne(
  { email: "alice@example.com" },
  { $set: { status: "active", "profile.theme": "dark" } }
)
Explanation:
Changes Alice's `status` to `"active"`.
It also demonstrates dot notation (`"profile.theme"`) to navigate inside an embedded object and change a nested field without disturbing the rest of the profile.

$unset
Deletes a specific field from a document.
Example:
Input:

db.users.updateOne(
  { username: "johndoe" },
  { $unset: { temporaryToken: "" } }
)
Explanation:
This completely removes the `temporaryToken` key and its value from John's document.
The value assigned to the field in the query (`""`) doesn't matter; it just acts as a placeholder to trigger the deletion.

$inc
Increments or decrements a numeric field by a specified amount.
Example:
Input:

db.products.updateOne(
  { sku: "XYZ123" },
  { $inc: { stock: -1, views: 1 } }
)
Explanation:
Perfect for inventory or analytics.
This decreases the `stock` count by `1` and increases the `views` count by `1` in a single atomic operation.
*/