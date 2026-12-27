import type { Components } from "../../../../components/Documentation";

export const AJAXLoad: Components[] = [
    {
        title: "What is .load() method?", definitions: [
            'The jQuery `.load()` method is one of the simplest yet most powerful AJAX tools in the library.',
            'Its primary job is to fetch HTML data from a server and inject it directly into a selected DOM element.'
        ]
    }, {
        title: 'The Basic Load', definition: 'Fetches the entire content of a remote file and places it inside the target element.', example: {
            syntax: {codeSyntax: `$(selector).load(url);`},
            codeExample: {description: 'Fetches everything inside \'notice.html\' and inserts it into the #alert-box div', code: `$('#alert-box').load('notice.html');`},
            explanations: [
                <><strong>Target (`$('#alert-box')`)</strong>: The container on your current page where the new content will live. Any existing content inside this container will be overwritten.</>,
                <><strong>URL (`'notice.html'`)</strong>: The path to the file or server endpoint you are requesting.</>,
                <><strong>Method Type</strong>: Because no data parameters are passed, jQuery defaults to an HTTP GET request.</>
            ]
        }
    }, {
        title: 'Loading Page Fragments (The \'#\' Feature)', definition: 'Instead of loading an entire webpage, you can target and extract a specific section (ID or class) from the remote page.', example: {
            syntax: {codeSyntax: `$(selector).load("url #remote-element-id");`},
            codeExample: {description: `Loads ONLY the element with the ID 'main-content' from 'articles.html'`, code: `$('#blog-preview').load('articles.html #main-content');`},
            explanations: [
                <><strong>The Space Modifier</strong>: Notice the space between the URL and the `#main-content` selector. This space tells jQuery to parse the retrieved document, find that specific ID, and ignore everything else (like headers, footers, or sidebars).</>,
                <><strong>Performance Note</strong>: jQuery fetches the *entire* document behind the scenes anyway, but it strips out the unwanted HTML before injecting it into your page.</>,
            ]
        }
    }, {
        title: 'Passing Data (GET vs. POST)', definition: 'You can send key-value pairs to the server along with your request. The format of your data changes how the request is sent.', example: {
            syntax: {codeSyntax: `$(selector).load(url, data);`},
            codeExample: {description: 'Sending data as an object triggers a POST request', code: `$('#user-profile').load('get_user.php', { userId: 42, format: 'compact' });`},
            explanations: [
                <>If you pass data as a <strong>Plain Object</strong> {'(like `{ userId: 42 }`), jQuery automatically switches the method to an HTTP **POST** request.'}</>,
                <>If you pass data as a <strong>String</strong> (like `"userId=42"`), it uses an HTTP GET request.</>,
                <><strong>Server Handling</strong>: Your backend script (`get_user.php`) processes these parameters and returns custom HTML tailored to that specific user ID.</>
            ]
        }
    }, {
        title: 'Handling Results with a Callback Function', definition: 'A callback function allows you to execute code *after* the AJAX request finishes, regardless of whether it succeeded or failed.', example: {
            syntax: {codeSyntax: `$(selector).load(url, data, callback);`},
            codeExample: {code: `$('#content-area').load('dashboard.html', function(responseTxt, statusTxt, xhr) {
    if (statusTxt === "success") {\n        console.log("Content loaded successfully!");\n        // Initialize plugins or trigger animations here\n    }
    if (statusTxt === "error") {\n        console.error("Error: " + xhr.status + ": " + xhr.statusText);\n        $('#content-area').html("<p>Failed to load data. Please try again later.</p>");\n    }\n});`},
            explanations: [
                <><strong>responseTxt</strong>: Contains the raw resulting HTML content if the call succeeded.</>,
                <><strong>statusTxt</strong>: A string indicating the outcome (`"success"` or `"error"`).</>,
                <><strong>xhr</strong>: The XMLHttpRequest object, useful for inspecting server status codes (like 404 for Not Found or 500 for Server Error).</>
            ]
        }
    }
]

/*
## Quick Reference Summary Table

| Use Case | Syntax Pattern | HTTP Method |
| --- | --- | --- |
| **Simple HTML Fetch** | `$(sel).load('page.html')` | GET |
| **Specific Section Fetch** | `$(sel).load('page.html #id')` | GET |
| **Fetch with Query String** | `$(sel).load('page.php?id=5')` | GET |
| **Fetch with Object Parameters** | `$(sel).load('page.php', {id: 5})` | **POST** |
| **Fetch with Error Handling** | `$(sel).load('page.html', function(res, stat, xhr){...})` | GET |

> **Security Warning:** When loading HTML components dynamically, ensure the source files are trusted. Injecting untrusted HTML directly into the DOM can open your application up to Cross-Site Scripting (XSS) vulnerabilities.
*/