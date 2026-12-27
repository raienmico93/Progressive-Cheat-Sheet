import { type Components } from "../../../../components/Documentation"

export const MDBDelete: Components[] = [
    {
        title: 'The Core Delete Methods', lists: [
            {
                title: 'deleteOne()', definitions: [
                    'Removes the first document that matches your search filter.',
                    'Even if multiple documents match the criteria, MongoDB stops searching after finding and deleting the very first one it encounters based on its natural disk order.'
                ], example: {
                    syntax: {codeSyntax: `db.collection.deleteOne( <filter>, { writeConcern: <document>, hint: <document|string> } )`},
                    codeExample: {description: 'Imagine you manage an `employees` collection and want to remove an employee with a specific email address.',
                        code: `db.employees.deleteOne({ email: "alex.jones@company.com" });`},explanations: [
                        'The Filter: `{ email: "alex.jones@company.com" }` tells MongoDB to scan the collection for a document where the email field matches exactly.',
                        'The Result: MongoDB returns an object like `{ "acknowledged" : true, "deletedCount" : 1 }`. If no match was found, `deletedCount` will be `0`.',
                        'Best For: Deleting specific items targeting unique fields (like an `_id` or unique `email`).'
                    ]
                }
            }, {
                title: 'deleteMany()', definitions: [
                    'Removes all documents that match your search filter.',
                    'If you pass an empty filter (`{}`), it will wipe out every single document in the collection—so use this one with caution.'
                ], example: {
                    syntax: {codeSyntax: `db.collection.deleteMany( <filter>, { writeConcern: <document>, hint: <document|string> } )`},
                    codeExample: {description: 'Suppose you want to clean up your `sessions` collection by removing all user sessions that have been marked as "expired".',
                        code: `db.sessions.deleteMany({ status: "expired" });`},explanations: [
                        'The Filter: `{ email: "alex.jones@company.com" }` tells MongoDB to scan the collection for a document where the email field matches exactly.',
                        'The Result: MongoDB returns an object like `{ "acknowledged" : true, "deletedCount" : 1 }`. If no match was found, `deletedCount` will be `0`.',
                        'Best For: Deleting specific items targeting unique fields (like an `_id` or unique `email`).'
                    ]
                }
            }, {
                title: 'findOneAndDelete()', definitions: [
                    'An advanced, atomic operation that finds a single document based on your criteria, deletes it, and immediately returns the deleted document to your application.',
                    'This prevents race conditions where another process might try to alter the document while you are deleting it.'
                ], example: {
                    syntax: {codeSyntax: `db.collection.findOneAndDelete( <filter>, { sort: <document>, projection: <document>, ...options } )`},
                    codeExample: {description: 'Think of a background worker picking up a high-priority job from a `task_queue` collection. You want to claim the job, remove it from the queue, and read its data all at once.',
                        code: `db.task_queue.findOneAndDelete(\n  { status: "pending" },\n  { sort: { priority: -1 } }\n);`},explanations: [
                        'The Filter & Sort: MongoDB looks for tasks where `status` is "pending", but the `{ sort: { priority: -1 } }` option tells it to sort by highest priority first. It picks the top one.',
                        'The Result: Instead of returning a simple count, this method returns the *entire original document* as it looked right before deletion. If no document matches, it returns `null`.',
                        'Best For: Background job queues, state machines, or transactional workflows where you need to process data right as you remove it.'
                    ]
                }
            }
        ]
    }
]
