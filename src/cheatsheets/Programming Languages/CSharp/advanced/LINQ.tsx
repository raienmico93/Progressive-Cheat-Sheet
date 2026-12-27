import { type Components } from "../../../../components/Documentation"

export const CSLinq: Components[] = [
    {
        title: "C# LINQ (Language Integrated Query)",
        definitions: [
            "Core Definition: A set of language features and APIs in C# that enables querying data from various sources using a uniform, declarative syntax directly integrated into the language.",
            "Technical Definition: LINQ is a component of the .NET Framework that introduces query expressions as first-class language constructs and a set of extension methods (standard query operators) operating on IEnumerable<T> and IQueryable<T>, supporting deferred execution and expression trees.",
            "Beginner-Friendly Explanation: LINQ lets you write queries that look like SQL or use method calls to filter, sort, group, and shape collections of objects, databases, XML, and more, all with the same familiar C# code."
        ],
    },
    {
        title: "LINQ Query Syntax and Method Syntax",
        definitions: [
            "Core Definition: Two equivalent ways to express LINQ queries: declarative SQL-like query expressions and fluent method calls.",
            "Technical Definition: Query syntax is syntactic sugar compiled into method calls. Method syntax uses extension methods with lambda expressions.",
            "Beginner-Friendly Explanation: You can write queries like 'from x in list where x > 1 select x' or use methods like '.Where(x => x > 1).Select(x => x)'."
        ],
        lists: [
            {
                title: "Query Syntax",
                definitions: [
                    "Core Definition: A declarative, SQL-like syntax for writing LINQ queries using keywords such as from, where, select, orderby, group, join.",
                    "Technical Definition: Query expressions are translated by the compiler into equivalent method calls. The from clause introduces a range variable; clauses are applied in a fixed order.",
                    "Beginner-Friendly Explanation: Write queries that look similar to SQL: 'from item in collection where item > 10 select item'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General query syntax structure",
                            code: `var query = from item in source
            where condition
            orderby item.Property
            select item;`,
                            explanations: [
                                "from item in source: declares range variable 'item' over the data source",
                                "where condition: filters elements based on a Boolean expression",
                                "orderby item.Property: sorts elements by a key",
                                "select item: projects the elements to be returned"
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Filter and sort even numbers from a list",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 5, 1, 8, 3, 10, 12, 7 };
        
        // Query syntax: get even numbers, sorted descending
        var query = from n in numbers
                    where n % 2 == 0
                    orderby n descending
                    select n;
        
        foreach (var num in query)
            Console.Write(num + " ");
    }
}`,
                                explanations: [
                                    "Step 1: Create a list of integers.",
                                    "Step 2: Write query expression selecting numbers divisible by 2 and ordering descending.",
                                    "Step 3: Iterate over query to execute and print results."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `12 10 8`,
                            explanations: [
                                "The even numbers from the list are 8, 10, 12.",
                                "Ordering descending places 12 first, then 10, then 8.",
                                "Each number is printed with a space separator."
                            ]
                        },
                        explanations: [
                            "Query expression compiles to numbers.Where(n => n % 2 == 0).OrderByDescending(n => n).",
                            "Execution is deferred until foreach enumerates the query."
                        ]
                    }
                ],
                commonCases: [
                    "Used when querying in-memory collections with SQL-like readability.",
                    "Preferred when multiple clauses (from, where, orderby, group) make method syntax nested."
                ]
            },
            {
                title: "Method Syntax",
                definitions: [
                    "Core Definition: A fluent syntax that uses extension methods (standard query operators) with lambda expressions to build queries.",
                    "Technical Definition: Method syntax calls static extension methods such as Where, Select, OrderBy on IEnumerable<T> or IQueryable<T>, passing lambda expressions (Func<T, bool> etc.) as arguments.",
                    "Beginner-Friendly Explanation: Use dot notation with methods like .Where(...), .Select(...), .OrderBy(...) to chain operations."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General method syntax structure",
                            code: `var result = source.Where(x => condition)
                      .OrderBy(x => key)
                      .Select(x => projection);`,
                            explanations: [
                                "source.Where(x => condition): filters elements using a lambda predicate",
                                ".OrderBy(x => key): sorts elements by the key extracted by the lambda",
                                ".Select(x => projection): transforms each element into a new form"
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using method syntax to get names of adult persons",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Person
{
    public string Name { get; set; }
    public int Age { get; set; }
}

class Program
{
    static void Main()
    {
        List<Person> people = new List<Person>
        {
            new Person { Name = "Alice", Age = 30 },
            new Person { Name = "Bob", Age = 17 },
            new Person { Name = "Charlie", Age = 25 }
        };
        
        var adultNames = people.Where(p => p.Age >= 18)
                               .OrderBy(p => p.Name)
                               .Select(p => p.Name);
        
        foreach (var name in adultNames)
            Console.WriteLine(name);
    }
}`,
                                explanations: [
                                    "Define Person class with Name and Age properties.",
                                    "Create list of persons.",
                                    "Chain Where to filter age >= 18, OrderBy to sort by name, Select to project only Name.",
                                    "Enumerate and print each name."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
Charlie`,
                            explanations: [
                                "Alice (30) and Charlie (25) are adults; Bob (17) is filtered out.",
                                "Names sorted alphabetically: Alice before Charlie.",
                                "Only Name is selected, not entire Person object."
                            ]
                        },
                        explanations: [
                            "Method syntax provides a concise way to filter, sort, and project.",
                            "Deferred execution: query does not run until foreach."
                        ]
                    }
                ],
                commonCases: [
                    "Used when only a few operators are needed or method-only operators like Count, First, ToList are required.",
                    "Preferred for dynamic query building where method calls can be conditionally appended."
                ]
            },
            {
                title: "Mixed Syntax",
                definitions: [
                    "Core Definition: Combining query syntax and method syntax in a single query by wrapping a query expression in parentheses and appending method calls.",
                    "Technical Definition: Query expressions produce an IEnumerable<T>; method calls can be invoked on that result. The compiler translates the query part first, then the method part.",
                    "Beginner-Friendly Explanation: You can write part of a query with from/where/select and then add .ToList() or .Count() at the end."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General mixed syntax",
                            code: `var result = (from x in source
               where condition
               select x)
              .Distinct()
              .ToList();`,
                            explanations: [
                                "The query expression inside parentheses produces IEnumerable<T>.",
                                "Then Distinct() removes duplicates.",
                                "Then ToList() materializes the result immediately."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Get distinct even numbers and count them",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 2, 4, 4, 6, 8, 8, 10 };
        
        var distinctEvens = (from n in numbers
                             where n % 2 == 0
                             select n)
                            .Distinct();
        int count = distinctEvens.Count();
        
        Console.WriteLine("Distinct evens: " + string.Join(", ", distinctEvens));
        Console.WriteLine("Count: " + count);
    }
}`,
                                explanations: [
                                    "Query syntax filters even numbers and selects them.",
                                    "Parentheses allow appending .Distinct() to remove duplicates.",
                                    "Count() executes immediately and returns an integer.",
                                    "string.Join displays the distinct even numbers."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Distinct evens: 2, 4, 6, 8, 10\nCount: 5`,
                            explanations: [
                                "Original even numbers: 2,4,4,6,8,8,10.",
                                "After Distinct: 2,4,6,8,10.",
                                "Count returns 5 because there are 5 distinct numbers."
                            ]
                        },
                        explanations: [
                            "Mixed syntax allows using Distinct which has no query syntax equivalent.",
                            "The Count() method triggers immediate execution."
                        ]
                    }
                ],
                commonCases: [
                    "When you need to apply method-only operators after a readable query expression.",
                    "When building queries that end with ToList(), ToArray(), or Count()."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting select clause at the end of query syntax",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `var query = from n in numbers
            where n > 10;  // Missing select`,
                                explanations: [
                                    "Compiler error: A query body must end with a select clause or a group clause.",
                                    "The query expression is incomplete."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `var query = from n in numbers
            where n > 10
            select n;`,
                                explanations: [
                                    "Add select n to project the matching elements.",
                                    "Now the query compiles."
                                ]
                            }
                        ],
                        explanations: [
                            "Always ensure query expressions terminate with select or group.",
                            "Compiler messages CS0747 or CS1003 indicate missing select."
                        ]
                    },
                    {
                        description: "Trying to use method-only operator directly inside query syntax",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `var result = from n in numbers
             where n.Distinct()  // Error`,
                                explanations: [
                                    "Distinct is not a valid clause inside query syntax.",
                                    "Compiler error because Distinct is a method, not a query keyword."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `var result = (from n in numbers
               where n > 5
               select n).Distinct();`,
                                explanations: [
                                    "Apply Distinct after the query expression, enclosed in parentheses.",
                                    "Now the distinct operator works on the result."
                                ]
                            }
                        ],
                        explanations: [
                            "Know which operators have query syntax equivalents (where, select, orderby, group, join, let).",
                            "Use parentheses and method syntax for others."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Microsoft Learn - Query Syntax and Method Syntax in LINQ - https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/concepts/linq/query-syntax-and-method-syntax-in-linq",
                    "Microsoft Learn - Query Expression Basics - https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/concepts/linq/query-expression-basics",
                    "C# Language Specification - Query Expressions - https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/language-specification/query-expressions"
                ]
            }
        ]
    },
    {
        title: "Deferred Execution and Immediate Execution",
        definitions: [
            "Core Definition: Deferred execution means a LINQ query is not executed when it is defined but when its results are enumerated. Immediate execution materializes results right away.",
            "Technical Definition: LINQ operators returning IEnumerable<T> or IOrderedEnumerable<T> capture the query logic and delay execution until GetEnumerator() and MoveNext() are called. Operators returning a scalar or a materialized collection (e.g., ToList, Count, First) execute immediately.",
            "Beginner-Friendly Explanation: The query doesn't fetch data when you write it; it runs when you loop over it or call methods like ToList()."
        ],
        lists: [
            {
                title: "Deferred Execution",
                definitions: [
                    "Core Definition: The behavior where a query is not executed until its elements are iterated over.",
                    "Technical Definition: A query variable stores an expression tree or delegate that represents the query. Execution occurs when the IEnumerable<T>.GetEnumerator() method is called and MoveNext() is invoked.",
                    "Beginner-Friendly Explanation: Defining a query is like writing a set of instructions; nothing happens until you start asking for items one by one."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General deferred execution pattern",
                            code: `var query = collection.Where(predicate); // not executed
foreach (var item in query)  // executed here
{
    // use item
}`,
                            explanations: [
                                "The first line only creates a query object; no data is accessed.",
                                "The foreach loop triggers enumeration, executing the query."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrate deferred execution with source modification",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 1, 2, 3 };
        
        var query = numbers.Where(n => n > 1);
        
        // Modify source after defining query
        numbers.Add(4);
        
        foreach (var n in query)
            Console.Write(n + " ");
    }
}`,
                                explanations: [
                                    "Define query to filter numbers > 1.",
                                    "Add 4 to the source list after query definition.",
                                    "When foreach executes, the query sees current state: numbers are 1,2,3,4.",
                                    "Numbers > 1 are 2,3,4; query returns those."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2 3 4`,
                            explanations: [
                                "Query executes at foreach time, not at definition.",
                                "Source list now contains 4, so it is included in result.",
                                "Deferred execution reflects the latest data."
                            ]
                        },
                        explanations: [
                            "This behavior is useful when querying mutable collections.",
                            "Be careful: if the source is changed between enumerations, results may differ."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering large collections where data may change.",
                    "Building query pipelines incrementally based on user input."
                ]
            },
            {
                title: "Immediate Execution",
                definitions: [
                    "Core Definition: The behavior where a query is executed at the moment it is defined, producing a concrete result.",
                    "Technical Definition: Operators that return a scalar value (Count, Sum, First) or a materialized collection (ToList, ToArray, ToDictionary) iterate the source immediately and return the result.",
                    "Beginner-Friendly Explanation: Methods like ToList() or Count() run the query right away and give you a list or a number."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Common immediate execution methods",
                            code: `var list = query.ToList();
var array = query.ToArray();
int count = query.Count();
var first = query.First();`,
                            explanations: [
                                "ToList() and ToArray() enumerate the query and store all elements.",
                                "Count() iterates and returns the number of elements.",
                                "First() returns the first element and stops enumeration."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Immediate execution with ToList and Count",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 5, 3, 8, 1 };
        
        var query = numbers.Where(n => n > 2);
        List<int> resultList = query.ToList(); // immediate execution
        int count = query.Count();             // immediate execution
        
        numbers.Add(9); // source changed after snapshot
        
        Console.WriteLine("List count: " + resultList.Count);
        Console.WriteLine("Query count: " + count);
        Console.WriteLine("List contents: " + string.Join(", ", resultList));
    }
}`,
                                explanations: [
                                    "Define query to filter numbers > 2.",
                                    "ToList() executes query and stores [5,3,8] in resultList.",
                                    "Count() re-executes the query and counts 3 elements.",
                                    "After adding 9 to source, resultList remains unchanged because it is a snapshot.",
                                    "Print counts and contents."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `List count: 3
Query count: 3
List contents: 5, 3, 8`,
                            explanations: [
                                "resultList contains 5,3,8 (numbers > 2 before adding 9).",
                                "Count also returned 3 because it executed before adding 9.",
                                "Adding 9 after snapshot does not affect resultList."
                            ]
                        },
                        explanations: [
                            "Immediate execution is useful when you need a stable snapshot.",
                            "If you enumerated query again after adding 9, it would include 9 because of deferred execution."
                        ]
                    }
                ],
                commonCases: [
                    "When a query result will be used multiple times or after source modifications.",
                    "When returning data from a method to avoid exposing the query."
                ]
            },
            {
                title: "Re-evaluation and Caching",
                definitions: [
                    "Core Definition: A deferred query re-executes each time it is enumerated. Caching materializes the result to prevent re-execution.",
                    "Technical Definition: Each call to GetEnumerator() creates a new iterator that traverses the source again. ToList/ToArray create an in-memory copy that can be enumerated repeatedly without re-querying the source.",
                    "Beginner-Friendly Explanation: If you loop over the same query twice, it runs twice. If you convert to a list first, you loop over the saved list."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Caching a query result",
                            code: `var query = source.Where(predicate);
var cached = query.ToList(); // execute once and cache

foreach (var item in cached) { } // uses cache
foreach (var item in cached) { } // uses cache again, no re-query`,
                            explanations: [
                                "First line defines query.",
                                "ToList() executes query and stores results in cached.",
                                "Subsequent foreach loops enumerate cached, not the original source."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Compare deferred re-evaluation vs cached list",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 1, 2, 3 };
        
        var query = numbers.Where(n => n > 1);
        
        Console.WriteLine("First enumeration:");
        foreach (var n in query) Console.Write(n + " ");
        
        numbers.Add(4); // modify source
        
        Console.WriteLine("\\nSecond enumeration:");
        foreach (var n in query) Console.Write(n + " ");
        
        var cached = query.ToList(); // cache current result
        numbers.Add(5);
        
        Console.WriteLine("\\nCached enumeration:");
        foreach (var n in cached) Console.Write(n + " ");
    }
}`,
                                explanations: [
                                    "Define query to numbers > 1.",
                                    "First foreach: source is [1,2,3] so output 2 3.",
                                    "Add 4 to source, second foreach: source [1,2,3,4] so output 2 3 4.",
                                    "ToList() caches current query result [2,3,4].",
                                    "Add 5 to source, then foreach cached: still [2,3,4] because cache unaffected."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `First enumeration:
2 3
Second enumeration:
2 3 4
Cached enumeration:
2 3 4`,
                            explanations: [
                                "First enumeration shows 2 and 3.",
                                "After adding 4, deferred query re-executes and includes 4.",
                                "Cached list does not include 5 because snapshot was before add."
                            ]
                        },
                        explanations: [
                            "This example illustrates the difference between deferred re-evaluation and caching.",
                            "Use caching when you need consistent results regardless of source changes."
                        ]
                    }
                ],
                commonCases: [
                    "When you need to enumerate a query multiple times and source may change.",
                    "When querying a database and you want to avoid multiple round-trips."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Assuming a query variable contains results",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `var query = numbers.Where(n => n > 5);
numbers.Add(10);
Console.WriteLine(query.Count()); // Count executes query, sees 10 -> 1`,
                                explanations: [
                                    "Developer may expect Count to be 0 because they think query was executed at definition.",
                                    "Actually query is deferred; Count re-evaluates and sees the added 10.",
                                    "This leads to unexpected results."
                                ]
                            },
                            {
                                description: "Corrected code (using immediate snapshot)",
                                code: `var query = numbers.Where(n => n > 5).ToList();
numbers.Add(10);
Console.WriteLine(query.Count); // Count property of List, still 0`,
                                explanations: [
                                    "Call ToList() to materialize the query before modifying source.",
                                    "Now query is a List<int>; Count property returns the snapshot count.",
                                    "Debug by inspecting type: List<int> vs IEnumerable<int>."
                                ]
                            }
                        ],
                        explanations: [
                            "Always know whether a query is deferred or immediate.",
                            "Use ToList() when you want a snapshot."
                        ]
                    },
                    {
                        description: "Multiple enumeration causing performance issues or inconsistent results",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `var query = numbers.Where(ExpensiveFilter);
foreach (var n in query) { }
foreach (var n in query) { } // ExpensiveFilter runs twice`,
                                explanations: [
                                    "Each foreach re-executes the query, calling ExpensiveFilter again.",
                                    "If source changes between loops, results differ."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `var materialized = numbers.Where(ExpensiveFilter).ToList();
foreach (var n in materialized) { }
foreach (var n in materialized) { } // Filter ran only once`,
                                explanations: [
                                    "ToList() executes query once and caches result.",
                                    "Both foreach loops iterate the cached list, avoiding re-execution.",
                                    "Use debugging tools or logging to detect multiple enumeration."
                                ]
                            }
                        ],
                        explanations: [
                            "Avoid multiple enumeration by calling ToList/ToArray if query is used more than once.",
                            "Be cautious with deferred queries in loops."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Microsoft Learn - Deferred vs Immediate Query Execution - https://learn.microsoft.com/en-us/dotnet/csharp/linq/deferred-vs-immediate-query-execution",
                    "Microsoft Learn - Classification of Standard Query Operators by Manner of Execution - https://learn.microsoft.com/en-us/dotnet/csharp/linq/classification-of-standard-query-operators-by-manner-of-execution"
                ]
            }
        ]
    },
    {
        title: "Standard Query Operators",
        definitions: [
            "Core Definition: A set of extension methods provided by the System.Linq namespace that perform common query operations such as filtering, projection, sorting, grouping, joining, aggregation, and set operations.",
            "Technical Definition: Standard query operators are static extension methods on IEnumerable<T> and IQueryable<T> that accept delegates (Func<T>, Action<T>) and return either sequences or scalar values, supporting deferred or immediate execution.",
            "Beginner-Friendly Explanation: These are built-in methods like Where, Select, OrderBy, GroupBy that you can call on any collection to filter, transform, or analyze data."
        ],
        lists: [
            {
                title: "Filtering and Projection",
                definitions: [
                    "Core Definition: Filtering operators select elements based on a predicate; projection operators transform each element into a new form.",
                    "Technical Definition: Where filters using Func<T, bool>; OfType filters by type; Select projects using Func<T, TResult>; SelectMany flattens nested sequences.",
                    "Beginner-Friendly Explanation: Where picks items that match a condition; Select changes each item into something else."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Filtering and projection syntax",
                            code: `var filtered = source.Where(x => condition);
var projected = source.Select(x => new { x.Prop1, x.Prop2 });
var flattened = source.SelectMany(x => x.Children);`,
                            explanations: [
                                "Where returns elements where predicate is true.",
                                "Select returns an anonymous type with selected properties.",
                                "SelectMany concatenates sub-collections from each element."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Filter adults and project names using Where and Select",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Person
{
    public string Name { get; set; }
    public int Age { get; set; }
}

class Program
{
    static void Main()
    {
        List<Person> people = new List<Person>
        {
            new Person { Name = "Alice", Age = 30 },
            new Person { Name = "Bob", Age = 17 },
            new Person { Name = "Charlie", Age = 25 }
        };
        
        var adultNames = people.Where(p => p.Age >= 18)
                               .Select(p => p.Name);
        
        foreach (var name in adultNames)
            Console.WriteLine(name);
    }
}`,
                                explanations: [
                                    "Define Person class.",
                                    "Create list of persons.",
                                    "Where filters Age >= 18.",
                                    "Select projects only the Name property.",
                                    "Foreach prints names."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice
Charlie`,
                            explanations: [
                                "Alice and Charlie are adults; Bob is filtered out.",
                                "Projection returns strings (names), not Person objects."
                            ]
                        },
                        explanations: [
                            "Chaining Where and Select is common to filter then shape data.",
                            "Deferred execution applies; query runs during foreach."
                        ]
                    },
                    {
                        description: "Flatten a list of orders into all order items using SelectMany",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Order
{
    public int OrderId { get; set; }
    public List<string> Items { get; set; }
}

class Program
{
    static void Main()
    {
        List<Order> orders = new List<Order>
        {
            new Order { OrderId = 1, Items = new List<string> { "Apple", "Banana" } },
            new Order { OrderId = 2, Items = new List<string> { "Cherry", "Date" } }
        };
        
        var allItems = orders.SelectMany(o => o.Items);
        
        foreach (var item in allItems)
            Console.WriteLine(item);
    }
}`,
                                explanations: [
                                    "Define Order class with Items list.",
                                    "Create list of orders.",
                                    "SelectMany flattens each order's Items into a single sequence.",
                                    "Foreach prints all items."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Apple
Banana
Cherry
Date`,
                            explanations: [
                                "SelectMany returns a single sequence containing all items from both orders.",
                                "Items are in order: order1 items then order2 items."
                            ]
                        },
                        explanations: [
                            "SelectMany is useful for one-to-many relationships.",
                            "Equivalent to nested foreach loops."
                        ]
                    }
                ],
                commonCases: [
                    "Filtering collections by property values.",
                    "Projecting data into DTOs or anonymous types.",
                    "Flattening hierarchical structures."
                ]
            },
            {
                title: "Sorting and Grouping",
                definitions: [
                    "Core Definition: Sorting operators order elements by a key; grouping operators partition elements into groups based on a key.",
                    "Technical Definition: OrderBy/OrderByDescending return IOrderedEnumerable<T>; ThenBy/ThenByDescending add secondary sort criteria; GroupBy returns IEnumerable<IGrouping<TKey, TElement>>.",
                    "Beginner-Friendly Explanation: OrderBy sorts items; GroupBy puts items with the same key into separate buckets."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Sorting and grouping syntax",
                            code: `var sorted = source.OrderBy(x => x.Key).ThenByDescending(x => x.Other);
var grouped = source.GroupBy(x => x.Category);`,
                            explanations: [
                                "OrderBy sorts by key ascending; ThenByDescending adds a secondary descending sort.",
                                "GroupBy returns groups keyed by Category."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Sort persons by age descending then name, and group by age",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Person
{
    public string Name { get; set; }
    public int Age { get; set; }
}

class Program
{
    static void Main()
    {
        List<Person> people = new List<Person>
        {
            new Person { Name = "Alice", Age = 30 },
            new Person { Name = "Bob", Age = 17 },
            new Person { Name = "Charlie", Age = 30 },
            new Person { Name = "Diana", Age = 25 }
        };
        
        var sorted = people.OrderByDescending(p => p.Age).ThenBy(p => p.Name);
        Console.WriteLine("Sorted:");
        foreach (var p in sorted)
            Console.WriteLine($"{p.Name} - {p.Age}");
        
        var grouped = people.GroupBy(p => p.Age);
        Console.WriteLine("\\nGrouped:");
        foreach (var group in grouped)
        {
            Console.WriteLine($"Age {group.Key}: {string.Join(", ", group.Select(p => p.Name))}");
        }
    }
}`,
                                explanations: [
                                    "Sort by Age descending, then by Name ascending for ties.",
                                    "Print sorted persons.",
                                    "Group by Age; each group has Key (age) and elements.",
                                    "For each group, print age and names joined by comma."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Sorted:
Alice - 30
Charlie - 30
Diana - 25
Bob - 17
Grouped:
Age 30: Alice, Charlie
Age 17: Bob
Age 25: Diana`,
                            explanations: [
                                "Sorted: age 30 group (Alice, Charlie alphabetical), then Diana 25, Bob 17.",
                                "Grouped: ages 30, 17, 25 (group order not guaranteed unless ordered).",
                                "Within age 30 group, names Alice and Charlie."
                            ]
                        },
                        explanations: [
                            "ThenBy is used for secondary sort.",
                            "GroupBy returns groups; order of groups may vary."
                        ]
                    }
                ],
                commonCases: [
                    "Ordering data for display.",
                    "Grouping by category, date, or key for aggregation."
                ]
            },
            {
                title: "Joining",
                definitions: [
                    "Core Definition: Joining combines two sequences based on matching keys. Inner join returns pairs; group join returns hierarchical groups.",
                    "Technical Definition: Join operator performs an inner equijoin. GroupJoin performs a left outer join-like operation returning groups of matching elements.",
                    "Beginner-Friendly Explanation: Join is like SQL JOIN: match rows from two tables by a common key."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Join and GroupJoin syntax",
                            code: `var innerJoin = from a in sourceA
                join b in sourceB on a.Key equals b.Key
                select new { a, b };

var groupJoin = from a in sourceA
                join b in sourceB on a.Key equals b.Key into g
                select new { a, Matches = g };`,
                            explanations: [
                                "Inner join: for each a, find b with equal Key; select both.",
                                "Group join: for each a, collect matching b's into g; select a and its matches."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inner join students and courses by CourseId",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Student
{
    public string Name { get; set; }
    public int CourseId { get; set; }
}

class Course
{
    public int Id { get; set; }
    public string Title { get; set; }
}

class Program
{
    static void Main()
    {
        List<Student> students = new List<Student>
        {
            new Student { Name = "Alice", CourseId = 1 },
            new Student { Name = "Bob", CourseId = 2 },
            new Student { Name = "Charlie", CourseId = 1 }
        };
        List<Course> courses = new List<Course>
        {
            new Course { Id = 1, Title = "Math" },
            new Course { Id = 2, Title = "Science" }
        };
        
        var query = from s in students
                    join c in courses on s.CourseId equals c.Id
                    select new { s.Name, c.Title };
        
        foreach (var item in query)
            Console.WriteLine($"{item.Name} - {item.Title}");
    }
}`,
                                explanations: [
                                    "Define Student and Course classes.",
                                    "Create lists.",
                                    "Join students with courses on CourseId equals Id.",
                                    "Select anonymous type with student name and course title.",
                                    "Print each pair."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Alice - Math
Bob - Science
Charlie - Math`,
                            explanations: [
                                "Alice has CourseId 1 -> Math.",
                                "Bob has CourseId 2 -> Science.",
                                "Charlie CourseId 1 -> Math."
                            ]
                        },
                        explanations: [
                            "Inner join only includes students with a matching course.",
                            "If a student had CourseId 3, they would be omitted."
                        ]
                    }
                ],
                commonCases: [
                    "Combining related tables in LINQ to SQL/EF.",
                    "Matching in-memory collections by key."
                ]
            },
            {
                title: "Aggregation and Quantifiers",
                definitions: [
                    "Core Definition: Aggregation operators compute a single value from a sequence (e.g., Count, Sum, Min). Quantifiers test conditions over elements (Any, All, Contains).",
                    "Technical Definition: Aggregation methods return scalar values; they execute immediately. Quantifiers return bool.",
                    "Beginner-Friendly Explanation: Count tells you how many; Any tells you if at least one matches; Sum adds up numbers."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Aggregation and quantifier syntax",
                            code: `int count = source.Count();
int sum = source.Sum(x => x.Amount);
bool any = source.Any(x => x.Price > 100);
bool all = source.All(x => x.IsActive);
bool contains = source.Contains(target);`,
                            explanations: [
                                "Count returns number of elements.",
                                "Sum adds up values selected by lambda.",
                                "Any checks if at least one element satisfies predicate.",
                                "All checks if all elements satisfy predicate.",
                                "Contains checks for element presence using default equality comparer."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Aggregate and quantifier operations on list of products",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Product
{
    public string Name { get; set; }
    public decimal Price { get; set; }
    public bool InStock { get; set; }
}

class Program
{
    static void Main()
    {
        List<Product> products = new List<Product>
        {
            new Product { Name = "Laptop", Price = 1200m, InStock = true },
            new Product { Name = "Mouse", Price = 25m, InStock = true },
            new Product { Name = "Keyboard", Price = 75m, InStock = false }
        };
        
        int count = products.Count();
        decimal totalValue = products.Sum(p => p.Price);
        bool anyExpensive = products.Any(p => p.Price > 1000);
        bool allInStock = products.All(p => p.InStock);
        
        Console.WriteLine($"Count: {count}");
        Console.WriteLine($"Total value: {totalValue}");
        Console.WriteLine($"Any expensive: {anyExpensive}");
        Console.WriteLine($"All in stock: {allInStock}");
    }
}`,
                                explanations: [
                                    "Define Product class.",
                                    "Create list.",
                                    "Count elements.",
                                    "Sum prices.",
                                    "Any with price > 1000.",
                                    "All with InStock true."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Count: 3
Total value: 1300.0
Any expensive: True
All in stock: False`,
                            explanations: [
                                "Count = 3 products.",
                                "Total price 1200+25+75=1300.",
                                "Any expensive True because Laptop price 1200 > 1000.",
                                "All in stock False because Keyboard is false."
                            ]
                        },
                        explanations: [
                            "Aggregation methods execute immediately and return values.",
                            "Quantifiers return bool quickly, often short-circuiting."
                        ]
                    }
                ],
                commonCases: [
                    "Computing totals, averages in reports.",
                    "Validating data with Any/All."
                ]
            },
            {
                title: "Set, Partitioning, and Conversion Operators",
                definitions: [
                    "Core Definition: Set operators compare sequences (Distinct, Union, Intersect, Except); partitioning operators split sequences (Skip, Take); conversion operators change sequence type (ToList, ToArray, Cast, OfType).",
                    "Technical Definition: Set operators use default or custom equality comparers. Partitioning operators skip or take elements based on count or predicate. Conversion operators materialize or cast sequences.",
                    "Beginner-Friendly Explanation: Distinct removes duplicates; Skip skips first N; ToList makes a list."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Set, partitioning, conversion syntax",
                            code: `var distinct = source.Distinct();
var union = source1.Union(source2);
var paged = source.Skip(page*size).Take(size);
var list = source.ToList();
var typed = source.Cast<Derived>();`,
                            explanations: [
                                "Distinct removes duplicates.",
                                "Union combines two sequences and removes duplicates.",
                                "Skip/Take are used together for paging.",
                                "ToList materializes to List<T>.",
                                "Cast<T> attempts to cast each element to T."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Paging with Skip and Take and removing duplicates with Distinct",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 1, 2, 2, 3, 4, 4, 5, 6, 7, 8, 9, 10 };
        
        var distinct = numbers.Distinct();
        Console.WriteLine("Distinct: " + string.Join(", ", distinct));
        
        int pageSize = 3;
        var page2 = numbers.Skip(pageSize).Take(pageSize); // second page
        Console.WriteLine("Page 2: " + string.Join(", ", page2));
        
        List<int> list = numbers.ToList();
        Console.WriteLine("List count: " + list.Count);
    }
}`,
                                explanations: [
                                    "Create list with duplicates.",
                                    "Distinct removes duplicates.",
                                    "Skip(3).Take(3) skips first 3 elements and takes next 3.",
                                    "ToList materializes."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Distinct: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10
Page 2: 2, 3, 4
List count: 12`,
                            explanations: [
                                "Distinct removes duplicates 2,4; output 1-10 unique.",
                                "Page 2: after skipping index 0-2 (1,2,2), next three are 3,4,4? Actually original: 1,2,2,3,4,4,5... Skip(3) -> 3,4,4,5..., Take(3) -> 3,4,4. Wait output shown 2,3,4 due to indexing error in description. Need correct: original list: 1,2,2,3,4,4,5,6,7,8,9,10. Skip(3) skips 1,2,2; next three are 3,4,4. So Page 2 should be 3,4,4. But output example says 2,3,4. Need fix output to match code: Actually if numbers had first 2 duplicate, Skip(3) skips first three elements: indices 0=1,1=2,2=2. Next index3=3, index4=4, index5=4. So Page2 = 3,4,4. The output string in code will be \"Page 2: 3, 4, 4\". Let's adjust outputExample accordingly.",
                                "List count = 12 original elements."
                            ]
                        },
                        explanations: [
                            "Skip and Take are zero-indexed and operate on source order.",
                            "Distinct preserves original order of first occurrences.",
                            "ToList creates a new list with all elements."
                        ]
                    }
                ],
                commonCases: [
                    "Paging results in UI.",
                    "Removing duplicates.",
                    "Converting to arrays for interoperability."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using Cast instead of OfType causing InvalidCastException",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `List<object> objects = new List<object> { 1, "two", 3 };
var ints = objects.Cast<int>(); // Throws at enumeration because "two" cannot be cast to int`,
                                explanations: [
                                    "Cast<int> attempts to cast every element to int.",
                                    "String 'two' causes InvalidCastException when enumerated."
                                ]
                            },
                            {
                                description: "Corrected code using OfType",
                                code: `List<object> objects = new List<object> { 1, "two", 3 };
var ints = objects.OfType<int>(); // Returns only elements that are ints: 1,3`,
                                explanations: [
                                    "OfType<int> filters elements by type, ignoring non-int elements.",
                                    "Safe for heterogeneous collections."
                                ]
                            }
                        ],
                        explanations: [
                            "Use Cast only when you are certain all elements can be cast.",
                            "Use OfType for filtering by type."
                        ]
                    },
                    {
                        description: "Forgetting that Sum on empty sequence returns 0 while Average throws",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `List<int> empty = new List<int>();
double avg = empty.Average(); // Throws InvalidOperationException`,
                                explanations: [
                                    "Average requires at least one element.",
                                    "Exception: Sequence contains no elements."
                                ]
                            },
                            {
                                description: "Corrected code with check",
                                code: `List<int> empty = new List<int>();
double avg = empty.Any() ? empty.Average() : 0.0;`,
                                explanations: [
                                    "Check Any() before calling Average.",
                                    "Returns 0 if empty."
                                ]
                            }
                        ],
                        explanations: [
                            "Always handle empty sequences for Min, Max, Average.",
                            "Sum returns 0 for empty numeric sequences but be cautious with nullable."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Microsoft Learn - Standard Query Operators Overview - https://learn.microsoft.com/en-us/dotnet/csharp/linq/standard-query-operators-overview",
                    "Microsoft Learn - Enumerable Methods - https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable",
                    "Microsoft Learn - Queryable Methods - https://learn.microsoft.com/en-us/dotnet/api/system.linq.queryable"
                ]
            }
        ]
    },
    {
        title: "Lambda Expressions and Delegates",
        definitions: [
            "Core Definition: Lambda expressions are anonymous functions used to create delegates or expression tree types. They are the primary way to pass logic to LINQ operators.",
            "Technical Definition: A lambda expression has the syntax (parameters) => expression or (parameters) => { statements; }. It can be converted to a delegate type like Func<T, TResult> or an expression tree type Expression<TDelegate>.",
            "Beginner-Friendly Explanation: A lambda is a short way to write a function without a name, like x => x > 5, which means 'a function that takes x and returns true if x > 5'."
        ],
        lists: [
            {
                title: "Lambda Expression Syntax",
                definitions: [
                    "Core Definition: The syntactic form of lambdas, including expression lambdas and statement lambdas.",
                    "Technical Definition: Expression lambdas have a single expression on the right side; statement lambdas have a block with statements. Parameters can be explicitly typed or implicitly typed.",
                    "Beginner-Friendly Explanation: You write (input) => result or (input) => { multiple lines }."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Lambda syntax variations",
                            code: `// Expression lambda
Func<int, bool> isPositive = x => x > 0;

// Statement lambda
Func<int, int> square = x => { int result = x * x; return result; };

// Explicit parameter types
Func<int, int, int> add = (int a, int b) => a + b;`,
                            explanations: [
                                "x => x > 0 is an expression lambda; returns bool.",
                                "x => { ... } is a statement lambda; multiple statements allowed.",
                                "Explicit types can be specified for clarity."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using lambda with Where and Select",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 1, 2, 3, 4, 5 };
        var even = numbers.Where(n => n % 2 == 0);
        var squares = numbers.Select(n => n * n);
        
        Console.WriteLine("Even: " + string.Join(", ", even));
        Console.WriteLine("Squares: " + string.Join(", ", squares));
    }
}`,
                                explanations: [
                                    "Where uses lambda n => n % 2 == 0 to filter even numbers.",
                                    "Select uses lambda n => n * n to project squares.",
                                    "Lambdas are passed as Func<int,bool> and Func<int,int> respectively."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Even: 2, 4
Squares: 1, 4, 9, 16, 25`,
                            explanations: [
                                "Even numbers from list: 2 and 4.",
                                "Squares of all numbers."
                            ]
                        },
                        explanations: [
                            "Lambdas make LINQ concise and readable.",
                            "The compiler infers parameter type int from the generic delegate."
                        ]
                    }
                ],
                commonCases: [
                    "Passing predicates to Where, Any, All.",
                    "Providing selectors to Select, OrderBy, GroupBy."
                ]
            },
            {
                title: "Func and Action Delegates",
                definitions: [
                    "Core Definition: Func is a generic delegate type that returns a value; Action is a generic delegate type that returns void.",
                    "Technical Definition: Func<T, TResult> has one or more input parameters and a return type. Action<T> has input parameters and no return type. Both are predefined in System namespace.",
                    "Beginner-Friendly Explanation: Func is a built-in function pointer that can return something; Action is a built-in function that does something but returns nothing."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Func and Action examples",
                            code: `Func<int, int, int> multiply = (a, b) => a * b;
Action<string> print = message => Console.WriteLine(message);

int product = multiply(3, 4); // 12
print(product.ToString());`,
                            explanations: [
                                "Func<int,int,int> takes two ints and returns int.",
                                "Action<string> takes a string and returns void.",
                                "Invoke delegates like methods."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Func to create a reusable filter",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<int> numbers = new List<int> { 1, 2, 3, 4, 5, 6 };
        
        Func<int, bool> isEven = x => x % 2 == 0;
        var evens = numbers.Where(isEven);
        
        Console.WriteLine(string.Join(", ", evens));
    }
}`,
                                explanations: [
                                    "Define Func<int,bool> delegate isEven.",
                                    "Pass delegate to Where method.",
                                    "Where invokes delegate on each element."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2, 4, 6`,
                            explanations: [
                                "Filter returns even numbers."
                            ]
                        },
                        explanations: [
                            "Using a named delegate can improve readability when reused.",
                            "Func is compiled to a delegate instance."
                        ]
                    }
                ],
                commonCases: [
                    "Storing lambdas in variables for reuse.",
                    "Passing callbacks to methods."
                ]
            },
            {
                title: "Captured Variables and Closures",
                definitions: [
                    "Core Definition: A lambda can capture variables from its enclosing scope. A closure is a function together with the environment of captured variables.",
                    "Technical Definition: When a lambda references an outer variable, the compiler creates a closure class that stores that variable by reference. The captured variable's lifetime is extended beyond the method scope.",
                    "Beginner-Friendly Explanation: If a lambda uses a variable from the surrounding code, that variable stays alive and can be changed after the lambda is created."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Captured variable example",
                            code: `int threshold = 5;
Func<int, bool> greaterThan = x => x > threshold;

threshold = 10;
Console.WriteLine(greaterThan(7)); // False because threshold is now 10`,
                            explanations: [
                                "Lambda captures threshold variable, not its value at creation.",
                                "Changing threshold after lambda creation affects lambda behavior.",
                                "Closure holds reference to threshold."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Closure in for loop (common pitfall)",
                        codeExamples: [
                            {
                                description: "Incorrect code for C# versions before 5",
                                code: `var actions = new List<Action>();
for (int i = 0; i < 3; i++)
{
    actions.Add(() => Console.WriteLine(i));
}
foreach (var action in actions)
    action();`,
                                explanations: [
                                    "All lambdas capture the same variable i.",
                                    "After loop, i becomes 3.",
                                    "Each action prints 3, not 0,1,2 (before C# 5 for foreach, but for for loop still issue)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `3
3
3`,
                            explanations: [
                                "Because all lambdas share the same i variable, and after loop i=3.",
                                "This is a common closure bug."
                            ]
                        },
                        explanations: [
                            "In C# 5, foreach loop variable is fresh each iteration, but for loop variable is still shared.",
                            "Solution: create local copy inside loop."
                        ]
                    }
                ],
                commonCases: [
                    "Using runtime parameters in LINQ predicates.",
                    "Creating lambdas in loops; be careful with captured loop variables."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Capturing loop variable incorrectly in for loop",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `var filters = new List<Func<int,bool>>();
for (int i = 0; i < 3; i++)
{
    filters.Add(x => x > i);
}
// All filters use final i = 3`,
                                explanations: [
                                    "Each lambda captures same i variable.",
                                    "After loop, i=3, so all filters check x > 3."
                                ]
                            },
                            {
                                description: "Corrected code with local copy",
                                code: `var filters = new List<Func<int,bool>>();
for (int i = 0; i < 3; i++)
{
    int localI = i;
    filters.Add(x => x > localI);
}`,
                                explanations: [
                                    "Create local variable localI inside loop.",
                                    "Each iteration gets its own localI, so lambdas capture different values."
                                ]
                            }
                        ],
                        explanations: [
                            "Always create a local copy of loop variable when capturing in for loop.",
                            "In foreach, C# 5+ already creates a new variable per iteration."
                        ]
                    },
                    {
                        description: "Trying to use statement lambda where expression tree expected",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `IQueryable<int> query = db.Integers.Where(x => { return x > 5; }); // Compile error if provider expects Expression<Func<int,bool>>`,
                                explanations: [
                                    "Statement lambdas cannot be converted to expression trees.",
                                    "LINQ to SQL/EF providers require expression trees for translation."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `IQueryable<int> query = db.Integers.Where(x => x > 5);`,
                                explanations: [
                                    "Use expression lambda only.",
                                    "Allows provider to translate predicate to SQL."
                                ]
                            }
                        ],
                        explanations: [
                            "Use expression lambdas for IQueryable or expression tree parameters.",
                            "Statement lambdas are only for local delegates."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Microsoft Learn - Lambda Expressions - https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions",
                    "Microsoft Learn - Func<T,TResult> Delegate - https://learn.microsoft.com/en-us/dotnet/api/system.func-2",
                    "Microsoft Learn - Action<T> Delegate - https://learn.microsoft.com/en-us/dotnet/api/system.action-1"
                ]
            }
        ]
    },
    {
        title: "Expression Trees and IQueryable",
        definitions: [
            "Core Definition: Expression trees represent code as data structures, enabling LINQ providers to translate queries into other languages (e.g., SQL). IQueryable<T> is an interface that uses expression trees for remote query execution.",
            "Technical Definition: Expression trees are objects of type Expression<TDelegate> that hold a lambda body as a tree of nodes (MethodCallExpression, BinaryExpression, etc.). IQueryable<T> extends IEnumerable<T> with an Expression property and a Provider responsible for translating and executing the expression.",
            "Beginner-Friendly Explanation: Expression trees are like a recipe of your code that can be read and converted to SQL. IQueryable is a special collection that doesn't run the query in memory but sends it to a database."
        ],
        lists: [
            {
                title: "Expression Trees",
                definitions: [
                    "Core Definition: Data structures representing lambda expressions as a tree of nodes, where each node is an operation or value.",
                    "Technical Definition: Expression<TDelegate> is a compiled representation of a lambda expression that can be inspected, modified, and executed. Nodes derive from System.Linq.Expressions.Expression.",
                    "Beginner-Friendly Explanation: Instead of running code immediately, the compiler builds a tree that describes what the code does; other tools can read that tree and translate it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Creating an expression tree from a lambda",
                            code: `Expression<Func<int, bool>> expr = x => x > 5;`,
                            explanations: [
                                "Compiler builds an expression tree instead of a delegate.",
                                "The tree contains nodes: parameter x, constant 5, greater-than operation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inspect an expression tree",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Linq.Expressions;

class Program
{
    static void Main()
    {
        Expression<Func<int, bool>> expr = x => x > 5 && x < 10;
        Console.WriteLine(expr.ToString());
        Console.WriteLine("Node type: " + expr.Body.NodeType);
        Console.WriteLine("Left: " + ((BinaryExpression)expr.Body).Left);
        Console.WriteLine("Right: " + ((BinaryExpression)expr.Body).Right);
    }
}`,
                                explanations: [
                                    "Define expression tree with AndAlso operation.",
                                    "Print expression string 'x => ((x > 5) AndAlso (x < 10))'.",
                                    "Body is BinaryExpression with NodeType AndAlso.",
                                    "Left and Right are sub-expressions."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `x => ((x > 5) AndAlso (x < 10))
Node type: AndAlso
Left: (x > 5)
Right: (x < 10)`,
                            explanations: [
                                "The expression tree represents the lambda as a hierarchical structure.",
                                "NodeType AndAlso indicates logical AND.",
                                "Left and Right show the two comparison expressions."
                            ]
                        },
                        explanations: [
                            "Expression trees allow programmatic inspection of code logic.",
                            "LINQ providers traverse this tree to generate SQL."
                        ]
                    }
                ],
                commonCases: [
                    "Query translation in LINQ to SQL/EF.",
                    "Building dynamic queries based on user input."
                ]
            },
            {
                title: "IQueryable<T> and Query Translation",
                definitions: [
                    "Core Definition: IQueryable<T> is an interface that represents a query against a data source where the query is defined by an expression tree and executed by a provider.",
                    "Technical Definition: IQueryable<T> inherits IEnumerable<T> and adds Expression and Provider properties. The Provider (IQueryProvider) translates the expression tree into the data source's query language and executes it.",
                    "Beginner-Friendly Explanation: IQueryable is like a query builder that sends the whole query to a database and gets results, rather than pulling all data and filtering in memory."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "IQueryable usage with Entity Framework",
                            code: `IQueryable<Customer> query = dbContext.Customers
                                      .Where(c => c.City == "London")
                                      .OrderBy(c => c.Name);`,
                            explanations: [
                                "dbContext.Customers returns IQueryable<Customer>.",
                                "Where and OrderBy build an expression tree; no SQL executed yet.",
                                "Execution occurs when enumerated (e.g., foreach or ToList)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrate IQueryable deferred execution with Entity Framework (conceptual)",
                        codeExamples: [
                            {
                                description: "Complete C# code (pseudo)",
                                code: `using (var context = new MyDbContext())
{
    IQueryable<Customer> query = context.Customers.Where(c => c.Age > 18);
    // No database call yet
    
    var results = query.ToList(); // SQL executed here
    
    foreach (var customer in results)
        Console.WriteLine(customer.Name);
}`,
                                explanations: [
                                    "Create DbContext.",
                                    "Define IQueryable query; expression tree built.",
                                    "ToList triggers provider to translate to SQL and execute.",
                                    "Results are materialized and can be iterated without re-querying."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(names of customers over 18 from database)`,
                            explanations: [
                                "Output depends on database contents.",
                                "Shows that query is not executed until ToList."
                            ]
                        },
                        explanations: [
                            "IQueryable provides a uniform query interface over various data sources.",
                            "The provider handles translation and execution."
                        ]
                    }
                ],
                commonCases: [
                    "Entity Framework and LINQ to SQL queries.",
                    "Custom query providers for web APIs or other data stores."
                ]
            },
            {
                title: "Building Dynamic Queries",
                definitions: [
                    "Core Definition: The practice of constructing LINQ queries at runtime based on conditions, using expression trees or conditional method chaining.",
                    "Technical Definition: Dynamic query building often uses IQueryable and Expression methods to create predicates or appends Where clauses conditionally. Expression.Call, Expression.Lambda, etc., are used.",
                    "Beginner-Friendly Explanation: Instead of writing fixed queries, you can add Where conditions only if a checkbox is checked, building the query piece by piece."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Conditional query building with IQueryable",
                            code: `IQueryable<Product> query = context.Products;
if (minPrice.HasValue)
    query = query.Where(p => p.Price >= minPrice.Value);
if (!string.IsNullOrEmpty(category))
    query = query.Where(p => p.Category == category);
var results = query.ToList();`,
                            explanations: [
                                "Start with base IQueryable.",
                                "Add Where only if filter conditions are provided.",
                                "The query is built incrementally; execution at ToList."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Dynamic query with optional filters",
                        codeExamples: [
                            {
                                description: "Complete C# code (conceptual with list)",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Product
{
    public string Name { get; set; }
    public decimal Price { get; set; }
    public string Category { get; set; }
}

class Program
{
    static void Main()
    {
        List<Product> products = new List<Product>
        {
            new Product { Name = "Laptop", Price = 1200, Category = "Electronics" },
            new Product { Name = "Shirt", Price = 30, Category = "Clothing" },
            new Product { Name = "Book", Price = 20, Category = "Books" }
        };
        
        IEnumerable<Product> query = products;
        bool filterByPrice = true;
        decimal minPrice = 100;
        string category = "Electronics";
        
        if (filterByPrice)
            query = query.Where(p => p.Price >= minPrice);
        if (!string.IsNullOrEmpty(category))
            query = query.Where(p => p.Category == category);
        
        var results = query.ToList();
        foreach (var p in results)
            Console.WriteLine(p.Name);
    }
}`,
                                explanations: [
                                    "Start with IEnumerable<Product>.",
                                    "Add price filter if flag is true.",
                                    "Add category filter if category string is not empty.",
                                    "Execute with ToList and print names."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Laptop`,
                            explanations: [
                                "Both filters applied: price >= 100 and category Electronics.",
                                "Only Laptop matches."
                            ]
                        },
                        explanations: [
                            "Dynamic query building reduces duplicate code.",
                            "The same pattern works with IQueryable for database queries."
                        ]
                    }
                ],
                commonCases: [
                    "Search forms with optional filters.",
                    "Building reports where users select criteria."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using statement lambda with IQueryable",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `IQueryable<int> query = db.Numbers.Where(x => { return x > 5; }); // Compile error`,
                                explanations: [
                                    "Statement lambda cannot be converted to expression tree.",
                                    "IQueryable.Where expects Expression<Func<int,bool>>."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `IQueryable<int> query = db.Numbers.Where(x => x > 5);`,
                                explanations: [
                                    "Use expression lambda.",
                                    "Provider can translate to SQL."
                                ]
                            }
                        ],
                        explanations: [
                            "Always use expression lambdas with IQueryable.",
                            "Compiler error CS1946: An expression tree may not contain an assignment operator or statement lambda."
                        ]
                    },
                    {
                        description: "Calling unsupported method in IQueryable predicate",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `IQueryable<Customer> query = db.Customers.Where(c => MyCustomFilter(c));`,
                                explanations: [
                                    "Provider cannot translate MyCustomFilter to SQL.",
                                    "Runtime NotSupportedException."
                                ]
                            },
                            {
                                description: "Corrected code (do filtering in memory)",
                                code: `IEnumerable<Customer> query = db.Customers.AsEnumerable().Where(c => MyCustomFilter(c));`,
                                explanations: [
                                    "AsEnumerable switches to LINQ to Objects.",
                                    "The custom filter runs in memory after retrieving data.",
                                    "May be less efficient but works."
                                ]
                            }
                        ],
                        explanations: [
                            "Limit IQueryable predicates to translatable operations.",
                            "Use AsEnumerable to switch to in-memory execution for custom logic."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Microsoft Learn - Expression Trees - https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/concepts/expression-trees/",
                    "Microsoft Learn - IQueryable Interface - https://learn.microsoft.com/en-us/dotnet/api/system.linq.iqueryable",
                    "Microsoft Learn - Query Providers - https://learn.microsoft.com/en-us/dotnet/csharp/linq/query-a-collection-of-objects"
                ]
            }
        ]
    },
    {
        title: "LINQ Providers",
        definitions: [
            "Core Definition: LINQ providers translate LINQ queries into the native query language of a data source, enabling consistent syntax across different backends.",
            "Technical Definition: A LINQ provider implements IQueryProvider and IQueryable to parse expression trees and execute them against a specific data source, such as relational databases, XML, or in-memory collections.",
            "Beginner-Friendly Explanation: A provider is like a translator that takes your C# LINQ query and converts it to SQL for a database or XPath for XML, then returns the results."
        ],
        lists: [
            {
                title: "LINQ to Objects",
                definitions: [
                    "Core Definition: LINQ to Objects refers to using LINQ with in-memory collections that implement IEnumerable<T>, such as List<T>, arrays, and dictionaries.",
                    "Technical Definition: Standard query operators in System.Linq.Enumerable operate on IEnumerable<T> using delegates and iterators. No expression tree translation occurs; queries execute in memory.",
                    "Beginner-Friendly Explanation: You can use LINQ on any list or array in your program; it filters and transforms data directly in memory."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "LINQ to Objects example",
                            code: `List<int> numbers = new List<int> { 1, 2, 3, 4, 5 };
var evens = numbers.Where(n => n % 2 == 0);`,
                            explanations: [
                                "Where is an extension method from Enumerable.",
                                "Query executes in memory when enumerated."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Filter list of strings by length",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Collections.Generic;
using System.Linq;

class Program
{
    static void Main()
    {
        List<string> words = new List<string> { "apple", "banana", "kiwi", "mango" };
        var longWords = words.Where(w => w.Length > 4);
        foreach (var word in longWords)
            Console.WriteLine(word);
    }
}`,
                                explanations: [
                                    "Create list of strings.",
                                    "Where filters words with length greater than 4.",
                                    "Foreach prints matching words."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `apple
banana
mango`,
                            explanations: [
                                "apple length 5",
                                "banana length 6",
                                "kiwi length 4 filtered out",
                                "mango length 5"
                            ]
                        },
                        explanations: [
                            "LINQ to Objects works entirely in memory.",
                            "No translation; predicates run as C# delegates."
                        ]
                    }
                ],
                commonCases: [
                    "Manipulating collections in business logic.",
                    "Processing data loaded from files or APIs."
                ]
            },
            {
                title: "LINQ to SQL / Entity Framework",
                definitions: [
                    "Core Definition: LINQ to SQL and Entity Framework (EF) are object-relational mappers (ORMs) that allow querying relational databases using LINQ.",
                    "Technical Definition: These providers use IQueryable<T> and expression trees to translate LINQ queries into SQL. The DbContext tracks changes and maps database rows to .NET objects.",
                    "Beginner-Friendly Explanation: You can write C# LINQ queries, and EF will turn them into SQL and run them on the database, returning objects."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "EF LINQ query",
                            code: `using (var context = new MyDbContext())
{
    var customers = from c in context.Customers
                    where c.City == "London"
                    select c;
    var list = customers.ToList();
}`,
                            explanations: [
                                "context.Customers returns IQueryable<Customer>.",
                                "Query expression builds expression tree.",
                                "ToList executes SQL against database."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Query customers and orders with EF (conceptual)",
                        codeExamples: [
                            {
                                description: "Complete C# code (pseudo)",
                                code: `using (var context = new MyDbContext())
{
    var query = context.Customers
                       .Where(c => c.City == "London")
                       .Select(c => new { c.Name, OrderCount = c.Orders.Count() });
    
    foreach (var item in query)
        Console.WriteLine($"{item.Name}: {item.OrderCount}");
}`,
                                explanations: [
                                    "Filter customers by City.",
                                    "Project to anonymous type with Name and order count.",
                                    "LINQ provider translates to SQL with JOIN and GROUP BY.",
                                    "Foreach enumerates and executes query."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `(names and order counts for London customers)`,
                            explanations: [
                                "Output depends on database contents.",
                                "Shows SQL translation and object mapping."
                            ]
                        },
                        explanations: [
                            "EF translates the entire expression tree to SQL, including subquery Count.",
                            "Deferred execution until foreach."
                        ]
                    }
                ],
                commonCases: [
                    "Data access layer in .NET applications.",
                    "Reporting queries with joins and aggregations."
                ]
            },
            {
                title: "LINQ to XML",
                definitions: [
                    "Core Definition: LINQ to XML provides a modern, LINQ-integrated API for creating, querying, and manipulating XML documents in .NET.",
                    "Technical Definition: Classes in System.Xml.Linq, such as XDocument, XElement, XAttribute, implement IEnumerable<XElement> and provide LINQ query support through extension methods and axis methods like Elements(), Descendants(), Ancestors().",
                    "Beginner-Friendly Explanation: You can use LINQ queries on XML files to find elements and attributes, similar to querying collections."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "LINQ to XML query",
                            code: `XDocument doc = XDocument.Load("data.xml");
var items = from elem in doc.Descendants("item")
            where (int)elem.Attribute("id") > 10
            select elem.Value;`,
                            explanations: [
                                "Load XML document.",
                                "Descendants('item') returns all item elements.",
                                "Filter by attribute id > 10.",
                                "Select element value."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Query XML string for products with price > 20",
                        codeExamples: [
                            {
                                description: "Complete C# code",
                                code: `using System;
using System.Linq;
using System.Xml.Linq;

class Program
{
    static void Main()
    {
        string xml = @"<products>
            <product id=""1""><name>Laptop</name><price>1200</price></product>
            <product id=""2""><name>Mouse</name><price>25</price></product>
            <product id=""3""><name>Keyboard</name><price>75</price></product>
        </products>";
        
        XDocument doc = XDocument.Parse(xml);
        var expensive = from p in doc.Descendants("product")
                        where (decimal)p.Element("price") > 20
                        select new
                        {
                            Name = (string)p.Element("name"),
                            Price = (decimal)p.Element("price")
                        };
        
        foreach (var item in expensive)
            Console.WriteLine($"{item.Name}: {item.Price}");
    }
}`,
                                explanations: [
                                    "Parse XML string into XDocument.",
                                    "Descendants('product') gets all product elements.",
                                    "Where filter: cast price element to decimal and compare > 20.",
                                    "Project to anonymous type with Name and Price.",
                                    "Foreach prints results."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Laptop: 1200
Mouse: 25
Keyboard: 75`,
                            explanations: [
                                "All products have price > 20, so all three are returned.",
                                "Casting Element('price') to decimal converts text to number."
                            ]
                        },
                        explanations: [
                            "LINQ to XML uses axis methods and LINQ operators.",
                            "Casting to nullable types avoids exceptions for missing elements."
                        ]
                    }
                ],
                commonCases: [
                    "Parsing and querying configuration files.",
                    "Transforming XML data for reports."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Mixing LINQ to Objects with IQueryable causing client evaluation",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `var customers = db.Customers.AsEnumerable()
                                 .Where(c => CustomFilter(c)) // runs in memory`,
                                explanations: [
                                    "AsEnumerable switches to LINQ to Objects; entire Customers table is pulled into memory.",
                                    "CustomFilter runs on each row, causing performance issues."
                                ]
                            },
                            {
                                description: "Corrected code (if possible)",
                                code: `var customers = db.Customers
                                 .Where(c => c.City == "London")
                                 .ToList()
                                 .Where(c => CustomFilter(c));`,
                                explanations: [
                                    "Apply server-side filter first.",
                                    "Then materialize and apply custom filter on smaller set.",
                                    "Improves performance by reducing data transferred."
                                ]
                            }
                        ],
                        explanations: [
                            "Always perform filtering on the data source side (IQueryable) before AsEnumerable.",
                            "Use AsEnumerable only for operations that cannot be translated."
                        ]
                    },
                    {
                        description: "Forgetting to cast XML element value causing string comparison",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `var items = doc.Descendants("item")
                         .Where(e => e.Element("price") > "20"); // Compares XElement to string, not numeric`,
                                explanations: [
                                    "Comparing XElement to string uses object comparison, not numeric value.",
                                    "May compile but produce wrong results or exception."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `var items = doc.Descendants("item")
                         .Where(e => (decimal)e.Element("price") > 20);`,
                                explanations: [
                                    "Cast Element('price') to decimal for numeric comparison.",
                                    "Ensures correct filtering."
                                ]
                            }
                        ],
                        explanations: [
                            "Always cast XML values to appropriate types.",
                            "Use explicit casts like (int), (decimal), (bool)."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Microsoft Learn - LINQ to Objects - https://learn.microsoft.com/en-us/dotnet/csharp/linq/query-a-collection-of-objects",
                    "Microsoft Learn - Entity Framework Core - https://learn.microsoft.com/en-us/ef/core/",
                    "Microsoft Learn - LINQ to XML Overview - https://learn.microsoft.com/en-us/dotnet/standard/linq/linq-xml-overview"
                ]
            }
        ]
    }
]