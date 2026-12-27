import { type Components } from "../../../../components/Documentation"

export const SQLNormalization: Components[] = [
    {
        title: 'What is SQL Normalization?', definitions: [
            '**SQL Normalization** is the process of organizing data in a relational database into properly structured tables to minimize data redundancy, prevent data anomalies, and improve data integrity.',
            'Normalization involves dividing large tables into smaller, related tables and establishing relationships between them using primary keys and foreign keys.',
            'Its main purpose is to ensure that information is stored logically and consistently, making the database easier to maintain and manage.',
            <ul>Objectives of SQL Normalization
                <li><code>Reduce Data Redundancy</code> – Avoid storing the same information repeatedly.</li>
                <li><code>Improve Data Integrity</code> – Ensure that information remains accurate and consistent.</li>
                <li><code>Prevent Data Anomalies</code> – Avoid problems when inserting, updating, or deleting records.</li>
                <li><code>Organize Database Structures</code> – Divide information into appropriate tables.</li>
                <li><code>Simplify Database Maintenance</code> – Make records easier to manage and modify.</li>
            </ul>,
            'According to database design principles, normalization is based on functional dependencies and the relationships between attributes.'
        ]
    }, {
        title: 'Important Terms Used in SQL Normalization', definition: 'Before understanding the normal forms, it is important to understand the following terms.', 
        table: {
            th: ['Term', 'Definition'], td: [
                ['Table', 'A collection of related data organized into rows and columns.'],
                ['Row', 'A single record in a table.'],
                ['Column', 'An attribute or field that stores a particular type of information.'],
                ['Primary Key (PK)', 'A column or combination of columns that uniquely identifies each record.'],
                ['Foreign Key (FK)', 'A column that references a key in another table.'],
                ['Candidate Key', 'A minimal set of attributes that can uniquely identify a record.'],
                ['Functional Dependency', 'A relationship in which one attribute determines another attribute.'],
                ['Data Redundancy', 'Unnecessary repetition of information.'],
                ['Composite Key', 'A primary key consisting of two or more columns.'],
                ['Normal Form', 'A set of rules used to determine whether a database table is properly structured.']
            ]
        }, lists: [{
            header: 'Functional Dependency', definition: 'Functional dependency describes a relationship between attributes in which the value of one attribute determines the value of another attribute.',
            example: {
                syntax: {
                    description: 'General notation', codeSyntax: `A -> B`, explanations: [
                        '`A` – Determinant (the attribute that determines another attribute).',
                        '`→` – Represents the functional dependency.',
                        '`B` – Dependent attribute (the attribute determined by A).'
                    ]
                }, codeExamples: [{
                    code: `StudentID -> StudentName`,
                    explanation: 'A StudentID determines the StudentName because each student ID identifies one particular student.'
                }, {
                    code: `| StudentID | StudentName |\n| --------- | ----------- |\n| 101       | John        |\n| 102       | Mary        |\n| 103       | David       |`,
                    explanation: 'If StudentID is unique, each ID identifies its corresponding student name.'
                }]
            }
        }]
    }, {
        title: 'Different Normal Forms in SQL Normalization', definitions: [
            <ol>The most commonly discussed normal forms are:
                <li>First Normal Form (1NF)</li>
                <li>Second Normal Form (2NF)</li>
                <li>Third Normal Form (3NF)</li>
                <li>Boyce-Codd Normal Form (BCNF)</li>
                <li>Fourth Normal Form (4NF)</li>
                <li>Fifth Normal Form (5NF)</li>
            </ol>,
            'Each normal form introduces additional rules for organizing database information.'
        ]
    }, {
        title: 'First Normal Form (1NF)', definitions: [
            'First Normal Form (1NF) is the first level of database normalization. It requires that every column contain only one atomic (indivisible for the intended database design) value per row.',
            <ul>A table is in 1NF when:
                <li>Each cell contains a single value.</li>
                <li>There are no repeating groups.</li>
                <li>Each record can be uniquely identified.</li>
                <li>Each column contains values belonging to a consistent data domain.</li>
            </ul>
        ], examples: [{
            description: 'Example: Suppose a student table stores multiple subjects in one column.', codeExample: {
                description: 'Student Table (Unnormalized)',
                code: `| StudentID | StudentName | Subjects         |
| --------- | ----------- | ---------------- |
| 101       | John        | Math, Science    |
| 102       | Mary        | English, History |
| 103       | David       | Math, English    |`,
                explanation: 'Problem: The Subjects column contains multiple values in one cell, violating 1NF.'
            }
        }, {
            syntax: {
                description: 'Syntax for Creating a 1NF Table', codeSyntax: `CREATE TABLE Students (
    StudentID INT PRIMARY KEY,
    StudentName VARCHAR(100),
    Subject VARCHAR(100)
);`},
            codeExample: {
                description: 'Insert Data into a 1NF Table',
                code: `INSERT INTO Students\n    (StudentID, StudentName, Subject)
VALUES
    (101, 'John', 'Math'),\n    (101, 'John', 'Science'),\n    (102, 'Mary', 'English'),\n    (102, 'Mary', 'History'),
    (103, 'David', 'Math'),\n    (103, 'David', 'English');\n\nSELECT * FROM Students;`,
            }, outputExample: {
                outputCode: `| StudentID | StudentName | Subject |
| --------- | ----------- | ------- |
| 101       | John        | Math    |
| 101       | John        | Science |
| 102       | Mary        | English |
| 102       | Mary        | History |
| 103       | David       | Math    |
| 103       | David       | English |`
            }, explanations: [
                'The Subjects column now contains only one subject per row. A student who takes multiple subjects has multiple records.',
                'The table now satisfies the atomic-value requirement of 1NF.',
                '**Important:** The example uses a composite primary key `(StudentID, Subject)` in a complete implementation, because `StudentID` alone is not unique in this table.'
            ]
        }]
    }, {
        title: 'Second Normal Form (2NF)', definitions: [
            'Second Normal Form (2NF) is the second level of database normalization. It requires a table to already be in First Normal Form and to have no partial functional dependencies of non-prime attributes on a candidate key.',
            'In simpler terms, every non-key attribute must depend on the entire primary key, not just a part of a composite primary key.',
            <ul>A table is in 2NF when:
                <li>It already satisfies 1NF.</li>
                <li>It has no partial dependencies.</li>
                <li>Every non-key attribute depends on the whole candidate key.</li>
            </ul>
        ], examples: [{
            description: 'Suppose a school database stores student enrollment information.',
            codeExample: {
                description: 'Enrollment Table (1NF)',
                code: `| StudentID (PK) | CourseID (PK) | StudentName | CourseName  | Grade |
| -------------- | ------------- | ----------- | ----------- | ----- |
| 101            | C01           | John        | Mathematics | A     |
| 101            | C02           | John        | Science     | B     |
| 102            | C01           | Mary        | Mathematics | A     |
| 102            | C03           | Mary        | English     | B     |`
            }, explanations: [
                'Primary Key: (StudentID, CourseID)',
                <ul>Functional Dependencies:
                    <li>{'StudentID -> StudentName'}</li>
                    <li>{'CourseID -> CourseName'}</li>
                    <li>{'(StudentID, CourseID) -> Grade'}</li>
                </ul>,
                <ul>Problem:
                    <li>StudentName depends only on StudentID.</li>
                    <li>CourseName depends only on CourseID.</li>
                    <li>Grade depends on the combination of StudentID and CourseID.</li>
                </ul>,
                'Therefore, StudentName and CourseName have partial dependencies because they depend on only part of the composite primary key.'
            ]
        }, {
            description: 'Syntax for Creating 2NF Tables: To achieve 2NF, divide the original table into three related tables.',
            syntaxes: [
                {description: 'Table 1: Students', codeSyntax: `CREATE TABLE Students (\n    StudentID INT PRIMARY KEY,\n    StudentName VARCHAR(100)\n);`},
                {description: 'Table 2: Courses', codeSyntax: `CREATE TABLE Courses (\n    CourseID VARCHAR(10) PRIMARY KEY,\n    CourseName VARCHAR(100)\n);`},
                {description: 'Table 3: Enrollment', codeSyntax: `CREATE TABLE Enrollment (
    StudentID INT,
    CourseID VARCHAR(10),
    Grade VARCHAR(5),\n
    PRIMARY KEY (StudentID, CourseID),\n
    FOREIGN KEY (StudentID)\n        REFERENCES Students(StudentID),\n
    FOREIGN KEY (CourseID)\n        REFERENCES Courses(CourseID)
);`},
            ], codeExample: {
                description: 'Insert Data', code: `INSERT INTO Students VALUES
(101, 'John'),
(102, 'Mary');

INSERT INTO Courses VALUES
('C01', 'Mathematics'),
('C02', 'Science'),
('C03', 'English');

INSERT INTO Enrollment VALUES
(101, 'C01', 'A'),
(101, 'C02', 'B'),
(102, 'C01', 'A'),
(102, 'C03', 'B');`
            }, outputExamples: [
                {description: 'Students Table', outputCode: `| StudentID | StudentName |\n| --------- | ----------- |\n| 101       | John        |\n| 102       | Mary        |`},
                {description: 'Courses Table', outputCode: `| CourseID | CourseName  |\n| -------- | ----------- |\n| C01      | Mathematics |\n| C02      | Science     |\n| C03      | English     |`},
                {description: 'Enrollment Table', outputCode: `| StudentID | CourseID | Grade |\n| --------- | -------- | ----- |\n| 101       | C01      | A     |
| 101       | C02      | B     |\n| 102       | C01      | A     |\n| 102       | C03      | B     |`},
            ], explanations: [
                'The student information is stored separately from course information. The Enrollment table connects students and courses using foreign keys.',
                'This eliminates partial dependencies and satisfies 2NF.'
            ]
        }]
    }, {
        title: 'Third Normal Form (3NF)', definitions: [
            'Third Normal Form (3NF) is the third level of database normalization. It requires a table to satisfy Second Normal Form and eliminate inappropriate transitive dependencies.',
            'A transitive dependency occurs when a non-key attribute depends on another non-key attribute instead of depending directly on a candidate key.',
            <ul>A table is in 3NF when:
                <li>It already satisfies 2NF.</li>
                <li>It has no transitive dependencies of non-key attributes on candidate keys.</li>
            </ul>, 
            <ul>More formally, for every non-trivial functional dependency -{'>'}, either:
                <li>X is a superkey, or</li>
                <li>A is a prime attribute (an attribute belonging to at least one candidate key).</li>
            </ul>
        ], examples: [{
            description: 'Suppose an employee database contains the following information.', codeExample: {
                description: 'Employee Table (2NF)', code: `| EmployeeID (PK) | EmployeeName | DepartmentID | DepartmentName |
| --------------- | ------------ | ------------ | -------------- |
| 1               | John         | D01          | IT             |
| 2               | Mary         | D02          | HR             |
| 3               | David        | D01          | IT             |
| 4               | Anna         | D03          | Finance        |`, explanations: [
                    <ul>Functional Dependencies:
                        <li>EmployeeID {'->'} EmployeeName, DepartmentID</li>
                        <li>DepartmentID {'->'} DepartmentName</li>
                    </ul>,
                    'Problem: DepartmentName depends on DepartmentID, not directly on EmployeeID.',
                    'This creates a transitive dependency: **EmployeeID -> DepartmentID -> DepartmentName**',
                    'Therefore, the table violates 3NF.'
                ]
            }
        }, {
            description: 'Divide the original table into two related tables.', syntaxes: [
                {description: 'Table 1: Employees', codeSyntax: `CREATE TABLE Employees (\n    EmployeeID INT PRIMARY KEY,\n    EmployeeName VARCHAR(100),\n    DepartmentID INT\n);`},
                {description: 'Table 2: Departments', codeSyntax: `CREATE TABLE Departments (\n    DepartmentID INT PRIMARY KEY,\n    DepartmentName VARCHAR(100)\n);`},
                {description: 'Add the foreign key relationship', codeSyntax: `ALTER TABLE Employees\nADD CONSTRAINT fk_department\nFOREIGN KEY (DepartmentID)\nREFERENCES Departments(DepartmentID);`}
            ], codeExample: {description: 'Insert Data', code: `INSERT INTO Departments VALUES\n(1, 'IT'),\n(2, 'HR'),\n(3, 'Finance');\n
INSERT INTO Employees VALUES\n(1, 'John', 1),\n(2, 'Mary', 2),\n(3, 'David', 1),\n(4, 'Anna', 3);`},
            outputExamples: [
                {description: 'Departments Table', outputCode: `| DepartmentID | DepartmentName |
| ------------ | -------------- |
| 1            | IT             |
| 2            | HR             |
| 3            | Finance        |`},
                {description: 'Employees Table', outputCode: `| EmployeeID | EmployeeName | DepartmentID |
| ---------- | ------------ | ------------ |
| 1          | John         | 1            |
| 2          | Mary         | 2            |
| 3          | David        | 1            |
| 4          | Anna         | 3            |`},
            ]
        }, {
            description: 'To display the employee names with their department names, use:',
            codeExample: {code: `SELECT\n    Employees.EmployeeID,\n    Employees.EmployeeName,\n    Departments.DepartmentName
FROM Employees
INNER JOIN Departments
ON Employees.DepartmentID = Departments.DepartmentID;`},
            outputExample: {outputCode: `| EmployeeID | EmployeeName | DepartmentName |\n| ---------- | ------------ | -------------- |\n| 1          | John         | IT             |
| 2          | Mary         | HR             |\n| 3          | David        | IT             |\n| 4          | Anna         | Finance        |`},
            explanations: [
                'The Departments table stores each department name only once. The Employees table references the corresponding department using DepartmentID.',
                'The `INNER JOIN` combines related records from both tables.',
                'This removes the transitive dependency and satisfies 3NF.'
            ]
        }]
    }, {
        title: 'Boyce-Codd Normal Form (BCNF)', definitions: [
            'Boyce-Codd Normal Form (BCNF) is a stricter version of Third Normal Form.',
            'A table is in BCNF if, for every non-trivial functional dependency: **X -> Y**, X must be a superkey.',
            'In simpler terms, every determinant must be a candidate key or a superkey.',
            '**A determinant** is the attribute or group of attributes that determines another attribute.',
            <ul>Example: Consider a university database with the following business rules:
                <li>Each student can enroll in multiple subjects.</li>
                <li>Each instructor teaches only one subject.</li>
                <li>Each student has one instructor for each subject.</li>
            </ul>
        ], examples: [{
            codeExample: {description: 'StudentInstructor Table', code: `| StudentID | Subject | Instructor |\n| --------- | ------- | ---------- |
| 101       | Math    | Mr. Cruz   |\n| 102       | Math    | Mr. Cruz   |
| 101       | Science | Ms. Reyes  |\n| 103       | Science | Ms. Reyes  |`, explanations: [
                <ul>Assume the following functional dependencies:
                    <li>(StudentID, Subject) {'->'} Instructor</li>
                    <li>Instructor {'->'} Subject</li>
                </ul>, <ul>The candidate keys are:
                    <li>(StudentID, Subject)</li>
                    <li>StudentID, Instructor</li>
                </ul>,
                'Problem: Instructor determines Subject, but Instructor alone is not a superkey because it does not uniquely identify a student. Therefore, the table violates BCNF.'
            ]}
        }, {
            description: 'Divide the original table into two tables', codeExamples: [
                {description: 'Table 1: InstructorSubject', code: `CREATE TABLE InstructorSubject (
    Instructor VARCHAR(100) PRIMARY KEY,
    Subject VARCHAR(100)
);`},
                {description: 'Table 2: StudentInstructor', code: `CREATE TABLE StudentInstructor (
    StudentID INT,
    Instructor VARCHAR(100),\n
    PRIMARY KEY (StudentID, Instructor),\n
    FOREIGN KEY (Instructor)
        REFERENCES InstructorSubject(Instructor)
);`}, 
                {description: 'Example: Insert Data', code: `INSERT INTO InstructorSubject VALUES\n('Mr. Cruz', 'Math'),\n('Ms. Reyes', 'Science');\n
INSERT INTO StudentInstructor VALUES\n(101, 'Mr. Cruz'),\n(102, 'Mr. Cruz'),\n(101, 'Ms. Reyes'),\n(103, 'Ms. Reyes');`}
            ], outputExamples: [
                {description: 'InstructorSubject Table', outputCode: `| Instructor | Subject |
| ---------- | ------- |
| Mr. Cruz   | Math    |
| Ms. Reyes  | Science |`},
                {description: 'StudentInstructor Table', outputCode: `| StudentID | Instructor |
| --------- | ---------- |
| 101       | Mr. Cruz   |
| 102       | Mr. Cruz   |
| 101       | Ms. Reyes  |
| 103       | Ms. Reyes  |`}
            ], explanations: [
                'Instructor and Subject information are separated from student enrollment information.',
                'The Instructor is now the primary key of InstructorSubject, so the dependency `Instructor → Subject` is represented in a table where the determinant is a key.',
                'The resulting tables satisfy BCNF under the stated business rules.'
            ]
        }]
    }, {
        title: 'Fourth Normal Form (4NF)', definitions: [
            'Fourth Normal Form (4NF) is a level of database normalization that eliminates independent multivalued dependencies.',
            <ul>A table is in 4NF when:
                <li>It already satisfies BCNF.</li>
                <li>It contains no non-trivial multivalued dependencies unless the determinant is a superkey.</li>
            </ul>,
            'A multivalued dependency occurs when one attribute determines multiple independent values of another attribute.'
        ], examples: [{
            description: 'Suppose a student has multiple hobbies and multiple languages', codeExample: {
                description: 'StudentInformation Table', code: `| StudentID | Hobby    | Language |
| --------- | -------- | -------- |
| 101       | Reading  | English  |
| 101       | Reading  | Filipino |
| 101       | Swimming | English  |
| 101       | Swimming | Filipino |`,
                explanation: 'Problem: The hobbies and languages are independent of each other, but storing them together produces unnecessary combinations.'
            }
        }, {
            description: 'Separate the independent multivalued information', codeExamples: [
                {description: 'Table 1: StudentHobbies', code: `CREATE TABLE StudentHobbies (\n    StudentID INT,\n    Hobby VARCHAR(100),\n\n    PRIMARY KEY (StudentID, Hobby)\n);`},
                {description: 'Table 2: StudentLanguages', code: `CREATE TABLE StudentLanguages (\n    StudentID INT,\n    Language VARCHAR(100),\n\n    PRIMARY KEY (StudentID, Language)\n);`},
                {description: 'Example: Insert Data', code: `INSERT INTO StudentHobbies VALUES\n(101, 'Reading'),\n(101, 'Swimming');\n
INSERT INTO StudentLanguages VALUES\n(101, 'English'),\n(101, 'Filipino');`},
            ], outputExamples: [
                {description: 'StudentHobbies Table', outputCode: `| StudentID | Hobby    |\n| --------- | -------- |\n| 101       | Reading  |\n| 101       | Swimming |`},
                {description: 'StudentLanguages Table', outputCode: `| StudentID | Language |\n| --------- | -------- |\n| 101       | English  |\n| 101       | Filipino |`},
            ], explanation: 'Hobbies and languages are now stored independently. This removes unnecessary combinations and satisfies 4NF, assuming the two multivalued dependencies are independent and there are no other violating dependencies.'
        }]
    }, {
        title: 'Fifth Normal Form (5NF)', definitions: [
            'Fifth Normal Form (5NF), also known as Project-Join Normal Form (PJNF), is a level of database normalization that eliminates certain types of redundancy caused by join dependencies.',
            'A table is in 5NF when every non-trivial join dependency is implied by its candidate keys.',
            'In simpler terms, a table should not be divided further into smaller tables unless those tables can be joined back together without losing or incorrectly creating information.'
        ], examples: [{
            description: 'Suppose a company records which suppliers provide which parts to different projects.', 
            codeExample: {description: 'SupplierPartProject Table', code: `| SupplierID | PartID | ProjectID |
| ---------- | ------ | --------- |
| S01        | P01    | J01       |
| S01        | P02    | J01       |
| S02        | P01    | J02       |
| S02        | P03    | J02       |`},
            explanation: 'For illustration, assume the business rules guarantee that the valid supplier-part-project combinations are determined by three pairwise relationships.'
        }, {
            description: 'Separate the relationships into three tables', codeExamples: [
                {description: 'Table 1: SupplierPart', code: `CREATE TABLE SupplierPart (\n    SupplierID VARCHAR(10),\n    PartID VARCHAR(10),\n\n    PRIMARY KEY (SupplierID, PartID)\n);`},
                {description: 'Table 2: SupplierProject', code: `CREATE TABLE SupplierProject (\n    SupplierID VARCHAR(10),\n    ProjectID VARCHAR(10),\n\n    PRIMARY KEY (SupplierID, ProjectID)\n);`},
                {description: 'Table 3: PartProject', code: `CREATE TABLE PartProject (\n    PartID VARCHAR(10),\n    ProjectID VARCHAR(10),\n\n    PRIMARY KEY (PartID, ProjectID)\n);`},
            ], outputExamples: [
                {description: 'SupplierPart', outputCode: `| SupplierID | PartID |
| ---------- | ------ |
| S01        | P01    |
| S01        | P02    |
| S02        | P01    |
| S02        | P03    |`},
                {description: 'SupplierProject', outputCode: `| SupplierID | ProjectID |
| ---------- | --------- |
| S01        | J01       |
| S02        | J02       |`},
                {description: 'PartProject', outputCode: `| PartID | ProjectID |
| ------ | --------- |
| P01    | J01       |
| P02    | J01       |
| P01    | J02       |
| P03    | J02       |`},
            ], explanations: [
                'The original relationship is divided into three smaller relationships.',
                'However, this decomposition is valid only if the business rules guarantee that joining these three tables reconstructs exactly the original records without introducing additional combinations.',
                '**Important:** 5NF is an advanced normalization concept. It should not be applied automatically to every database because the decomposition must preserve the original information.'
            ]
        }]
    }, {
        title: 'Summary of All Normal Forms', definition: 'The following table summarizes the different normal forms and their requirements.', table: {
            th: ['Normal Form', 'Main Requirement', 'Problem Eliminated'], td: [
                ['1NF', 'Each cell contains one atomic value.', 'Repeating groups and multiple values in one cell'],
                ['2NF', '1NF and no partial dependencies of non-key attributes.', 'Partial dependency'],
                ['3NF', '2NF and no transitive dependency of non-key attributes.', 'Transitive dependency'],
                ['BCNF', 'Every determinant is a superkey.', 'Certain remaining functional dependency anomalies'],
                ['4NF', 'BCNF and no non-trivial multivalued dependency with a non-superkey determinant.', 'Independent multivalued dependencies'],
                ['5NF', 'Every non-trivial join dependency is implied by candidate keys.', 'Join dependency redundancy']
            ]
        }
    }, {
        title: 'Database Anomalies', definition: 'Database anomalies are problems that occur when a database contains unnecessary redundancy or poorly structured tables. There are three common types.',
        lists: [
            {
                header: 'A. Insertion Anomaly', definitions: [
                    'Occurs when a user cannot insert new information into a table without providing unrelated information.',
                    '**Example:** Suppose a table stores both student and course information. A new course cannot be recorded until a student enrolls in it, because the table requires a student record.',
                    '**Solution:** Separate student information from course information.'
                ]
            }, {
                header: 'B. Update Anomaly', definitions: [
                    '**Definition:** Occurs when the same information is stored in multiple records and must be updated in several places.',
                    '**Example:** If a department changes its name from IT to Information Technology, every employee record containing the old department name must be updated.',
                    '**Solution:** Store department information in a separate Departments table and reference it using a foreign key.'
                ]
            }, {
                header: 'C. Deletion Anomaly', definitions: [
                    '**Definition:** Occurs when deleting a record unintentionally removes other important information.',
                    '**Example:** If a student is the only student enrolled in a particular course, deleting that student\'s enrollment might also remove the only stored information about that course.',
                    '**Solution:** Store course information separately from student enrollment records.'
                ]
            }, {
                header: 'Summary of Database Anomalies', table: {
                    th: ['Anomaly', 'Meaning', 'Solution'], td: [
                        ['Insertion', 'Difficulty adding information independently.', 'Separate related entities into tables.'],
                        ['Update', 'Repeated information must be updated in multiple records.', 'Store information in one appropriate table.'],
                        ['Deletion', 'Removing a record accidentally removes other information.', 'Separate independent information.']
                    ]
                }
            }
        ]
    }, {
        title: 'Complete SQL Normalization Example', definitions: [
            'This example demonstrates how a database can be organized into 3NF using SQL.',
            '**Scenario:** A school needs a database to manage students, courses, and enrollments.'
        ], lists: [
            {
                header: 'Step 1: Create the database', example: {
                    codeExample: {code: `CREATE DATABASE SchoolDB;\n\nUSE SchoolDB;`, explanations: [
                        '`CREATE DATABASE` creates a new database.',
                        '`SchoolDB` is the database name.',
                        '`USE` selects the database for subsequent SQL operations.'
                    ]}
                }
            }, {
                header: 'Step 2: Create the Students table', example: {
                    codeExample: {code: `CREATE TABLE Students (\n    StudentID INT PRIMARY KEY,\n    StudentName VARCHAR(100),\n    Age INT\n);`}
                }
            }, {
                header: 'Step 3: Create the Courses table', example: {
                    codeExample: {code: `CREATE TABLE Courses (\n    CourseID INT PRIMARY KEY,\n    CourseName VARCHAR(100)\n);`}
                }
            }, {
                header: 'Step 4: Create the Enrollment table', example: {
                    codeExample: {code: `CREATE TABLE Enrollment (
    EnrollmentID INT PRIMARY KEY,
    StudentID INT,
    CourseID INT,
    Grade VARCHAR(5),\n
    FOREIGN KEY (StudentID)\n        REFERENCES Students(StudentID),\n
    FOREIGN KEY (CourseID)\n        REFERENCES Courses(CourseID)
);`}
                }
            }, {
                header: 'Step 5: Insert sample records', example: {
                    codeExample: {code: `INSERT INTO Students VALUES\n(101, 'John', 20),\n(102, 'Mary', 21),\n(103, 'David', 19);\n
INSERT INTO Courses VALUES\n(1, 'Mathematics'),\n(2, 'Science'),\n(3, 'English');\n
INSERT INTO Enrollment VALUES\n(1, 101, 1, 'A'),\n(2, 101, 2, 'B'),\n(3, 102, 1, 'A'),\n(4, 103, 3, 'B');`}
                }
            }, {
                header: 'Step 6: Retrieve the normalized data', example: {
                    codeExample: {code: `SELECT
    Students.StudentID,
    Students.StudentName,
    Courses.CourseName,
    Enrollment.Grade
FROM Enrollment

INNER JOIN Students
    ON Enrollment.StudentID = Students.StudentID

INNER JOIN Courses
    ON Enrollment.CourseID = Courses.CourseID;`}, 
                    outputExample: {
                        outputCode: `Query successful

| StudentID | StudentName | CourseName  | Grade |
| --------- | ----------- | ----------- | ----- |
| 101       | John        | Mathematics | A     |
| 101       | John        | Science     | B     |
| 102       | Mary        | Mathematics | A     |
| 103       | David       | English     | B     |`, explanations: [
                            'The Students table stores student information.',
                            'The Courses table stores course information.',
                            'The Enrollment table connects students and courses.',
                            'Primary keys uniquely identify records.',
                            'Foreign keys establish relationships between tables.',
                            '`INNER JOIN` retrieves related information from the three tables.'
                        ]
                    }, explanation: 'The design satisfies 3NF under the stated assumptions because each table stores information about one entity or relationship, and non-key attributes depend on the keys of their respective tables.'
                }
            }
        ]
    }, {
        title: 'Important SQL Syntax Used in Normalization', definition: 'Normalization itself is a database design process, not a specific SQL command. The following SQL commands are used to implement a normalized database structure.', 
        table: {
            th: ['SQL Syntax', 'Definition', 'Purpose'], td: [
                ['`CREATE DATABASE`', 'Creates a database.', 'Establishes a database.'],
                ['`USE`', 'Selects a database.', 'Specifies the active database.'],
                ['`CREATE TABLE`', 'Creates a table.', 'Organizes database information.'],
                ['`PRIMARY KEY`', 'Defines a unique identifier.', 'Prevents duplicate key values.'],
                ['`FOREIGN KEY`', 'Defines a relationship.', 'Connects related tables.'],
                ['`REFERENCES`', 'Specifies the referenced key.', 'Establishes referential integrity.'],
                ['`INSERT INTO`', 'Adds records.', 'Stores information.'],
                ['`SELECT`', 'Retrieves records.', 'Displays information.'],
                ['`INNER JOIN`', 'Combines matching records.', 'Retrieves related information.'],
                ['`ALTER TABLE`', 'Modifies a table structure.', 'Adds or changes constraints and columns.']
            ]
        }
    }, {
        title: 'Differences Between 1NF, 2NF, and 3NF', definition: 'These three normal forms are particularly important in introductory database design.', table: {
            th: ['Comparison', '1NF', '2NF', '3NF'], td: [
                ['Atomic values', 'Required', 'Required', 'Required'],
                ['No repeating groups', 'Required', 'Required', 'Required'],
                ['No partial dependencies', 'Not required', 'Required', 'Required'],
                ['No transitive dependencies', 'Not required', 'Not required', 'Required'],
                ['Main objective', 'Organize individual values.', 'Remove partial dependencies.', 'Remove transitive dependencies.']
            ], explanation: <ul>Easy way to remember:
                <li><code>1NF</code>: One cell, one value.</li>
                <li><code>2NF</code>: Depend on the whole key.</li>
                <li><code>3NF</code>: Depend on the key, not on another non-key attribute.</li>
            </ul>
        }
    }, {
        title: 'Key Takeaways', definitionsOrderly: [
            'SQL Normalization organizes data into properly structured relational tables.',
            'Its primary purpose is to reduce redundancy and improve data integrity.',
            'Primary keys identify records uniquely.',
            'Foreign keys establish relationships between tables.',
            'Functional dependencies describe relationships between database attributes.',
            '1NF eliminates repeating groups and multiple values in a cell.',
            '2NF eliminates partial dependencies.',
            '3NF eliminates transitive dependencies.',
            'BCNF requires every determinant to be a superkey.',
            '4NF eliminates problematic independent multivalued dependencies.',
            '5NF eliminates certain redundancies caused by join dependencies.',
            'Normalization helps prevent insertion, update, and deletion anomalies.'
        ]
    }, {
        title: 'References', references: [
            'IBM – [What Is Database Normalization?](https://www.ibm.com/think/topics/database-normalization/jcr%3Acontent?utm_source=chatgpt.com) - Explains database normalization, redundancy, and normal forms.',
            'Microsoft – [Database Design Basics](https://support.microsoft.com/en-us/access/database-design-basics?ad=us\&rs=en-us\&ui=en-us\&utm_source=chatgpt.com) - Discusses 1NF, 2NF, 3NF, and database design principles.',
            '[Database Design – Chapter 12: Normalization](https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/?utm_source=chatgpt.com) - Covers normalization concepts, functional dependencies, and normal forms.',
            '[Aalto OpenCS – Normalization: From Anomalies to Normal Forms](https://opencs.aalto.fi/en/courses/databases/part-8/4-normalization?utm_source=chatgpt.com) - Explains functional dependencies and the practical normalization process.',
            '[CMS – Data Management Operating Procedures and Guidelines](https://www.cms.gov/Research-Statistics-Data-and-Systems/CMS-Information-Technology/DataAdmin/Downloads/OperatingProceduresGuidelines.pdf?utm_source=chatgpt.com#page=25) - Provides guidelines for database normalization.'
        ]
    }
]
/*
Research note: The examples use illustrative data and standard relational database concepts. SQL data types and some implementation details may vary depending on the database management system, such as MySQL, PostgreSQL, SQL Server, or SQLite.
**Suggested next study topic:** Entity Relationship Diagrams (ERD) and Database Relationships. These topics complement normalization because they explain how normalized tables are connected through primary keys, foreign keys, and one-to-one, one-to-many, and many-to-many relationships.
*/