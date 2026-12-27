import { type Components } from "../../../../components/Documentation"

export const MDBCreate: Components[] = [
    {
        title: 'db.collection.insertOne()', definition: 'Inserts a single document into a specific collection.', example: {
            codeExample: {code: `db.users.insertOne({\n    name: "Alice Smith",\n    age: 28,\n    email: "alice@example.com",\n    status: "active"\n});`},
            outputExample: {outputCode: `{\n    "acknowledged": true,\n    "insertedId": ObjectId("65f1a2b3c4d5e6f7a8b9c001")\n}`},
            explanations: [
                `db.users: Targets the users collection.`,
                `insertOne(...): Accepts a single JSON/BSON object.`,
                `_id field: MongoDB automatically generates a unique ObjectId for this field because it was omitted.`,
                `Return Value: Returns a document containing acknowledged: true and the generated insertedId.`
            ]
        }
    }, {
        title: 'db.collection.insertMany()', definition: 'Inserts multiple documents into a collection simultaneously using an array.', example: {
            codeExample: {code: `db.users.insertMany([\n    { name: "Bob Jones",     age: 34, status: "active" },\n    { name: "Charlie Brown", age: 22, status: "pending" },\n    { name: "Diana Prince",  age: 31, status: "inactive" }\n]);`},
            outputExample: {outputCode: `{\n    "acknowledged": true,
    "insertedIds": {\n        "0": ObjectId("65f1a2b3c4d5e6f7a8b9c002"),\n        "1": ObjectId("65f1a2b3c4d5e6f7a8b9c003"),\n        "2": ObjectId("65f1a2b3c4d5e6f7a8b9c004"),\n        "3": 101\n    }\n}`},
            explanations: [
                `[...]: Holds the list of documents inside square brackets as an array.`,
                `Execution: By default, MongoDB inserts these documents ordered. If an error occurs halfway through, execution stops, and subsequent documents are not inserted.`,
                `Return Value: Returns acknowledged: true and an array of all generated insertedIds.`
            ]
        }
    }, 
]
