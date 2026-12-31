import"./index-zMg4lvI_.js";const t=[{title:"What is Identifiers?",definition:"identifiers are names given by the programmer to various program elements like variables, functions, classes, and namespaces."},{title:"Rules for Naming Identifiers",lists:[{title:"1. Must Start with:",definitions:["A letter (A-Z or a-z)","An underscore (_) is reserved: Cannot be used as a variable name."],example:{codeExample:{description:"Valid",code:`colors
_color_name
$color`}}},{title:"2. Cannot start with a number:",example:{codeExample:{description:"Invalid",code:"2count"}}},{title:"3. Can contain:",definitions:["Letters","Digits (0-9)","Underscores (_)"],example:{codeExample:{description:"Valid",code:`number
number1
number_one
$number`}}},{title:"4. Cannot use C++ keywords:",example:{codeExample:{description:"Invalid",code:`class
int
if
return
public`}}},{title:"5. Case-sensitive:",definition:"Same name but different naming conventions.",example:{isTwoCols:!0,codeExample:{code:`int num = 0;
int Num = 1;
cout << num << endl;
cout << Num << endl;`},outputExample:{outputCode:`0
1`}}},{title:"6. Spaces or special characters are prohibited like (@, #, !, %, -, etc):",example:{codeExample:{description:"Invalid",code:`color name
@gmail
!important`}}}]},{title:"Naming Conventions (Best Practices)",definition:"These are not enforced by C++ but are strongly recommended:",table:{equalWidth:!0,th:["Element","Convention Example","Use"],td:[["Variable","int studentName;","camelCase"],["Method","void calculateTotal() {}","camelCase"],["Class","class Car { }","PascalCase (UpperCamel)"],["Interface","interface Drivable { }","PascalCase (UpperCamel)"],["Package","package com.example.utils;","lowercase (avoid underscores)"],["Constant","final int MAX_SPEED = 120;","UPPER_CASE with underscores"]]}},{title:"Why Identifiers Matter",definitions:["Make your code readable and maintainable.","Help others (and future you!) understand the purpose of each variable or method.","Incorrect identifiers cause compilation errors or unexpected behavior."]},{title:"Quick Tips",definitions:["Use descriptive names, not single letters (x, y, etc.) except in loops.","Stick to standard conventions for readability and team collaboration.","Don't mix cases (FirstName vs firstname vs firstName) — be consistent.","Use meaningful names for better readability (e.g., totalPrice instead of tp)."]}];export{t as default};
