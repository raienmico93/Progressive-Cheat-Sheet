import type { Components } from "../../../../components/Documentation";

export const AJAXPost: Components[] = [
    {
        title: 'What is .post()?', definitions: [
            'The $.post() method is a shorthand helper method used to send data to a server using an HTTP POST request.',
            'It is a simplified wrapper around the full `$.ajax()` function, designed to handle the most common "send data and get a response" scenarios with minimal boilerplate code.'
        ], example: {
            syntaxes: [
                {
                    codeSyntax: `$.post(URL, [data], [callback], [dataType]);`,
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
        title: 'Basic Example', definitions: [
            'This is the most straightforward way to send a POST request.',
            'You provide a URL and a callback function that handles the data returned by the server.',
            'Sends an asynchronous HTTP POST request to a specified URL and executes a function when the response is successfully received.'
        ], example: {
            codeExample: {code: `$.post("https://api.example.com/status", function(response) {\n    console.log("Server responded with:", response);\n});`},
            explanations: [
                <><strong>https://api.example.com/status</strong>: The URL target on the server where the request is being sent.</>,
                <><strong>{`function(response) { ... }`}</strong>: The anonymous callback function. It runs *only* if the request succeeds. The `response` argument contains the raw data returned by the server.</>
            ]
        }
    }, {
        title: 'Sending Form Data (Key/Value Pairs)', definitions: [
            'Most POST requests need to send data to the server, like submitting a form or sending user input.',
            'Sends a payload of data (typically formatted as a JavaScript object or a serialized form string) along with the POST request to the server.'
        ], example: {
            codeExample: {code: `const userData = {\n    username: "dev_jay",\n    role: "admin"\n};\n\n$.post("https://api.example.com/users", userData, function(responseData) {\n    console.log("User created successfully. ID:", responseData.id);\n});`},
            explanations: [
                <><strong>userData</strong>: A plain JavaScript object passed as the second argument. jQuery automatically serializes this object into a query string format (e.g., `username=dev_jay&role=admin`) and sets the `Content-Type` header to `application/x-www-form-urlencoded`.</>,
                <><strong>responseData</strong>: The server's response, which might include details of the newly created resource (like an `id`).</>
            ]
        }
    }, {
        title: 'Specifying the Data Type (JSON)', definitions: [
            'By default, jQuery guesses the type of data coming back from the server.',
            'If you know you are expecting JSON, it is best to explicitly state it.',
            'Tells jQuery exactly how to parse the incoming response data from the server (e.g., treating it as json, xml, html, or text).'
        ], example: {
            codeExample: {code: `$.post(
    "https://api.example.com/profile", 
    { userId: 42 }, 
    function(jsonData) {
        // jQuery has already parsed this into a JS object
        $("#user-email").text(jsonData.email); 
    }, 
    "json" // The data type argument
);`},
            explanations: [
                <><strong>json</strong>: The fourth argument. By setting this, jQuery automatically runs `JSON.parse()` on the server's response before handing it to your callback. If the server returns invalid JSON, the success function will not trigger.</>
            ]
        }
    }, {
        title: 'Modern Chaining (Promises & Error Handling)', definitions: [
            'The traditional callback structure (`function(data, status, xhr)`) inside `$.post()` doesn\'t handle errors cleanly.',
            'Modern jQuery utilizes Promise-like objects (jqXHR) that allow you to chain methods like `.done()`, `.fail()`, and `.always()`.',
            'Uses deferred/promise chaining to handle successful responses, network or server errors, and cleanup code independently.'
        ], example: {
            codeExample: {code: `const request = $.post("https://api.example.com/save", { items: [1, 2, 3] });\n
request.done(function(data) {\n    console.log("Saved successfully:", data);\n});\n
request.fail(function(xhr, status, error) {\n    console.error("Save failed. Status:", status, "Error:", error);\n});\n
request.always(function() {\n    console.log("Request finished (regardless of success or failure).");\n    $("#loading-spinner").hide();\n});`},
            explanations: [
                <><strong>request</strong>: Storing the `$.post()` method in a variable captures the `jqXHR` object, which implements the Promise interface.</>,
                <><strong>.done()</strong>: Replaces the standard success callback. Fires when the server responds with a 2xx success status code.</>,
                <><strong>.fail()</strong>: Catches errors, such as a 404 (Not Found), 500 (Internal Server Error), or network timeouts. It gives you access to the raw `xhr` object to inspect status codes.</>,
                <><strong>.always()</strong>: Runs no matter what. It is ideal for resetting UI states, like hiding loading spinners or re-enabling buttons.</>
            ]
        }
    }
]

/*
## 💡 Quick Reference Table

| Parameter | Type | Required? | Description |
| --- | --- | --- | --- |
| **`url`** | String | **Yes** | The destination URL for the request. |
| **`data`** | Object / String | *Optional* | The data payload sent to the server. |
| **`success`** | Function | *Optional* | Callback that runs if the request succeeds. |
| **`dataType`** | String | *Optional* | Expected server response type (`json`, `xml`, `html`, `text`). |

> **When should you upgrade to `$.ajax()`?**
> If you need to set custom HTTP headers (like `Authorization: Bearer token`), send raw JSON content payloads (`application/json`), or handle file uploads via `FormData`, `$.post()` won't cut it. You will need to use the full `$.ajax({ ... })` configuration block instead.
*/