import type { Components } from "../../../../components/Documentation";

export const AJAXIntro: Components[] = [
    {
        "title": "jQuery AJAX — Topic Overview",
        "definitions": [
            "Core Definition: jQuery AJAX is a collection of jQuery functions and methods used to asynchronously exchange data with a web server without requiring a complete browser-page reload.",
            "Technical Definition: jQuery AJAX is an abstraction over browser networking mechanisms, primarily XMLHttpRequest, that provides configurable HTTP requests, response parsing, callbacks, jqXHR objects, shorthand request methods, serialization utilities, and global AJAX events.",
            "Beginner-Friendly Explanation: jQuery AJAX lets a webpage ask a server for information or send information to a server while the page stays open and interactive."
        ],
    },
    {
        "title": "$.ajax() — Core AJAX Request API",
        "definitions": [
            "Core Definition: $.ajax() is jQuery's primary configurable function for performing asynchronous HTTP requests.",
            "Technical Definition: $.ajax() accepts a URL and/or settings object containing request properties such as method, data, dataType, headers, timeout, callbacks, and transport-related options, and returns a jqXHR object.",
            "Beginner-Friendly Explanation: $.ajax() is the main jQuery AJAX control panel where you can specify exactly what request you want to make and what should happen afterward."
        ],
        "lists": [
            {
                "title": "$.ajax() Basic Request",
                "definitions": [
                    "Core Definition: A basic $.ajax() call sends a request to a specified endpoint.",
                    "Technical Definition: $.ajax() creates and manages a request using jQuery's AJAX infrastructure and returns a jqXHR object.",
                    "Beginner-Friendly Explanation: It sends a message to a server and gives your JavaScript a way to react when the answer comes back."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "General $.ajax() syntax",
                                    "code": "$.ajax({\n    url: \"/api/users\",\n    method: \"GET\",\n    data: { page: 1 },\n    dataType: \"json\",\n    success: function(data) {\n        console.log(data);\n    },\n    error: function(xhr, status, error) {\n        console.error(status, error);\n    }\n});",
                                    "explanations": [
                                        "url identifies the server endpoint.",
                                        "method defines the HTTP operation.",
                                        "data contains request parameters.",
                                        "dataType specifies the expected response format.",
                                        "success executes when the request and response processing succeed.",
                                        "error executes when the request fails."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Complete GET request using a public JSON API",
                                "codeExample": {
                                    "code": "<!doctype html>\n<html>\n<head>\n    <meta charset=\"utf-8\">\n    <title>jQuery AJAX Example</title>\n    <script src=\"https://code.jquery.com/jquery-4.0.0.min.js\"></script>\n</head>\n<body>\n    <button id=\"loadBtn\">Load Data</button>\n    <pre id=\"output\"></pre>\n\n    <script>\n        $(\"#loadBtn\").on(\"click\", function () {\n            $.ajax({\n                url: \"https://jsonplaceholder.typicode.com/todos/1\",\n                method: \"GET\",\n                dataType: \"json\"\n            })\n            .done(function (data) {\n                $(\"#output\").text(\n                    \"ID: \" + data.id + \"\\n\" +\n                    \"Title: \" + data.title + \"\\n\" +\n                    \"Completed: \" + data.completed\n                );\n            })\n            .fail(function (xhr, status, error) {\n                $(\"#output\").text(\"Request failed: \" + status + \" - \" + error);\n            });\n        });\n    </script>\n</body>\n</html>",
                                    "explanations": [
                                        "The full jQuery build is included because the jQuery 4.0.0 slim build excludes AJAX.",
                                        "The click handler starts the AJAX request.",
                                        "dataType:\"json\" tells jQuery to parse a successful JSON response.",
                                        "done() receives the parsed JavaScript object.",
                                        "fail() handles request or response-processing failures."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "ID: 1\nTitle: delectus aut autem\nCompleted: false",
                                    "explanations": [
                                        "The endpoint returns a JSON object.",
                                        "jQuery parses the JSON into a JavaScript object.",
                                        "The selected properties are inserted into the pre element."
                                    ]
                                }
                            },
                            {
                                "description": "POST JSON data to a server endpoint",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/users\",\n    method: \"POST\",\n    contentType: \"application/json\",\n    data: JSON.stringify({\n        name: \"Maria\",\n        age: 20\n    }),\n    dataType: \"json\"\n})\n.done(function (response) {\n    console.log(\"Created:\", response);\n})\n.fail(function (xhr, status, error) {\n    console.error(\"Request failed:\", status, error);\n});",
                                    "explanations": [
                                        "contentType describes the format of the request body sent to the server.",
                                        "JSON.stringify() converts the JavaScript object to a JSON string.",
                                        "dataType describes the expected response format rather than the request-body format."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Created: { id: 101, name: \"Maria\", age: 20 }",
                                    "explanations": [
                                        "The precise output depends on the server implementation.",
                                        "A correctly implemented server can parse the JSON body and return a JSON representation of the newly created record."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To load dashboard statistics without reloading the page.",
                            "To submit registration or login data asynchronously.",
                            "To retrieve product information when a user changes a category.",
                            "To save application settings in the background.",
                            "To communicate with an internal REST API."
                        ]
                    }
                ]
            },
            {
                "title": "$.ajax() Important Settings",
                "definitions": [
                    "Core Definition: AJAX settings are configuration properties that control how a request is constructed, transmitted, parsed, and handled.",
                    "Technical Definition: jQuery exposes options such as url, method/type, data, dataType, contentType, processData, headers, timeout, cache, ifModified, xhrFields, crossDomain, beforeSend, success, error, complete, statusCode, and global.",
                    "Beginner-Friendly Explanation: These options tell jQuery what to send, how to send it, what answer to expect, and what to do afterward."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Common settings pattern",
                                    "code": "$.ajax({\n    url: \"/api/items\",\n    method: \"POST\",\n    data: { category: \"books\" },\n    dataType: \"json\",\n    timeout: 10000,\n    headers: {\n        \"X-Requested-With\": \"XMLHttpRequest\"\n    },\n    beforeSend: function () {\n        console.log(\"Sending request...\");\n    }\n});",
                                    "explanations": [
                                        "method defines POST.",
                                        "data contains application data.",
                                        "dataType expects JSON.",
                                        "timeout is measured in milliseconds.",
                                        "headers adds or changes request headers where permitted.",
                                        "beforeSend runs before the request is sent."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Timeout and lifecycle handling",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/report\",\n    method: \"GET\",\n    dataType: \"json\",\n    timeout: 5000,\n    beforeSend: function () {\n        console.log(\"Request started\");\n    },\n    complete: function (xhr, status) {\n        console.log(\"Request completed with status:\", status);\n    }\n})\n.done(function (data) {\n    console.log(\"Data received:\", data);\n})\n.fail(function (xhr, status, error) {\n    console.log(\"Failed:\", status, error);\n});",
                                    "explanations": [
                                        "beforeSend runs before transmission.",
                                        "done() handles successful processing.",
                                        "fail() handles errors including timeout.",
                                        "complete() runs regardless of success or failure."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Request started\nData received: { ... }\nRequest completed with status: success",
                                    "explanations": [
                                        "The exact data depends on the endpoint.",
                                        "complete executes after success or failure processing."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "Use timeout when a user-facing page should not wait indefinitely.",
                            "Use headers when the backend API requires application-specific metadata or authentication mechanisms that are already supported by the application architecture."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Confusing contentType and dataType",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$.ajax({\n    url: \"/api/users\",\n    method: \"POST\",\n    contentType: \"json\",\n    dataType: \"application/json\",\n    data: { name: \"Ana\" }\n});",
                                "explanation": "The values are conceptually reversed. contentType identifies the request body media type, while dataType describes the expected response format."
                            },
                            {
                                "description": "Correct",
                                "code": "$.ajax({\n    url: \"/api/users\",\n    method: \"POST\",\n    contentType: \"application/json\",\n    data: JSON.stringify({ name: \"Ana\" }),\n    dataType: \"json\"\n});",
                                "explanation": "The request body is explicitly encoded as JSON and the expected response is JSON."
                            }
                        ]
                    }
                ]
            },
        ]
    },

    {
        "title": "HTTP Methods, Request Data, and Response Data",
        "definitions": [
            "Core Definition: jQuery AJAX supports transmitting and receiving data through HTTP request methods and media types.",
            "Technical Definition: AJAX requests use HTTP semantics such as GET, POST, PUT, PATCH, and DELETE, while request and response bodies may use URL-encoded data, JSON, HTML, XML, plain text, or other supported representations.",
            "Beginner-Friendly Explanation: The HTTP method tells the server what kind of operation you are asking for, while the data describes what information is involved."
        ],
        "lists": [
            {
                "title": "GET Requests",
                "definitions": [
                    "Core Definition: GET requests retrieve resources or data.",
                    "Technical Definition: GET parameters are commonly transmitted as a URL query string and should not be relied upon for changing server state.",
                    "Beginner-Friendly Explanation: GET is commonly used when you want to ask the server for information."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "GET with query parameters",
                                    "code": "$.ajax({\n    url: \"/api/products\",\n    method: \"GET\",\n    data: {\n        category: \"laptops\",\n        page: 1\n    },\n    dataType: \"json\"\n})\n.done(function (products) {\n    console.log(products);\n});",
                                    "explanations": [
                                        "jQuery serializes suitable data for a GET request into URL parameters.",
                                        "The resulting request conceptually resembles /api/products?category=laptops&page=1."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Search API",
                                "codeExample": {
                                    "code": "$.get(\"/api/search\", { q: \"javascript\" }, function (data) {\n    console.log(data);\n}, \"json\");",
                                    "explanations": [
                                        "$.get() is shorthand for a GET AJAX request.",
                                        "The q property becomes part of the query string.",
                                        "The response is requested as JSON."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "{ results: [\"JavaScript\", \"jQuery\", \"Node.js\"] }",
                                    "explanations": [
                                        "The exact response depends on the server implementation."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To search products.",
                            "To retrieve profile information.",
                            "To load dashboard statistics.",
                            "To implement autocomplete or filtering."
                        ]
                    }
                ]
            },
            {
                "title": "POST, PUT, PATCH, and DELETE",
                "definitions": [
                    "Core Definition: These HTTP methods are commonly used for creating, replacing/updating, partially updating, or deleting server-side resources.",
                    "Technical Definition: jQuery allows the method setting to specify these HTTP verbs and lets the application determine how request bodies are encoded.",
                    "Beginner-Friendly Explanation: These methods are generally used when the application needs to make a change rather than merely retrieve information."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Generic update request",
                                    "code": "$.ajax({\n    url: \"/api/users/42\",\n    method: \"PATCH\",\n    contentType: \"application/json\",\n    data: JSON.stringify({\n        displayName: \"Updated Name\"\n    }),\n    dataType: \"json\"\n})\n.done(function (user) {\n    console.log(user.displayName);\n});",
                                    "explanations": [
                                        "PATCH expresses a partial update.",
                                        "The body is JSON.",
                                        "The server is responsible for validating whether the client may update user 42."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Delete a record",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/products/10\",\n    method: \"DELETE\"\n})\n.done(function () {\n    console.log(\"Product deleted\");\n})\n.fail(function (xhr) {\n    console.error(\"Deletion failed:\", xhr.status);\n});",
                                    "explanations": [
                                        "DELETE requests a resource deletion.",
                                        "The server determines whether the operation is permitted."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Product deleted",
                                    "explanations": [
                                        "This output occurs only when the AJAX operation completes successfully."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To create user accounts.",
                            "To update account profiles.",
                            "To update one field of an existing database record.",
                            "To delete administrative records."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using GET for a destructive operation",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$.get(\"/api/deleteUser/42\");",
                                "explanation": "This violates the usual separation between safe retrieval and state-changing operations and can create dangerous behavior involving caching, prefetching, or accidental navigation."
                            },
                            {
                                "description": "Correct",
                                "code": "$.ajax({\n    url: \"/api/users/42\",\n    method: \"DELETE\"\n});",
                                "explanation": "The request explicitly communicates that a deletion operation is intended, assuming the backend API defines DELETE accordingly."
                            }
                        ]
                    }
                ]
            },
        ]
    },

    {
        "title": "Data Serialization, contentType, dataType, and JSON",
        "definitions": [
            "Core Definition: AJAX serialization converts JavaScript or form values into a representation suitable for transmission to a server.",
            "Technical Definition: jQuery distinguishes the request-body media type through contentType, the serialization behavior through processData, and the expected response representation through dataType.",
            "Beginner-Friendly Explanation: Serialization is turning your JavaScript information into a format that can travel across the network, while dataType tells jQuery how to understand the answer."
        ],
        "lists": [
            {
                "title": "processData",
                "definitions": [
                    "Core Definition: processData controls whether jQuery transforms suitable data objects into a query-string representation.",
                    "Technical Definition: When processData is true, jQuery processes data objects into URL-encoded form unless the data is already a string or another format that should not be transformed.",
                    "Beginner-Friendly Explanation: It controls whether jQuery automatically converts an object into the usual form/query-string format."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Sending raw JSON",
                                    "code": "$.ajax({\n    url: \"/api/items\",\n    method: \"POST\",\n    contentType: \"application/json\",\n    processData: false,\n    data: JSON.stringify({\n        name: \"Keyboard\",\n        price: 1500\n    })\n});",
                                    "explanations": [
                                        "JSON.stringify converts the object into a JSON string.",
                                        "processData:false prevents jQuery from converting the string into query parameters.",
                                        "contentType tells the server that the request body is JSON."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Normal object data",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/search\",\n    method: \"GET\",\n    data: {\n        query: \"jquery\",\n        page: 2\n    }\n});",
                                    "explanations": [
                                        "jQuery can encode the object as query parameters."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "GET /api/search?query=jquery&page=2",
                                    "explanations": [
                                        "The exact query-string ordering may depend on serialization behavior and should not be relied upon as an API contract."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To send filter values.",
                            "To send API JSON payloads.",
                            "To upload non-standard request bodies when the server expects a specific format."
                        ]
                    }
                ]
            },
            {
                "title": "contentType",
                "definitions": [
                    "Core Definition: contentType identifies the MIME type of the request body.",
                    "Technical Definition: It corresponds conceptually to the HTTP Content-Type request header and tells the server how the body should be interpreted.",
                    "Beginner-Friendly Explanation: It tells the server what kind of package you are sending."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "JSON request",
                                    "code": "$.ajax({\n    url: \"/api/profile\",\n    method: \"POST\",\n    contentType: \"application/json\",\n    data: JSON.stringify({\n        name: \"Alex\"\n    })\n});",
                                    "explanations": [
                                        "contentType identifies JSON.",
                                        "The body is therefore supplied as JSON text."
                                    ]
                                },
                                {
                                    "description": "FormData upload",
                                    "code": "const formData = new FormData(document.querySelector(\"#uploadForm\"));\n\n$.ajax({\n    url: \"/api/upload\",\n    method: \"POST\",\n    data: formData,\n    processData: false,\n    contentType: false\n});",
                                    "explanations": [
                                        "FormData prepares a multipart form body.",
                                        "processData:false prevents object-to-query-string conversion.",
                                        "contentType:false lets the browser generate the multipart Content-Type including the required boundary."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "FormData upload",
                                "codeExample": {
                                    "code": "const form = document.querySelector(\"#uploadForm\");\nconst data = new FormData(form);\n\n$.ajax({\n    url: \"/api/upload\",\n    method: \"POST\",\n    data: data,\n    processData: false,\n    contentType: false\n})\n.done(function () {\n    console.log(\"Upload complete\");\n});",
                                    "explanations": [
                                        "The browser constructs the multipart body.",
                                        "jQuery is prevented from trying to convert FormData into a query string."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Upload complete",
                                    "explanations": [
                                        "This is printed when the server accepts the upload and returns a successful response."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To upload profile pictures.",
                            "To submit JSON API requests.",
                            "To transmit traditional HTML forms."
                        ]
                    }
                ]
            },
            {
                "title": "dataType",
                "definitions": [
                    "Core Definition: dataType identifies the type of data the client expects from the server.",
                    "Technical Definition: jQuery uses dataType and its converters/parsers to transform response data into the form delivered to AJAX callbacks.",
                    "Beginner-Friendly Explanation: It tells jQuery how to interpret the server's answer."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "JSON response",
                                    "code": "$.ajax({\n    url: \"/api/user/1\",\n    dataType: \"json\"\n}).done(function (user) {\n    console.log(user.name);\n});",
                                    "explanations": [
                                        "jQuery parses a valid JSON response before passing it to the handler.",
                                        "user can therefore be accessed as a JavaScript object."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Requesting JSON",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/status\",\n    dataType: \"json\"\n})\n.done(function (data) {\n    console.log(data.status);\n});",
                                    "explanations": [
                                        "The response is interpreted as JSON before data is delivered to done()."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "online",
                                    "explanations": [
                                        "Assuming the server returns {\"status\":\"online\"}, data.status is the string online."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To consume REST API responses.",
                            "To load HTML fragments.",
                            "To retrieve XML from legacy services."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Malformed JSON response",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "Server response:\n{ name: \"John\" }",
                                "explanation": "This is JavaScript object-literal syntax, not valid JSON, because the property name is not quoted."
                            },
                            {
                                "description": "Correct",
                                "code": "Server response:\n{ \"name\": \"John\" }",
                                "explanation": "The property name is quoted, making the document valid JSON."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "Callbacks, jqXHR, Promises, and Request Lifecycle",
        "definitions": [
            "Core Definition: jQuery AJAX provides callback mechanisms and jqXHR methods for responding to request completion.",
            "Technical Definition: AJAX methods return jqXHR objects that provide XMLHttpRequest-related functionality together with Promise-style methods such as done(), fail(), always(), then(), and abort().",
            "Beginner-Friendly Explanation: jqXHR is the object you keep after sending a request so you can monitor, react to, or cancel the request."
        ],
        "lists": [
            {
                "title": "jqXHR",
                "definitions": [
                    "Core Definition: jqXHR is jQuery's enhanced XHR-like object returned by AJAX methods.",
                    "Technical Definition: jqXHR is a superset/abstraction around native XMLHttpRequest behavior with jQuery Deferred/Promise-style methods.",
                    "Beginner-Friendly Explanation: It is the request handle that lets you attach success/error handlers or stop a request."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Store and handle jqXHR",
                                    "code": "const request = $.ajax({\n    url: \"/api/data\",\n    dataType: \"json\"\n});\n\nrequest.done(function (data) {\n    console.log(\"Success\", data);\n});\n\nrequest.fail(function (xhr, status, error) {\n    console.error(\"Failure\", status, error);\n});\n\nrequest.always(function () {\n    console.log(\"Finished\");\n});",
                                    "explanations": [
                                        "request holds the jqXHR object.",
                                        "Multiple handlers can be attached to the same request.",
                                        "always() executes after success or failure."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Abort a request",
                                "codeExample": {
                                    "code": "const request = $.ajax({\n    url: \"/api/slow-report\",\n    timeout: 10000\n});\n\nrequest.fail(function (xhr, status) {\n    if (status === \"abort\") {\n        console.log(\"Request was cancelled\");\n    }\n});\n\n$(\"#cancel\").on(\"click\", function () {\n    request.abort();\n});",
                                    "explanations": [
                                        "The request is stored so it can later be cancelled.",
                                        "abort() terminates the request from the client side.",
                                        "The failure path can identify an abort status."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Request was cancelled",
                                    "explanations": [
                                        "The message appears when the user triggers the cancellation while the request is active."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To cancel autocomplete requests.",
                            "To cancel a long-running report request when the user navigates away.",
                            "To prevent stale requests from completing after newer requests."
                        ]
                    }
                ]
            },
            {
                "title": "done(), fail(), always(), then()",
                "definitions": [
                    "Core Definition: These methods register handlers for successful, failed, finalized, or chained asynchronous operations.",
                    "Technical Definition: jqXHR implements jQuery's Promise-style interface, allowing asynchronous continuation and error handling.",
                    "Beginner-Friendly Explanation: They provide organized places for your code to run after the request succeeds, fails, or finishes."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Promise-style handling",
                                    "code": "$.getJSON(\"/api/config\")\n    .done(function (config) {\n        console.log(\"Loaded:\", config);\n    })\n    .fail(function (xhr, status) {\n        console.error(\"Failed:\", status);\n    })\n    .always(function () {\n        console.log(\"Finished\");\n    });",
                                    "explanations": [
                                        "The request immediately returns jqXHR.",
                                        "Handlers can be chained.",
                                        "always() executes regardless of success or failure."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Loading indicator with always",
                                "codeExample": {
                                    "code": "$(\"#loading\").show();\n\n$.getJSON(\"/api/dashboard\")\n    .done(function (data) {\n        $(\"#dashboard\").text(data.title);\n    })\n    .fail(function () {\n        $(\"#dashboard\").text(\"Unable to load dashboard.\");\n    })\n    .always(function () {\n        $(\"#loading\").hide();\n    });",
                                    "explanations": [
                                        "The loader is shown before the request.",
                                        "Success updates the dashboard.",
                                        "Failure shows an error.",
                                        "always() guarantees the loading indicator is hidden afterward."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Success path: Dashboard title displayed\nFailure path: Unable to load dashboard.\nBoth paths: loading indicator hidden",
                                    "explanations": [
                                        "Only one of the success or failure messages is displayed for a given request."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To manage loading indicators.",
                            "To display errors.",
                            "To execute dependent asynchronous operations.",
                            "To centralize cleanup."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using removed jqXHR callback methods",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$.get(\"/api/data\").success(function (data) {\n    console.log(data);\n});",
                                "explanation": "jqXHR.success() was removed in jQuery 3.0."
                            },
                            {
                                "description": "Correct",
                                "code": "$.get(\"/api/data\").done(function (data) {\n    console.log(data);\n});",
                                "explanation": "done() is the supported Promise-style success handler."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "AJAX Shorthand Methods",
        "definitions": [
            "Core Definition: jQuery shorthand AJAX methods provide concise interfaces for frequently used AJAX operations.",
            "Technical Definition: Methods such as $.get(), $.post(), $.getJSON(), $.getScript(), and .load() internally represent common AJAX request patterns.",
            "Beginner-Friendly Explanation: Shorthand methods let you perform common AJAX jobs without writing a large $.ajax() settings object."
        ],
        "lists": [
            {
                "title": "$.get()",
                "definitions": [
                    "Core Definition: $.get() performs an HTTP GET request.",
                    "Technical Definition: $.get() is a shorthand form of $.ajax() configured for GET.",
                    "Beginner-Friendly Explanation: Use it when you simply need to fetch something using GET."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Basic GET",
                                    "code": "$.get(\"/api/message\", function (data) {\n    console.log(data);\n});",
                                    "explanations": [
                                        "The first argument is the URL.",
                                        "The callback receives the returned data."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "GET JSON with jqXHR",
                                "codeExample": {
                                    "code": "$.get(\"/api/user/1\", null, null, \"json\")\n    .done(function (user) {\n        console.log(user.name);\n    });",
                                    "explanations": [
                                        "The dataType argument requests JSON interpretation."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "John",
                                    "explanations": [
                                        "The output depends on the API response."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To load small pieces of API data.",
                            "To request search results.",
                            "To retrieve configuration information."
                        ]
                    }
                ]
            },
            {
                "title": "$.post()",
                "definitions": [
                    "Core Definition: $.post() performs an HTTP POST request.",
                    "Technical Definition: $.post() is a shorthand AJAX function equivalent to an appropriate $.ajax() configuration using POST.",
                    "Beginner-Friendly Explanation: Use it when you want to send data to the server using POST without writing all the $.ajax() options."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Basic POST",
                                    "code": "$.post(\"/api/login\", {\n    username: \"alex\",\n    password: \"example\"\n})\n.done(function (response) {\n    console.log(response);\n});",
                                    "explanations": [
                                        "The example shows the mechanics of POST but production applications should never log or expose passwords."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Submit form-style data",
                                "codeExample": {
                                    "code": "$.post(\"/api/contact\", {\n    name: \"Mia\",\n    message: \"Hello\"\n})\n.done(function () {\n    console.log(\"Message submitted\");\n});",
                                    "explanations": [
                                        "The object is transmitted using the normal jQuery POST processing."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Message submitted",
                                    "explanations": [
                                        "The success callback executes after successful completion."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To submit feedback.",
                            "To create records.",
                            "To send traditional form data to a backend."
                        ]
                    }
                ]
            },
            {
                "title": "$.getJSON(), $.getScript(), and .load()",
                "definitions": [
                    "Core Definition: These shorthand APIs target common response or DOM-loading scenarios.",
                    "Technical Definition: $.getJSON() requests JSON, $.getScript() retrieves and executes a JavaScript resource, and .load() retrieves server content and inserts returned HTML into matched elements.",
                    "Beginner-Friendly Explanation: Each method is specialized for a common job: JSON, JavaScript, or HTML insertion."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "getJSON",
                                    "code": "$.getJSON(\"/api/products\", function (products) {\n    console.log(products);\n});",
                                    "explanations": [
                                        "The response is expected to be JSON."
                                    ]
                                },
                                {
                                    "description": "load HTML",
                                    "code": "$(\"#result\").load(\"/fragments/products.html\");",
                                    "explanations": [
                                        "The returned HTML is placed inside the matched result element."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Load an HTML fragment",
                                "codeExample": {
                                    "code": "<div id=\"news\"></div>\n<script>\n$(\"#news\").load(\"/news/latest.html\", function (response, status, xhr) {\n    if (status === \"error\") {\n        $(\"#news\").text(\"Unable to load news.\");\n        console.error(xhr.status, xhr.statusText);\n    }\n});\n</script>",
                                    "explanations": [
                                        "The response is inserted into #news when successful.",
                                        "The callback can detect an error using status."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Successful: remote HTML appears inside #news\nFailure: Unable to load news.",
                                    "explanations": [
                                        "The exact successful HTML is determined by the server response."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To load reusable page fragments.",
                            "To retrieve JSON configuration.",
                            "To load trusted, controlled JavaScript resources."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using .load() with a nonexistent target",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$(\"#doesNotExist\").load(\"/fragment.html\");",
                                "explanation": "No matched element means .load() does not send the AJAX request."
                            },
                            {
                                "description": "Correct",
                                "code": "<div id=\"result\"></div>\n<script>\n$(\"#result\").load(\"/fragment.html\");\n</script>",
                                "explanation": "A matched target exists, allowing the request and insertion operation to occur."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "Form Serialization and AJAX Form Submission",
        "definitions": [
            "Core Definition: jQuery form serialization converts successful form controls into URL-encoded or name/value representations suitable for AJAX requests.",
            "Technical Definition: .serialize() produces a URL-encoded string, while .serializeArray() produces an array of name/value objects based on form-control rules.",
            "Beginner-Friendly Explanation: These methods let you send a form's values to the server without manually reading every input."
        ],
        "lists": [
            {
                "title": ".serialize()",
                "definitions": [
                    "Core Definition: .serialize() converts selected form controls into a URL-encoded string.",
                    "Technical Definition: It serializes successful controls using standard form submission rules.",
                    "Beginner-Friendly Explanation: It takes a form and turns its fields into something ready to submit."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Serialize a form",
                                    "code": "const formData = $(\"#loginForm\").serialize();\nconsole.log(formData);",
                                    "explanations": [
                                        "The result is a URL-encoded string."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Submit a form with AJAX",
                                "codeExample": {
                                    "code": "<form id=\"contactForm\">\n    <input name=\"name\" value=\"Alex\">\n    <input name=\"email\" value=\"alex@example.com\">\n    <button type=\"submit\">Send</button>\n</form>\n\n<script>\n$(\"#contactForm\").on(\"submit\", function (event) {\n    event.preventDefault();\n\n    $.post(\"/api/contact\", $(this).serialize())\n        .done(function () {\n            console.log(\"Submitted\");\n        });\n});\n</script>",
                                    "explanations": [
                                        "event.preventDefault() stops the browser's normal form navigation.",
                                        "$(this).serialize() converts form controls into URL-encoded data.",
                                        "$.post() sends that data to the server."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Submitted",
                                    "explanations": [
                                        "The output appears after a successful server response."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To submit contact forms.",
                            "To submit search forms.",
                            "To submit login forms where the backend expects traditional URL-encoded data."
                        ]
                    }
                ]
            },
            {
                "title": ".serializeArray()",
                "definitions": [
                    "Core Definition: .serializeArray() creates an array containing name/value objects for successful form controls.",
                    "Technical Definition: It produces a JavaScript array suitable for further transformation or JSON encoding.",
                    "Beginner-Friendly Explanation: It gives you the form fields as structured JavaScript data instead of one long query string."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Convert form controls to structured data",
                                    "code": "const fields = $(\"#profileForm\").serializeArray();\nconsole.log(fields);",
                                    "explanations": [
                                        "The output is an array such as [{name:\"username\",value:\"alex\"}]."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Create a JSON payload from form data",
                                "codeExample": {
                                    "code": "const fields = $(\"#profileForm\").serializeArray();\nconst payload = {};\n\nfields.forEach(function (field) {\n    payload[field.name] = field.value;\n});\n\nconsole.log(JSON.stringify(payload));",
                                    "explanations": [
                                        "Each name/value pair becomes a property in payload.",
                                        "JSON.stringify converts the resulting JavaScript object into JSON."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "{\"username\":\"alex\",\"city\":\"Manila\"}",
                                    "explanations": [
                                        "The exact output depends on the form field values."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To convert a traditional form into an API-specific JSON object.",
                            "To validate or transform fields before transmission."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Missing name attribute",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "<input id=\"email\" value=\"alex@example.com\">",
                                "explanation": "Without a name attribute, the input is not included by standard form serialization."
                            },
                            {
                                "description": "Correct",
                                "code": "<input id=\"email\" name=\"email\" value=\"alex@example.com\">",
                                "explanation": "The named control can now be serialized."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "Global AJAX Events and Request Lifecycle",
        "definitions": [
            "Core Definition: Global AJAX events allow application-wide observation of AJAX request activity.",
            "Technical Definition: jQuery triggers document-level AJAX events such as ajaxStart, ajaxSend, ajaxSuccess, ajaxError, ajaxComplete, and ajaxStop.",
            "Beginner-Friendly Explanation: Global events let you create one loading indicator, logging system, or monitoring mechanism for many AJAX requests."
        ],
        "lists": [
            {
                "title": "AJAX Global Events",
                "definitions": [
                    "Core Definition: Global AJAX events are lifecycle notifications for requests across the page.",
                    "Technical Definition: Global handlers receive request-related lifecycle events when global AJAX behavior is enabled.",
                    "Beginner-Friendly Explanation: Instead of adding the same loader code to every request, you can listen once for all requests."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Global loading indicator",
                                    "code": "$(document).on(\"ajaxStart\", function () {\n    $(\"#loading\").show();\n});\n\n$(document).on(\"ajaxStop\", function () {\n    $(\"#loading\").hide();\n});",
                                    "explanations": [
                                        "The loading UI appears when AJAX activity starts.",
                                        "The UI disappears when all current AJAX activity has ended."
                                    ]
                                },
                                {
                                    "description": "Global error logging",
                                    "code": "$(document).on(\"ajaxError\", function (event, xhr, settings, errorThrown) {\n    console.error(\"AJAX failed:\", settings.url, xhr.status, errorThrown);\n});",
                                    "explanations": [
                                        "settings.url identifies the URL involved.",
                                        "xhr.status provides the HTTP status when available.",
                                        "errorThrown provides additional error information for applicable failures."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Centralized request monitoring",
                                "codeExample": {
                                    "code": "$(document)\n    .on(\"ajaxSend\", function (event, xhr, settings) {\n        console.log(\"Sending:\", settings.url);\n    })\n    .on(\"ajaxComplete\", function (event, xhr, settings) {\n        console.log(\"Completed:\", settings.url);\n    })\n    .on(\"ajaxError\", function (event, xhr, settings) {\n        console.log(\"Failed:\", settings.url, xhr.status);\n    });",
                                    "explanations": [
                                        "One set of handlers observes all participating AJAX requests.",
                                        "The settings object allows filtering by URL or other request options."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Sending: /api/users\nCompleted: /api/users",
                                    "explanations": [
                                        "A failed request would instead generate the corresponding AJAX error message."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To show and hide global loading indicators.",
                            "To collect network telemetry.",
                            "To create development-time request logs.",
                            "To detect repeated API failures."
                        ]
                    }
                ]
            },
            {
                "title": "Local vs Global Events",
                "definitions": [
                    "Core Definition: Local events belong to an individual request while global events observe requests across the application.",
                    "Technical Definition: Local callbacks are supplied in the AJAX settings or attached to jqXHR; global events are registered against document.",
                    "Beginner-Friendly Explanation: Local handling is for one request, while global handling is for many requests."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Disable global events for a specific request",
                                    "code": "$.ajax({\n    url: \"/api/heartbeat\",\n    global: false\n});",
                                    "explanations": [
                                        "This request does not participate in global AJAX event handling."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Background request without visible loading UI",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/background-sync\",\n    global: false\n});",
                                    "explanations": [
                                        "The background operation avoids global loading indicators."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "No global ajaxStart/ajaxStop UI change",
                                    "explanations": [
                                        "The exact interface depends on the application's global event handlers."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To exclude heartbeat, analytics, polling, or background synchronization from a user-facing global loader."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Using deprecated event shorthand",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$(document).ajaxError(function () {\n    console.log(\"Error\");\n});",
                                "explanation": "The shorthand .ajaxError() method is deprecated as of jQuery 3.5."
                            },
                            {
                                "description": "Correct",
                                "code": "$(document).on(\"ajaxError\", function () {\n    console.log(\"Error\");\n});",
                                "explanation": "The .on(\"ajaxError\", ...) approach is the supported event registration style."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "AJAX Configuration, $.ajaxSetup(), Prefilters, Headers, and Advanced Control",
        "definitions": [
            "Core Definition: Advanced jQuery AJAX configuration allows developers to establish reusable defaults, modify request settings, or customize request behavior.",
            "Technical Definition: jQuery provides mechanisms including $.ajaxSetup(), ajaxPrefilter(), headers, beforeSend, statusCode, xhrFields, and related settings.",
            "Beginner-Friendly Explanation: These tools help control AJAX behavior across one request or, when necessary, across many requests."
        ],
        "lists": [
            {
                "title": "$.ajaxSetup()",
                "definitions": [
                    "Core Definition: $.ajaxSetup() changes default settings for future AJAX calls.",
                    "Technical Definition: It modifies global jQuery AJAX defaults used by $.ajax() and AJAX-based shorthand methods.",
                    "Beginner-Friendly Explanation: It creates defaults that many AJAX requests will inherit."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Global AJAX default",
                                    "code": "$.ajaxSetup({\n    timeout: 10000,\n    dataType: \"json\"\n});",
                                    "explanations": [
                                        "Future AJAX requests inherit these defaults unless they override them."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Why explicit settings are often preferable",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/orders\",\n    method: \"GET\",\n    dataType: \"json\",\n    timeout: 10000\n});",
                                    "explanations": [
                                        "The request documents its own behavior rather than depending on hidden global defaults."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Request behavior is explicit and local",
                                    "explanations": [
                                        "The exact network output depends on the endpoint."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To enforce a carefully controlled application-wide timeout policy.",
                            "To configure an application-wide endpoint only in tightly controlled legacy systems."
                        ]
                    }
                ]
            },
            {
                "title": "beforeSend(), headers, statusCode(), xhrFields",
                "definitions": [
                    "Core Definition: These settings provide fine-grained control around the request and response lifecycle.",
                    "Technical Definition: beforeSend can modify the jqXHR request before transmission, headers provides request headers, statusCode maps HTTP status codes to handlers, and xhrFields sets fields on the native XHR object.",
                    "Beginner-Friendly Explanation: They let you customize requests and respond differently to particular HTTP conditions."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Status-specific handling",
                                    "code": "$.ajax({\n    url: \"/api/profile\",\n    dataType: \"json\",\n    statusCode: {\n        401: function () {\n            console.log(\"Authentication required\");\n        },\n        404: function () {\n            console.log(\"Profile not found\");\n        }\n    }\n});",
                                    "explanations": [
                                        "The functions run for matching HTTP status codes."
                                    ]
                                },
                                {
                                    "description": "Request header",
                                    "code": "$.ajax({\n    url: \"/api/data\",\n    headers: {\n        \"X-Request-ID\": \"abc-123\"\n    }\n});",
                                    "explanations": [
                                        "The server can use the request ID for correlation if the API is configured to accept it."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Correlation ID logging",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/orders\",\n    headers: {\n        \"X-Request-ID\": \"order-ui-001\"\n    }\n})\n.done(function () {\n    console.log(\"Request completed\");\n});",
                                    "explanations": [
                                        "The backend can record the correlation identifier in logs."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Request completed",
                                    "explanations": [
                                        "The message occurs after a successful response."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To correlate frontend requests with backend logs.",
                            "To respond to 401, 403, 404, 409, or 500 conditions.",
                            "To configure credential behavior when cross-origin architecture explicitly requires it."
                        ]
                    }
                ]
            },
            {
                "title": "ajaxPrefilter()",
                "definitions": [
                    "Core Definition: ajaxPrefilter() provides a hook for inspecting or modifying AJAX options before a request is sent.",
                    "Technical Definition: It allows global pre-processing of Ajax request options before the appropriate transport is selected.",
                    "Beginner-Friendly Explanation: It is a central checkpoint where you can adjust requests before they are actually sent."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Inspect requests centrally",
                                    "code": "$.ajaxPrefilter(function (options, originalOptions, jqXHR) {\n    console.log(\"AJAX URL:\", options.url);\n});",
                                    "explanations": [
                                        "The prefilter receives the processed options, original options, and jqXHR."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Add a query parameter to a controlled API family",
                                "codeExample": {
                                    "code": "$.ajaxPrefilter(function (options) {\n    if (options.url.indexOf(\"/api/\") === 0) {\n        options.headers = options.headers || {};\n        options.headers[\"X-Client\"] = \"web\";\n    }\n});",
                                    "explanations": [
                                        "Only URLs beginning with /api/ are modified.",
                                        "The header can be used by the backend for observability or routing."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "API requests receive X-Client: web",
                                    "explanations": [
                                        "The exact server behavior depends on backend configuration."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To add standardized observability information.",
                            "To customize API request behavior in a centralized legacy application."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Unexpected global configuration",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$.ajaxSetup({\n    dataType: \"json\"\n});\n\n$(\"#htmlArea\").load(\"/fragment.html\");",
                                "explanation": "Global defaults can affect unrelated AJAX behavior and create surprising interactions."
                            },
                            {
                                "description": "Correct",
                                "code": "$.ajax({\n    url: \"/api/data\",\n    dataType: \"json\"\n});\n\n$(\"#htmlArea\").load(\"/fragment.html\");",
                                "explanation": "The JSON expectation is local to the API request rather than globally imposed on every request."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "CORS, Same-Origin Policy, JSONP, and Cross-Origin AJAX",
        "definitions": [
            "Core Definition: Cross-origin AJAX involves requests from one web origin to a resource hosted at another origin.",
            "Technical Definition: Browsers enforce the same-origin policy for script-initiated network access, while Cross-Origin Resource Sharing (CORS) allows servers to explicitly authorize specific cross-origin requests through HTTP response headers.",
            "Beginner-Friendly Explanation: A browser does not automatically allow JavaScript from one website to read data from another website; the receiving server must explicitly permit it through CORS when applicable."
        ],
        "lists": [
            {
                "title": "Same-Origin Policy",
                "definitions": [
                    "Core Definition: The same-origin policy restricts script access to resources across different origins.",
                    "Technical Definition: An origin is determined by scheme, host, and port.",
                    "Beginner-Friendly Explanation: http://example.com, https://example.com, and another port are not necessarily the same origin."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Same-origin request",
                                    "code": "$.getJSON(\"/api/products\")\n    .done(function (data) {\n        console.log(data);\n    });",
                                    "explanations": [
                                        "A relative URL normally targets the same origin as the page."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Cross-origin request requiring CORS",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"https://api.example.com/data\",\n    method: \"GET\",\n    dataType: \"json\"\n})\n.done(function (data) {\n    console.log(data);\n})\n.fail(function (xhr, status, error) {\n    console.error(\"Cross-origin request failed:\", status, error);\n});",
                                    "explanations": [
                                        "The browser checks whether the API response permits the calling origin.",
                                        "If CORS is not configured correctly, JavaScript cannot read the protected response."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Success: API data received\nOR\nFailure: browser reports a CORS/network error",
                                    "explanations": [
                                        "The result depends on the API's CORS configuration."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To consume APIs hosted on a different subdomain.",
                            "To integrate a frontend hosted on one origin with an API hosted on another."
                        ]
                    }
                ]
            },
            {
                "title": "CORS Headers and Credentialed Requests",
                "definitions": [
                    "Core Definition: CORS response headers specify which origins may access a cross-origin resource.",
                    "Technical Definition: Headers such as Access-Control-Allow-Origin, Access-Control-Allow-Methods, Access-Control-Allow-Headers, and Access-Control-Allow-Credentials participate in CORS policy.",
                    "Beginner-Friendly Explanation: The server tells the browser which websites are allowed to read its response."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Credentialed client configuration",
                                    "code": "$.ajax({\n    url: \"https://api.example.com/profile\",\n    xhrFields: {\n        withCredentials: true\n    },\n    dataType: \"json\"\n});",
                                    "explanations": [
                                        "withCredentials requests credential inclusion for cross-origin XHR where the server also permits it.",
                                        "The server must return a compatible CORS configuration."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Server-side conceptual configuration",
                                "codeExample": {
                                    "code": "HTTP/1.1 200 OK\nAccess-Control-Allow-Origin: https://app.example.com\nAccess-Control-Allow-Credentials: true\nContent-Type: application/json",
                                    "explanations": [
                                        "The server permits the specific application origin.",
                                        "The server explicitly allows credentials.",
                                        "The actual header configuration depends on the backend framework."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Browser permits readable cross-origin response when all CORS requirements are satisfied",
                                    "explanations": [
                                        "CORS is enforced by the browser based on server-provided response headers."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To integrate a SPA frontend with an API on another origin.",
                            "To provide controlled public APIs.",
                            "To securely allow browser-based access from a known frontend."
                        ]
                    }
                ]
            },
            {
                "title": "JSONP",
                "definitions": [
                    "Core Definition: JSONP is an older technique for cross-origin GET-style data retrieval using script loading rather than XMLHttpRequest.",
                    "Technical Definition: JSONP wraps response data in a JavaScript callback and historically bypassed some same-origin restrictions applicable to XHR by using script tags.",
                    "Beginner-Friendly Explanation: JSONP was an older workaround for reading cross-domain data, but it should generally be replaced with properly configured CORS APIs."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Legacy JSONP request",
                                    "code": "$.ajax({\n    url: \"https://legacy.example.com/data\",\n    dataType: \"jsonp\"\n})\n.done(function (data) {\n    console.log(data);\n});",
                                    "explanations": [
                                        "jQuery uses a JSONP mechanism rather than ordinary XHR for this request."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Controlled legacy API",
                                "codeExample": {
                                    "code": "$.getJSON(\"https://legacy.example.com/feed?callback=?\", function (data) {\n    console.log(\"Legacy feed:\", data);\n});",
                                    "explanations": [
                                        "The callback parameter enables JSONP-style behavior in compatible services."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Legacy feed: { ... }",
                                    "explanations": [
                                        "Exact output depends on the legacy service."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To maintain compatibility with an old third-party API that does not support CORS but explicitly supports JSONP."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Attempting to solve CORS entirely in client code",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$.ajax({\n    url: \"https://other.example.com/api\",\n    headers: {\n        \"Access-Control-Allow-Origin\": \"*\"\n    }\n});",
                                "explanation": "Access-Control-Allow-Origin is a response header controlled by the server, not a magic client-side permission header. Trying to add it to the browser request does not grant cross-origin access."
                            },
                            {
                                "description": "Correct",
                                "code": "Server response:\nAccess-Control-Allow-Origin: https://app.example.com\n\nClient:\n$.getJSON(\"https://other.example.com/api\", function (data) {\n    console.log(data);\n});",
                                "explanation": "The server explicitly authorizes the frontend origin, while the client simply performs the request."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "Error Handling, Debugging, Security, and Best Practices",
        "definitions": [
            "Core Definition: Reliable AJAX development requires handling network errors, HTTP errors, parsing failures, timeouts, security threats, and unexpected server responses.",
            "Technical Definition: jQuery exposes error callbacks, jqXHR.fail(), statusCode handlers, global ajaxError events, timeout behavior, and request lifecycle hooks that can be combined with browser diagnostic tools.",
            "Beginner-Friendly Explanation: A good AJAX application must expect that requests can fail and must respond safely when they do."
        ],
        "lists": [
            {
                "title": "AJAX Error Handling",
                "definitions": [
                    "Core Definition: AJAX error handling detects and responds to failed network operations, HTTP errors, timeout conditions, or response-processing failures.",
                    "Technical Definition: jQuery exposes jqXHR.fail(), the error callback, statusCode handlers, and global ajaxError events.",
                    "Beginner-Friendly Explanation: Error handling tells the user and developer what happens when the server or network does not cooperate."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Complete error handler",
                                    "code": "$.ajax({\n    url: \"/api/orders\",\n    method: \"GET\",\n    dataType: \"json\",\n    timeout: 5000\n})\n.done(function (data) {\n    console.log(\"Success\", data);\n})\n.fail(function (xhr, textStatus, errorThrown) {\n    console.error(\"Status:\", xhr.status);\n    console.error(\"Text status:\", textStatus);\n    console.error(\"Error:\", errorThrown);\n})\n.always(function () {\n    console.log(\"Finished\");\n});",
                                    "explanations": [
                                        "xhr.status provides the HTTP status when an HTTP response exists.",
                                        "textStatus identifies categories such as timeout, error, abort, or parsererror.",
                                        "errorThrown provides additional error detail when available.",
                                        "always() performs final cleanup."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "User-friendly and developer-friendly errors",
                                "codeExample": {
                                    "code": "$.getJSON(\"/api/account\")\n    .done(function (data) {\n        $(\"#message\").text(\"Account loaded.\");\n    })\n    .fail(function (xhr, status) {\n        console.error(\"Technical error:\", status, xhr.status);\n        $(\"#message\").text(\"We could not load your account. Please try again.\");\n    });",
                                    "explanations": [
                                        "The console receives technical details.",
                                        "The user receives a simple non-sensitive message."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Account loaded.\nOR\nWe could not load your account. Please try again.",
                                    "explanations": [
                                        "The message depends on the request result."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To handle expired sessions.",
                            "To handle unavailable APIs.",
                            "To handle validation failures.",
                            "To handle network interruptions."
                        ]
                    }
                ]
            },
            {
                "title": "Security: XSS, CSRF, Authentication, and Data Validation",
                "definitions": [
                    "Core Definition: AJAX does not automatically make client-server communication secure.",
                    "Technical Definition: Security must account for untrusted input, response content, authentication, authorization, CSRF protections, output encoding, and safe DOM insertion.",
                    "Beginner-Friendly Explanation: AJAX transports data, but your application is still responsible for deciding whether the data is trustworthy and what users are allowed to do."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Safer text rendering",
                                    "code": "$.getJSON(\"/api/message\")\n    .done(function (data) {\n        $(\"#output\").text(data.message);\n    });",
                                    "explanations": [
                                        ".text() treats the received string as text rather than intentionally inserting it as HTML."
                                    ]
                                },
                                {
                                    "description": "Potentially dangerous HTML insertion",
                                    "code": "$.getJSON(\"/api/message\")\n    .done(function (data) {\n        $(\"#output\").html(data.message);\n    });",
                                    "explanations": [
                                        "Using .html() with untrusted content can create an XSS vulnerability if dangerous markup is accepted by the application."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Authorization must be server-side",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/admin/delete-user/42\",\n    method: \"DELETE\"\n})\n.done(function () {\n    console.log(\"Request accepted\");\n});",
                                    "explanations": [
                                        "The fact that the client can construct the request does not prove the user is an administrator.",
                                        "The server must authenticate the requester and authorize deletion."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "200/204 -> operation accepted\n403 -> operation denied",
                                    "explanations": [
                                        "The server decides whether the authenticated user may perform the operation."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To secure administrative API calls.",
                            "To safely display user-generated comments.",
                            "To protect cookie-authenticated state-changing requests.",
                            "To prevent unauthorized data manipulation."
                        ]
                    }
                ]
            },
            {
                "title": "Browser Developer Tools Debugging",
                "definitions": [
                    "Core Definition: Browser Developer Tools provide direct visibility into AJAX network activity.",
                    "Technical Definition: The Network panel exposes requests, methods, URLs, headers, payloads, timing, status codes, and response bodies.",
                    "Beginner-Friendly Explanation: The Network tab lets you see exactly what your browser sent and what the server returned."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Development logging",
                                    "code": "$.ajax({\n    url: \"/api/users\",\n    dataType: \"json\"\n})\n.done(function (data) {\n    console.table(data);\n})\n.fail(function (xhr, status, error) {\n    console.error({\n        statusCode: xhr.status,\n        statusText: xhr.statusText,\n        textStatus: status,\n        errorThrown: error\n    });\n});",
                                    "explanations": [
                                        "console.table() can make structured records easier to inspect.",
                                        "The failure object exposes several useful diagnostic values."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Request troubleshooting checklist in executable logging",
                                "codeExample": {
                                    "code": "$.ajax({\n    url: \"/api/products\",\n    method: \"GET\",\n    dataType: \"json\"\n})\n.done(function (data, textStatus, xhr) {\n    console.log(\"HTTP:\", xhr.status);\n    console.log(\"Status:\", textStatus);\n    console.log(\"Response:\", data);\n})\n.fail(function (xhr, textStatus, errorThrown) {\n    console.log(\"HTTP:\", xhr.status);\n    console.log(\"Status:\", textStatus);\n    console.log(\"Error:\", errorThrown);\n});",
                                    "explanations": [
                                        "This provides a compact set of diagnostic values for the request lifecycle."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "HTTP: 200\nStatus: success\nResponse: { ... }",
                                    "explanations": [
                                        "The values reflect the actual endpoint response."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To diagnose production API failures reported by users.",
                            "To investigate unexpected payloads.",
                            "To identify CORS or authentication issues."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "HTTP 200 with application-level error",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "$.getJSON(\"/api/register\", function (data) {\n    $(\"#message\").text(\"Registration succeeded\");\n});",
                                "explanation": "The application assumes success solely from the AJAX callback and does not inspect the response's business status."
                            },
                            {
                                "description": "Correct",
                                "code": "$.getJSON(\"/api/register\", function (data) {\n    if (data.success === true) {\n        $(\"#message\").text(\"Registration succeeded\");\n    } else {\n        $(\"#message\").text(data.message || \"Registration failed.\");\n    }\n});",
                                "explanation": "The client checks the application-defined result rather than treating every HTTP success as business success."
                            }
                        ]
                    },
                    {
                        "description": "Local file testing",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "file:///C:/project/index.html",
                                "explanation": "Running a page directly from the file:// scheme can produce security and CORS behavior different from a normal web server."
                            },
                            {
                                "description": "Correct",
                                "code": "http://localhost:3000/index.html",
                                "explanation": "Serving the application through a development server provides a normal HTTP origin for browser testing."
                            }
                        ]
                    }
                ]
            }
        ]
    },

    {
        "title": "Modern jQuery AJAX, Version Considerations, Deprecations, and Alternatives",
        "definitions": [
            "Core Definition: Modern jQuery AJAX development requires understanding current jQuery APIs, removed legacy APIs, and native browser alternatives.",
            "Technical Definition: jQuery 4.0.0 is the current official release; its regular build contains AJAX while its slim build excludes AJAX, and legacy jqXHR callback methods such as success(), error(), and complete() were removed in jQuery 3.0.",
            "Beginner-Friendly Explanation: Modern jQuery still supports AJAX, but new code should use the current APIs and understand when native fetch() may be more appropriate."
        ],
        "lists": [
            {
                "title": "jQuery 4.0.0 and AJAX",
                "definitions": [
                    "Core Definition: jQuery 4.0.0 is the current major jQuery release.",
                    "Technical Definition: The official release provides the regular/full build containing AJAX, while the slim build omits AJAX and effects-related modules.",
                    "Beginner-Friendly Explanation: For jQuery AJAX, use the normal jQuery build rather than the slim build."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Correct CDN inclusion for AJAX",
                                    "code": "<script src=\"https://code.jquery.com/jquery-4.0.0.min.js\"></script>",
                                    "explanations": [
                                        "This is the regular production build.",
                                        "The AJAX module is available in the regular build."
                                    ]
                                },
                                {
                                    "description": "Do not use the slim build for AJAX",
                                    "code": "<script src=\"https://code.jquery.com/jquery-4.0.0.slim.min.js\"></script>",
                                    "explanations": [
                                        "The slim build does not include AJAX."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Version check",
                                "codeExample": {
                                    "code": "<script src=\"https://code.jquery.com/jquery-4.0.0.min.js\"></script>\n<script>\nconsole.log(\"jQuery version:\", $.fn.jquery);\n</script>",
                                    "explanations": [
                                        "$.fn.jquery exposes the loaded jQuery version."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "jQuery version: 4.0.0",
                                    "explanations": [
                                        "The output reflects the loaded library version."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To upgrade legacy applications.",
                            "To diagnose missing $.ajax when a slim build was accidentally included."
                        ]
                    }
                ]
            },
            {
                "title": "Deprecated and Removed AJAX-Related APIs",
                "definitions": [
                    "Core Definition: Deprecated APIs are features that should not be selected for new code, while removed APIs are no longer available in the relevant jQuery version.",
                    "Technical Definition: jQuery removed jqXHR.success(), jqXHR.error(), and jqXHR.complete() in version 3.0; AJAX event shorthand methods such as .ajaxError() and .ajaxComplete() are deprecated and should be replaced with .on().",
                    "Beginner-Friendly Explanation: Older tutorials may show AJAX code that no longer works; use current alternatives."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "Modern replacement",
                                    "code": "$.get(\"/api/data\")\n    .done(function (data) {\n        console.log(\"Success\", data);\n    })\n    .fail(function (xhr) {\n        console.error(\"Failure\", xhr.status);\n    })\n    .always(function () {\n        console.log(\"Finished\");\n    });",
                                    "explanations": [
                                        "These methods are the current jQuery Promise-style approach."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Modern global AJAX event",
                                "codeExample": {
                                    "code": "$(document).on(\"ajaxComplete\", function (event, xhr, settings) {\n    console.log(\"Completed:\", settings.url);\n});",
                                    "explanations": [
                                        "The supported event registration API is .on()."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "Completed: /api/data",
                                    "explanations": [
                                        "The URL shown depends on the request being completed."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To migrate old course examples.",
                            "To upgrade legacy jQuery applications.",
                            "To prevent new code from depending on removed functionality."
                        ]
                    }
                ]
            },
            {
                "title": "jQuery AJAX vs Fetch API",
                "definitions": [
                    "Core Definition: jQuery AJAX and fetch() are two approaches for performing browser HTTP requests.",
                    "Technical Definition: jQuery AJAX provides jQuery-specific request configuration, jqXHR, shorthand methods, serialization helpers, and global AJAX events, while fetch() is a native Web Platform API based on Promises.",
                    "Beginner-Friendly Explanation: jQuery AJAX is convenient in jQuery applications; fetch() is built directly into modern browsers and is often preferred for new JavaScript that does not otherwise require jQuery."
                ],
                "sublists": [
                    {
                        "header": "Syntax",
                        "syntax": {
                            "codeExamples": [
                                {
                                    "description": "jQuery AJAX",
                                    "code": "$.getJSON(\"/api/data\")\n    .done(function (data) {\n        console.log(data);\n    })\n    .fail(function (xhr) {\n        console.error(xhr.status);\n    });",
                                    "explanations": [
                                        "This uses jQuery's jqXHR and AJAX abstractions."
                                    ]
                                },
                                {
                                    "description": "Fetch equivalent",
                                    "code": "fetch(\"/api/data\")\n    .then(function (response) {\n        if (!response.ok) {\n            throw new Error(\"HTTP \" + response.status);\n        }\n        return response.json();\n    })\n    .then(function (data) {\n        console.log(data);\n    })\n    .catch(function (error) {\n        console.error(error);\n    });",
                                    "explanations": [
                                        "fetch() is a native browser API.",
                                        "HTTP error statuses do not automatically reject the Fetch promise, so response.ok should be checked."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        "header": "Examples",
                        "examples": [
                            {
                                "description": "Conceptual migration",
                                "codeExample": {
                                    "code": "// jQuery\n$.getJSON(\"/api/users\")\n    .done(function (users) {\n        renderUsers(users);\n    });\n\n// Fetch\nfetch(\"/api/users\")\n    .then(function (response) {\n        if (!response.ok) throw new Error(\"HTTP \" + response.status);\n        return response.json();\n    })\n    .then(function (users) {\n        renderUsers(users);\n    });",
                                    "explanations": [
                                        "Both examples retrieve JSON.",
                                        "The migration requires explicit HTTP status handling with fetch()."
                                    ]
                                },
                                "outputExample": {
                                    "outputCode": "User list rendered by renderUsers(users)",
                                    "explanations": [
                                        "The UI result depends on the implementation of renderUsers()."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        "header": "Real-World Cases",
                        "definitions": [
                            "To maintain a legacy jQuery application.",
                            "To gradually modernize a frontend.",
                            "To build new lightweight JavaScript applications without a jQuery dependency."
                        ]
                    }
                ]
            },
            {
                "header": "Common Errors",
                "examples": [
                    {
                        "description": "Loading jQuery slim while expecting AJAX",
                        "codeExamples": [
                            {
                                "description": "Incorrect",
                                "code": "<script src=\"https://code.jquery.com/jquery-4.0.0.slim.min.js\"></script>\n<script>\n$.ajax({ url: \"/api/data\" });\n</script>",
                                "explanation": "The slim build excludes AJAX."
                            },
                            {
                                "description": "Correct",
                                "code": "<script src=\"https://code.jquery.com/jquery-4.0.0.min.js\"></script>\n<script>\n$.ajax({ url: \"/api/data\" });\n</script>",
                                "explanation": "The regular build includes the AJAX module."
                            }
                        ]
                    }
                ]
            }
        ]
    },
]