import type { Components } from "../../../../components/Documentation";

export const AJAXGet: Components[] = [
    {
        title: 'What is .get()?', definitions: [
            'The $.get() method is a shorthand way to write an asynchronous HTTP GET request.',
            'It is a streamlined wrapper around the more complex $.ajax() function, designed specifically for fetching data from a server without reloading the entire page.'
        ], example: {
            syntaxes: [
                {
                    codeSyntax: `$.get(URL, [data], [callback], [dataType]);`,
                    explanations: [
                        <><strong>URL</strong>: The server endpoint you want to request data from.</>,
                        <><strong>data</strong>: Key/value pairs sent to the server as a query string.</>,
                        <><strong>callback</strong>: A function that executes only if the request succeeds.</>,
                        <><strong>dataType</strong>: The type of data expected from the server (json, xml, html, text).</>
                    ]
                }
            ]
        }
    }, {
        title: 'Simple GET Request (No Parameters)', definitions: [
            'Fetches raw data or HTML from a specific URL.',
            'This is the simplest form of the method, used when you just need to grab a static file or a basic endpoint.'
        ], example: {
            codeExamples: [
                {description: 'index.php', code: `$.get("message.txt", function(data) {\n    console.log("Server status: ", data);\n});`},
                {description: 'message.txt', code: `Hello World!`}
            ], 
            outputExample: {outputCode: `Server status: Hello World!`},
            explanations: [
                <><strong>"message.txt"</strong>: The first argument is the file you want to hit.</>,
                <><strong>{`function(data) { ... }`}</strong>: This is the success callback function. It only runs if the server responds successfully (HTTP status code 200).</>,
                <><strong>data</strong>: The parameter containing the raw payload returned by the server.</>
            ]
        }
    }, {
        title: 'GET Request with Query Parameters', definitions: [
            'Sends data to the server as a query string (e.g., `?key1=value1&key2=value2`).',
            'Instead of manually formatting the URL string, you pass a plain JavaScript object as the second argument, and jQuery handles the URL-encoding automatically.'
        ], example: {
            codeExamples: [
                {description: 'index.php', code: `const bio = {\n    name: "Nikolai",\n    age: 20\n};\n\n$.get("message.php", bio, function(response){\n    console.log(response);\n});`},
                {description: 'message.php', code: `<?php\n\necho "Name: " . $_GET['name'] . "\\n";\necho "Age:  " . $_GET['age'];\n\n?>`}
            ], 
            outputExample: {outputCode: 'Name: Nikolai\nAge: 20'},
            explanations: [
                <><strong>bio</strong>: A JavaScript object passed as the second argument. jQuery turns this into `http://localhost/pf102/message.php?name=Nikolai&age=20` behind the scenes.</>,
                <><strong>response</strong>: Holds the server's filtered reply based on the parameters sent.</>
            ]
        }
    }, {
        title: 'GET Request Specifying Data Type (JSON)', definitions: [
            'By default, jQuery guesses the data type returned by the server (XML, JSON, script, or HTML).',
            'To prevent bugs caused by wrong guesses, you can explicitly state the expected format as the final argument.'
        ], example: {
            codeExample: {code: `$.get("https://api.example.com/user/123", function(user) {\n  // Safe to treat 'user' as a JavaScript object immediately\n  console.log("User Name:", user.name);\n}, "json");`}, explanations: [
                <><strong>"json"</strong>: The fourth argument forces jQuery to parse the incoming text response as JSON. If the server sends plain text, jQuery will automatically convert it into a usable JavaScript object/array before passing it to your callback.</>,
                <><strong>Note</strong>: If you are passing data parameters *and* a data type, the order is: `$.get(url, data, callback, dataType)`.</>,
            ]
        }
    }, {
        title: 'Modern Promise Syntax (`.done()`, `.fail()`, `.always()`)', definitions: [
            'While passing a callback function directly inside `$.get()` works, modern jQuery favors chaining Promise-like deferred methods.',
            'This cleanly separates your success, error, and cleanup logic.'
        ], example: {
            codeExample: {code: `$.get("https://api.example.com/profile")
  .done(function(profile) {
    console.log("Successfully loaded profile:", profile);
  })
  .fail(function(xhr, status, error) {
    console.error("Failed to fetch profile:", error);
  })
  .always(function() {
    console.log("Request finished (regardless of success or failure).");
  });`}, explanations: [
                <><strong>.done()</strong>: Replaces the traditional success callback inside `$.get()`. It executes if the request completes perfectly.</>,
                <><strong>.fail()</strong>: Executes if the server throws an error (like a 404 Not Found or 500 Server Error) or if the network drops. It gives you access to the raw request object (`xhr`) and the error message.</>,
                <><strong>.always()</strong>: Runs at the very end no matter what happened. This is perfect for turning off loading spinners or resetting UI buttons.</>,
                'Quick Tip: If you ever need to set custom HTTP headers (like `Authorization: Bearer token`), `$.get()` cannot do it. You will need to use the master method: `$.ajax({ url: \'...\', headers: { ... } })`.'
            ]
        }
    }
]

export const AJAXGetJSON: Components[] = [
    {
        title: 'What is .getJSON()?', definitions: [
            '`$.getJSON()` is a shorthand jQuery method used to fetch JSON data from a server using an HTTP GET request.',
            'Under the hood, it is simply a wrapper for the more robust `$.ajax()` function, pre-configured with `dataType: "json"`.'
        ], example: {
            syntax: {codeSyntax: `$.getJSON( url, [data], [success] )`, explanations: [
                'url (Required): A string containing the URL to which the request is sent.',
                'data (Optional): A plain object or string sent to the server with the request (converted into query parameters).',
                'success (Optional): A callback function that executes only if the request succeeds.'
            ]}
        }
    }, {
        title: 'Core Syntax & Basic Fetch', 
        definition: 'The simplest way to use `$.getJSON()` is to pass the URL of the JSON file or API endpoint, along with a callback function that runs when the data is successfully retrieved.', example: {
            codeExample: {
                code: `$.getJSON("https://api.example.com/v1/user/profile", function(data) {\n    console.log("User Name:", data.name);\n    console.log("User Email:", data.email);\n});`
            }, explanations: [
                <><strong>https://api.example.com/v1/user/profile</strong>: The target API URL that returns a JSON object.</>,
                <><strong>{'function(data) { ... }'}</strong>: The success callback function. jQuery automatically parses the returned JSON string into a native JavaScript object/array and passes it into this function as the `data` parameter.</>
            ]
        }
    }, {
        title: 'Sending Data with the Request', definitions: [
            'Often, you need to send parameters to the server (like search terms or IDs) to filter the JSON response.',
            'You can pass a plain JavaScript object or string as the second argument.'
        ], example: {
            codeExample: {
                code: `const searchParams = {\n    category: "books",\n    limit: 5 \n};\n\n$.getJSON("https://api.example.com/v1/search", searchParams, function(response) {\n    console.log("Found " + response.total + " results.");\n});`
            }, explanations: [
                '`searchParams`: A JavaScript object containing key-value pairs.',
                'jQuery automatically converts this object into a query string (`?category=books&limit=5`) and appends it to the URL before sending the GET request.'
            ]
        }
    }, {
        title: 'Promise Chains (`.done()`, `.fail()`, `.always()`)', definitions: [
            'Instead of passing a success callback inside `$.getJSON()`, modern jQuery uses Promise methods (`jqXHR` objects).',
            'This separates your success, error, and cleanup logic into a clean, readable chain.'
        ], example: {
            codeExample: {
                code: `$.getJSON("https://api.example.com/v1/dashboard")
    .done(function(data) {
        console.log("Success! Data loaded:", data);
    })
    .fail(function(jqXHR, textStatus, errorThrown) {
        console.error("Request failed: " + textStatus + ", " + errorThrown);
    })
    .always(function() {
        console.log("Request finished (either success or failure).");
    });`
            }, explanations: [
                <><strong>.done()</strong>: Runs only if the server returns a successful status code (like `200 OK`) **and** the response is valid JSON.</>,
                <><strong>.fail()</strong>: Runs if the server returns an error code (like `404` or `500`), if the network is down, or if the server returns text that *cannot* be parsed as valid JSON.</>,
                <><strong>.always()</strong>: Runs at the very end of the lifecycle, making it perfect for hiding loading spinners or resetting UI elements.</>
            ]
        }
    }, {
        title: 'Loading Local JSON Files', definitions: ['`$.getJSON()` isn\'t just for external APIs; it is frequently used to load local configuration files or static mock data files stored within your project directory.'], example: {
            codeExample: {
                code: `$.getJSON("/config/settings.json", function(settings) {\n    if (settings.theme === "dark") {\n        $("body").addClass("dark-mode");\n    }\n});`
            }, explanations: [
                '`"/config/settings.json"`: A relative path to a local file on your web server.',
                'The browser fetches the file via a local HTTP request. *Note: This will usually fail if you double-click an HTML file to open it directly in the browser (`file://` protocol). You must run a local development server.*'
            ]
        }
    }, {
        title: 'Fetching and Looping Arrays', definitions: ['API responses frequently return an array of items. Inside the `$.getJSON()` success handler, you can pair it with jQuery’s `$.each()` utility function to loop through the collection and manipulate the DOM.',], example: {
            codeExample: {code: '$.getJSON("https://api.example.com/v1/products", function(productsArray) {\n    $.each(productsArray, function(index, product) {\n        $("#product-list").append(`<li>${product.name} - ${product.price}</li>`);\n    });\n});'}, 
            explanations: [
                <><strong>productsArray</strong>: The root JSON structure fetched from the server is a list/array of items.</>,
                <><strong>{'$.each(productsArray, function(index, product) { ... })'}</strong>: Iterates through the array. For every item, it provides the loop index (`0, 1, 2...`) and the current item object (`product`), allowing you to dynamically generate HTML string templates.</>
            ]
        }
    }
]
