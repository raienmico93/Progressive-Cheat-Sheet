import { type Components } from "../../../../components/Documentation"

export const ExjsCookies: Components[] = [
    {
        title: 'What is Cookie?', definitions: [
            `Cookies in Express.js are small text files stored on the client's browser.`,
            `They help track user states (like login sessions) and preferences.`,
            `The server sends them using res.cookie(), and the client automatically includes them in subsequent requests to the server.`
        ]
    }, {
        title: 'The cookie-parser Middleware (Prerequisite)', definitions: [
            'Before working with cookies, you must install and use the cookie-parser middleware.',
            'It parses the incoming HTTP request headers into a readable JavaScript object (req.cookies).'
        ], example: {
            syntax: {description: 'Comand', codeSyntax: `npm install cookie-parser`, isDark: true},
            codeExample: {code: `const express = require('express');\nconst cookieParser = require('cookie-parser');\n\nconst app = express();\napp.use(cookieParser()); // Processes incoming cookies`}
        }
    }, {
        title: 'Setting Cookies (res.cookie)', definition: 'Sends a Set-Cookie HTTP header from the Express server to the browser, telling it to store a specific key-value pair.', 
        example: {
            codeExample: {
                code: `app.get('/set-theme', (req, res) => {\n    res.cookie('theme', 'dark', { maxAge: 86400000, httpOnly: true });\n    res.send('Theme cookie has been set!');\n});`
            },
            explanations: [
                <><strong>theme</strong>: The name of the cookie.</>,
                <><strong>dark</strong>: The value of the cookie.</>,
                <><strong>{`{ maxAge: 86400000 }`}</strong>: Specifies the life of the cookie in milliseconds (here, 1 day).</>,
                <><strong>{`{ httpOnly: true }`}</strong>: Ensures the cookie cannot be accessed by client-side JavaScript, preventing Cross-Site Scripting (XSS) attacks.</>
            ]
        }
    }, {
        title: 'Reading Cookies (req.cookies)', definition: `Accesses the cookies sent back from the client’s browser within the HTTP request.`,
        example: {
            codeExample: {code: "app.get('/get-theme', (req, res) => {\n    const userTheme = req.cookies.theme; // Read the 'theme' cookie\n    res.send(`Your selected theme is: ${userTheme}`);\n});"},
            explanations: [
                <><strong>req.cookies</strong>: An object containing all the cookies parsed from the request headers.</>,
                <><strong>req.cookies.theme</strong>: Extracts the value of the theme cookie. If the cookie doesn't exist, it evaluates to undefined.</>,
            ]
        }
    }, {
        title: 'Setting Cookie Expiration', definition: 'Controlling how long a cookie remains valid before the browser deletes it.',
        example: {
            codeExample: {code: `app.get('/set-expires', (req, res) => {
    res.cookie('rememberme', 'true', {\n        maxAge: 3600000, // 1 hour in milliseconds\n        expires: new Date(Date.now() + 3600000) // Alternative explicit date\n    });
    res.send('Cookie with expiration set');\n});`},
            explanations: [
                <><strong>maxAge</strong>: Sets relative expiry time in milliseconds from the current time.</>,
                <><strong>expires</strong>: Sets an absolute GMT timestamp for deletion.</>,
                'If neither is set, it becomes a "Session Cookie" and expires when the browser closes.'
            ]
        },
    }, {
        title: 'Security Options', definition: 'Restricting how cookies are accessed and transmitted to prevent security vulnerabilities like Cross-Site Scripting (XSS).',
        example: {
            codeExample: {code: `app.get('/set-secure', (req, res) => {
    res.cookie('session_id', 'xyz123', {\n        httpOnly: true,\n        secure: true\n    });\n    res.send('Secure cookie set');\n});`},
            explanations: [
                <><strong>httpOnly: true</strong>: Prevents client-side JavaScript (document.cookie) from reading the cookie. Blocks XSS attacks.</>,
                <><strong>secure: true</strong>: Forces the browser to only send the cookie over encrypted HTTPS connections.</>
            ]
        },
    }
]

/*
6. Cross-Site Protection (sameSite)DefinitionControlling whether cookies are sent with cross-site requests to mitigate Cross-Site Request Forgery (CSRF) attacks.Examplejavascriptapp.get('/set-samesite', (req, res) => {
  res.cookie('csrf_token', 'abc987', {
    sameSite: 'strict' 
  });
  res.send('SameSite cookie set');
});
Use code with caution.ExplanationsameSite: 'strict': Cookie is never sent in cross-site requests (e.g., clicking a link from an external site).sameSite: 'lax': Default behavior. Cookie is withheld on cross-site subrequests (like images) but sent when navigating to the origin site.sameSite: 'none': Cookie is sent everywhere. Requires secure: true.7. Signed CookiesDefinitionSigning a cookie attaches a cryptographic signature to the value, allowing the server to detect if the user tampered with the data.Examplejavascriptapp.get('/set-signed', (req, res) => {
  res.cookie('user_role', 'admin', { signed: true });
  res.send('Signed cookie set');
});

app.get('/get-signed', (req, res) => {
  const role = req.signedCookies.user_role;
  res.send(`Role: ${role}`);
});
Use code with caution.Explanationsigned: true: Tells Express to sign the value using the secret passed to cookieParser().req.signedCookies: Used instead of req.cookies to read verified signed cookies.If a user alters the cookie value in their browser, Express changes the value to false.8. Clearing/Deleting a CookieDefinitionInstructing the client browser to immediately remove a specific stored cookie.Examplejavascriptapp.get('/clear-cookie', (req, res) => {
  res.clearCookie('username');
  res.send('Cookie cleared');
});
Use code with caution.Explanationres.clearCookie() forces the cookie to expire immediately.Crucial Note: The options passed to clearCookie must match the path and domain options used when setting it, or the browser will ignore the deletion command.Would
*/