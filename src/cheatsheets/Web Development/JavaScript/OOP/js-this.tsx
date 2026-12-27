import { type Components } from "../../../../components/Documentation"

export const JSThis: Components[] = [
    {
        title: <>What is <code>this</code> keyword?</>,
        definitions: [
            'this refers to the object that is currently executing the function.',
            'Its value is determined by how a function is called, not where it is defined.'
        ],
    }, {
        title: 'Global Context',
        example: {
            codeExamples: [
                {description: '', code: 'console.log(this)'},
                {description: 'In browsers', code: '// Window object'},
                {description: 'In strict mode', code: '"use strict";\nconsole.log(this); // undefined'},
            ]
        }
    }, {
        title: <><code>this</code> Inside a Regular Function</>,
        example: {
            codeExample: {
                code: `function show() {
  console.log(this);
}

show();`
            },
            explanations: [
                `In non-strict mode → global object`,
                `In strict mode → undefined`
            ]
        }
    }, {
        title: <><code>this</code> Inside an Object Method</>,
        example: {
            codeExample: {
                code: `const user = {
  name: "Alice",
  greet() {
    console.log(this.name);
  }
};

user.greet(); // Alice`
            },
            explanation: `this refers to the object calling the method (user)`
        }
    }, {
        title: <><code>this</code> in Constructor Functions</>,
        example: {
            codeExample: {
                code: `function Person(name) {
  this.name = name;
}

const p = new Person("John");
console.log(p.name);`
            },
            explanation: 'this refers to the newly created object'
        }
    }, {
        title: <><code>this</code> in Arrow Functions</>,
        definition: 'They inherit this from the surrounding scope (lexical this)',
        example: {
            codeExamples: [
                {
                    description: 'Invalid', bg: '#fdd',
                    code: `const obj = {
  name: "Alice",
  greet: () => {
    console.log(this.name);
  }
};

obj.greet(); // undefined`,
                    explanation: 'Because this is taken from the outer (global) scope'
                }, {
                    description: 'Valid', bg: '#cec',
                    code: `const obj = {
  name: "Alice",
  greet() {
    const inner = () => {\n      console.log(this.name);\n    };
    inner();
  }
};

obj.greet(); // Alice`,
                }
            ]
        }
    }, {
        title: 'this in Event Handlers',
        example: {
            description: 'DOM',
            codeExamples: [
                {
                    description: 'Anonymous Function',
                    code: `button.addEventListener("click", function () {
  console.log(this); // button element
});`
                }, {
                    description: 'Arrow Function',
                    code: `button.addEventListener("click", () => {
  console.log(this); // NOT the button
});`
                }
            ]
        }
    }, {
        title: 'call(), apply(), bind()',
        definition: 'These methods explicitly control this.',
        lists: [
            {
                title: 'call()',
                definition: `Calls a function with a specified this and arguments`,
                examples: [
                    {
                        syntax: {codeSyntax: `functionName.call(thisArg)`},
                        codeExample: {code: `function greet() {\n  console.log(this.name);\n}\n\ngreet.call({ name: "Nikolai" });`},
                        outputExample: {outputCode: `Nikolai`}
                    }, {
                        syntax: {codeSyntax: `functionName.call(thisArg, arg1, arg2, ...)`},
                        codeExample: {
                            code: `function greet(greeting, punctuation) {
  console.log(\`$\{greeting}, I'm $\{this.name}$\{punctuation}\`);\n}\n
const user = { name: "Nikolai" };\n
greet.call(user, "Hello", "!");`
                        }, outputExample: {outputCode: `Hello, I'm Nikolai!`}
                    }
                ]
            }, {
                title: 'apply()',
                definition: `Same as call() but arguments are passed as an array`,
                example: {
                    syntax: {codeSyntax: `function.apply(thisArg, [argsArray])`},
                    codeExample: {code: `greet.apply(user, ["Hi", "."]);`},
                    outputExample: {outputCode: `Hi, I'm Nikolai.`},
                    explanations: [
                        `"Hi" replaces "Hello".`,
                        `"." replaces "!"`
                    ]
                }
            }, {
                title: 'bind()',
                definition: `Returns a new function with fixed this`,
                example: {
                    syntax: {codeSyntax: `const newFunc = function.bind(thisArg, arg1, ...)`},
                    codeExample: {code: `const greetNikolai = greet.bind(user, "Welcome");\n
// Later in the code...
greetNikolai("!!");`},
                    outputExample: {outputCode: `Welcome, I'm Nikolai!!`}
                }
            }
        ]
    }
]