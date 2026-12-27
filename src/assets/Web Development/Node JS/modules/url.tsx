import { type Components } from "../../../../components/Documentation"

export const NJSUrl: Components[] = [
    {
        title: 'What is url module?',
        definitions: [
            `The url module is a core Node.js module used to parse, construct, and manipulate URLs. `,
            `It helps developers safely work with web addresses in server-side applications.`
        ]
    }, {
        title: 'Importing the url Module',
        definition: 'The url module is built into Node.js and does not require installation. Gives access to file system methods',
        example: {codeExample: {code: `const url = require('url');`}}
    }, {
        title: 'WHATWG URL API vs Legacy',
        table: {
            equalWidth: true,
            th: ['Feature', 'WHATWG URL API (Recommended)', 'Legacy URL API (Deprecated)'],
            td: [
                ['Standard', 'Matches browser standards (Chrome, Firefox, etc.)', 'Node.js-specific implementation'],
                ['Access', 'Global URL class or require(\'url\').', 'URLrequire(\'url\').parse()'],
                ['Validation', 'Strict; throws error on invalid URLs', 'Lenient; returns partial object'],
                ['Search Params', 'Integrated searchParams object', 'query string or simple object'],
                ['Security', 'More robust against spoofing', 'Vulnerable to certain hostname spoofing'],
            ]
        }
    }, {
        title: 'Creating Object',
        definition: 'Creates a URL instance from a string. Breaks the URL into accessible properties.',
        example: {
            codeExample: {
                code: `// Available globally in modern Node.js
const url = new URL('https://user:pass@sub.example.com:8080/p/a/t/h?query=string#hash');

console.log(url.hostname);                  // 'sub.example.com'
console.log(url.searchParams.get('query')); // 'string'`
            },
            outputExample: {outputCode: `sub.example.com\nstring`}
        }
    }, {
        title: 'URL Properties',
        lists: [
            {
                title: 'url.hash',
                definition: 'The full URL that was parsed',
                example: {
                    codeExample: {code: `const myURL = new URL('https://user:pass@sub.example.com:8080/p/a/t/h?query=string#hash');\n\nconsole.log(url.hash);`},
                    outputExample: {outputCode: `https://user:pass@sub.example.com:8080/p/a/t/h?query=string#hash`},
                }
            }, {
                title: 'url.origin',
                definition: 'A read-only serialization of the URL\'s origin, including the protocol and host',
                example: {
                    codeExample: {code: `console.log(url.origin);`},
                    outputExample: {outputCode: `https://sub.example.com:8080`},
                }
            }, {
                title: 'url.protocol',
                definition: 'The protocol scheme, lowercased and ending with a colon (e.g., https:).',
                example: {
                    codeExample: {code: `console.log(url.protocol);`},
                    outputExample: {outputCode: `https:`},
                }
            }, {
                title: 'url.host',
                definition: 'The complete host portion, which includes both the domain name and the port (e.g., example.com:8080).',
                example: {
                    codeExample: {code: `console.log(url.host);`},
                    outputExample: {outputCode: `sub.example.com:8080`},
                }
            }, {
                title: 'url.hostname',
                definition: 'Just the domain name or IP address portion of the host, excluding the port.',
                example: {
                    codeExample: {code: `console.log(url.hostname);`},
                    outputExample: {outputCode: `sub.example.com`},
                }
            }, {
                title: 'url.port',
                definition: 'The specific network port number as a string (e.g., 8080), or an empty string if using standard protocol ports.',
                example: {
                    codeExample: {code: `console.log(url.port);`},
                    outputExample: {outputCode: `8080`},
                }
            }, {
                title: 'url.pathname',
                definition: 'The path section of the URL that comes after the host, beginning with an initial slash (e.g., /api/users).',
                example: {
                    codeExample: {code: `console.log(url.pathname);`},
                    outputExample: {outputCode: `/p/a/t/h`},
                }
            }, {
                title: 'url.hash',
                definition: 'The fragment identifier portion of the URL, including the leading pound sign (e.g., #section-1).',
                example: {
                    codeExample: {code: `console.log(url.hash);`},
                    outputExample: {outputCode: `#hash`},
                }
            }, {
                title: 'url.search',
                definition: 'The complete serialized query string, including the leading question mark (e.g., ?id=123&page=2).',
                example: {
                    codeExample: {code: `console.log(url.search);`},
                    outputExample: {outputCode: `?query=string`},
                }
            }, {
                title: 'url.searchParams',
                definition: 'A read-only URLSearchParams object providing utility methods like get(), set(), and append() to easily manipulate individual query keys and values.',
                example: {
                    codeExample: {code: `console.log(url.searchParams);`},
                    outputExample: {outputCode: `URLSearchParams { 'query' => 'string' }`},
                }
            }, {
                title: 'url.username',
                definition: 'The username specified before the domain name in an authenticated URL string.',
                example: {
                    codeExample: {code: `console.log(url.username);`},
                    outputExample: {outputCode: `user`},
                }
            }, {
                title: 'url.password',
                definition: 'The password specified alongside the username in an authenticated URL string.',
                example: {
                    codeExample: {code: `console.log(url.password);`},
                    outputExample: {outputCode: `pass`},
                }
            }, 
        ]
    }
]

/*

*/