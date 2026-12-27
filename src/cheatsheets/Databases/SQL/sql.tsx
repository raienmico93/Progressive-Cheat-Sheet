const contentProps = {
    name: "SQL",
    color: "#aaa",
}

import { lazy, Suspense } from 'react';
import { type Components } from "../../../components/Documentation";

const Topic = (topic: string, docList?: Components[]) => {
    const Content = lazy(() => import('../../../components/Content'));
    const NotFound = lazy(() => import('../../../components/NotFound'));

    return {
        topic: topic,
        get element() { return <Suspense fallback={<div>Loading...</div>}>
            {docList ? <Content title={this.topic} {...contentProps} docLists={docList}/> : <NotFound/>}
        </Suspense> }
    }
}

export const SQLTopics = [
    {
        chapterTitle: `Basics`, topics: [
            {...Topic("Introduction", SQLIntro)}, 
            {...Topic("RDBMS Concepts", RDBMSConcepts)},
            {...Topic("Setup", Setup)},
            {...Topic("Syntax", Setup)},
            {...Topic("Data Types", SQLDataTypes), subtopics: [
                {...Topic("Numerical Data Types", SQLNumericalDataTypes)}, 
                {...Topic("String Data Types", SQLStringDataTypes)}, 
                {...Topic("Binary Data Types", SQLBinaryDataTypes)}, 
                {...Topic("Date and Time Data Types", SQLDateAndTimeDataTypes)}, 
                {...Topic("Boolean Data Types", SQLBooleanDataTypes)}, 
                {...Topic("Specialized Data Types", SQLSpecializedDataTypes)},
            ]}, 
            {...Topic("Operators", SQLComments)},
            {...Topic("Aliases", SQLAlias)}, 
            {...Topic("Expressions", SQLExpressions)}, 
            {...Topic("Comments", SQLComments)},
        ]
    }, {
        chapterTitle: "Database Management", topics: [
            {...Topic("Create Database", SQLCreateDB)}, 
            {...Topic("Show Databases", SQLShowDB)}, 
            {...Topic("Use Database", SQLUseDB)}, 
            {...Topic("Drop Database", SQLDropDB)},
            {...Topic("Alter Database", SQLAlterDB)},
            {...Topic("Rename Database", SQLRenameDB)},
        ]
    }, {
        chapterTitle: "Table Management", topics: [
            {...Topic("Create Table", SQLCreateTable)}, 
            {...Topic("Drop Table", SQLDropTable)}, 
            {...Topic("Alter Table", SQLAlterTable)}, 
            {...Topic("Rename Table", SQLRenameTable)}, 
            {...Topic("Truncate Table", SQLTruncateTable)},
            {...Topic("Constraints", SQLConstraints)},
        ]
    }, {
        chapterTitle: "Query Fundamentals", topics: [
            {...Topic("Selecting Data", SQLSelect)}, 
            {...Topic("Filtering Data", SQLWhere), subtopics: [
                {...Topic("BETWEEN", SQLRange)},
                {...Topic("IN", SQLMembership)}, 
                {...Topic("LIKE", SQLPattern)}, 
                {...Topic("Null Handling", SQLNullHandling)}, 
            ]}, 
            {...Topic("Sorting Data", SQLOrderBy)},
            {...Topic("Limiting Results", SQLLimitingResults)},
            {...Topic("Removing Duplicates", SQLRemovingDuplicates)}
        ]
    }, {
        chapterTitle: "Data Manipulation", topics: [
            {...Topic("INSERT", SQLInsert)}, 
            {...Topic("UPDATE", SQLUpdate)}, 
            {...Topic("DELETE", SQLDelete)}
        ]
    }, {
        chapterTitle: "Aggregation and Grouping", topics: [
            {...Topic("Aggregate Functions", SQLAggregateFunctions)}, 
            {...Topic("GROUP BY", SQLGroupBy)},  // Grouping Data
            {...Topic("HAVING", SQLHaving)},     // Filtering Groups
            {...Topic("Advanced Aggregation", SQLAdvancedAggregation)}, 
        ]
    }, {
        chapterTitle: "Joins and Sets", topics: [
            {...Topic("JOIN", SQLJoins)},
            {...Topic("Sets", SQLSetOperators)},
        ]
    }, {
        chapterTitle: "Keys, Indexes, and Views", topics: [
            {...Topic("Keys", SQLKeys), subtopics: [
                {...Topic("Unique Key", SQLIntro)}, 
                {...Topic("Primary Key", SQLIntro)}, 
                {...Topic("Foreign Key", SQLIntro)}, 
                {...Topic("Composite Key", SQLIntro)}, 
                {...Topic("Alternate Key", SQLIntro)},
            ]}, 
            {...Topic("Indexes", SQLIndexes), subtopics: [
                {...Topic("Create Index", SQLIntro)}, 
                {...Topic("Drop Index", SQLIntro)}, 
                {...Topic("Show Indexes", SQLIntro)}, 
                {...Topic("Unique Index", SQLIntro)},
                {...Topic("Clustered Index", SQLIntro)},
                {...Topic("Non-Clustered Index", SQLIntro)}, 
            ]}, 
            {...Topic("Views", SQLViews), subtopics: [
                {...Topic("Create Views", SQLIntro)}, 
                {...Topic("Update Views", SQLIntro)}, 
                {...Topic("Drop Views", SQLIntro)}, 
                {...Topic("Rename Views", SQLIntro)}, 
                {...Topic("Materialized Views", SQLIntro)}, 
            ]}, 
        ]
    }, {
        chapterTitle: "Function Reference", topics: [
            {...Topic("Aggregate Functions", SQLAggregateFunctions)}, 
            {...Topic("String Functions", SQLStringFunc)}, 
            {...Topic("Date Functions", SQLDateFunc)}, 
            {...Topic("Numeric Functions", SQLNumericFunc)}, 
            {...Topic("Window Functions", SQLWindowFunc)}, 
            {...Topic("Statistical Functions", SQLStatFunc)},
            {...Topic("Logical Functions", SQLInsert)}, 
            {...Topic("Cursor Functions", SQLUpdate)}, 
            {...Topic("JSON Functions", SQLDelete)},
            {...Topic("Conversion Functions", SQLInsert)}, 
            {...Topic("Datatype Functions", SQLUpdate)}, 
        ]
    }, {
        chapterTitle: "Advanced Features", topics: [
            {...Topic("Database Design and Normalization", SQLNormalization)}, 
            {...Topic("Conditional Logic", SQLConditionalLogic)}, 
            {...Topic("Subqueries", SQLSubqueries)}, 
            {...Topic("Stored Procedures", SQLStoredProcedure)}, 
            {...Topic("Transactions", SQLTransaction)}, 
            {...Topic("Data Integrity", SQLDataIntegrity)}, 
            {...Topic("Cursors", SQLUpdate)}, 
            {...Topic("CTEs", SQLCommonTableExp)}, 
            {...Topic("Sequences", SQLSequences)},
            {...Topic("Auto Increment", SQLInsert)}, 
            {...Topic("Date and Time", SQLUpdate)}, 
            {...Topic("Injection", SQLInjection)}, 
            {...Topic("Hosting", SQLHosting)}, 
            {...Topic("Performance Tuning", SQLUpdate)}, 
        ]
    },
]

import LayoutPage from "../../../components/Layout";
import { SQLIntro } from "./Basics/Intro";
import { SQLConstraints } from "./DDL/Constraints";
import { SQLBinaryDataTypes, SQLBooleanDataTypes, SQLDataTypes, SQLDateAndTimeDataTypes, 
    SQLNumericalDataTypes, SQLSpecializedDataTypes, SQLStringDataTypes } from "./DDL/DataTypes";
import { SQLAlterDB, SQLCreateDB, SQLDropDB, SQLRenameDB, SQLShowDB, SQLUseDB } from "./DDL/Database";
import { SQLAlterTable, SQLCreateTable, SQLDropTable, SQLRenameTable, SQLTruncateTable } from "./DDL/Tables";
import { SQLDelete } from "./DML/delete";
import { SQLInsert } from "./DML/insert";
import { SQLUpdate } from "./DML/update";
import { SQLAggregateFunctions } from "./DQL/aggregate-functions";
import { SQLAlias } from "./DQL/alias";
import { SQLGroupBy, SQLHaving } from "./DQL/group-by";
import { SQLJoins } from "./DQL/joins";
import { SQLOrderBy } from "./DQL/order-by";
import { SQLSelect } from "./DQL/select";
import { SQLWhere } from "./DQL/where";
import { SQLComments } from "./Basics/Comment";
import { SQLSetOperators } from "./DQL/set-operators";
import { SQLSubqueries } from "./DQL/subqueries";
import { RDBMSConcepts } from './Basics/RDBMSConcepts';
import { Setup } from './Basics/Setup';
import { SQLTransaction } from './Advanced/Transaction';
import { SQLKeys } from './Basics/Keys';
import { SQLIndexes } from './Advanced/Indexes';
import { SQLViews } from './Advanced/Views';
import { SQLCommonTableExp } from './Advanced/CTE';
import { SQLStringFunc } from './Functions/String';
import { SQLDateFunc } from './Functions/Date';
import { SQLNumericFunc } from './Functions/Numeric';
import { SQLStatFunc } from './Functions/Statisitcal';
import { SQLWindowFunc } from './Functions/Window';
import { SQLRange } from './DQL/Operators/Range';
import { SQLMembership } from './DQL/Operators/Membership';
import { SQLPattern } from './DQL/Operators/PatternMatching';
import { SQLNullHandling } from './DQL/NullHandling';
import { SQLConditionalLogic } from './Advanced/ConditionalLogic';
import { SQLSequences } from './Advanced/Sequences';
import { SQLExpressions } from './DQL/Expressions';
import { SQLDataIntegrity } from './Advanced/DataIntegrity';
import { SQLNormalization } from './Advanced/Normalization';
import { SQLInjection } from './Advanced/Injection';
import { SQLHosting } from './Advanced/Hosting';
import { SQLAdvancedAggregation } from './DQL/AdvancedAggregation';
import { SQLStoredProcedure } from './Advanced/StoredProcedure';
import { SQLLimitingResults } from './DQL/LimitingResults';
import { SQLRemovingDuplicates } from './DQL/RemovingDuplicates';

function Page (){return <LayoutPage topics={SQLTopics} {...contentProps}/>}
export default Page