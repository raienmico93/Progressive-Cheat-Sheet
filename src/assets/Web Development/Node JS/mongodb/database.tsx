import { type Components } from "../../../../components/Documentation"

export const NJSMDBDatabase: Components[] = [
    {
        title: 'Overview', definitions: [
            'In MongoDB, there is no explicit `CREATE DATABASE` command like there is in SQL databases. Instead, MongoDB uses a lazy creation policy.',
            'A database (and its collections) will only physically exist on the storage engine once you insert the first document.'
        ]
    }, {
        title: 'Initial Project Setup', definition: 'Before writing database scripts, initialize your project runtime environment and grab the necessary packages.', examples: [
            {description: 'Initialize Node.js Project: Create a clean project directory and generate your `package.json` manifest file', 
                codeExample: {isDark: true, code: `mkdir mongo-node-cheatsheet && cd mongo-node-cheatsheet\nnpm init -y`}},
            {description: 'Install Core Libraries: Install the official driver, Mongoose ODM, and a utility tool to manage sensitive connection variables securely', 
                codeExample: {isDark: true, code: `npm install mongodb mongoose dotenv`}},
            {description: 'Configure Your Environment Strings: Create a file named `.env` in your root directory to isolate your database connection path:', 
                codeExample: {isDark: true, code: `MONGO_URI=mongodb://127.0.0.1:27017/my_cheat_sheet_db`},
            explanations: [
                <><strong>Note:</strong> Replace `my_cheat_sheet_db` with the target name you want for your database.</>,
                `If you use MongoDB Atlas, replace this with your cloud-provided \`mongodb+srv://\` connection URI instead.`
            ]},
        ]
    }, {
        title: 'Method 1: The Official Native MongoDB Driver (`mongodb`)', definitions: [
            <><strong>MongoClient</strong>: The core driver class used to establish connection pooling and handle transport logic between your Node.js application and the MongoDB cluster.</>,
            <><strong>client.db(name)</strong>: A driver method that tells the client instance to switch its operation scope to a specific database context.</>,
            <><strong>db.collection(name)</strong>: Points the operation pointer to a specific target collection where records live.</>,
            <><strong>insertOne(document)</strong>: An asynchronous method that pushes a single JavaScript object directly into your target collection as BSON data. This specific line is what triggers the physical creation of the database.</>
        ], example: {
            description: 'Create a file named `native_driver.js`',
            codeExample: {
                code: `require('dotenv').config();\nconst { MongoClient } = require('mongodb');\n\nasync function createDatabaseAndInsert() {\n
    const client = new MongoClient(process.env.MONGO_URI);\n\n    try {
        await client.connect();\n        console.log("Successfully connected to the database server.");\n
        const db = client.db(); // Extracts the database specified in MONGO_URI\n\n        const collection = db.collection('users');\n
        const newUser = {\n            username: "dev_peer",\n            joinedAt: new Date()\n        };\n\n        const result = await collection.insertOne(newUser);\n
        console.log(\`Database and collection initialized successfully!\`);\n        console.log(\`Document inserted with ID: $\{result.insertedId}\`);\n
    } catch (error) {\n        console.error("Database initialization failed:", error);\n    } finally {\n        await client.close();\n    }
}\n\ncreateDatabaseAndInsert();`, explanations: [
                <><strong>const client = new MongoClient(process.env.MONGO_URI);</strong>: Initialize the client tool using your connection string</>,
                <><strong>await client.connect();</strong>: Open up physical network sockets to the cluster</>,
                <><strong>const db = client.db();</strong>: Select the database context (still virtual at this point)</>,
                <><strong>const collection = db.collection('users');</strong>: Target a collection name</>,
                <><strong>{`const newUser = { ... };`}</strong>: Build mock document payload</>,
                <><strong>const result = await collection.insertOne(newUser);</strong>: Execute insertion (This forces the lazy DB creation to execute)</>,
                <><strong>await client.close();</strong>: Ensure clean connection teardown when finished</>,
            ]
            }, explanations: [
                'The script accesses the environment URI variable. The database name embedded at the end of the string becomes your target context namespace.',
                '`client.db()` loads that name internally.',
                'When `collection.insertOne()` strikes the engine, MongoDB checks if `my_cheat_sheet_db` exists.',
                'Seeing that it doesn\'t, it provisions disk writes for both the database and the `users` collection concurrently, preventing any manual setup hassles.'
            ]
        }
    }, {
        title: 'Method 2: Mongoose ODM (`mongoose`)', definitions: [
            <><strong>mongoose.connect()</strong>: Initializes the global Mongoose connection instance pool.</>,
            <><strong>mongoose.Schema</strong>: A utility object defining the structural blueprints, validation boundaries, and default attributes of documents expected in a collection.</>,
            <><strong>mongoose.model()</strong>: A compiled constructor wrapper built directly from your schema layout. Calling model methods gives you direct object-oriented query access to the database collections.</>
        ], example: {
            description: 'Create a file named `mongoose_driver.js`',
            codeExample: {
                code: `require('dotenv').config();\nconst mongoose = require('mongoose');\n
const productSchema = new mongoose.Schema({
    sku: { type: String, required: true, unique: true },
    title: String,
    price: Number,
    inStock: { type: Boolean, default: true }
});

const Product = mongoose.model('Product', productSchema);

async function initMongooseDatabase() {\n    try {
        await mongoose.connect(process.env.MONGO_URI);\n        console.log("Mongoose framework linked to MongoDB.");\n
        const sampleProduct = {\n            sku: "TECH-00921",\n            title: "Mechanical Keyboard",\n            price: 89.99\n        };\n
        const savedProduct = await Product.create(sampleProduct);\n
        console.log("Database initialized through Object Document Mapping!");\n        console.log("Saved document entry data:", savedProduct);\n
    } catch (error) {\n        console.error("Mongoose execution phase hit a roadblock:", error);\n    } finally {\n        await mongoose.connection.close();\n    }\n}\n\ninitMongooseDatabase();`, explanations: [
                    <><strong>{`const productSchema = new mongoose.Schema({ ... })`}</strong>: Define structural data blueprints</>,
                    <><strong>const Product = mongoose.model('Product', productSchema);</strong>: Compile schemas into database access models. Note: Mongoose automatically lowercases and pluralizes 'Product' to target a 'products' collection</>,
                    <><strong>await mongoose.connect(process.env.MONGO_URI);</strong>: Connect smoothly to your infrastructure URL string</>,
                    <><strong>{`const sampleProduct = { ... };`}</strong>: Instantiate a model dataset entry</>,
                    <><strong>const savedProduct = await Product.create(sampleProduct);</strong>: Use model commands to execute document persistence. This triggers database verification and actual physical generation on your cluster</>,
                    <><strong>await mongoose.connection.close();</strong>: Gracefully close down active connection interfaces</>,
                ]
            },
            explanations: [
                'Unlike the native driver which interacts with raw data entries, Mongoose acts as a modeling abstraction layer.',
                '`mongoose.model(\'Product\', productSchema)` looks at your entity config, analyzes the string name, and computes that it will look for or generate a pluralized matching collection named `products` internally.',
                'Running `Product.create()` evaluates validation parameters. Once calculations pass, it delivers the payload downstream via network pathways. If no active database exists under that context label yet, MongoDB dynamically provisions it on the fly.'
            ]
        }
    }, {
        title: "Key Strategic Trade-offs", definitions: [
            <><strong>Native Driver (`mongodb`)</strong>: Best choice for massive bulk inserts, raw performance critical pipelines, or when you prefer absolute full control over unstructured document shapes without mapping wrappers.</>,
            <><strong>Mongoose ODM (`mongoose`)</strong>: Best choice for typical REST APIs and enterprise apps. It ensures structural safety via strict application-level data type validation, automatic collection naming convention management, and hooks for middleware lifecycle tasks.</>
        ]
    }
]