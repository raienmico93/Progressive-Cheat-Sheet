import { type Components } from "../../../../components/Documentation"

export const NJSMongoDB: Components[] = [
    {
        title: 'Overview', definitions: [
            `MongoDB is one of the most popular NoSQL databases used in modern web development.`,
            `It stores data as flexible, JSON-like documents (BSON), making it an excellent choice for JavaScript-based applications such as Node.js.`,
            <>Node.js applications communicate with MongoDB using the official <strong>mongodb</strong> Node.js driver, available through npm.</>,
            `This driver provides methods for connecting to MongoDB, creating databases and collections, and performing CRUD (Create, Read, Update, Delete) operations.`
        ]
    }, {
        title: 'Installing MongoDB', definition: 'MongoDB is available in two editions:', definitions: [
            <><strong>Community Edition</strong> (Free and Open Source) -  can be downloaded for Windows, Linux, and macOS.</>,
            <><strong>Enterprise Edition</strong> (Commercial)</>
        ], lists: [
            {
                title: 'Windows Installation', definitions: [
                    '1. Download the latest MongoDB Community Server installer.',
                    '2. Run the installer.',
                    '3. Select Custom Installation.',
                    '4. Choose your preferred installation directory.',
                    '5. Uncheck **Install MongoD as a Service** if you want to start the server manually.',
                    '6. Continue with the installation.',
                ], examples: [
                    {description: 'Create the Database Directory', 
                        codeExample: {description: 'Create the following folder:', 
                            code: `D:\data\db`}, explanation: 'This directory stores MongoDB database files.'},
                    {description: 'Start the MongoDB Server', 
                        codeExample: {description: "Open Command Prompt and execute:", 
                            code: `"D:\mongodb7\mongod.exe" --dbpath="D:\data\db"`}, explanation: 'If successful, MongoDB starts listening on the default port: 27017'},
                    {description: 'MongoDB Compass', 
                        codeExample: {description: "MongoDB Compass is the official graphical interface for MongoDB. Connect using the default connection string:", 
                            code: `mongodb://localhost:27017`}, explanation: 'You can now create databases, collections, and documents visually.'},
                ]
            }, {
                title: 'Ubuntu Installation', examples: [
                    {description: 'Update the package list:', codeExample: {code: `sudo apt-get update`}},
                    {description: 'Install MongoDB Community Edition:', codeExample: {code: `sudo apt-get install -y mongodb-org`}},
                    {description: 'Start MongoDB after installation:', codeExample: {code: `sudo systemctl start mongod`}},
                    {description: 'Verify that MongoDB is running:', codeExample: {code: `sudo systemctl status mongod`}},
                ]
            }
        ]
    }, {
        title: 'Installing the MongoDB Driver', definition: <>Node.js communicates with MongoDB through the official <strong>mongodb</strong> package.</>, lists: [
            {
                title: 'Step 1: Create a New Project', example: {
                    codeExamples: [
                        {code: `mkdir mongoproj\ncd mongoproj`},
                        {description: 'Initialize a Node.js project:', code: `npm init -y`, explanation: 'This creates a `package.json` file.'},
                        {code: `{\n  "name": "mongoproj",\n  "version": "1.0.0",\n  "main": "index.js"\n}`}
                    ]
                }
            }, {
                title: 'Step 2: Install the MongoDB Driver', definition: 'Install the official MongoDB package:', example: {
                    codeExamples: [
                        {code: `npm install mongodb`},
                        {description: 'After installation, the project contains:', 
                            code: `node_modules/\npackage.json\npackage-lock.json`, 
                            explanation: 'The `mongodb` package allows Node.js to connect to MongoDB servers and execute database operations.'}
                    ]
                }
            }
        ]
    }, {
        title: 'Connecting Node.js to MongoDB', examples: [
            {
                codeExamples: [
                    {description: 'Import the `MongoClient` class', code: `const { MongoClient } = require("mongodb");`},
                    {description: 'Define the MongoDB server URL', code: `const url = "mongodb://localhost:27017";`},
                    {description: 'Create a MongoDB client', code: `const client = new MongoClient(url);`},
                    {description: 'Specify the database name', code: `const dbName = "myProject";`},
                ]
            }, {
                description: 'Complete Example',
                codeExample: {code: `const { MongoClient } = require("mongodb");\n\n// MongoDB Connection URL\nconst url = "mongodb://localhost:27017";\n
// Create MongoClient\nconst client = new MongoClient(url);\n\n// Database Name\nconst dbName = "myProject";\n
async function main() {\n
    // Connect to MongoDB Server\n    await client.connect();\n\n    console.log("Connected successfully to MongoDB!");\n
    // Select database\n    const db = client.db(dbName);\n
    // Select collection\n    const collection = db.collection("documents");\n
    console.log("Database:", db.databaseName);\n    console.log("Collection:", collection.collectionName);\n
    return "Connection Successful";\n}\n\nmain()\n    .then(console.log)\n    .catch(console.error)\n    .finally(() => client.close());`}
            }
        ]
    }, {
        title: 'Running the Application', example: {
            codeExamples: [
                {description: 'Save the program as', code: 'app.js'},
                {description: 'Run it using Node.js', code: 'node app.js'},
            ], outputExample: {outputCode: `Connected successfully to MongoDB!\nDatabase: myProject\nCollection: documents\nConnection Successful`},
            explanations: [`Node.js successfully connected to the MongoDB server.`,`The database \`myProject\` was accessed.`,`The collection \`documents\` is ready for CRUD operations.`]
        }
    }, {
        title: 'How the Code Works', examples: [
            {description: 'Import the Driver', codeExample: {code: `const { MongoClient } = require("mongodb");`}, explanation: 'Imports the `MongoClient` class from the MongoDB package.'},
            {description: 'Create the Client', codeExample: {code: `const client = new MongoClient(url);`}, explanation: 'Creates a client object that manages the connection to MongoDB.'},
            {description: 'Connect to the Server', codeExample: {code: `await client.connect();`}, explanation: 'Establishes a connection with the MongoDB server.'},
            {description: 'Select the Database', codeExample: {code: `const db = client.db("myProject");`}, explanation: 'If the database does not already exist, MongoDB automatically creates it when data is first inserted.'},
            {description: 'Select a Collection', codeExample: {code: `const collection = db.collection("documents");`}, 
            explanation: 'A collection is similar to a table in a relational database. If it doesn\'t exist, MongoDB creates it automatically when the first document is inserted.'},
            {description: 'Close the Connection', codeExample: {code: `client.close();`}, explanation: 'Always close the connection after completing database operations to release system resources.'},
        ]
    }, {
        title: 'Default MongoDB Connection String', examples: [
            {
                description: 'For a locally installed MongoDB server',
                codeExample: {code: `mongodb://localhost:27017`}
            }, {
                description: 'For MongoDB Atlas (Cloud)',
                codeExample: {code: `mongodb+srv://<username>:<password>@cluster.mongodb.net/<databaseName>`},
                explanations: [<>Replace:<ul>
                    <li><strong>username</strong> with your MongoDB username</li>
                    <li><strong>password</strong> with your MongoDB password</li>
                    <li><strong>databaseName</strong> with your database name</li>
                </ul></>]
            }
        ]
    }
]

/*
# Summary
By completing this tutorial, you learned how to:
* Install MongoDB Community Edition.
* Install the official MongoDB Node.js driver.
* Initialize a Node.js project.
* Connect a Node.js application to MongoDB.
* Access databases and collections.
* Execute a Node.js application that communicates with MongoDB.
This connection forms the foundation for performing CRUD operations such as inserting, querying, updating, and deleting documents in MongoDB.
*/