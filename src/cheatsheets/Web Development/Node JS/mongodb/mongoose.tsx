import { type Components } from "../../../../components/Documentation"

export const NJSMDBMongoose: Components[] = [
    {
        title: 'What is Mongoose?', definitions: [
            `Mongoose acts as a bridge between your Node.js application and MongoDB.`,
            `It provides a straight-forward, schema-based solution to model your application data, handling validation, typecasting, and business logic out of the box.`,
        ]
    }, {
        title: 'Connecting to MongoDB', definition: 'Establishing a connection pool between your Node.js runtime and the MongoDB database instance.', example: {
            codeExample: {
                code: `const mongoose = require('mongoose');\n\nasync function connectDB() {\n    try {
        await mongoose.connect('mongodb://localhost:27017/my_database');\n        console.log('MongoDB Connected Successfully!');
    } catch (error) {\n        console.error('Database connection failed:', error.message);\n        process.exit(1);\n    }\n}\n\nconnectDB();`
            },
            explanations: [
                `\`mongoose.connect()\` returns a promise.`,
                `Wrapping it in an \`async/await\` block with a \`try/catch\` is the cleanest way to handle successful connections or gracefully catch network failures.`
            ]
        }
    }, {
        title: 'Defining Schemas and Models', definitions: [
            <><strong>Schema</strong>: The blueprint that defines the structure of the documents inside a MongoDB collection.</>,
            <><strong>Model</strong>: A wrapper on the Mongoose schema that provides the interface to the database for creating, querying, updating, and deleting records.</>
        ], example: {
            codeExample: {
                code: `const mongoose = require('mongoose');\n
// 1. Define the Schema
const userSchema = new mongoose.Schema({\n    name: { type: String, required: true },\n    email: { type: String, required: true, unique: true },
    age: { type: Number, min: 18 },\n    createdAt: { type: Date, default: Date.now }\n});\n
// 2. Create the Model\nconst User = mongoose.model('User', userSchema);\n\nmodule.exports = User;`
            }, explanations: [
                'The schema specifies the data types (`String`, `Number`, `Date`) and applies built-in validation rules like `required`, `unique`, and `min`.',
                'When you pass this schema to `mongoose.model(\'User\', userSchema)`, Mongoose automatically looks for the plural, lowercase version of your model name in the database (e.g., it will read/write to a collection named `users`).'
            ]
        }
    }, {
        title: 'Create Operations (Inserting Data)', definition: 'Adding new documents into your MongoDB collection.', example: {
            codeExamples: [
                {description: 'Method A: Using .save() on an instance', code: `const newUser = new User({\n    name: 'Alice Smith',\n    email: 'alice@example.com',\n    age: 25\n});\nawait newUser.save();`},
                {description: 'Method B: Using Model.create() directly', code: `const createdUser = await User.create({\n    name: 'Bob Jones',\n    email: 'bob@example.com',\n    age: 30\n});`}
            ], explanations: [
                '`new User()` creates a local instance of the document in memory; you must explicitly call `.save()` to push it to the database.',
                '`User.create()` combines these steps into a single operation, instantiating and saving the document automatically.'
            ]
        }
    }, {
        title: 'Read Operations (Querying Data)', definition: 'Retrieving documents from your collection using search criteria.', example: {
            codeExamples: [
                {description: 'Find all users over 21', code: `const adults = await User.find({ age: { $gt: 21 } });`},
                {description: 'Find a single user by email', code: `const specificUser = await User.findOne({ email: 'alice@example.com' });`},
                {description: 'Find a user by their unique MongoDB _id', code: `const userById = await User.findById('60c72b2f9b1d8b2bad6e4f1a');`},
                {description: 'Chain modifiers to filter the output', code: `const sortedUsers = await User.find()
  .select('name email') // Only return name and email fields\n  .sort({ age: -1 })    // Sort by age descending\n  .limit(5);            // Limit to 5 results`}
            ], 
            explanations: [
                '`find()` always returns an array (even if empty or matching only one item).',
                '`findOne()` and `findById()` return a single object or `null` if nothing matches.',
                'Modifiers like `.select()`, `.sort()`, and `.limit()` let you refine the database load before the results are sent to your application.'
            ]
        }
    }, {
        title: 'Update Operations', definition: 'Modifying existing documents in the database.', example: {
            codeExamples: [
                {description: 'Method A: Find, modify, and save (Triggers validation and middleware)', 
                    code: `const user = await User.findById('60c72b2f9b1d8b2bad6e4f1a');\nif (user) {\n    user.age = 26;\n    await user.save();\n}`, explanation: 'Method A brings the document into memory, modifies it, and saves it.'},
                {description: 'Method B: Direct atomic update', 
                    code: `const updatedUser = await User.findByIdAndUpdate(\n    '60c72b2f9b1d8b2bad6e4f1a',\n    { $set: { age: 26 } },\n    { new: true, runValidators: true }\n);`, explanation: 'Method B calls `findByIdAndUpdate()`, which speaks directly to MongoDB.'},
            ], explanations: [
                'By default, `findByIdAndUpdate()` returns the document *before* the update happened. Passing `{ new: true }` ensures it returns the modified document.',
                'Passing `{ runValidators: true }` forces Mongoose to check your schema validation rules during an update operation, which it doesn\'t do by default.'
            ]
        }
    }, {
        title: 'Delete Operations', definition: 'Removing documents permanently from your collection.', example: {
            codeExamples: [
                {description: 'Delete a single document by its ID', code: `const deletedUser = await User.findByIdAndDelete('60c72b2f9b1d8b2bad6e4f1a');`},
                {description: 'Delete a single document matching a specific condition', code: `await User.deleteOne({ email: 'bob@example.com' });`},
                {description: 'Delete multiple documents matching a condition', code: `await User.deleteMany({ age: { $lt: 18 } });`}
            ], 
            explanations: [
                '`findByIdAndDelete()` returns the document that was just removed, allowing you to use its details in your application logic (like confirming details to the user).',
                '`deleteOne()` and `deleteMany()` return a status report object containing metadata (e.g., `{ acknowledged: true, deletedCount: 1 }`).'
            ]
        }
    }, {
        title: 'Middleware / Hooks (Pre & Post)', definition: 'Functions that automatically execute right before (`pre`) or right after (`post`) specific database lifecycle actions (like `save`, `validate`, or `remove`).', example: {
            codeExamples: [
                {description: 'Pre-save hook to hash password before writing to DB', code: `const bcrypt = require('bcrypt');\n\nuserSchema.pre('save', async function (next) {
    // Only hash the password if it has been modified or is new\n    if (!this.isModified('password')) return next();\n
    this.password = await bcrypt.hash(this.password, 10);\n    next();\n});`},
                {description: 'Post-save hook for logging actions', code: `const bcrypt = require('bcrypt');\n\nuserSchema.post('save', function(doc, next) {
    console.log(\`User $\{doc.name} has been successfully saved to the database.\`);\n    next();\n});`},
            ], 
            explanations: [
                'In a `pre` hook, the keyword `this` points directly to the document instance being saved, giving you a chance to alter data (like hashing passwords) before it hits the database.',
                'A `post` hook executes after the operation completes and receives the finalized document (`doc`) as its first argument, making it perfect for logging, sending emails, or triggering analytics.'
            ]
        }
    }, {
        title: 'Relationships & Population (Refs)', definition: 'Linking documents across different collections using reference IDs, similar to a SQL Join operation.', example: {
            codeExamples: [
                {description: 'Define the Post Schema with a reference to User', code: `const postSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: String,
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // The link
});\n\nconst Post = mongoose.model('Post', postSchema);`},
                {description: 'Querying and Populating the data', code: `const postWithAuthor = await Post.findOne({ title: 'Mongoose Guide' })\n    .populate('author', 'name email');`}
            ], 
            explanations: [
                "The `author` field stores a simple MongoDB `ObjectId`, but the `ref: 'User'` configuration tells Mongoose which collection that ID belongs to.",
                "When you execute `.populate('author', 'name email')`, Mongoose automatically runs a background query to replace that raw ID string with the actual User document object, while limiting the returned User fields to just the `name` and `email`."
            ]
        }
    }, 
]
