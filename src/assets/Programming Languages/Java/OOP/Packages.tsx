import { type Components } from "../../../../components/Documentation"

export const JavaPackages: Components[] = [
    {
        title: "Java Packages",
        definitions: [
            "Core Definition: A Java package is a namespace mechanism that groups related classes and interfaces together, providing a unique identifier for types and controlling access through package-level visibility.",
            "Technical Definition: Per the Java Language Specification, a package consists of a number of compilation units. A package declaration in a compilation unit specifies the name of the package to which the compilation unit belongs. The naming structure for packages is hierarchical, and each package has its own set of names for types, which helps to prevent name conflicts [citation:13].",
            "Beginner-Friendly Explanation: Think of packages as folders on your computer. Just as you organize documents into folders like 'Work' and 'Personal', Java packages organize classes into logical groups. This prevents naming conflicts (two classes named 'List' in different packages don't clash) and makes code easier to navigate."
        ]
    },
    {
        title: "Core Syntax & Rules",
        definitions: [
            "Core Definition: The syntactic constructs—package declarations and import statements—that define package membership and enable referencing types from other packages.",
            "Technical Definition: A compilation unit's structure follows a strict order: optional package declaration, optional import declarations, then type declarations. The package declaration must be the first code (after comments) in a source file [citation:1][citation:15].",
            "Beginner-Friendly Explanation: These are the 'rules of the road' for telling Java where your code lives and how to find other code it needs."
        ],
        lists: [
            {
                title: "Package Declarations",
                definitions: [
                    "Core Definition: The statement at the top of a .java file that specifies which package the file's types belong to.",
                    "Technical Definition: The syntax is package package_name; where package_name is a dot-separated identifier sequence. Only one package directive may appear per source file, and it must precede all other code except comments [citation:15].",
                    "Beginner-Friendly Explanation: This is like writing your return address on an envelope. It tells Java exactly where this class lives in the organizational structure."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Complete package declaration syntax with component breakdown",
                            code: `// This source file must be located in: com/example/project/
package com.example.project;

// The package name maps to directories:
// com -> example -> project

public class MyClass {
    // class body
}`,
                            explanations: [
                                "package: The keyword introducing the declaration.",
                                "com.example.project: The fully qualified package name (dot-separated).",
                                "The semicolon terminates the declaration.",
                                "The directory structure com/example/project/ must contain this .java file [citation:1]."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Package declaration with correct directory mapping",
                        codeExamples: [
                            {
                                description: "src/com/example/app/Main.java — Basic package structure",
                                code: `// File: src/com/example/app/Main.java
package com.example.app;

public class Main {
    public static void main(String[] args) {
        System.out.println("Package: com.example.app");
    }
}`,
                                explanations: [
                                    "Line 2: package declaration specifies com.example.app.",
                                    "The file must reside in src/com/example/app/ directory.",
                                    "Line 4: public class Main is a member of the package.",
                                    "When compiled, Main.class will be placed in com/example/app/ output directory."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Package: com.example.app`,
                            explanations: [
                                "The program prints the package name confirming membership.",
                                "Compilation: javac -d out src/com/example/app/Main.java",
                                "Execution: java -cp out com.example.app.Main"
                            ]
                        },
                        explanations: [
                            "The package declaration establishes namespace membership.",
                            "Directory structure mirrors the package name exactly.",
                            "The fully qualified name of the class is com.example.app.Main."
                        ]
                    }
                ],
                commonCases: [
                    "Organizing application code by feature (com.myapp.orders, com.myapp.users).",
                    "Separating API from implementation (com.myapp.api vs com.myapp.internal).",
                    "Creating test utilities in parallel packages (com.myapp.testkit)."
                ]
            },
            {
                title: "Package Naming Conventions",
                definitions: [
                    "Core Definition: Established rules and best practices for naming packages to ensure global uniqueness and readability.",
                    "Technical Definition: Per Oracle's conventions, package names are written in all lowercase to avoid conflict with class/interface names. Companies use their reversed Internet domain name as a prefix (e.g., com.example.mypackage for example.com) [citation:14].",
                    "Beginner-Friendly Explanation: Since Java code is shared globally, packages need unique names. Using your company's website address backwards guarantees uniqueness. For a company at example.com, packages start with com.example."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Reverse domain naming pattern",
                            code: `// Domain: example.com
// Package prefix: com.example

// Full package examples:
com.example.project
com.example.project.util
com.example.project.model
com.example.project.controller

// For a project at hyphenated-name.org:
org.hyphenated_name.project  // underscore replaces hyphen [citation:14]

// For a domain starting with a digit (123name.com):
com.example._123name  // underscore prefix for digit-starting component [citation:14]`,
                            explanations: [
                                "Reverse the domain: example.com → com.example.",
                                "Append project/component names: com.example.myproject.",
                                "Hyphens are replaced with underscores (hyphenated_name).",
                                "Digit-starting components get an underscore prefix (_123name).",
                                "Reserved keywords get an underscore suffix (int_.example) [citation:14]."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Naming a package for a fictional company",
                        codeExamples: [
                            {
                                description: "Package naming from domain to code",
                                code: `// Company: Acme Corporation
// Domain: acme.com
// Project: Inventory Management

// Base package: com.acme
// Full package: com.acme.inventory

package com.acme.inventory;

public class InventoryService {
    // Implementation
}`,
                                explanations: [
                                    "Line 2: com.acme.inventory follows reverse domain convention.",
                                    "acme.com reversed is com.acme.",
                                    "inventory identifies the specific project/module.",
                                    "This package name is globally unique to Acme Corporation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `// No runtime output; this demonstrates naming convention`,
                            explanations: [
                                "The package declaration itself produces no output.",
                                "The value is in the naming structure for organization and uniqueness."
                            ]
                        },
                        explanations: [
                            "Reverse domain naming prevents collisions with other organizations.",
                            "Hierarchical naming mirrors organizational or project structure."
                        ]
                    }
                ],
                commonCases: [
                    "Any distributed library or framework must use reverse domain names.",
                    "Enterprise applications use company domain as root package.",
                    "Open-source projects use their project domain or GitHub organization domain."
                ]
            },
            {
                title: "Import Statements",
                definitions: [
                    "Core Definition: Declarations that allow types from other packages to be referenced by their simple names rather than fully qualified names.",
                    "Technical Definition: An import declaration allows a named type or a static member to be referred to by a simple name. Two forms exist: single-type-import (import java.util.List;) and type-import-on-demand (import java.util.*;) [citation:13].",
                    "Beginner-Friendly Explanation: Import statements are like saying 'I'll be referring to the List class from java.util, so I don't want to type the full path every time.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Single-type vs on-demand import syntax",
                            code: `// Single-type import: explicit class
import java.util.List;
import java.util.ArrayList;

// Usage:
List<String> list = new ArrayList<>();

// On-demand import: wildcard for all classes in package
import java.util.*;

// Usage same as above:
List<String> list2 = new ArrayList<>();

// Fully qualified name (no import):
java.util.List<String> list3 = new java.util.ArrayList<>();`,
                            explanations: [
                                "Single-type import names exactly one class.",
                                "On-demand import makes all classes in a package available.",
                                "Wildcard (*) does not import subpackages (java.util.* does not include java.util.concurrent.*) [citation:1].",
                                "Fully qualified names work without any import statement."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Single-type and on-demand imports compared",
                        codeExamples: [
                            {
                                description: "ImportExample.java — Both import styles",
                                code: `// Single-type imports (preferred by many style guides)
import java.util.List;
import java.util.ArrayList;
import java.util.Map;
import java.util.HashMap;

// Alternative: on-demand import
// import java.util.*;

public class ImportExample {
    public static void main(String[] args) {
        // Using simple names thanks to imports
        List<String> names = new ArrayList<>();
        names.add("Alice");
        names.add("Bob");
        
        Map<String, Integer> scores = new HashMap<>();
        scores.put("Alice", 95);
        scores.put("Bob", 87);
        
        System.out.println("Names: " + names);
        System.out.println("Scores: " + scores);
    }
}`,
                                explanations: [
                                    "Lines 2-5: explicit single-type imports for each class used.",
                                    "Line 8: commented on-demand alternative.",
                                    "Lines 12-13: List and ArrayList used by simple name.",
                                    "Lines 15-16: Map and HashMap used by simple name.",
                                    "The compiler resolves these names via the import statements."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Names: [Alice, Bob]
Scores: {Alice=95, Bob=87}`,
                            explanations: [
                                "The program compiles and runs identically regardless of import style.",
                                "Import style affects readability and maintainability, not runtime behavior.",
                                "Google Java Style Guide forbids wildcard imports entirely [citation:5]."
                            ]
                        },
                        explanations: [
                            "Single-type imports make dependencies explicit and visible.",
                            "Wildcard imports are shorter but can obscure where types originate.",
                            "Modern IDEs automatically manage imports (adding/removing as needed)."
                        ]
                    }
                ],
                commonCases: [
                    "Any Java class that uses types from packages other than java.lang.",
                    "IDE auto-import features generate single-type imports by default.",
                    "Teams following Google Java Style use only single-type imports."
                ]
            },
            {
                title: "Static Imports",
                definitions: [
                    "Core Definition: A special form of import that allows static members (fields and methods) of a class to be referenced without the class name prefix.",
                    "Technical Definition: A single-static-import declaration imports all accessible static members with a given simple name from a type. A static-import-on-demand declaration allows all accessible static members of a type to be imported as needed [citation:13].",
                    "Beginner-Friendly Explanation: Normally you write Math.PI or Math.sqrt(). With static imports, you can write PI or sqrt() directly after saying 'import static java.lang.Math.*;'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Static import syntax variants",
                            code: `// Single static import
import static java.lang.Math.PI;
import static java.lang.Math.sqrt;

// Usage:
double area = PI * sqrt(2.0);

// Static import on-demand
import static java.lang.Math.*;

// Usage same as above:
double area2 = PI * sqrt(2.0);`,
                            explanations: [
                                "import static: keywords indicating static import.",
                                "java.lang.Math.PI: fully qualified static member.",
                                "Single static import brings one name into scope.",
                                "On-demand static import brings all static members of the class."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Static import for math constants and methods",
                        codeExamples: [
                            {
                                description: "StaticImportExample.java — Cleaner math expressions",
                                code: `import static java.lang.Math.PI;
import static java.lang.Math.pow;
import static java.lang.Math.sqrt;

public class StaticImportExample {
    public static void main(String[] args) {
        // Without static imports:
        double area1 = java.lang.Math.PI * java.lang.Math.pow(5, 2);
        
        // With static imports:
        double area2 = PI * pow(5, 2);
        
        // Another example: distance formula
        double distance = sqrt(pow(3, 2) + pow(4, 2));
        
        System.out.println("Area 1: " + area1);
        System.out.println("Area 2: " + area2);
        System.out.println("Distance: " + distance);
    }
}`,
                                explanations: [
                                    "Lines 1-3: static imports bring PI, pow, and sqrt into scope.",
                                    "Line 8: fully qualified names (verbose).",
                                    "Line 11: simple names via static imports (cleaner).",
                                    "Line 14: sqrt(9 + 16) = sqrt(25) = 5.0.",
                                    "Area: PI * 25 ≈ 78.5398...",
                                    "Output shows identical values for both approaches."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Area 1: 78.53981633974483
Area 2: 78.53981633974483
Distance: 5.0`,
                            explanations: [
                                "Both area calculations produce the same result.",
                                "Distance: sqrt(3² + 4²) = sqrt(9 + 16) = sqrt(25) = 5.0.",
                                "Static imports reduce verbosity without changing behavior."
                            ]
                        },
                        explanations: [
                            "Static imports are most valuable when using many members from one class.",
                            "They are common in unit tests (assertEquals, assertTrue from JUnit)."
                        ]
                    }
                ],
                commonCases: [
                    "Unit testing frameworks (JUnit's Assertions.*, Mockito's Mockito.*).",
                    "Mathematical computations (Math.*).",
                    "Constants from configuration classes (e.g., MAX_SIZE)."
                ]
            }
        ]
    },
    {
        title: "Architectural & Namespace Management",
        definitions: [
            "Core Definition: The architectural principles and mechanisms for organizing, naming, and resolving types across packages to avoid conflicts and maintain clarity.",
            "Technical Definition: Java's package system provides separate namespaces for each package, meaning two packages can contain types with identical simple names. The fully qualified name (FQN) uniquely identifies a type across the entire program [citation:13].",
            "Beginner-Friendly Explanation: This is about how Java keeps track of which 'List' you mean when you have List from java.util and List from java.awt (hypothetically)."
        ],
        lists: [
            {
                title: "Namespace Management",
                definitions: [
                    "Core Definition: The system of separate name spaces for each package that prevents naming conflicts between types in different packages.",
                    "Technical Definition: Each package has its own set of names for types. Two types in different packages can share the same simple name; they are distinguished by their fully qualified names (package name + simple name) [citation:13].",
                    "Beginner-Friendly Explanation: Two people can both be named 'Alex' in different cities. The city (package) disambiguates who you mean."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Resolving naming conflicts with FQNs",
                            code: `// Both packages have a Date class
import java.util.Date;
// import java.sql.Date; // Conflict! Cannot import both

// Solution: Import one, fully qualify the other
import java.util.Date;

public class DateConflictExample {
    public static void main(String[] args) {
        // Simple name refers to java.util.Date (imported)
        Date utilDate = new Date();
        
        // Fully qualified name for java.sql.Date
        java.sql.Date sqlDate = new java.sql.Date(System.currentTimeMillis());
        
        System.out.println("Util Date: " + utilDate);
        System.out.println("SQL Date: " + sqlDate);
    }
}`,
                            explanations: [
                                "Line 2: import java.util.Date.",
                                "Line 3: java.sql.Date cannot be imported (would conflict).",
                                "Line 8: Date resolves to java.util.Date.",
                                "Line 11: fully qualified java.sql.Date explicitly specified.",
                                "Both types coexist without compiler error."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `Util Date: Thu Jan 15 10:30:00 UTC 2026\nSQL Date: 2026-01-15`,
                        explanations: [
                            "java.util.Date includes time information.",
                            "java.sql.Date only shows the date portion.",
                            "The FQN resolved the naming conflict at compile time."
                        ]
                    },
                    explanations: [
                        "When two types share a simple name, at most one can be imported.",
                        "The other must be referenced by its fully qualified name.",
                        "This pattern is common with Date, List, and other ubiquitous names."
                    ]
                },
                commonCases: [
                    "Conflicts between java.util.Date and java.sql.Date.",
                    "Conflicts between java.awt.List and java.util.List.",
                    "Any scenario where two dependencies provide types with the same simple name."
                ]
            },
            {
                title: "Fully Qualified Names",
                definitions: [
                    "Core Definition: The complete, unambiguous name of a type including its package: package.subpackage.ClassName.",
                    "Technical Definition: A fully qualified name is the package name prepended to the class name (e.g., java.util.List). It uniquely identifies a type without any import statement [citation:1].",
                    "Beginner-Friendly Explanation: It's like writing someone's complete address instead of just their first name. 'java.util.List' is the full address; 'List' is just the first name."
                ],
                example: {
                    codeExamples: [
                        {
                            description: "Fully qualified name usage",
                            code: `// No imports needed at all
public class FQNExample {
    public static void main(String[] args) {
        // Fully qualified names everywhere
        java.util.List<String> list = new java.util.ArrayList<>();
        list.add("Hello");
        
        java.util.Map<String, Integer> map = new java.util.HashMap<>();
        map.put("key", 42);
        
        // Fully qualified static member
        double pi = java.lang.Math.PI;
        
        System.out.println("List: " + list);
        System.out.println("Map: " + map);
        System.out.println("PI: " + pi);
    }
}`,
                            explanations: [
                                "No import statements required.",
                                "Line 5: java.util.List and java.util.ArrayList fully qualified.",
                                "Line 8: java.util.Map and java.util.HashMap fully qualified.",
                                "Line 11: java.lang.Math.PI fully qualified.",
                                "Each FQN uniquely identifies the type without ambiguity."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `List: [Hello]
Map: {key=42}
PI: 3.141592653589793`,
                        explanations: [
                            "The program runs identically to one using imports.",
                            "FQNs make the code more verbose but completely unambiguous.",
                            "Useful for one-off references or resolving conflicts."
                        ]
                    },
                    explanations: [
                        "FQNs eliminate the need for import statements.",
                        "They are essential when two types with the same simple name must both be used.",
                        "Excessive use of FQNs makes code harder to read."
                    ]
                },
                commonCases: [
                    "Resolving naming conflicts between packages.",
                    "Quick prototype code where imports seem unnecessary.",
                    "Generated code that avoids import management complexity."
                ]
            },
            {
                title: "Default Package",
                definitions: [
                    "Core Definition: The unnamed package that contains classes whose source files lack a package declaration.",
                    "Technical Definition: A compilation unit that has no package declaration is part of an unnamed package. Types in the unnamed package cannot be imported into named packages [citation:13].",
                    "Beginner-Friendly Explanation: It's like having documents with no folder—they're just floating on the desktop. It works for quick tests but causes problems in real projects."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Default package (no package declaration)",
                            code: `// No package declaration - this class is in the default package
public class DefaultPackageExample {
    public static void main(String[] args) {
        System.out.println("I'm in the default package");
    }
}`,
                            explanations: [
                                "Absence of package declaration places this class in the unnamed package.",
                                "The file can be located anywhere on disk.",
                                "Other classes in named packages cannot import this class.",
                                "Compilation: javac DefaultPackageExample.java (no -d needed)"
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating the import limitation of default package",
                        codeExamples: [
                            {
                                description: "DefaultPackageProblem.java — Why default package breaks",
                                code: `// File: DefaultClass.java (no package)
// public class DefaultClass { public static void sayHi() { ... } }

// File: src/com/example/Main.java
package com.example;

// This import will FAIL:
// import DefaultClass;  // Compiler error: cannot import from unnamed package

public class Main {
    public static void main(String[] args) {
        // Cannot access DefaultClass here
    }
}`,
                                explanations: [
                                    "DefaultClass is in the unnamed package.",
                                    "Main is in com.example.",
                                    "There is no syntax to import a class from the unnamed package.",
                                    "The only solution is to place Main also in the unnamed package (defeating the purpose)."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Compiler error: cannot find symbol
  symbol:   class DefaultClass
  location: class com.example.Main`,
                            explanations: [
                                "The compiler cannot resolve DefaultClass from a named package.",
                                "This demonstrates why default package code cannot be reused.",
                                "Production code should never use the default package [citation:10]."
                            ]
                        },
                        explanations: [
                            "The default package is a one-way street: code in it cannot be imported by organized code.",
                            "This makes it unsuitable for any code that will be part of a larger system."
                        ]
                    }
                ],
                commonCases: [
                    "Quick throwaway test programs.",
                    "Learning exercises in introductory Java courses.",
                    "Simple single-file utilities that will never be imported elsewhere."
                ]
            }
        ]
    },
    {
        title: "File System & Tooling",
        definitions: [
            "Core Definition: The physical organization of Java source files and compiled classes on disk, and the tools that manage this structure.",
            "Technical Definition: Java requires a strict 1:1 correspondence between package names and directory paths. Build tools like Maven and Gradle enforce standardized directory layouts, and JAR files preserve package structure when archiving compiled classes [citation:1][citation:4].",
            "Beginner-Friendly Explanation: Your folders on disk must match your package names exactly. Tools like Maven have conventions for where everything should go."
        ],
        lists: [
            {
                title: "Package Organization",
                definitions: [
                    "Core Definition: The mandatory correspondence between a package's name and the physical directory path containing its source files.",
                    "Technical Definition: The package declaration com.example.project requires the .java file to be located in a directory path of com/example/project/ relative to the source root [citation:1].",
                    "Beginner-Friendly Explanation: If your class says 'package com.example', the file must be inside a folder called com, which contains a folder called example."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Directory structure matching package",
                            code: `// File location: src/com/example/app/Main.java
package com.example.app;

// Directory tree:
// src/
//   com/
//     example/
//       app/
//         Main.java

// Compiled output (javac -d out src/com/example/app/Main.java):
// out/
//   com/
//     example/
//       app/
//         Main.class`,
                            explanations: [
                                "The package name com.example.app maps to nested directories.",
                                "Each dot becomes a directory separator.",
                                "The compiler preserves this structure in the output directory."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Correct vs incorrect directory structure",
                        codeExamples: [
                            {
                                description: "Directory layout demonstration",
                                code: `// CORRECT: src/com/example/Calculator.java
package com.example;

public class Calculator {
    public int add(int a, int b) { return a + b; }
}

// INCORRECT: src/Calculator.java (wrong location)
// package com.example;  // ERROR: file not in com/example/

// INCORRECT: src/com/example/Calculator.java
// package com.other;    // ERROR: package doesn't match directory`,
                                explanations: [
                                    "The first case is correct: package matches directory.",
                                    "The second case fails: package declared but file at root.",
                                    "The third case fails: package and directory mismatch.",
                                    "javac reports errors for both incorrect cases."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Compilation error for incorrect cases:
"package com.example does not match the expected package"`,
                            explanations: [
                                "The compiler validates that the package declaration matches the file's directory location.",
                                "This strictness ensures the classpath can find classes by their fully qualified names."
                            ]
                        },
                        explanations: [
                            "The 1:1 mapping between packages and directories is a fundamental Java requirement.",
                            "IDEs enforce this automatically when creating packages and classes."
                        ]
                    }
                ],
                commonCases: [
                    "Every Java project follows this structure.",
                    "IDE 'New Package' and 'New Class' commands create the correct directories automatically.",
                    "Build tools rely on this structure to find and compile sources."
                ]
            },
            {
                title: "Build System Layouts",
                definitions: [
                    "Core Definition: Standardized directory structures used by build tools like Maven and Gradle for organizing source code, resources, and tests.",
                    "Technical Definition: Maven's standard layout places application sources under src/main/java/, test sources under src/test/java/, and resources under src/main/resources/. The package hierarchy begins inside the java/ directory [citation:8].",
                    "Beginner-Friendly Explanation: Maven says 'put your main code here, tests there, and resources somewhere else.' Following the convention makes everything work smoothly."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Maven standard directory layout",
                            code: `project-root/
├── pom.xml
└── src/
    ├── main/
    │   ├── java/
    │   │   └── com/example/app/Main.java
    │   └── resources/
    │       └── application.properties
    └── test/
        ├── java/
        │   └── com/example/app/MainTest.java
        └── resources/
            └── test-data.json`,
                            explanations: [
                                "src/main/java/: Production source files.",
                                "src/main/resources/: Production resources (config, templates).",
                                "src/test/java/: Test source files.",
                                "src/test/resources/: Test resources.",
                                "The package hierarchy (com/example/app) lives under java/."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Maven project structure with packages",
                        codeExamples: [
                            {
                                description: "src/main/java/com/example/app/Main.java — Maven layout",
                                code: `// Location: src/main/java/com/example/app/Main.java
package com.example.app;

public class Main {
    public static void main(String[] args) {
        System.out.println("Maven project structure");
    }
}`,
                                explanations: [
                                    "The file is under src/main/java/.",
                                    "The package com.example.app creates subdirectories com/example/app/.",
                                    "Maven compiles this to target/classes/com/example/app/Main.class.",
                                    "No additional configuration needed—Maven knows where to look."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Maven project structure`,
                            explanations: [
                                "Build: mvn compile",
                                "Run: mvn exec:java -Dexec.mainClass=com.example.app.Main",
                                "Maven handles classpath and output directories automatically."
                            ]
                        },
                        explanations: [
                            "Following standard layout conventions makes projects portable across IDEs.",
                            "Maven and Gradle can build the project without custom source directory configuration."
                        ]
                    }
                ],
                commonCases: [
                    "Any Maven or Gradle project (the vast majority of Java projects).",
                    "Multi-module builds extend this with module-specific directories.",
                    "CI/CD pipelines assume the standard layout for automated builds."
                ]
            },
            {
                title: "JAR Files",
                definitions: [
                    "Core Definition: Java Archive files (JARs) are ZIP-based packages that bundle compiled classes, resources, and metadata while preserving package directory structure.",
                    "Technical Definition: A JAR file is a ZIP archive with a predictable layout containing compiled .class files organized in directories matching their package names, plus an optional META-INF/MANIFEST.MF file [citation:4].",
                    "Beginner-Friendly Explanation: A JAR is like a ZIP file for Java. It contains all your compiled classes inside folders that match their package names, ready to be distributed and used by others."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "JAR creation and structure",
                            code: `# Create JAR from compiled classes
jar --create --file app.jar -C out/ .

# JAR internal structure:
# app.jar
# ├── META-INF/
# │   └── MANIFEST.MF
# ├── com/
# │   └── example/
# │       └── app/
# │           └── Main.class
# └── resources/
#     └── config.properties

# Run with JAR on classpath:
java -cp app.jar com.example.app.Main`,
                            explanations: [
                                "jar --create: creates a new JAR file.",
                                "-C out/: changes to out/ directory before adding files.",
                                "The dot (.) means add everything from that directory.",
                                "Package structure is preserved inside the JAR.",
                                "Classpath loading uses the JAR's internal structure."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating and running an executable JAR",
                        codeExamples: [
                            {
                                description: "JAR creation and execution",
                                code: `# 1. Compile source
javac -d out src/com/example/app/Main.java

# 2. Create JAR with manifest
echo "Main-Class: com.example.app.Main" > manifest.txt
jar --create --file app.jar --manifest manifest.txt -C out/ .

# 3. Run the JAR
java -jar app.jar

# Expected output:
# Maven project structure`,
                                explanations: [
                                    "Step 1: Compile to out/ directory preserving package structure.",
                                    "Step 2: Create manifest specifying the main class.",
                                    "Step 3: jar tool packages classes and manifest into app.jar.",
                                    "Running with -jar uses the manifest's Main-Class.",
                                    "The JVM loads classes from inside the JAR."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Maven project structure`,
                            explanations: [
                                "The executable JAR runs the specified Main-Class.",
                                "Package structure inside the JAR enables proper class loading.",
                                "This is the standard distribution mechanism for Java applications."
                            ]
                        },
                        explanations: [
                            "JAR files are the primary distribution unit for Java libraries and applications.",
                            "They preserve the package structure essential for class resolution."
                        ]
                    }
                ],
                commonCases: [
                    "Distributing libraries (e.g., Apache Commons, Jackson).",
                    "Packaging executable applications for deployment.",
                    "Creating WAR files (a specialized JAR for web applications)."
                ]
            }
        ]
    },
    {
        title: "Access Control & Encapsulation",
        definitions: [
            "Core Definition: Java's access modifier system that determines which classes can access members of other classes, with package boundaries playing a key role.",
            "Technical Definition: At the member level, there are four access levels: public (everywhere), protected (package + subclasses), package-private/default (package only), and private (class only). At the top level, only public and package-private are allowed [citation:6].",
            "Beginner-Friendly Explanation: Access modifiers decide 'who can see what.' Package-private says 'only my package neighbors can see this.' Protected says 'my package neighbors and my children (subclasses) can see this.'"
        ],
        lists: [
            {
                title: "Package-Private Access (Default)",
                definitions: [
                    "Core Definition: The access level applied when no access modifier is specified. Members are visible only to classes within the same package.",
                    "Technical Definition: If a class has no modifier (the default), it is visible only within its own package. At the member level, the same default provides package-private access, visible only to classes in the same package [citation:6].",
                    "Beginner-Friendly Explanation: If you don't say anything, Java assumes 'package only.' It's like a private club for classes in the same package."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Package-private class and member access",
                            code: `// File: com/example/internal/Helper.java
package com.example.internal;

// Package-private class (no public modifier)
class Helper {
    // Package-private field
    String secretData = "internal";
    
    // Package-private method
    void doInternalWork() {
        System.out.println("Working internally");
    }
}

// File: com/example/internal/Service.java
package com.example.internal;

public class Service {
    void useHelper() {
        Helper h = new Helper();        // OK: same package
        h.doInternalWork();              // OK: same package
        System.out.println(h.secretData); // OK: same package
    }
}

// File: com/example/external/Client.java
package com.example.external;

// Cannot access Helper class here
// import com.example.internal.Helper;  // ERROR: Helper is not public`,
                            explanations: [
                                "Helper has no access modifier → package-private.",
                                "secretData and doInternalWork are also package-private.",
                                "Service (same package) can access all package-private members.",
                                "Client (different package) cannot even import Helper.",
                                "This enforces encapsulation at the package level."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating package-private vs public access",
                        codeExamples: [
                            {
                                description: "AccessControlExample.java — Two packages",
                                code: `// File: pkg1/PackagePrivateDemo.java
package pkg1;

public class PackagePrivateDemo {
    // Package-private field
    int packagePrivateValue = 42;
    
    // Public field
    public int publicValue = 100;
    
    // Package-private method
    void packagePrivateMethod() {
        System.out.println("Package-private method called");
    }
    
    // Public method
    public void publicMethod() {
        System.out.println("Public method called");
    }
}

// File: pkg1/SamePackageUser.java
package pkg1;

public class SamePackageUser {
    public static void main(String[] args) {
        PackagePrivateDemo demo = new PackagePrivateDemo();
        System.out.println(demo.packagePrivateValue);  // OK: same package
        demo.packagePrivateMethod();                     // OK: same package
        System.out.println(demo.publicValue);           // OK: public
        demo.publicMethod();                             // OK: public
    }
}

// File: pkg2/DifferentPackageUser.java
package pkg2;

import pkg1.PackagePrivateDemo;

public class DifferentPackageUser {
    public static void main(String[] args) {
        PackagePrivateDemo demo = new PackagePrivateDemo();
        // System.out.println(demo.packagePrivateValue); // ERROR: not visible
        // demo.packagePrivateMethod();                    // ERROR: not visible
        System.out.println(demo.publicValue);           // OK: public
        demo.publicMethod();                             // OK: public
    }
}`,
                                explanations: [
                                    "PackagePrivateDemo has both package-private and public members.",
                                    "SamePackageUser can access all members (same package).",
                                    "DifferentPackageUser can only access public members.",
                                    "Commented lines would cause compile errors if uncommented.",
                                    "This demonstrates the encapsulation boundary."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `42
Package-private method called
100
Public method called
100
Public method called`,
                            explanations: [
                                "First four lines: SamePackageUser output (all access granted).",
                                "Last two lines: DifferentPackageUser output (only public access).",
                                "Package-private members are invisible outside the package."
                            ]
                        },
                        explanations: [
                            "Package-private access is the foundation of Java's package-level encapsulation.",
                            "It allows internal cooperation within a package while hiding details from external code."
                        ]
                    }
                ],
                commonCases: [
                    "Utility classes used internally within a package.",
                    "Implementation classes behind a public interface in the same package.",
                    "Helper methods that support public API methods but shouldn't be called externally."
                ]
            },
            {
                title: "Protected Access",
                definitions: [
                    "Core Definition: An access level that provides package access plus inheritance-based access to subclasses in other packages.",
                    "Technical Definition: The protected modifier specifies that the member can only be accessed within its own package (as with package-private) and, in addition, by a subclass of its class in another package [citation:6].",
                    "Beginner-Friendly Explanation: Protected is a 'family' access level. Your package 'siblings' can see it, and your 'children' (subclasses) in other packages can see it too."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Protected member access across packages",
                            code: `// File: base/BaseClass.java
package base;

public class BaseClass {
    protected String protectedData = "accessible to subclasses";
    
    protected void protectedMethod() {
        System.out.println("Protected method in base package");
    }
}

// File: sub/SubClass.java (different package)
package sub;
import base.BaseClass;

public class SubClass extends BaseClass {
    public void accessProtected() {
        // Accessing protected members from superclass in different package
        System.out.println(protectedData);  // OK: through inheritance
        protectedMethod();                   // OK: through inheritance
    }
}

// File: other/OtherClass.java (different package, no inheritance)
package other;
import base.BaseClass;

public class OtherClass {
    public void tryAccess(BaseClass base) {
        // System.out.println(base.protectedData); // ERROR: not a subclass
        // base.protectedMethod();                  // ERROR: not a subclass
    }
}`,
                            explanations: [
                                "BaseClass declares protectedData and protectedMethod.",
                                "SubClass extends BaseClass and can access protected members.",
                                "Access works because SubClass IS-A BaseClass (inheritance).",
                                "OtherClass has no inheritance relationship, so access is denied."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Protected access with inheritance across packages",
                        codeExamples: [
                            {
                                description: "ProtectedAccessDemo.java — Base and subclasses",
                                code: `// File: base/Animal.java
package base;

public class Animal {
    protected String name;
    
    protected void makeSound() {
        System.out.println("Some generic sound");
    }
    
    public void introduce() {
        System.out.println("I am " + name);
        makeSound();
    }
}

// File: pets/Dog.java
package pets;
import base.Animal;

public class Dog extends Animal {
    public Dog(String name) {
        this.name = name;  // Accessing protected field through inheritance
    }
    
    @Override
    protected void makeSound() {
        System.out.println("Woof!");
    }
}

// File: Main.java
import base.Animal;
import pets.Dog;

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog("Rex");
        dog.introduce();  // Calls Animal.introduce(), which calls Dog.makeSound()
    }
}`,
                                explanations: [
                                    "Animal declares protected name and makeSound().",
                                    "Dog extends Animal and sets name in constructor.",
                                    "Dog overrides makeSound() with specific behavior.",
                                    "introduce() (public) calls the protected makeSound().",
                                    "Polymorphism ensures Dog's makeSound() is called."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `I am Rex
Woof!`,
                            explanations: [
                                "introduce() prints the name (protected field accessed within Animal).",
                                "makeSound() dispatches to Dog's override at runtime.",
                                "Protected access enabled Dog to customize behavior."
                            ]
                        },
                        explanations: [
                            "Protected access supports the template method pattern.",
                            "Subclasses can override protected methods to customize behavior while keeping the public API stable."
                        ]
                    }
                ],
                commonCases: [
                    "Framework extension: subclasses override protected methods.",
                    "Template method pattern: protected abstract or overridable methods.",
                    "Internal APIs shared between package and subclasses."
                ]
            }
        ]
    },
    {
        title: "Modern Java (Java 9+)",
        definitions: [
            "Core Definition: The Java Platform Module System (JPMS), introduced in Java 9, adds a layer of encapsulation and dependency management above packages.",
            "Technical Definition: A module is a named, self-describing collection of code and data. Modules declare their dependencies (requires) and which packages they export to other modules (exports). The module descriptor is module-info.java [citation:4].",
            "Beginner-Friendly Explanation: Modules are like boxes that contain packages. A module says 'these packages are public, these are private, and here's what I need from other modules.' It's a stronger form of encapsulation than packages alone."
        ],
        lists: [
            {
                title: "Java Module System (Project Jigsaw)",
                definitions: [
                    "Core Definition: A language-level module system that groups packages into named, versioned units with explicit dependencies and encapsulation boundaries.",
                    "Technical Definition: JPMS introduces the module descriptor (module-info.java) which declares requires (dependencies), exports (public API packages), and opens (reflection-permitted packages). Modules are placed on the module path instead of the classpath [citation:4][citation:11].",
                    "Beginner-Friendly Explanation: Instead of just having packages, you now have modules that contain packages. The module says which of its packages are available to the outside world."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "module-info.java syntax",
                            code: `// File: src/main/java/module-info.java
module com.example.myapp {
    // Dependencies
    requires java.sql;
    requires com.example.mylib;
    
    // Transitive dependency: consumers of this module also get this
    requires transitive com.example.utils;
    
    // Exported packages (public API)
    exports com.example.myapp.api;
    exports com.example.myapp.model;
    
    // Qualified export: only for specific module
    exports com.example.myapp.internal to com.example.test;
    
    // Open packages for reflection (needed by frameworks)
    opens com.example.myapp.entity;
    
    // Qualified open
    opens com.example.myapp.config to com.example.framework;
}`,
                            explanations: [
                                "module keyword followed by module name (reverse domain convention).",
                                "requires: declares dependency on another module.",
                                "requires transitive: dependency is also visible to modules that depend on this one.",
                                "exports: makes a package accessible to other modules.",
                                "exports ... to: qualified export for specific modules.",
                                "opens: allows reflective access (frameworks like Spring/Hibernate) [citation:11]."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Complete module example with exports and opens",
                        codeExamples: [
                            {
                                description: "src/main/java/module-info.java — Library module",
                                code: `// Module descriptor for a simple library
module com.example.library {
    // This module has no dependencies for simplicity
    // requires java.base;  // Implicit, always present
    
    // Export the public API package
    exports com.example.library.api;
    
    // Do NOT export internal packages
    // com.example.library.internal remains encapsulated
    
    // Open entity package for reflection (e.g., JSON serialization)
    opens com.example.library.model;
}`,
                                explanations: [
                                    "Line 2: module declaration with unique name.",
                                    "Line 6: exports com.example.library.api → accessible to other modules.",
                                    "Line 9: internal package not exported → encapsulated.",
                                    "Line 12: opens model package → reflection allowed.",
                                    "java.base is implicitly required by all modules."
                                ]
                            },
                            {
                                description: "Consumer module using the library",
                                code: `// File: src/main/java/module-info.java (consumer)
module com.example.consumer {
    requires com.example.library;
}

// File: com/example/consumer/Main.java
package com.example.consumer;

import com.example.library.api.LibraryService;

public class Main {
    public static void main(String[] args) {
        LibraryService service = new LibraryService();
        service.doSomething();
        
        // Cannot access com.example.library.internal.*
        // Not exported → compile error
    }
}`,
                                explanations: [
                                    "Consumer module requires com.example.library.",
                                    "Only exported packages (api) are accessible.",
                                    "Internal packages are completely hidden.",
                                    "This enforces a clear API boundary between modules."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Library service working`,
                            explanations: [
                                "The consumer module compiles and runs only if it uses exported packages.",
                                "Attempts to use non-exported packages fail at compile time.",
                                "Modules provide stronger encapsulation than packages alone."
                            ]
                        },
                        explanations: [
                            "JPMS shifts encapsulation control from package-level to module-level.",
                            "A public class in a non-exported package is effectively package-private to the module."
                        ]
                    }
                ],
                commonCases: [
                    "Large applications needing explicit dependency management.",
                    "Libraries wanting to control their public API precisely.",
                    "Applications using jlink to create custom runtime images."
                ]
            },
            {
                title: "Encapsulation Control",
                definitions: [
                    "Core Definition: The module system's ability to explicitly define which packages are accessible to external consumers, providing stronger encapsulation than packages alone.",
                    "Technical Definition: In JPMS, a package is accessible to other modules only if it is exported in the exporting module's descriptor. Even public classes in non-exported packages are inaccessible to other modules. The opens directive permits reflective access without compile-time access [citation:11].",
                    "Beginner-Friendly Explanation: With modules, you can have a public class that is still hidden from other modules if its package isn't exported. This is like having a public building with no doors to the outside."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Export and opens directives",
                            code: `module com.example.mymodule {
    // Compile-time access for other modules
    exports com.example.mymodule.api;
    
    // Qualified export: only for specific module
    exports com.example.mymodule.spi to com.example.plugin;
    
    // Reflective access (runtime only, no compile-time)
    opens com.example.mymodule.dto;
    
    // Qualified opens
    opens com.example.mymodule.mapping to com.example.framework;
    
    // Export everything in a package to everyone (rarely appropriate)
    // exports com.example.mymodule.*;  // Invalid syntax
}`,
                            explanations: [
                                "exports: grants compile-time and runtime access to all modules.",
                                "exports ... to: grants access only to the named module(s).",
                                "opens: grants reflective access (setAccessible) at runtime.",
                                "opens ... to: reflective access only for specified modules.",
                                "A package can be both exported and opened (different access types)."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating module encapsulation vs package-public",
                        codeExamples: [
                            {
                                description: "Non-exported public class is inaccessible",
                                code: `// Module: com.example.provider
// File: com/example/provider/internal/InternalHelper.java
package com.example.provider.internal;

public class InternalHelper {  // public class!
    public static void help() {
        System.out.println("Internal help");
    }
}

// File: src/main/java/module-info.java
module com.example.provider {
    exports com.example.provider.api;
    // Note: internal package NOT exported
}

// Module: com.example.consumer
// File: src/main/java/module-info.java
module com.example.consumer {
    requires com.example.provider;
}

// File: com/example/consumer/Client.java
package com.example.consumer;

// import com.example.provider.internal.InternalHelper;  // COMPILE ERROR

public class Client {
    // Cannot access InternalHelper even though it's public
}`,
                                explanations: [
                                    "InternalHelper is public but in a non-exported package.",
                                    "Consumer module cannot import it (compile error).",
                                    "The class is effectively invisible outside its module.",
                                    "This is stronger encapsulation than package-private alone."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Compilation error: package com.example.provider.internal is not visible
(package com.example.provider.internal is declared in module com.example.provider, which does not export it)`,
                            explanations: [
                                "The compiler enforces module encapsulation.",
                                "Even public classes are inaccessible if their package is not exported.",
                                "This prevents accidental coupling to internal implementation."
                            ]
                        },
                        explanations: [
                            "Module encapsulation overrides class-level public visibility.",
                            "This enables library authors to have truly internal public classes."
                        ]
                    }
                ],
                commonCases: [
                    "Libraries wanting to hide implementation classes completely.",
                    "Frameworks requiring reflective access via opens.",
                    "Applications enforcing strict module boundaries."
                ]
            }
        ]
    },
    {
        title: "References",
        definitions: [
            "Core Definition: Authoritative sources for Java package specifications, tutorials, and best practices.",
            "Technical Definition: Official Oracle documentation, the Java Language Specification, and recognized style guides provide the definitive rules and conventions for Java packages.",
            "Beginner-Friendly Explanation: These are the official books and websites where you can learn more about Java packages."
        ],
        lists: [
            {
                header: "References",
                references: [
                    "Oracle Java Tutorials: Creating and Using Packages - https://docs.oracle.com/javase/tutorial/java/package/index.html",
                    "Oracle Java Tutorials: Naming a Package - https://docs.oracle.com/javase/tutorial/java/package/namingpkgs.html",
                    "Oracle Java Tutorials: Controlling Access to Members of a Class - https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html",
                    "Java Language Specification: Packages - https://docs.oracle.com/javase/specs/jls/se21/html/jls-7.html",
                    "Oracle Java Tutorials: The Java Module System - https://docs.oracle.com/javase/tutorial/java/modules/index.html",
                    "Google Java Style Guide: Imports - https://google.github.io/styleguide/javaguide.html#s3.3-import-statements",
                    "Maven Standard Directory Layout - https://maven.apache.org/guides/introduction/introduction-to-the-standard-directory-layout.html"
                ]
            }
        ]
    }
]/*[
                {
                    title: 'What is Packages in Java?',
                    definition: <span>A package in Java is a <strong>namespace</strong> that groups related 
                    <strong> classes, interfaces, and sub-packages</strong> together, helping organize code and avoid naming conflicts.</span>,
                }, {
                    title: 'Types of Packages',
                    lists: [
                        {
                            title: '1. Built-in Packages',
                            definition: 'Predefined packages provided by the Java Development Kit (JDK).',
                            examples: [
                                {
                                    description: 'Import Scanner Package',
                                    codeExample: {
                                        code: `import java.util.Scanner; // Import the Scanner class

public class Main {
    public static void main(String[] args) {
        Scanner myScanner = new Scanner(System.in); 
        
        System.out.println("Enter your name:");
        String name = myScanner.nextLine();
        
        System.out.println("Name is: " + name);
        
        myScanner.close();
    }
}`,                                     explanations: [
                                            <span><strong>import java.util.Scanner;</strong>- Import the Scanner class</span>,
                                            <span><strong>Scanner myScanner = new Scanner(System.in);</strong> - Create a Scanner object</span>,
                                            <span><strong>String name = myScanner.nextLine(); </strong> - Read a full line of text</span>,
                                            <span><strong>myScanner.close();</strong> - Good practice to close to prevent resource leaks</span>
                                        ]
                                    }, 
                                    outputExample: {outputCode: 'Enter your name:Nikolai\nName is: Nikolai'}
                                },
                                {
                                    description: 'Import ArrayList Package',
                                    codeExample: {
                                        code: `import java.util.ArrayList;

public class Example {
    public static void main(String[] args) {
        ArrayList<String> list = new ArrayList<>();
        list.add("Java");
        System.out.println(list);
    }
}`
                                    }, outputExample: {outputCode: '["Java"]'}
                                }
                            ], table: {
                                    caption: 'Built-in Java Packages',
                                    equalWidth: true,
                                    th: ['Package', 'Purpose', 'Example Class'],
                                    td: [
                                        ['java.lang', 'Fundamental language support (automatically imported).', 'String, Math, System, Object, Thread'],
                                        ['java.util', 'Utility classes and the Collections Framework.', 'ArrayList, HashMap, Scanner, Date'],
                                        ['java.io', 'Classes for system input and output through data streams.', 'File, InputStream, BufferedReader'],
                                        ['java.net', 'Networking capabilities like sockets and URLs.', 'Socket, URL, HttpURLConnection'],
                                        ['java.sql', 'Database Connectivity via JDBC', 'Connection, Statement, ResultSet'],
                                    ]
                                }
                            }, {
                                title: '2. User-defined ',
                                definition: `Custom package created by users. Your own package for related classes.`,
                                example: {
                                    codeExamples: [
                                    {
                                        description: 'Simple.java',
                                        code: `package mypack;\n
public class Simple {\n    public void msg() {\n        System.out.println("Hello from Package!");\n    }\n}`
                                    }, {
                                        description: 'Test.java',
                                        code: `import mypack.Simple;\n
public class Test {\n    public static void main(String args[]) {
        Simple obj = new Simple();
        obj.msg();
    }
}`
                                    }
                                ]
                            }
                        }, 
                    ]
                }, {
                    title: 'Steps for Creating and Using a User-Defined Package',
                    lists: [
                        {
                            title: 'Step 1 – Create the package',
                            definitions: [<span>Creating the package statement <strong>must be the first line</strong>  in the Java file. (before imports).</span>],
                            examples: [
                                {
                                    description: 'Folder Structure',
                                    codeExample: {
                                        isDark: true,
                                        code: `MyPackages
    └──MyClass.java`
                                    }
                                },
                                {
                                    description: 'Java File',
                                    codeExample: {
                                        description: 'MyPackage/MyClass.java',
                                        code: `package MyPackage;`,
                                        explanations: [
                                            <span><strong>package MyPackage</strong> - Declare package at top</span>,
                                            `The folder name must match the package name (MyPackage).`,
                                            `Packages are like folders in a file system.`
                                        ]
                                    }
                                }
                            ]
                        }, {
                            title: 'Step 2 – Include the class in a Java package',
                            example: {
                                codeExample: {
                                    description: 'MyPackage/MyClass.java',
                                    code: `package MyPackage;

public class MyClass {
    public void display() {
        System.out.println("Hello from MyPackage!");
    }
}`
                                }
                            }
                        }, {
                            title: 'Step 3 – Compile the package',
                            example: {
                                codeExample: {
                                    isDark: true,
                                    code: `javac -d . Mypackage/MyClass.java`,
                                    explanations: [
                                        <span><strong>javac</strong> - Java Class. The primary command-line compiler for the Java.</span>,
                                        <span><strong>-d . </strong> - places compiled .class files into the correct folder structure.</span>
                                    ]
                                }
                            }
                        }, {
                            title: 'Step 4 – Use the package',
                            definition: 'Use import to bring package classes into your program.',
                            example: {
                                codeExamples: [{
                                    code: `import MyPackage.MyClass; 

public class Main {
    public static void main(String[] args) {
        MyClass obj = new MyClass();
        obj.display();
    }
}`, explanations: [<span><strong>import MyPackage.MyClass;</strong> - Import specific class</span>]
                                }, {
                                    description: 'import is optional if using the fully qualified name:',
                                    code: `MyPackage.MyClass obj = new MyPackage.MyClass();`
                                }]
                            }
                        }
                    ]
                }, {
                    title: 'Import Types',
                    lists: [
                        {
                            title: 'Single Type',
                            definition: 'Imports one class',
                            example: {codeExample: {code: `import java.util.ArrayList;`}}
                        }, {
                            title: ' Wildcard',
                            definition: 'Imports all classes',
                            example: {codeExample: {code: `import java.util.*;`}}
                        }, {
                            title: 'Static Import',
                            definition: 'It allows you to access static members (fields and methods) of a class directly without needing to qualify them with the class name.',
                            examples: [
                                {
                                    description: 'Syntax',
                                    codeExamples: [
                                        {
                                            description: 'Single Member',
                                            code: `import static package.ClassName.staticMember;`
                                        }, {
                                            description: 'All Member',
                                            code: `import static package.ClassName.*;`
                                        }
                                    ],
                                }, {
                                    description: 'Usage',
                                    codeExample: {
                                        description: 'Test.java',
                                        code: `import static java.lang.Math.*;

public class Test {
    public static void main(String[] args) {
        System.out.println(sqrt(16)); // no Math.
    }
}`, 
                                    }, outputExample: {outputCode: '4.0'}
                                }
                            ]
                        }, {
                            title: 'Module Import (New)',
                            definition: `Introduced in Java 23 (preview) and finalized in Java 25, this allows importing all packages exported by an entire module.`,
                            example: {
                                codeExample: {code: `import module java.base;`},
                                explanation: `Imports all exported packages in the module`
                            },
                            
                        }
                    ]
                },{
                    title: 'Subpackages',
                    definition: `A subpackage is a package inside another package. It helps in better organization of large projects.`,
                    example: {
                        codeExamples: [
                            {
                                isDark: true,
                                description: 'Folder Structure',
                                code: `src/
 └── com/
      └── school/
            └── students/
                   └── Student.java`,
                explanations: ['school - is the package', 'students - is the subpackage']
                            },  {
                                description: 'com/school/students/Student.java ',
                                code: `package com.school.students;
public class Student {}`
                            }, {
                                description: 'Main.java ',
                                code: `import com.school.students.Student;`
                            }
                        ]
                    }
                }, {
                    title: 'Fully Qualified Name (FQN)',
                    definition: 'No need to import',
                    example: {
                        codeExample: {
                            code: `public class Main {
    public static void main(String[] args) {
        java.util.Scanner scanner = new java.util.Scanner(System.in);
        
        System.out.println("Enter your name:");
        String name = myScanner.nextLine();
        
        System.out.println("Name is: " + name);
        myScanner.close();
    }
}`
                        }, explanation: `Using Fully Qualified Name instead of importing`
                    }
                }, {
                    title: 'Package Naming Convention',
                    table: {
                        equalWidth: true,
                        th: ['Rule', 'Example'],
                        td: [
                            ['lowercase', 'com.example.app'],
                            ['Reverse domain', 'com.google.util'],
                            ['Avoid Uppercase', '❌ MyPackage']
                        ]
                    }
                }
            ]
*/