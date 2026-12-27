import { type Components } from "../../../../components/Documentation"

export const MDBCreateCollections: Components[] = [
    {
        title: 'What is Create Collection?', definitions: [
            `In MongoDB, you can create a collection in two distinct ways: implicitly (on-the-fly) or explicitly (configured in advance).`,
        ], lists: [
            {
                title: 'A. Implicit Creation', definition: 'MongoDB automatically creates a collection the first time you insert data.', example: {
                    //syntax: {codeSyntax: ``},
                    codeExample: {code: `db.users.insertOne({ name: "Alice", age: 30 })`},
                    outputExample: {outputCode: `schoolDB> db.users.insertOne({ name: "Nikolai", age: 20})\n{\n  acknowledged: true,\n  insertedId: ObjectId('6a40d02ec3096148b43a7d2c')\n}`},
                    explanation: 'If the users collection does not exist, MongoDB creates it. It then inserts the document immediately.'
                }
            }, {
                title: 'B. Explicit Creation (Basic)', definition: 'Creates an empty collection explicitly before adding data.', example: {
                    //syntax: {codeSyntax: ``},
                    codeExample: {code: `db.createCollection("logs")`},
                    outputExample: {outputCode: `schoolDB> db.createCollection("logs")\n{ ok: 1 }`},
                    explanation: 'This command reserves the name logs in the database. It returns { "ok" : 1 } upon success.'
                }
            }, {
                title: 'C. Explicit Creation (Capped Collection)', definition: 'Creates a fixed-size collection that overwrites oldest entries when full.', example: {
                    // syntax: {codeSyntax: ``},
                    codeExample: {code: `db.createCollection("system_errors", { capped: true, size: 5242880, max: 5000 })`},
                    //outputExample: {outputCode: ``},
                    explanation: 'Creates a capped collection named system_errors. The maximum size is 5MB (5242880 bytes). It holds a maximum of 5000 documents.'
                }
            }, {
                title: 'D. Explicit Creation (Validation Rules)', definition: 'Enforces a specific structure on documents using schema validation rules.', example: {
                    // syntax: {codeSyntax: ``},
                    codeExample: {code: `db.createCollection("contacts", {\n   validator: {\n      $jsonSchema: {\n         bsonType: "object",\n         required: [ "phone" ],\n         properties: {
            phone: {\n               bsonType: "string",\n               description: "must be a string and is required"\n            }\n         }\n      }\n   }\n})`},
                    //outputExample: {outputCode: ``},
                    explanation: 'Creates a contacts collection. MongoDB will reject any insertion that lacks a string-type phone field.'
                }
            }
        ]
    }
]

export const MDBDropCollections: Components[] = [
    {
        title: 'What is Drop Collection?', definitions: [
            `When it is time to clean up or reset your data, you will want to drop the collection entirely.`
        ], lists: [
            {
                title: 'A. Standard Drop', definition: 'Removes a single collection and all of its indexes from the database.', example: {
                    syntax: {codeSyntax: `db.<collection_name>.drop()`},
                    codeExample: {code: `db.users.drop()`},
                    outputExample: {outputCode: `schoolDB > db.users.drop()\ntrue`},
                    explanation: 'Removes the logs collection. It returns true if successful, or false if the collection did not exist.'
                }
            },
        ]
    }
]
