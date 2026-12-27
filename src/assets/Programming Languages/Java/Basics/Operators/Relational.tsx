import { type Components } from "../../../../../components/Documentation"

export const JavaRelationalOperators: Components[] = [
    {
        title: "What are the relational operators?", definitions: [
            'Relational operators are binary operators that compare two values and produce a boolean result (true or false) indicating the relationship between them.',
            'Relational operators in Java consist of the equality operators == and != (JLS §15.21) and the numerical comparison operators <, >, <=, and >= (JLS §15.20). These operators perform binary numeric promotion on their operands (JLS §5.6.2) and return a boolean value. For object references, == and != test reference equality (whether two references point to the same object), while the equals() method tests value equality.[reference:0][reference:1]',
            'Relational operators are like the comparison symbols you use in math (=, ≠, <, >, ≤, ≥) that let you check if one number is equal to, not equal to, less than, greater than, less than or equal to, or greater than or equal to another number. They always give you a true or false answer.'
        ], lists:[
            {header:'Purpose',definitions:[
                'To compare two values and determine their relationship for decision-making in programs.','To control the flow of execution in conditional statements (if, while, for).',
                'To implement search algorithms and sorting logic.','To validate input and enforce business rules.',
                'To check object type compatibility using the instanceof operator.','To test for equality or inequality of primitive values and object references.'
            ]}
        ]
    }, {
        title: "Equality Operator (==)", definitions:[
  'The == operator tests whether two operands are equal.',
  'The == operator is an equality operator. For primitive types, it compares the values directly. For reference types, it performs reference equality comparison—returning true only if both references point to the same object. If one operand is numeric and the other is convertible to a numeric type, binary numeric promotion is performed.',
  'The double equals sign checks if two things are the same. For numbers, it checks if they have the same value. For objects, it checks if they are the exact same object in memory (not just two objects with the same content).'
],lists:[
            {header:'Purpose',definitions:[
  'To test if two primitive values are numerically equal.','To check if two object references point to the same object instance (reference equality).',
  'To compare characters based on their Unicode values.','To implement equality checks in conditional expressions.','To test for null references (object == null).'
]},{header:'Syntax',example: {
                codeExample:{code:`operand1 == operand2`},
                explanation: ['**Required**: A left-hand operand.','**Required**: The == operator symbol.','**Required**: A right-hand operand.','**Optional**: Parentheses to override precedence in complex expressions.'],
            }},{header:'Examples', examples:[
                {
                    description:'Primitive Equality', codeExample:{code:`int a = 10;\nint b = 10;\nint c = 20;\n\nSystem.out.println("a == b: " + (a == b));  // true\nSystem.out.println("a == c: " + (a == c));  // false\n
// Mixed numeric types with promotion\ndouble d = 10.0;\nSystem.out.println("a == d: " + (a == d));  // true (int promoted to double)`},
                    outputExample:{outputCode:`a == b: true\na == c: false\na == d: true`,explanation:'For primitive types, == compares the actual values. When comparing int and double, the int is promoted to double before comparison.'},
                }, {
                    description:'String Equality: Character comparison (based on Unicode)', codeExample:{code:`char ch1 = 'A';\nchar ch2 = 'A';\n\nSystem.out.println("ch1 == ch2: " + (ch1 == ch2));  // true`},
                    outputExample:{outputCode:`ch1 == ch2: true`,explanation:'Characters are compared by their Unicode code points.'},
                }, {
                    description:'Reference Equality vs. Value Equality', codeExample:{code:`String str1 = new String("Hello");\nString str2 = new String("Hello");\nString str3 = str1;  // Same reference as str1\n
System.out.println("str1 == str2: " + (str1 == str2));  // false\nSystem.out.println("str1 == str3: " + (str1 == str3));  // true\nSystem.out.println("str1.equals(str2): " + str1.equals(str2));  // true`},
                    outputExample:{outputCode:`str1 == str2: false\nstr1 == str3: true\nstr1.equals(str2): true`,
                        explanation:'str1 and str2 are two different objects with the same content, so == returns false (different references). str3 references the same object as str1, so == returns true. The equals() method compares the actual content.'},
                }, {
                    description:'Boxed Primitive Pitfall', codeExample:{code:`Integer int1 = 100;
Integer int2 = 100;
Integer int3 = 200;
Integer int4 = 200;

// This works for values in the cache range (-128 to 127)
System.out.println("int1 == int2: " + (int1 == int2));  // true (cached)

// This fails for values outside the cache range
System.out.println("int3 == int4: " + (int3 == int4));  // false

// Correct way to compare boxed primitives
System.out.println("int3.equals(int4): " + int3.equals(int4));  // true`},
                    outputExample:{outputCode:`int1 == int2: true\nint3 == int4: false\nint3.equals(int4): true`,
                        explanation:'Integer objects in the range -128 to 127 are cached and reused. Outside this range, each Integer is a distinct object, so == performs reference comparison and returns false. Use equals() for value comparison.'},
                }, 
            ]},{header:'Use Cases', definitions:[
  'Checking if a variable has a specific value in conditional statements.',
  'Testing for null before accessing an object (object == null).',
  'Comparing primitive numeric values in loops and algorithms.',
  'Checking if two references point to the same object (e.g., singleton pattern).',
  'Comparing characters for exact matches.'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Using == for String Value Comparison', codeExamples:[
                    {description:'Incorrect - compares references, not content', code:`String s1 = new String("hello");
String s2 = new String("hello");
if (s1 == s2) {  // false - different objects
    System.out.println("Equal");
}`},
                    {description:'Correct', code:`String s1 = new String("hello");
String s2 = new String("hello");
if (s1.equals(s2)) {  // true - same content
    System.out.println("Equal");
}`}
                ],explanation:'== compares object references, not content. Always use equals() for String content comparison.'
                },{description:'Error 2: Comparing Boxed Primitives with ==', codeExamples:[
                    {description:'Incorrect - reference comparison', code:`Integer a = 128;
Integer b = 128;
if (a == b) {  // false - different objects
    System.out.println("Equal");
}`},
                    {description:'Correct', code:`Integer a = 128;
Integer b = 128;
if (a.equals(b)) {  // true - same value
    System.out.println("Equal");
}\n   
// Or unbox first
if (a.intValue() == b.intValue()) {  // true
    System.out.println("Equal");
}`}
                ],explanation:'Boxed primitives are objects; == compares references, not values. Use equals() or unbox to primitive values.'
                },
            ]},{header:'References',references:[
  'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.21',
  'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html',
  'https://wiki.sei.cmu.edu/confluence/pages/viewpage.action?pageId=88487626'
]}
        ],
    }, {
        title: "Inequality Operator (!=)", definitions:[
  'Core Definition: The != operator tests whether two operands are not equal.',
  'Technical Definition: The != operator is an equality operator (JLS §15.21). It returns true if the operands are not equal according to the same rules as the == operator. For primitives, it compares values; for references, it tests whether the references point to different objects. For floating-point operands, != returns true if either operand is NaN (JLS §15.21.1).[reference:35]',
  'Beginner-Friendly Explanation: The exclamation-equals sign checks if two things are different. It\'s the opposite of ==—it gives you true when things are not the same and false when they are the same.'
],lists:[
            {header:'Purpose',definitions:[
  'To test if two primitive values are numerically different.',
  'To check if two object references point to different objects.',
  'To verify that a variable is not null (object != null).',
  'To implement inequality checks in conditional expressions and loops.',
  'To detect NaN values in floating-point comparisons (since x != x is true for NaN).[reference:36]'
]},{header:'Syntax',example: {
                codeExample:{code:`operand1 != operand2`},
            }},{header:'Examples', examples:[
                {
                    description:'Primitive Inequality', codeExample:{code:`int a = 10;
int b = 20;
int c = 10;

System.out.println("a != b: " + (a != b));  // true
System.out.println("a != c: " + (a != c));  // false

// Floating-point with NaN
double nan = Double.NaN;
double value = 5.0;
System.out.println("nan != nan: " + (nan != nan));  // true (special case)
System.out.println("nan != value: " + (nan != value));  // true`},
                    outputExample:{outputCode:`a != b: true\na != c: false\nnan != nan: true\nnan != value: true`,explanation:'!= returns true when values differ. For NaN, NaN != NaN is true because NaN is unordered.'},
                }, {
                    description:'Reference Inequality', codeExample:{code:`String str1 = new String("Hello");
String str2 = new String("Hello");
String str3 = str1;

System.out.println("str1 != str2: " + (str1 != str2));            // true
System.out.println("str1 != str3: " + (str1 != str3));            // false
System.out.println("!str1.equals(str2): " + !str1.equals(str2));  // false`},
                    outputExample:{outputCode:`str1 != str2: true\nstr1 != str3: false\n!str1.equals(str2): false`,
                        explanation:'str1 and str2 are different objects, so != returns true. str1 and str3 reference the same object, so != returns false.'},
                }, {
                    description:'', codeExample:{code:``},
                    outputExample:{outputCode:``,explanation:''},
                }, 
            ]},{header:'Use Cases', definitions:[
  'Checking if a variable has changed from a previous value.',
  'Testing for non-null before accessing an object (object != null).',
  'Implementing not-equal conditions in filtering and searching.',
  'Detecting NaN values using x != x.',
  'Comparing characters for inequality.'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Using != for String Content Inequality', codeExamples:[
                    {description:'Incorrect - compares references', code:`String s1 = new String("hello");
String s2 = new String("world");
if (s1 != s2) {  // true but for wrong reason (different objects)
    // This works accidentally but is incorrect for content comparison
}`},
                    {description:'Correct', code:`String s1 = new String("hello");
String s2 = new String("world");
if (!s1.equals(s2)) {  // true - different content
    System.out.println("Different content");
}`}
                ],explanation:'Use !equals() for content inequality.'
                }
            ]},{header:'References',references:[
  'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.21',
  'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html'
]}
        ],
    }, {
        title: "Greater Than Operator (>)", definitions:[
  'Core Definition: The > operator tests whether the left operand is numerically greater than the right operand.',
  'Technical Definition: The > operator is a numerical comparison operator. It requires operands that are convertible to a primitive numeric type. Binary numeric promotion is performed on the operands. If the promoted type is int or long, signed integer comparison is performed; if float or double, floating-point comparison is performed.',
  'Beginner-Friendly Explanation: The greater-than sign checks if the number on the left is bigger than the number on the right. It gives you true if the left number is larger and false otherwise.'
],lists:[
            {header:'Purpose',definitions:[
  'To check if one value exceeds another in numerical terms.',
  'To implement threshold checks and validation rules.',
  'To control loops and conditional execution based on magnitude.',
  'To compare characters based on their Unicode values.',
  'To implement sorting and ordering logic.'
]},{header:'Syntax',example: {
                codeExample:{code:`operand1 > operand2`},
            }},{header:'Examples', examples:[
                {
                    description:'Basic Numeric Comparison', codeExample:{code:`int a = 15;
int b = 10;
int c = 15;

System.out.println("15 > 10: " + (a > b));  // true
System.out.println("15 > 15: " + (a > c));  // false
System.out.println("10 > 15: " + (b > a));  // false

// Mixed numeric types with promotion
double d = 15.0;
System.out.println("15 > 15.0: " + (a > d));  // false (equal)`},
                    outputExample:{outputCode:`15 > 10: true\n15 > 15: false\n10 > 15: false\n15 > 15.0: false`,
                        explanation:'> returns true only when the left operand is strictly greater than the right. When comparing int and double, the int is promoted to double.'},
                }, {
                    description:'Character Comparison', codeExample:{code:`char ch1 = 'b';
char ch2 = 'a';
char ch3 = 'B';

System.out.println("'b' > 'a': " + (ch1 > ch2));  // true (98 > 97)
System.out.println("'b' > 'B': " + (ch1 > ch3));  // true (98 > 66)
System.out.println("'a' > 'b': " + (ch2 > ch1));  // false`},
                    outputExample:{outputCode:`'b' > 'a': true\n'b' > 'B': true\n'a' > 'b': false`,
                        explanation:`Characters are compared by their Unicode code points. 'b' has Unicode value 98, 'a' has 97, 'B' has 66.`},
                }, {
                    description:'Floating-Point with NaN', codeExample:{code:`double nan = Double.NaN;
double value = 5.0;

System.out.println("NaN > 5.0: " + (nan > value));  // false
System.out.println("5.0 > NaN: " + (value > nan));  // false
System.out.println("NaN > NaN: " + (nan > nan));    // false
System.out.println("5.0 > 3.0: " + (5.0 > 3.0));    // true`},
                    outputExample:{outputCode:`NaN > 5.0: false\n5.0 > NaN: false\nNaN > NaN: false\n5.0 > 3.0: true`,
                        explanation:'NaN is unordered, so any comparison with NaN returns false.'},
                }, 
            ]},{header:'Use Cases', definitions:[
  'Checking if a value exceeds a threshold (e.g., temperature > 100).',
  'Implementing maximum value checks in validation.',
  'Controlling loops with upper bounds.',
  'Sorting and ordering algorithms.',
  'Comparing dates and timestamps (when represented as numeric values).'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Chaining Comparisons', codeExamples:[
                    {description:'Incorrect - compile-time error', code:`int a = 5, b = 10, c = 15;
if (a < b < c) {  // ERROR: a < b is boolean, can't compare with c
    // ...
}`},
                    {description:'Correct', code:`int a = 5, b = 10, c = 15;
if (a < b && b < c) {  // Correct: a < b AND b < c
    // ...
}`}
                ],explanation:'a < b < c parses as (a < b) < c, and a < b returns a boolean, which cannot be compared with c using <.'
                },{description:'Comparing Boxed Primitives', codeExamples:[
                    {code:`// This actually works for > due to unboxing
Integer a = 10;
Integer b = 20;
if (a > b) {  // Works - a and b are unboxed to int
    // ...
}`},
                ],explanation:'Note: The numerical comparison operators (<, >, <=, >=) safely unbox boxed primitives. This is different from == and != which compare references for boxed types.'
                },
            ]},{header:'References',references:[
  'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.20.1',
  'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html'
]}
        ],
    }, {
        title: "Greater Than or Equal To Operator (>=)", definitions:[
  'Core Definition: The >= operator tests whether the left operand is numerically greater than or equal to the right operand.',
  'Technical Definition: The >= operator is a numerical comparison operator (JLS §15.20.1). It performs binary numeric promotion (JLS §5.6.2) and returns true if the left operand is greater than or equal to the right operand. For floating-point operands, >= returns false if either operand is NaN (JLS §15.20.1).[reference:72]',
  'Beginner-Friendly Explanation: The greater-than-or-equal-to sign checks if the number on the left is bigger than or exactly the same as the number on the right. It gives you true if the left number is larger or equal, and false otherwise.'
],lists:[
            {header:'Purpose',definitions:[
  'To check if a value meets or exceeds a minimum threshold.',
  'To implement inclusive upper bound checks.',
  'To validate that a value is not below a certain limit.',
  'To compare characters with inclusive ordering.',
  'To implement non-strict ordering in sorting algorithms.'
]},{header:'Syntax',example: {
                codeExample:{code:`operand1 >= operand2`},
            }},{header:'Examples', examples:[
                {
                    description:'Basic Numeric Comparison', codeExample:{code:`int a = 15;
int b = 10;
int c = 15;

System.out.println("15 >= 10: " + (a >= b));  // true
System.out.println("15 >= 15: " + (a >= c));  // true
System.out.println("10 >= 15: " + (b >= a));  // false

// Mixed numeric types
double d = 15.0;
System.out.println("15 >= 15.0: " + (a >= d));  // true`},
                    outputExample:{outputCode:`15 >= 10: true\n15 >= 15: true\n10 >= 15: false\n15 >= 15.0: true`,
                        explanation:'>= returns true when the left operand is greater than or equal to the right. 15 >= 15 is true because they are equal.'},
                }, {
                    description:'Character Comparison', codeExample:{code:`char ch1 = 'a';
char ch2 = 'a';
char ch3 = 'b';

System.out.println("'a' >= 'a': " + (ch1 >= ch2));  // true (equal)
System.out.println("'b' >= 'a': " + (ch3 >= ch1));  // true (greater)
System.out.println("'a' >= 'b': " + (ch1 >= ch3));  // false`},
                    outputExample:{outputCode:`'a' >= 'a': true\n'b' >= 'a': true\n'a' >= 'b': false`,explanation:'Characters are compared by Unicode values. Equal characters return true for >=.'},
                }, 
            ]},{header:'Use Cases', definitions:[
  'Checking if a value is at least a minimum (e.g., age >= 18 for voting).',
  'Implementing inclusive range checks (e.g., value >= lowerBound).',
  'Validating that a value has not fallen below a threshold.',
  'Loop conditions with inclusive bounds.',
  'Implementing "at least" business rules.'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Wrong Symbol Order', codeExamples:[
                    {description:'Incorrect - => is not a valid operator', code:`if (a => b) {  // ERROR: invalid operator
    // ...
}`},
                    {description:'Correct', code:`if (a >= b) {  // Correct
    // ...
}`}
                ],explanation:'Java uses >=, not =>.'
                },{description:'Error 2: Chaining Comparisons', codeExamples:[
                    {description:'Incorrect - compile-time error', code:`if (a >= b >= c) {  // ERROR
    // ...
}`},
                    {description:'Correct', code:`if (a >= b && b >= c) {  // Correct
    // ...
}`}
                ],explanation:''
                },
            ]},{header:'Limitations',definitions:[
  'Cannot be chained: a >= b >= c is a compile-time error.[reference:83]',
  'Returns false if either operand is NaN (JLS §15.20.1).[reference:84]',
  'Does not work with boolean types.[reference:85]',
  'The symbols must be in the correct order: >= not =>.[reference:86]',
  'Floating-point comparisons may have precision issues.'
]},{header:'References',references:[
  'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.20.1',
  'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html'
]}
        ],
    }, {
        title: "Less Than Operator (<)", definitions:[
  'Core Definition: The < operator tests whether the left operand is numerically less than the right operand.',
  'Technical Definition: The < operator is a numerical comparison operator (JLS §15.20.1). It requires operands that are convertible to a primitive numeric type. Binary numeric promotion is performed on the operands (JLS §5.6.2). If the promoted type is int or long, signed integer comparison is performed; if float or double, floating-point comparison is performed (JLS §15.20.1).[reference:87]',
  'Beginner-Friendly Explanation: The less-than sign checks if the number on the left is smaller than the number on the right. It gives you true if the left number is smaller and false otherwise.'
],lists:[
            {header:'Purpose',definitions:[
  'To check if one value is below another in numerical terms.',
  'To implement minimum threshold checks and validation rules.',
  'To control loops and conditional execution with lower bounds.',
  'To compare characters based on their Unicode values.',
  'To implement ascending order sorting logic.'
]},{header:'Syntax',example: {
                codeExample:{code:`operand1 < operand2`}
            }},{header:'Examples', examples:[
                {
                    description:'Basic Numeric Comparison', codeExample:{code:`int a = 10;
int b = 15;
int c = 10;

System.out.println("10 < 15: " + (a < b));  // true
System.out.println("10 < 10: " + (a < c));  // false
System.out.println("15 < 10: " + (b < a));  // false

// Mixed numeric types
double d = 15.0;
System.out.println("10 < 15.0: " + (a < d));  // true`},
                    outputExample:{outputCode:`10 < 15: true\n10 < 10: false\n15 < 10: false\n10 < 15.0: true`,explanation:'< returns true only when the left operand is strictly less than the right. Equal values return false.'},
                }, {
                    description:'Character Comparison', codeExample:{code:`char ch1 = 'a';
char ch2 = 'b';
char ch3 = 'A';

System.out.println("'a' < 'b': " + (ch1 < ch2));  // true (97 < 98)
System.out.println("'a' < 'A': " + (ch1 < ch3));  // false (97 > 65)
System.out.println("'b' < 'a': " + (ch2 < ch1));  // false`},
                    outputExample:{outputCode:`'a' < 'b': true\n'a' < 'A': false\n'b' < 'a': false`,explanation:`Characters are compared by Unicode values. 'a' has Unicode value 97, 'b' has 98, 'A' has 65.`},
                }, 
            ]},{header:'Use Cases', definitions:[
  'Checking if a value is below a threshold (e.g., temperature < 0).',
  'Implementing minimum value checks in validation.',
  'Controlling loops with lower bounds.',
  'Checking if a character comes before another alphabetically.',
  'Implementing ascending order checks.'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Chaining Comparisons', codeExamples:[
                    {description:'Incorrect - compile-time error', code:`int a = 5, b = 10, c = 15;
if (a < b < c) {  // ERROR: a < b is boolean, can't compare with c
    // ...
}`},
                    {description:'Correct', code:`int a = 5, b = 10, c = 15;
if (a < b && b < c) {  // Correct
    // ...
}`}
                ],
                },{description:'Error 2: Confusing < with <=', codeExamples:[
                    {description:'Incorrect logic when equality should be included', code:`int age = 18;
if (age < 18) {  // This excludes age 18
    System.out.println("Not eligible");
}`},
                    {description:'Correct', code:`int age = 18;
if (age < 18) {  // For "under 18"
    System.out.println("Not eligible");
}
// For "18 and over", use >= 18
if (age >= 18) {
    System.out.println("Eligible");
}`}
                ],
                },
            ]},{header:'Limitations',definitions:[
  'Cannot be chained: a < b < c is a compile-time error.[reference:99]',
  'Returns false if either operand is NaN (JLS §15.20.1).[reference:100]',
  'Does not work with boolean types.[reference:101]',
  'Floating-point comparisons may have precision issues.',
  'For boxed primitives, safe unboxing occurs.[reference:102]'
]},{header:'References',references:[
  'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.20.1',
  'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html'
]}
        ],
    }, {
        title: "Less Than or Equal To Operator (<=)", definitions:[
  'Core Definition: The <= operator tests whether the left operand is numerically less than or equal to the right operand.',
  'Technical Definition: The <= operator is a numerical comparison operator (JLS §15.20.1). It performs binary numeric promotion (JLS §5.6.2) and returns true if the left operand is less than or equal to the right operand. For floating-point operands, <= returns false if either operand is NaN (JLS §15.20.1).[reference:103]',
  'Beginner-Friendly Explanation: The less-than-or-equal-to sign checks if the number on the left is smaller than or exactly the same as the number on the right. It gives you true if the left number is smaller or equal, and false otherwise.'
],lists:[
            {header:'Purpose',definitions:[
  'To check if a value does not exceed a maximum threshold.',
  'To implement inclusive upper bound checks.',
  'To validate that a value is within an upper limit.',
  'To compare characters with inclusive ordering.',
  'To implement "at most" business rules.'
]},{header:'Syntax',example: {
                codeExample:{code:`operand1 <= operand2`},
            }},{header:'Examples', examples:[
                {
                    description:'Basic Numeric Comparison', codeExample:{code:`int a = 10;
int b = 15;
int c = 10;

System.out.println("10 <= 15: " + (a <= b));  // true
System.out.println("10 <= 10: " + (a <= c));  // true
System.out.println("15 <= 10: " + (b <= a));  // false

// Mixed numeric types
double d = 10.0;
System.out.println("10 <= 10.0: " + (a <= d));  // true`},
                    outputExample:{outputCode:`10 <= 15: true\n10 <= 10: true\n15 <= 10: false\n10 <= 10.0: true`,
                        explanation:'<= returns true when the left operand is less than or equal to the right. 10 <= 10 is true because they are equal.'},
                }, {
                    description:'Character Comparison', codeExample:{code:`public class CharLessOrEqualExample {
    public static void main(String[] args) {
        char ch1 = 'a';
        char ch2 = 'a';
        char ch3 = 'b';
        
        System.out.println("'a' <= 'a': " + (ch1 <= ch2));  // true (equal)
        System.out.println("'a' <= 'b': " + (ch1 <= ch3));  // true (less)
        System.out.println("'b' <= 'a': " + (ch3 <= ch1));  // false
    }
}`},
                    outputExample:{outputCode:`'a' <= 'a': true\n'a' <= 'b': true\n'b' <= 'a': false`,explanation:'Characters are compared by Unicode values. Equal characters return true for <=.'},
                },  
            ]},{header:'Use Cases', definitions:[
  'Checking if a value does not exceed a maximum (e.g., speed <= speedLimit).',
  'Implementing inclusive upper-bound checks.',
  'Validating that a value is within an upper limit.',
  'Loop conditions with inclusive upper bounds.',
  'Implementing "at most" business rules.'
]},{header:'Common Errors', examples:[
                {description:'Error 1: Wrong Symbol Order', codeExamples:[
                    {description:'Incorrect - =< is not a valid operator', code:`if (a =< b) {  // ERROR: invalid operator
    // ...
}`},
                    {description:'Correct', code:`if (a <= b) {  // Correct
    // ...
}`}
                ],explanation:'Java uses <=, not =<.'
                },{description:'Error 2: Confusing <= with <', codeExamples:[
                    {description:'Incorrect logic when equality should be excluded', code:`int maxSpeed = 100;
if (currentSpeed <= maxSpeed) {  // This includes speeds equal to maxSpeed
    // ...
}
// If you need strictly less than: if (currentSpeed < maxSpeed)`},
                ],
                },
            ]},{header:'Limitations',definitions:[
  'Cannot be chained: a <= b <= c is a compile-time error.[reference:114]',
  'Returns false if either operand is NaN (JLS §15.20.1).[reference:115]',
  'Does not work with boolean types.[reference:116]',
  'The symbols must be in the correct order: <= not =<.[reference:117]',
  'Floating-point comparisons may have precision issues.'
]},{header:'References',references:[
  'https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.20.1',
  'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html'
]}
        ],
    }, 
]
