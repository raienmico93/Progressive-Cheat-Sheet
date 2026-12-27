import type { Components } from "../../../../components/Documentation";

export const PHPServer: Components[] = [
    {
        title: 'What is $_SERVER?',
        definitions: [
            `$_SERVER is a superglobal associative array in PHP that contains information about Server environment, Request details, Script execution context, and Client request headers`, 
            `$_SERVER = information about the server + current request`
        ],
        example: {
            syntax: {
                codeSyntax: `$_SERVER['key']`,
                explanation: '"key" is a predefined index (like HTTP_HOST, REQUEST_METHOD, etc.)'
            }
        }
    }, {
        title: 'Example Returns all variables',
        example: {
            codeExample: {
                code: `<?php\n   foreach ($_SERVER as $k=>$v)\n   echo $k . "=>" . $v . "<br>";\n?>`
            },
        }
    }, {
        title: '$_SERVER Variables',
        lists: [
            {
                title: 'Request Information (Client → Server)',
                definition: 'These describe what the browser requested',
                example: {
                    codeExamples: [
                        {description: `URL`, code: `http://localhost/PhpProject1/example.php?city=Manila`},
                        {description: '', code: `echo $_SERVER['HTTP_HOST']       . "<br>";
echo $_SERVER['REQUEST_URI']     . "<br>";
echo $_SERVER['QUERY_STRING']    . "<br>";
echo $_SERVER['SERVER_PROTOCOL'] . "<br>";`},
                    ],
                    outputExample: {
                        outputHTML: <>localhost<br/>/PhpProject1/example.php?city=Manila<br/>city=Manila<br/>HTTP/1.1</>
                    }
                },
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Example', 'Description'], 
                    td: [
                        ['REQUEST_METHOD', 'GET', 'You accessed the page normally (not submitting a form).'],
                        ['REQUEST_URI', '/PhpProject1/example.php?city=Manila', 'The exact path requested from the server.'],
                        ['QUERY_STRING', 'city=Manila', 'Have URL parameters if the request method is GET.'],
                        ['SERVER_PROTOCOL', 'HTTP/1.1', 'Protocol used by browser.'],
                    ]
                }
            }, {
                title: 'Server Information',
                definition: 'These describe your XAMPP server setup',
                example: {
                    codeExamples: [
                        {description: '', code: `echo $_SERVER['SERVER_SOFTWARE']   . "<br>";
echo $_SERVER['SERVER_NAME']       . "<br>";
echo $_SERVER['SERVER_ADDR']       . "<br>";
echo $_SERVER['SERVER_PORT']       . "<br>";`},
                    ],
                    outputExample: {
                        outputHTML: <>Apache/2.4.58 (Win64) OpenSSL/3.1.3 PHP/8.2.12<br/>localhost<br/>::1<br/>80</>
                    }
                },
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Description'], 
                    td: [
                        ['SERVER_SOFTWARE', 'You\'re using: Apache server, OpenSSL, and PHP 8.2.12'],
                        ['SERVER_NAME', 'Local development server'],
                        ['SERVER_ADDR', 'IPv6 loopback (same as 127.0.0.1)'],
                        ['SERVER_PORT', 'Default HTTP port'],
                    ]
                }
            }, {
                title: 'Client (Browser) Information',
                definition: 'These describe the client (browser) making the request',
                example: {
                    codeExamples: [
                        {description: '', code: `echo $_SERVER['REMOTE_ADDR']          . "<br>";
echo $_SERVER['HTTP_USER_AGENT']      . "<br>";
echo $_SERVER['HTTP_ACCEPT']          . "<br>";
echo $_SERVER['HTTP_ACCEPT_LANGUAGE'] . "<br>";`},
                    ],
                    outputExample: {
                        outputHTML: <>::1<br/>
Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36 Edg/146.0.0.0<br/>
text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7<br/>
en,en-US;q=0.9</>
                    }
                },
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Description'], 
                    td: [
                        ['REMOTE_ADDR', 'Your own machine (localhost)'],
                        ['HTTP_USER_AGENT', 'Information about the browser'],
                        ['HTTP_ACCEPT', 'Types of content the browser accepts HTML, XML, images, etc.'],
                        ['HTTP_ACCEPT_LANGUAGE', 'Preferred languages for the browser (English)'],
                    ]
                }
            }, {
                title: 'Headers (Browser Behavior)',
                definition: 'These describe the headers sent by the browser',
                example: {
                    codeExamples: [
                        {description: '', code: `echo $_SERVER['HTTP_HOST'] . '<br>';                      // localhost
echo $_SERVER['HTTP_CONNECTION'] . '<br>';                // keep-alive
echo $_SERVER['HTTP_CACHE_CONTROL'] . '<br>';             // max-age=0
echo $_SERVER['HTTP_SEC_CH_UA'] . '<br>';                 // "Chromium";v="146", "Not-A.Brand";v="24", "Microsoft Edge";v="146"
echo $_SERVER['HTTP_SEC_CH_UA_MOBILE'] . '<br>';          // ?0
echo $_SERVER['HTTP_SEC_CH_UA_PLATFORM'] . '<br>';        // "Windows"
echo $_SERVER['HTTP_UPGRADE_INSECURE_REQUESTS'] . '<br>'; // 1
echo $_SERVER['HTTP_USER_AGENT'] . '<br>';                // Mozilla/5.0...
echo $_SERVER['HTTP_ACCEPT'] . '<br>';                    // text/html,...
echo $_SERVER['HTTP_SEC_FETCH_SITE'] . '<br>';            // same-origin
echo $_SERVER['HTTP_SEC_FETCH_MODE'] . '<br>';            // navigate
echo $_SERVER['HTTP_SEC_FETCH_USER'] . '<br>';            // ?1
echo $_SERVER['HTTP_SEC_FETCH_DEST'] . '<br>';            // document
echo $_SERVER['HTTP_REFERER']. '<br>';                    // http://localhost/PhpProject1/index.php
echo $_SERVER['HTTP_ACCEPT_ENCODING'] . '<br>';           // gzip, deflate, br, zstd
echo $_SERVER['HTTP_ACCEPT_LANGUAGE'] . '<br>';           // en,en-US;q=0.9`},
                    ],
                },
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Description'], 
                    td: [
                        ['HTTP_HOST', 'The domain name of the server (localhost)'],
                        ['HTTP_CONNECTION', 'Connection type (keep-alive)'],
                        ['HTTP_CACHE_CONTROL', 'Cache directives from the browser (max-age=0)'],
                        ['HTTP_SEC_CH_UA', 'Browser brand and version information'],
                        ['HTTP_SEC_CH_UA_MOBILE', 'Whether the browser is on a mobile device (?0 = no)'],
                        ['HTTP_SEC_CH_UA_PLATFORM', 'The platform the browser is running on (Windows)'],
                        ['HTTP_UPGRADE_INSECURE_REQUESTS', 'Whether the browser prefers secure connections (1 = yes)'],
                        ['HTTP_USER_AGENT', 'Detailed information about the browser and operating system'],
                        ['HTTP_ACCEPT', 'Content types the browser can process (HTML, XML, images, etc.)'],
                        ['HTTP_SEC_FETCH_SITE', 'The relationship between the request initiator and the target (same-origin)'],
                        ['HTTP_SEC_FETCH_MODE', 'The mode of the fetch request (navigate)'],
                        ['HTTP_SEC_FETCH_USER', 'Whether the request is user-initiated (?1 = yes)'],
                        ['HTTP_SEC_FETCH_DEST', 'The destination of the fetch request (document)'],
                        ['HTTP_REFERER', 'The URL of the page that linked to the current page'],
                        ['HTTP_ACCEPT_ENCODING', 'The encoding types the browser can process (gzip, deflate, br, zstd)'],
                        ['HTTP_ACCEPT_LANGUAGE', 'The preferred language of the browser (en,en-US;q=0.9)'],
                    ]
                }
            }, {
                title: 'Script & File Paths',
                definition: 'These tell where your PHP file is located',
                example: {
                    codeExamples: [
                        {description: '', code: `echo $_SERVER['SCRIPT_FILENAME']   . "<br>";
echo $_SERVER['SCRIPT_NAME'] . "<br>";
echo $_SERVER['PHP_SELF']   . "<br>";
echo $_SERVER['DOCUMENT_ROOT'] . "<br>";`},
                    ],
                    outputExample: {
                        outputHTML: <>C:/xampp/htdocs/PhpProject1/example.php<br/>
/PhpProject1/example.php<br/>
/PhpProject1/example.php<br/>
C:/xampp/htdocs</>
                    }
                },
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Description'], 
                    td: [
                        ['SCRIPT_FILENAME', 'Full physical path'],
                        ['SCRIPT_NAME', 'Web path'],
                        ['PHP_SELF', 'Same as script name (used in forms)'],
                        ['DOCUMENT_ROOT', 'Root folder of your server'],
                    ]
                }
            }, {
                title: 'Environment Variables (System Level)',
                definition: 'These are from your Windows + XAMPP setup',
                example: {
                    codeExamples: [
                        {description: '', code: `echo $_SERVER['MIBDIRS']   . "<br>";
echo $_SERVER['OPENSSL_CONF'] . "<br>";
echo $_SERVER['PHPRC']   . "<br>";
echo $_SERVER['TMP'] . "<br>";`},
                    ],
                    outputExample: {
                        outputHTML: <>C:/xampp/php/extras/mibs<br/>
C:/xampp/apache/bin/openssl.cnf<br/>
\xampp\php<br/>
\xampp\tmp</>
                    }
                },
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Description'], 
                    td: [
                        ['MIBDIRS', 'Directory containing MIB files'],
                        ['OPENSSL_CONF', 'Path to OpenSSL configuration file'],
                        ['PHPRC', 'Path to PHP configuration file'],
                        ['TMP', 'Temporary file directory'],
                    ]
                }
            }, {
                title: 'System Paths',
                example: {
                    codeExamples: [
                        {code: `echo $_SERVER['PATH']        . "<br>";    // C:\\Program Files\\...
echo $_SERVER['SystemRoot']  . "<br>";    // C:\\Windows`},
                    ],
                },
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Description'], 
                    td: [
                        ['PATH', 'List of executable directories'],
                        ['SystemRoot', 'Windows OS root'],
                    ]
                }
            }, {
                title: 'Request Timing',
                definition: 'Timestamp when request started',
                examples: [
                    {
                        codeExample: {code: `echo $_SERVER['REQUEST_TIME']   . "<br>";\necho $_SERVER['REQUEST_TIME_FLOAT'] . "<br>";`},
                        outputExample: {outputHTML: <>1776154998.9953<br/>1776154998</>}
                    }, {
                        codeExample: {code: `<?php\necho date("Y-m-d H:i:s", $_SERVER['REQUEST_TIME']);\n?>`},
                    }
                ],
                table: {
                    equalWidth: true,
                    th: ['Variable', 'Description'], 
                    td: [
                        ['REQUEST_TIME_FLOAT', ''],
                        ['REQUEST_TIME', ''],
                    ]
                }
            }
        ]
    }
]