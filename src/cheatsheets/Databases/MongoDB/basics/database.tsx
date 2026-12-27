import { type Components } from "../../../../components/Documentation"

export const MDBCreateDatabase: Components[] = [
    {
        title: 'What is Create Database?', definitions: [
            'MongoDB does not require you to explicitly create databases. Instead, the use command is used.',
            'If the database does not exist, MongoDB creates it automatically the moment you insert data (such as a document) into it.'
        ], example: {
            syntax: {codeSyntax: `use <database_name>`}, codeExample: {code: `use schoolDB`},
            outputExample: {outputCode: `test> use schoolDB\nswitched to db schoolDB`},
            explanations: [
                `This command switches the current context to schoolDB.`,
                `If schoolDB does not exist on your server, MongoDB creates it in memory.`,
                `It will only become permanently visible in the database list (show dbs) once you save your first document into a collection.`
            ]
        }
    }
]

export const MDBDropDatabase: Components[] = [
    {
        title: 'What is Drop Database?', definitions: [
            'The db.dropDatabase() method deletes the currently selected database, including all of its associated collections, indexes, and data from the disk.',
        ], example: {
            syntax: {codeSyntax: `db.dropDatabase()`},
            outputExample: {outputCode: `schoolDB> db.dropDatabase()\n{ ok: 1, dropped: 'schoolDB' }`},
            explanations: [
                `The first line ensures we are working in the correct database (schoolDB).`,
                `The second line drops that entire database, returning an acknowledgment { dropped: "schoolDB", ok: 1 } and permanently erasing all contained data.`
            ]
        }
    }
]

export const MDBShowDatabase: Components[] = [
    {
        title: 'Show All Databases', definitions: ['Prints a list of all existing databases available on the connected MongoDB server.',], example: {
            syntax: {codeSyntax: `show dbs`},
            outputExample: {outputCode: `test> show dbs\nadmin   0.000GB\nconfig  0.000GB\nlocal   0.000GB`},
            explanations: [`Displays the names of all databases residing on the current instance, along with the storage size they occupy on the disk.`,]
        }
    }, {
        title: 'View Current Database', definitions: ['Returns the name of the database currently being used in the active session.',], example: {
            syntax: {codeSyntax: `db`},
            outputExample: {outputCode: `test> db\ntest`},
            explanations: [`Outputs the name of the database that your current shell context points to. By default, MongoDB assigns the test database if none is explicitly specified.`]
        }
    }, {
        title: 'Switch / Create Database', definitions: ['Switches the active database context to the specified name. If the database does not exist, MongoDB creates it implicitly once data is stored.',], example: {
            syntax: {codeSyntax: `use database_name`},
            outputExample: {outputCode: `test> use my_sample_db\nswitched to db my_sample_db`},
            explanations: [`Switches the session context to my_sample_db. Note that the database is not immediately visible via show dbs until you insert the first document or collection.`,]
        }
    }
]

/*

*/