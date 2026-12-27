import { type Components } from "../../../../components/Documentation"

export const MDBDocumentModel: Components[] = [
    {
        title: 'What is Document Model?', definitions: [
            'The MongoDB Document Model stores data in flexible, JSON-like documents called BSON.',
            'It prioritizes application performance by grouping related data together.',
            'The model provides immense flexibility because each document can have a completely unique structure, unlike rigid, pre-defined schemas in relational databases.'
        ]
    }, {
        title: 'The Document (BSON)', definitions: [
            'The fundamental unit of data in MongoDB. Documents use a field-value pair structure.',
            'Under the hood, MongoDB stores these as BSON (Binary JSON), which extends JSON to support extra data types like precise integers, floating points, dates, and raw binary data.'
        ], example: {
            codeExample: {
                code: `{\n    "_id": ObjectId("64a7c8e9f1d2c3b4a5e6f7a8"),
    "username": "dev_jay",\n    "active": true,\n    "joined_date": ISODate("2026-03-15T10:30:00Z"),\n    "skills": ["JavaScript", "MongoDB", "Python"]\n}`
            }, explanations: [
                'Notice how fields can hold a variety of data types, including strings, booleans, dates, and even arrays.',
                'Because this maps perfectly to native objects in languages like JavaScript or Python, you don\'t need a complex Object-Relational Mapper (ORM) to translate database records into application code.'
            ]
        }
    }, {
        title: 'Collections', definitions: [
            'A grouping of MongoDB documents. A collection is the equivalent of a relational database table, but with a massive advantage: polymorphism (dynamic schema).',
            'Documents within the same collection do not need to share the exact same fields.'
        ], example: {
            codeExamples: [
                {description: 'Document A inside the "users" collection', code: `{\n    "_id": ObjectId("64a7c8e9f1d2c3b4a5e6f701"),\n    "name": "Alice",\n    "plan": "Premium"\n}`},
                {description: 'Document B inside the "users" collection', code: `{\n    "_id": ObjectId("64a7c8e9f1d2c3b4a5e6f702"),\n    "name": "Bob",\n    "organization": "Acme Corp",\n    "employee_count": 150\n}`}
            ], explanations: [
                'Both documents live inside the same `users` collection despite having entirely different field paths.',
                'This dynamic schema architecture allows your application to evolve rapidly over time without needing costly `ALTER TABLE` operations or downtime for migrations.'
            ]
        }
    }, {
        title: 'The `_id` Field & ObjectId', definitions: [
            'Every single MongoDB document requires a unique `_id` field that serves as its primary key.',
            'If you omit this field when creating a document, MongoDB automatically generates a unique 12-byte identifier known as an ObjectId.'
        ], example: {
            codeExample: {code: `{\n    "_id": ObjectId("667e43a1b82c3d4e5f6a7b8c"),\n    "item": "Mechanical Keyboard",\n    "price": 89.99\n}`}, 
            explanations: [
                'The `_id` field is always automatically indexed to ensure rapid read and update operations.',
                'Rather than acting as a simple auto-incrementing integer, a default MongoDB ObjectId is composed of a 4-byte timestamp, a 5-byte random value, and a 3-byte counter.',
                'This enables it to be uniquely generated across distributed systems without synchronization bottlenecks.'
            ]
        }
    }, {
        title: 'Embedded Documents (Denormalization)', definitions: [
            'Storing related data together within a single parent document by nesting child documents or arrays of documents.',
            'This structural approach is known as denormalization and is highly recommended for one-to-one or bounded one-to-many relationships.'
        ], example: {
            codeExample: {
                code: `{\n    "_id": ObjectId("64a7c8e9f1d2c3b4a5e6f705"),\n    "customer": "Sarah Connor",
    "shipping_address": {\n        "street": "123 Tech Way",\n        "city": "Los Angeles",\n        "state": "CA",\n        "zip": "90001"\n    }\n}`
            }, explanations: [
                'In this model, the `shipping_address` is embedded right inside the customer profile.',
                'Because this keeps related data co-located physically on the storage disk, MongoDB can fetch the customer and their entire address in a single, efficient read operation—entirely eliminating the need for relational table joins.'
            ]
        }
    }, {
        title: 'Arrays of Embedded Documents', definitions: [
            'Stores a list of sub-documents inside a single parent document.',
            'This is ideal when the "many" side is relatively small and bounded (e.g., tags, addresses, or recent comments).'
        ], example: {
            codeExample: {
                code: `{\n    "_id": ObjectId("60d5ec4956a8b10001000002"),\n    "productName": "Wireless Mouse",\n    "price": 25.00,\n    "tags": ["electronics", "peripherals", "wireless"],
    "reviews": [\n        { "user": "user123", "rating": 5, "comment": "Great battery life!" },\n        { "user": "user456", "rating": 4, "comment": "Good, but a bit small." }\n    ]\n}`
            }, explanations: [
                'The tags array and reviews array of objects group associated product data together.',
                'It optimizes read operations by grabbing all reviews and tags alongside the base product in a single query.'
            ]
        }
    }, {
        title: 'Document References (Normalization)', definitions: [
            'Splitting related data into separate documents across different collections and linking them using reference fields (typically the target document\'s unique `_id`).',
            'This approach is called **normalization** and is best suited for unbounded one-to-many or complex many-to-many relationships.'
        ], example: {
            codeExamples: [
                {description: 'Inside the "authors" collection', code: `{\n    "_id": ObjectId("507f1f77bcf86cd799439011"),\n    "name": "George R.R. Martin"\n}`},
                {description: 'Inside the "books" collection', code: `{\n    "_id": ObjectId("77af1f77bcf86cd799439222"),\n    "title": "A Game of Thrones",\n    "author_id": ObjectId("507f1f77bcf86cd799439011")\n}`}
            ], explanations: [
                'Instead of nesting hundreds of books inside an author document, we use an `author_id` reference.',
                'This prevents documents from hitting MongoDB\'s strict **16MB maximum document size limit**.',
                'You can resolve these links at query runtime using the `$lookup` aggregation framework stage, which behaves like a traditional SQL JOIN.'
            ]
        }
    }, {
        title: '', definitions: [
            '',
            ''
        ], example: {
            codeExample: {
                code: ``
            }, explanations: [
                '',
                ''
            ]
        }
    }
]

/* 
 
*/