import { type Components } from "../../../../components/Documentation"
// import example1 from '../basics/src/blade-ex1.png'
import example2 from '../basics/src/blade-ex2.png'
// import example3 from '../basics/src/blade-ex3.png'
import example4 from '../basics/src/blade-ex4.png'
import example5 from '../basics/src/blade-ex5.png'

export const LaravelBladeTemplates: Components[] = [
    {
    title: "Laravel Blade Fundamentals",
    definitions: [
        "Core Definition: Laravel Blade Fundamentals are the foundational template-syntax mechanisms used to write Blade view files, display PHP data, and control whether dynamically generated content is HTML-escaped or rendered as raw HTML.",
        "Technical Definition: Blade is Laravel's templating engine. Blade views normally use the .blade.php extension and combine HTML with Blade-specific syntax that Laravel compiles into PHP. Standard Blade echo statements using {{ }} are automatically escaped through PHP's htmlspecialchars function, while {!! !!} is used for unescaped output. :contentReference[oaicite:0]{index=0}",
        "Beginner-Friendly Explanation: Blade is Laravel's way of mixing normal HTML with PHP-powered dynamic data. You write special Blade expressions inside a .blade.php file, and Laravel turns those expressions into the HTML sent to the browser."
    ],
    lists: [
        {
            title: "Blade Syntax",
            definitions: [
                "Core Definition: Blade syntax is the collection of template expressions, directives, delimiters, and conventions used to embed dynamic Laravel/PHP behavior into Blade view files.",
                "Technical Definition: Blade syntax provides a template-oriented layer over PHP. A Blade view can contain normal HTML together with Blade expressions such as {{ $name }}, unescaped expressions such as {!! $html !!}, comments, and directives. Laravel compiles Blade templates into PHP and caches compiled views until the source changes. :contentReference[oaicite:1]{index=1}",
                "Beginner-Friendly Explanation: Blade syntax is simply the special notation you place in an HTML-like file when you want Laravel to insert data or perform template-related work."
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "Basic Blade view file syntax",
                        code: `<!-- resources/views/greeting.blade.php -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Greeting</title>
</head>
<body>

    <!-- Blade expression -->
    <h1>Hello, {{ $name }}</h1>

</body>
</html>`,
                        explanations: [
                            "The file uses the .blade.php extension, identifying it as a Blade view.",
                            "The HTML remains ordinary HTML.",
                            "The {{ $name }} expression tells Blade to output the value of $name.",
                            "The value is escaped by default when using {{ }}. :contentReference[oaicite:2]{index=2}"
                        ]
                    },
                    {
                        description: "Blade expression containing a PHP expression",
                        code: `<!-- resources/views/profile.blade.php -->

<p>Uppercase Name: {{ strtoupper($name) }}</p>
<p>Price: {{ number_format($price, 2) }}</p>`,
                        explanations: [
                            "Blade echo expressions can evaluate PHP expressions.",
                            "strtoupper($name) converts the supplied name to uppercase.",
                            "number_format($price, 2) formats the numeric value with two decimal places.",
                            "The final results are still passed through Blade's escaping behavior when {{ }} is used."
                        ]
                    },
                    {
                        description: "Literal Blade-looking syntax for JavaScript templates",
                        code: `<!-- resources/views/app.blade.php -->

<div>
    Hello, @{{ name }}
</div>`,
                        explanations: [
                            "The @ symbol tells Blade not to process the following {{ name }} expression.",
                            "Blade removes the @ and leaves {{ name }} in the generated HTML.",
                            "This is useful when a JavaScript framework needs to process the curly-brace expression in the browser. :contentReference[oaicite:3]{index=3}"
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete executable example — Passing data from a route to a Blade view",
                    codeExamples: [
                        {
                            description: "Route definition",
                            code: `// routes/web.php

<?php

use Illuminate\Support\Facades\Route;

Route::get('/greeting', function () {
    return view('greeting', [
        'name' => 'Maria'
    ]);
});`,
                            explanations: [
                                "The route responds to GET /greeting.",
                                "The view() helper loads resources/views/greeting.blade.php.",
                                "The second argument supplies the $name variable to the view."
                            ]
                        },
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/greeting.blade.php -->

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Greeting</title>
</head>
<body>

    <h1>Hello, {{ $name }}!</h1>

</body>
</html>`,
                            explanations: [
                                "The template receives the $name variable from the route.",
                                "The Blade echo {{ $name }} is evaluated on the server.",
                                "The resulting HTML contains the value Maria."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `<h1>Hello, Maria!</h1>`,
                        explanations: [
                            "The route passes the string Maria into the view.",
                            "Blade evaluates {{ $name }} and inserts the value into the generated HTML.",
                            "Because {{ }} is an escaped echo, special HTML characters would be encoded."
                        ]
                    }
                }
            ],
            commonCases: [
                "To create Laravel web pages containing dynamic server-side data.",
                "To build reusable HTML views using Laravel data.",
                "To display model properties, computed values, or route-provided variables.",
                "To combine Laravel-generated values with standard HTML markup."
            ]
        },

        {
            title: "Echo Statements",
            definitions: [
                "Core Definition: Blade echo statements are expressions used to insert a value into the rendered HTML response.",
                "Technical Definition: The standard Blade echo form is {{ expression }}. Blade evaluates the expression and escapes the resulting output before sending it to the browser. Blade also supports unescaped echoing with {!! expression !!}. :contentReference[oaicite:5]{index=5}",
                "Beginner-Friendly Explanation: An echo statement means 'take this PHP value and print it here in my HTML page.'"
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "General escaped echo syntax",
                        code: `{{ $variable }}`,
                        explanations: [
                            "{{ and }} delimit a Blade escaped echo statement.",
                            "$variable is the value or expression to be evaluated.",
                            "The resulting value is HTML-escaped before it is output. :contentReference[oaicite:6]{index=6}"
                        ]
                    },
                    {
                        description: "Echoing a PHP expression",
                        code: `{{ strtoupper($name) }}`,
                        explanations: [
                            "The expression inside the Blade echo is evaluated.",
                            "The returned string is then rendered using Blade's escaped-output behavior.",
                            "Laravel documentation explicitly notes that Blade echo statements can echo the results of PHP functions. :contentReference[oaicite:7]{index=7}"
                        ]
                    },
                    {
                        description: "Echoing an object property",
                        code: `{{ $user->name }}`,
                        explanations: [
                            "$user->name accesses the name property on the supplied object.",
                            "The resulting value is echoed into the HTML.",
                            "The output is escaped because the {{ }} syntax is used."
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete executable example — Basic echo",
                    codeExamples: [
                        {
                            description: "Route",
                            code: `// routes/web.php

<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/echo-example', function () {
    return view('echo-example', [
        'name' => 'Alex'
    ]);
});`,
                            explanations: [
                                "The route sends the name value Alex to the Blade view."
                            ]
                        },
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/echo-example.blade.php -->

<h1>Name: {{ $name }}</h1>`,
                            explanations: [
                                "The expression {{ $name }} displays Alex.",
                                "The text is inserted into the HTML at render time."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `<h1>Name: Alex</h1>`,
                        explanations: [
                            "The view receives $name = 'Alex'.",
                            "Blade evaluates the echo statement.",
                            "The browser receives HTML containing Alex."
                        ]
                    }
                },
                {
                    description: "Complete executable example — Echoing a computed value",
                    codeExamples: [
                        {
                            description: "Route",
                            code: `// routes/web.php

<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/price', function () {
    return view('price', [
        'price' => 1250
    ]);
});`,
                            explanations: [
                                "The route passes a numeric price into the view."
                            ]
                        },
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/price.blade.php -->

<p>Total: {{ number_format($price, 2) }}</p>`,
                            explanations: [
                                "number_format($price, 2) produces 1,250.00.",
                                "The result is then emitted as an escaped Blade echo."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `<p>Total: 1,250.00</p>`,
                        explanations: [
                            "The value 1250 is formatted with two decimal places.",
                            "The resulting string 1,250.00 is inserted into the paragraph."
                        ]
                    }
                }
            ],
            commonCases: [
                "To display usernames, titles, labels, prices, dates, and other dynamic text.",
                "To render model properties such as {{ $user->name }}.",
                "To render computed display values such as {{ number_format($price, 2) }}.",
                "To display the result of simple PHP expressions."
            ]
        },

        {
            title: "Escaped Output",
            definitions: [
                "Core Definition: Escaped output converts characters with HTML significance into HTML-safe representations instead of allowing those characters to be interpreted as markup.",
                "Technical Definition: Blade's {{ }} echo statements automatically pass output through PHP's htmlspecialchars behavior to help prevent HTML injection and cross-site scripting (XSS) when displaying dynamic content. :contentReference[oaicite:9]{index=9}",
                "Beginner-Friendly Explanation: Escaping changes characters such as < and > into safe HTML entities so that text supplied by a user is displayed as text instead of being treated as a real HTML element."
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "Escaped output syntax",
                        code: `{{ $message }}`,
                        explanations: [
                            "$message is evaluated.",
                            "Blade escapes HTML-significant characters in the output.",
                            "The browser interprets the result as text rather than as injected markup. :contentReference[oaicite:10]{index=10}"
                        ]
                    },
                    {
                        description: "Demonstrating HTML escaping",
                        code: `<!-- $message contains: <strong>Hello</strong> -->

<p>{{ $message }}</p>`,
                        explanations: [
                            "The variable contains HTML-like content.",
                            "The double-curly-brace syntax escapes the markup.",
                            "The browser therefore displays the tags as text instead of creating a strong element."
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete executable example — Escaping user-provided content",
                    codeExamples: [
                        {
                            description: "Route",
                            code: `// routes/web.php

<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/escaped', function () {
    return view('escaped', [
        'message' => '<strong>Hello</strong>'
    ]);
});`,
                            explanations: [
                                "The message deliberately contains HTML markup to demonstrate escaping behavior."
                            ]
                        },
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/escaped.blade.php -->

<h2>Escaped Message</h2>

<p>{{ $message }}</p>`,
                            explanations: [
                                "The {{ $message }} expression uses escaped output.",
                                "The <strong> tag is treated as text.",
                                "The browser does not interpret the supplied string as an actual strong element."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `Escaped Message

<strong>Hello</strong>`,
                        explanations: [
                            "The literal characters <strong> and </strong> become visible because the HTML markup is escaped.",
                            "The browser therefore displays the tags rather than applying bold formatting."
                        ]
                    }
                },
                {
                    description: "Complete executable example — Typical XSS-resistant display pattern",
                    codeExamples: [
                        {
                            description: "Route",
                            code: `// routes/web.php

<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/comment', function () {
    return view('comment', [
        'comment' => '<script>alert("Unsafe")</script>'
    ]);
});`,
                            explanations: [
                                "The comment contains script markup representing untrusted input.",
                                "The example demonstrates why normal escaped output is preferred for user-generated text."
                            ]
                        },
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/comment.blade.php -->

<h2>User Comment</h2>

<div>
    {{ $comment }}
</div>`,
                            explanations: [
                                "The comment is emitted with escaped Blade syntax.",
                                "The script text is displayed as text rather than executed as markup.",
                                "Laravel specifically warns developers to use escaped double-curly-brace syntax for user-supplied content. :contentReference[oaicite:12]{index=12}"
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `<h2>User Comment</h2>

<div>
    &lt;script&gt;alert(&quot;Unsafe&quot;)&lt;/script&gt;
</div>`,
                        explanations: [
                            "The script tags are represented as encoded HTML entities.",
                            "The browser renders the text instead of treating it as a script element."
                        ]
                    }
                }
            ],
            commonCases: [
                "To display comments submitted by users.",
                "To display profile names entered through forms.",
                "To display database content that should be interpreted as text.",
                "To display strings that may contain <, >, &, or quote characters without allowing them to become HTML markup."
            ]
        },

        {
            title: "Raw Output",
            definitions: [
                "Core Definition: Raw output renders a value without Blade's normal HTML escaping.",
                "Technical Definition: Blade uses {!! expression !!} for unescaped output. Unlike {{ expression }}, the value is emitted without the normal Blade HTML-escaping step. Laravel documentation explicitly warns developers to be very careful when outputting content supplied by users. :contentReference[oaicite:13]{index=13}",
                "Beginner-Friendly Explanation: Raw output tells Blade, 'treat this value as HTML instead of displaying its HTML tags as text.'"
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "General raw-output syntax",
                        code: `{!! $html !!}`,
                        explanations: [
                            "{!! and !!} delimit an unescaped Blade echo.",
                            "$html contains the content to render.",
                            "HTML tags in the value may be interpreted by the browser.",
                            "Laravel warns that unescaped output should not be used carelessly with user-supplied content. :contentReference[oaicite:14]{index=14}"
                        ]
                    },
                    {
                        description: "Rendering trusted HTML",
                        code: `<!-- $content = '<strong>Approved</strong>' -->

<div>{!! $content !!}</div>`,
                        explanations: [
                            "The value contains a strong element.",
                            "Because {!! !!} is used, Blade does not perform the normal escaping applied to {{ }}.",
                            "The browser can therefore interpret the strong element as HTML."
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete executable example — Rendering trusted HTML",
                    codeExamples: [
                        {
                            description: "Route",
                            code: `// routes/web.php

<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/raw', function () {
    return view('raw', [
        'content' => '<strong>Trusted Content</strong>'
    ]);
});`,
                            explanations: [
                                "The route provides a controlled HTML string.",
                                "In this demonstration, the HTML is treated as trusted application-generated content."
                            ]
                        },
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/raw.blade.php -->

<h2>Raw Content</h2>

<div>{!! $content !!}</div>`,
                            explanations: [
                                "The {!! !!} syntax intentionally bypasses normal escaping.",
                                "The strong tag is therefore available to the browser as real HTML.",
                                "The word Trusted Content is rendered in bold."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `<h2>Raw Content</h2>

<div><strong>Trusted Content</strong></div>`,
                        explanations: [
                            "The browser interprets the strong element instead of displaying its tag characters.",
                            "The visible text appears bold because the markup was rendered as HTML."
                        ]
                    }
                },
                {
                    description: "Complete executable example — Why raw output is dangerous with untrusted input",
                    codeExamples: [
                        {
                            description: "Route",
                            code: `// routes/web.php

<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/unsafe-raw', function () {
    return view('unsafe-raw', [
        'content' => '<img src="invalid" onerror="alert(1)">'
    ]);
});`,
                            explanations: [
                                "The example represents attacker-controlled or otherwise untrusted HTML.",
                                "The supplied content includes an event-handler attribute.",
                                "This is intentionally unsafe demonstration code."
                            ]
                        },
                        {
                            description: "Dangerous Blade view",
                            code: `<!-- resources/views/unsafe-raw.blade.php -->

<div>{!! $content !!}</div>`,
                            explanations: [
                                "The content is inserted without the standard Blade HTML escaping.",
                                "The resulting HTML can contain active browser markup.",
                                "This pattern should not be used for arbitrary user content."
                            ]
                        },
                        {
                            description: "Safer Blade view",
                            code: `<!-- resources/views/unsafe-raw.blade.php -->

<div>{{ $content }}</div>`,
                            explanations: [
                                "The safer version uses escaped output.",
                                "The browser receives encoded markup rather than active HTML.",
                                "This is the normal pattern for displaying untrusted text."
                            ]
                        }
                    ],
                    outputExample: {
                        description: 'Safer result',
                        outputCode: `<div>&lt;img src=&quot;invalid&quot; onerror=&quot;alert(1)&quot;&gt;</div>`,
                        explanations: [
                            "The escaped version displays the attempted HTML as text.",
                            "No active img element is constructed from the attacker-controlled string.",
                            "The example illustrates why Laravel recommends escaped output for user-supplied data. :contentReference[oaicite:16]{index=16}"
                        ]
                    }
                }
            ],
            commonCases: [
                "To render trusted CMS-generated HTML that has already been sanitized or otherwise controlled.",
                "To render application-generated markup whose HTML semantics are intentionally required.",
                "To display carefully controlled rich-text output after an appropriate sanitization process.",
                "To render known-safe HTML fragments supplied by trusted application code."
            ]
        },

        {
            title: "Escaped Output vs Raw Output",
            definitions: [
                "Core Definition: The difference is whether Blade HTML-escapes the echoed value before producing the response.",
                "Technical Definition: {{ $value }} uses escaped output and is the normal secure-by-default choice for text, whereas {!! $value !!} produces unescaped output and should only be used for trusted or properly sanitized HTML. :contentReference[oaicite:17]{index=17}",
                "Beginner-Friendly Explanation: Double curly braces mean 'show this safely as text'; curly braces with exclamation marks mean 'render this as HTML.'"
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "Direct comparison",
                        code: `<p>{{ $content }}</p>
<p>{!! $content !!}</p>`,
                        explanations: [
                            "The first line escapes HTML characters.",
                            "The second line does not apply the normal Blade escaping.",
                            "The same source string can therefore produce different browser behavior."
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete comparison example",
                    codeExamples: [
                        {
                            description: "Route",
                            code: `// routes/web.php

<?php

use Illuminate\Support\Facades\Route;

Route::get('/comparison', function () {
    return view('comparison', [
        'content' => '<strong>Hello Laravel</strong>'
    ]);
});`,
                            explanations: [
                                "The same content is passed to the view for both examples."
                            ]
                        },
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/comparison.blade.php -->

<h2>Escaped</h2>
<div>{{ $content }}</div>

<h2>Raw</h2>
<div>{!! $content !!}</div>`,
                            explanations: [
                                "The escaped version displays the HTML tags literally.",
                                "The raw version allows the browser to interpret strong as markup."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `Escaped
<strong>Hello Laravel</strong>

Raw
Hello Laravel`,
                        explanations: [
                            "The escaped section displays the tags as text.",
                            "The raw section interprets the tags and therefore renders Hello Laravel as bold text."
                        ]
                    }
                }
            ],
            commonCases: [
                "Use escaped output for names, comments, labels, titles, and most database text.",
                "Use raw output only for controlled HTML fragments.",
                "Use sanitization before rendering HTML that originates from an external rich-text source."
            ]
        },

        {
            title: "Blade Syntax and JavaScript Curly-Brace Conflicts",
            definitions: [
                "Core Definition: A Blade/JavaScript syntax conflict occurs when both Blade and a client-side templating system use curly-brace notation.",
                "Technical Definition: Blade provides the @ prefix to tell Blade to leave a curly-brace expression untouched, such as @{{ name }}. Blade also supports @verbatim for larger sections of markup containing client-side curly-brace syntax. :contentReference[oaicite:18]{index=18}",
                "Beginner-Friendly Explanation: If JavaScript wants to use {{ name }} but Blade tries to process it first, put @ before the braces or use @verbatim for a larger section."
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "Escaping one JavaScript-style interpolation",
                        code: `<div>
    Hello, @{{ name }}.
</div>`,
                        explanations: [
                            "Blade sees @ before the expression and leaves the inner {{ name }} untouched.",
                            "The @ is removed from the generated output.",
                            "A client-side framework can process the resulting {{ name }} expression. :contentReference[oaicite:19]{index=19}"
                        ]
                    },
                    {
                        description: "Escaping a large JavaScript template section",
                        code: `@verbatim
    <div class="container">
        Hello, {{ name }}.
    </div>
@endverbatim`,
                        explanations: [
                            "@verbatim tells Blade to leave the enclosed template content untouched.",
                            "This is useful when many JavaScript expressions would otherwise need individual @ prefixes. :contentReference[oaicite:20]{index=20}"
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete executable view example",
                    codeExamples: [
                        {
                            description: "Blade template",
                            code: `<!-- resources/views/frontend-template.blade.php -->

<div>
    <p>Blade text: {{ $serverName }}</p>
    <p>JavaScript template text: @{{ clientName }}</p>
</div>`,
                            explanations: [
                                "The first expression is intended for Blade.",
                                "The second expression is intentionally preserved for client-side processing."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `<div>
    <p>Blade text: Laravel Server</p>
    <p>JavaScript template text: {{ clientName }}</p>
</div>`,
                        explanations: [
                            "Blade resolves $serverName.",
                            "Blade removes the @ from @{{ clientName }} and leaves {{ clientName }} intact."
                        ]
                    }
                }
            ],
            commonCases: [
                "To integrate Laravel Blade with JavaScript frameworks using curly-brace interpolation.",
                "To display Alpine.js, Vue-like, or other client-side template expressions without Blade processing them."
            ]
        },

        {
            title: "Blade Comments and Basic Template Syntax Awareness",
            definitions: [
                "Core Definition: Blade comments are template comments that are processed by Blade and omitted from the final HTML response.",
                "Technical Definition: Blade supports {{-- comment --}} syntax for comments that do not appear in the rendered HTML, unlike ordinary HTML comments which remain in the response. :contentReference[oaicite:21]{index=21}",
                "Beginner-Friendly Explanation: A Blade comment lets you leave a note inside your template without sending that note to the browser."
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "Blade comment",
                        code: `{{-- This comment is removed from the rendered HTML --}}`,
                        explanations: [
                            "The comment is understood by Blade.",
                            "The rendered response does not contain the comment text. :contentReference[oaicite:22]{index=22}"
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete view example",
                    codeExamples: [
                        {
                            description: "Blade view",
                            code: `<!-- resources/views/comments.blade.php -->

{{-- Developer note: show the current user name below. --}}

<h1>{{ $name }}</h1>`,
                            explanations: [
                                "The developer note is processed by Blade.",
                                "Only the heading remains relevant to the generated HTML."
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `<h1>Maria</h1>`,
                        explanations: [
                            "The Blade comment is omitted from the response.",
                            "The escaped echo renders the value of $name."
                        ]
                    }
                }
            ],
            commonCases: [
                "To document why a particular Blade expression exists.",
                "To add maintenance notes that should not be emitted into the HTML response."
            ]
        },

        {
            title: "Output Context and Security Awareness",
            definitions: [
                "Core Definition: Output context refers to the location in which dynamic data is inserted, such as HTML text, an HTML attribute, JavaScript, or another browser-parsed context.",
                "Technical Definition: Blade's standard escaped echo is designed for ordinary HTML output, but developers must still consider the syntactic and security context of the data being inserted. Escaping for one context does not automatically make data valid or safe for every other context.",
                "Beginner-Friendly Explanation: Safe output depends not only on the value, but also on where you put it in the page."
            ],
            syntax: {
                codeExamples: [
                    {
                        description: "Normal HTML text output",
                        code: `<p>{{ $message }}</p>`,
                        explanations: [
                            "This is the standard use case for Blade escaped output.",
                            "The value is placed into ordinary HTML text content."
                        ]
                    },
                    {
                        description: "Using Laravel's JavaScript-safe data tooling when needed",
                        code: `<script>
    const data = {{ Illuminate\\Support\\Js::from($payload) }};
</script>`,
                        explanations: [
                            "The general principle is that JavaScript contexts should use APIs specifically designed for JavaScript-safe serialization rather than manually assuming HTML escaping is sufficient.",
                            "Laravel documentation describes Illuminate\\Support\\Js::from for safely preparing data for inclusion in HTML/JavaScript contexts. :contentReference[oaicite:23]{index=23}"
                        ]
                    }
                ]
            },
            examples: [
                {
                    description: "Complete context-aware example",
                    codeExamples: [
                        {
                            description: "Blade template",
                            code: `<!-- resources/views/context.blade.php -->

<h2>{{ $title }}</h2>

<script>
    const userData = {{ Illuminate\\Support\\Js::from($userData) }};
</script>`,
                            explanations: [
                                "The title is displayed as normal HTML text using escaped output.",
                                "Structured data destined for JavaScript uses Laravel's JavaScript-aware utility rather than raw Blade output.",
                                "Laravel documentation recommends appropriate JavaScript data handling rather than manually embedding raw JSON in unsafe ways. :contentReference[oaicite:24]{index=24}"
                            ]
                        }
                    ],
                    outputExample: {
                        outputCode: `The rendered HTML contains an escaped title and a JavaScript expression that safely reconstructs the supplied data.`,
                        explanations: [
                            "The exact generated JavaScript depends on the supplied data.",
                            "The important distinction is that HTML text output and JavaScript data output have different handling requirements."
                        ]
                    }
                }
            ],
            commonCases: [
                "To render ordinary text in HTML.",
                "To initialize frontend JavaScript with server-generated data.",
                "To prevent raw HTML syntax from being incorrectly reused as a data-serialization mechanism."
            ]
        },
        {
            header: "Common Errors",
            examples: [
                {
                    description: "Using raw output when escaped output is required",
                    codeExamples: [
                        {
                            description: "Incorrect",
                            code: `<div>{!! $comment !!}</div>`,
                            explanation: "This bypasses Blade's normal HTML escaping. If $comment contains untrusted HTML or script-capable markup, the application may expose users to XSS."
                        },
                        {
                            description: "Correct",
                            code: `<div>{{ $comment }}</div>`,
                            explanation: "The double-curly-brace syntax uses Blade's escaped output behavior and is the normal choice for untrusted text. :contentReference[oaicite:26]{index=26}"
                        }
                    ]
                },
                {
                    description: "Expecting escaped HTML to render as formatting",
                    codeExamples: [
                        {
                            description: "Incorrect for intentionally trusted HTML",
                            code: `<p>{{ $html }}</p>`,
                            explanation: "This displays HTML tags as text, which is correct for escaped output but not appropriate when the actual HTML structure is intentionally required."
                        },
                        {
                            description: "Correct only for trusted or sanitized HTML",
                            code: `<p>{!! $html !!}</p>`,
                            explanation: "Raw output allows the intended HTML markup to be interpreted. This is appropriate only when the HTML is trusted or has undergone an appropriate sanitization process."
                        }
                    ]
                },
                {
                    description: "Blade processes a JavaScript template expression unexpectedly",
                    codeExamples: [
                        {
                            description: "Incorrect",
                            code: `<div>{{ name }}</div>`,
                            explanation: "Blade may attempt to interpret the expression as a server-side Blade expression instead of leaving it for the client-side template engine."
                        },
                        {
                            description: "Correct",
                            code: `<div>@{{ name }}</div>`,
                            explanation: "The @ prefix instructs Blade to leave the curly-brace expression untouched for the client-side framework. :contentReference[oaicite:27]{index=27}"
                        }
                    ]
                },
                {
                    description: "Wrong assumption that database content is automatically safe",
                    codeExamples: [
                        {
                            description: "Incorrect",
                            code: `<!-- A database field is assumed to be safe -->
<div>{!! $post->body !!}</div>`,
                            explanation: "Database storage does not automatically establish trust. If arbitrary users can alter post->body, raw rendering may create an XSS risk."
                        },
                        {
                            description: "Safer default",
                            code: `<div>{{ $post->body }}</div>`,
                            explanation: "Use escaped output when the database value should be treated as ordinary text. If rich HTML is an explicit product requirement, use a carefully designed sanitization process before raw rendering."
                        }
                    ]
                },
                {
                    description: "Trying to debug the wrong layer",
                    codeExamples: [
                        {
                            description: "Incorrect assumption",
                            code: `{{ $name }}`,
                            explanation: "A developer may conclude that Blade failed simply because the browser displays HTML entities. In escaped output, entity encoding is expected behavior."
                        },
                        {
                            description: "Correct diagnostic approach",
                            code: `{{ $name }}

<!-- Then inspect:
1. The source variable
2. The rendered HTML
3. The browser's DOM
4. Whether escaped or raw output was intended
-->`,
                            explanation: "Debugging should determine whether the source data, Blade syntax, rendered response, or browser interpretation is responsible for the observed result."
                        }
                    ]
                }
            ]
        },
        {
            header: "Quick Reference",
            definitions: [
                "Blade file: resources/views/example.blade.php",
                "Escaped echo: {{ $value }}",
                "Raw echo: {!! $value !!}",
                "Escaped JavaScript-style template expression: @{{ name }}",
                "Large client-side template section: @verbatim ... @endverbatim",
                "Blade comment: {{-- comment --}}",
                "Normal default rule: Prefer {{ }} unless actual trusted/sanitized HTML must be rendered.",
                "Security rule: Treat {!! !!} as an explicit trust boundary and review its data source carefully."
            ]
        },

        {
            header: "Conceptual Comparison Table",
            definitions: [
                "**Blade Syntax**: Template notation that allows Laravel data and template features to coexist with HTML.",
                "**Echo Statements**: Expressions used to insert values into the rendered view.",
                "**Escaped Output**: Uses {{ }} and converts HTML-significant characters to safe output.",
                "**Raw Output**: Uses {!! !!} and bypasses the normal HTML escaping.",
                "**JavaScript Conflict Escaping**: Uses @{{ }} or @verbatim when client-side curly-brace syntax must remain untouched.",
                "**Blade Comments**: Uses {{-- --}} for comments removed from the rendered response."
            ]
        },
        {
            header: "References",
            references: [
                "Laravel 13.x Documentation - https://laravel.com/docs/13.x",
                "Laravel Blade Templates - https://laravel.com/docs/12.x/blade",
                "Laravel Views Documentation - https://laravel.com/docs/12.x/views",
                "Laravel Blade Templates - https://laravel.com/framework/docs/11.x/blade",
                "Laravel Blade Templates - https://laravel.com/framework/docs/9.x/blade",
                "PHP htmlspecialchars Documentation - https://www.php.net/manual/en/function.htmlspecialchars.php",
                "OWASP Cross Site Scripting Prevention Cheat Sheet - https://owasp.org/www-community/attacks/xss/",
                "OWASP Cross Site Scripting Prevention Cheat Sheet - https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"
            ]
        }
    ]
}
]

export const LaravelBladeDirectives: Components[] = [
    {
        title: 'What is Blade Directives?',
        definition: 'Special instructions that control logic inside templates. Directives start with @.'
    }, {
        title: 'Conditional Directives',
        definition: '',
        lists: [
            {
                title: '@if, @else, @elseif',
                definition: 'Executes code based on conditions. Keeps logic simple inside views.',
                examples: [
                    {codeExample: {code: `@if (true)\n    <p>Execute here if the statement is true</p>\n@endif`}},
                    {codeExample: {code: `@if (false)\n    <p>Execute Here if the statement is true</p>
@else\n    <p>Execute Here if the statement is false</p>\n@endif`}},
                    {codeExamples: [
                        {code: `Route::get('/', function() {\n    return view('home', ['records' => 10]);\n});`},
                        {code: `@if ($records === 1)\n    I have one record!
@elseif ($records > 1)\n    I have {{ $records }} records!
@else\n    I don't have any records!
@endif`}], outputExample: {outputImage: example2}}
                ]
            }, {
                title: '@unless',
                definition: 'Executes if the condition is false. This is a reverse if statement.',
                
                example: {
                    codeExample: {code: `@unless(false)\n    <p>You are not an admin.</p>\n@endunless`}
                }
            }, {
                title: '@isset and @empty',
                definition: 'Checks variable existence or emptiness.',
                definitions: [
                    `@isset checks if has a value.`,
                    `@empty checks if the value is empty.`
                ],
                example: {
                    codeExample: {code: `@isset($email)
    <p>{{ $email }}</p>
@endisset\n
@empty($comments)
    <p>No comments available.</p>
@endempty`}
                }
            }, {
                title: 'Switch Statement',
                example: {
                    codeExample: {
                        code: `@switch($status)

    @case('pending')
        Pending
        @break

    @case('approved')
        Approved
        @break

    @default
        Unknown

@endswitch`
                    },
                }
            }
        ]
    }, {
        title: 'Looping Directives',
        definition: 'Repeats content using collections or arrays. Blade loops work the same as PHP loops.',
        lists: [
            {
                title: '@for',
                definition: '',
                example: {
                    codeExample: {code: `@for($i = 1; $i <= 5; $i++)\n    <p>{{ $i }}</p>\n@endfor`}
                }
            }, {
                title: '@foreach',
                definition: '',
                example: {
                    codeExample: {code: `@foreach($students as $student)\n    <p>{{ $student }}</p>\n@endforeach`}
                }
            }, {
                title: '@forelse',
                definition: '',
                example: {
                    codeExample: {code: `@forelse($posts as $post)\n    <p>{{ $post->title }}</p>
@empty\n    <p>No posts found.</p>\n@endforelse`}
                }
            },{
                title: '@while',
                definition: '',
                example: {
                    codeExample: {code: `@while($count > 0)\n    <p>{{ $count-- }}</p>\n@endwhile`}
                }
            },
        ]
    }, {
        title: 'Loop Helper Variables',
        definition: 'Blade provides $loop inside loops. Access loop metadata.',
        example: {
            codeExample: {code: `@foreach($items as $item)\n    {{ $loop->iteration }}: {{ $item }}\n@endforeach`}, 
            explanation: '$loop gives extra info like index, first, and last. Useful for numbering or styling rows.',
        },
        table: {
            th: ["Property", "Description"],
            td: [
              ["$loop->index", "The index of the current loop iteration (starts at 0)."],
              ["$loop->iteration", "The current loop iteration (starts at 1)."],
              ["$loop->remaining", "The iterations remaining in the loop."],
              ["$loop->count", "The total number of items in the array being iterated."],
              ["$loop->first", "Whether this is the first iteration through the loop."],
              ["$loop->last", "Whether this is the last iteration through the loop."],
              ["$loop->even", "Whether this is an even iteration through the loop."],
              ["$loop->odd", "Whether this is an odd iteration through the loop."],
              ["$loop->depth", "The nesting level of the current loop."],
              ["$loop->parent", "When in a nested loop, the parent's loop variable."]
            ]
        }
    }, {
        title: 'PHP as Directives',
        lists: [
            {
                title: '@php',
                definition: 'A Blade directive that allows you to execute blocks of plain PHP code directly within your template files. ',
                examples: [
                    {
                        description: 'Variables',
                        codeExample: {code: `@php\n    $firstname = 'Nikolai';\n@endphp\n\n<h1>Hello, {{ $firstname }}!</h1>`}, 
                        outputExample: {outputImage: example4}
                    }, {
                        description: 'Function',
                        codeExample: {code: `@php\n    function message() {\n        return 'Hello World';\n    }\n@endphp\n\n<p>{{ message() }}</p>`}
                    }
                ]
            }, {
                title: '@class',
                definition: 'This directive accepts an array of classes where the array key is the CSS class name and the value is a boolean condition. ',
                example: {
                    codeExamples: [
                        {
                            code: `<style>
    .padding {padding: 10px;}
    .font-bold {font-weight: bold;}
    .text-yellow {color: yellow;}
    .bg-red {background-color: red}
</style>

@php
    $isActive = false;
    $hasError = true;
@endphp

<p @class([
    'padding',
    'font-bold' => $isActive,
    'text-yellow' => ! $isActive,
    'bg-red' => $hasError,
])>Hello World</p>`
                        },
                        {description: 'Displays like this code', code: `<p class="padding text-yellow bg-red">Hello World</p>`}
                    ]
                }
            }, {
                title: '@style',
                definition: 'This directive works similarly but for inline CSS styles. It accepts an array where the key is the CSS property and the value is the boolean condition.',
                example: {
                    codeExamples: [
                        {code: `@php\n    $isActive = true;\n@endphp\n
<span @style([
    'background-color: red',
    'font-weight: bold' => $isActive,
])></span>`},
                        {description: 'Displays like this code', code: `<span style="background-color: red; font-weight: bold;">Hello World</span>`}
                    ]
                }
            }
        ]
    },
]

export const LaravelSubViews: Components[] = [
    {
        title: '@include',
        definitions: [
            'This directive is used to insert the contents of one Blade view into another. It is the primary tool for creating reusable "partials" like headers, footers, or navigation bars.',
            'Warning: If the file does not exists, it will throws InvaildArgumentException (Error)'
        ],
        examples: [
            {
                codeExamples: [
                    {
                        description: 'layout/style.blade.php',
                        code: `<style>
    p {background-color: yellow;}
    .font-bold {font-weight: bold;}
    .warning {color: red}
</style>`
                    }, {
                        description: 'home.blade.php',
                        code: `@include('layouts.style')\n\n<p class="font-bold warning">Hello World</p>\n<p class="font-bold">Hello World</p>`
                    }
                ],
                outputExample: {outputImage: example5}
            }, {
                codeExamples: [
                    {
                        description: 'layout/style.blade.php',
                        code: `<span class="badge">\n    {{ ucfirst($status) }}\n</span>`, explanation: 'ucfirst() is used to access data.'
                    }, {
                        description: 'home.blade.php',
                        code: `<div>\n    <h1>Main Content</h1>\n    @include('layouts.main', ['status' => 'complete'])\n</div>`
                    }, {
                        description: 'Displays like this code',
                        code: `<div>\n    <h1>Main Content</h1>\n    <span>Complete</span>\n</div>`
                    }
                ],
            }
        ]
    }, {
        title: '@includeIf',
        definition: 'Unlike @include, this directive used if the file does not exist, it will not thrown an error.',
        example: {
            codeExample: {
                code: `@includeIf('layout.style')`,
                explanations: [
                    'This code was supposed to write "layouts.style" but its named "layout.style"',
                    'When refresh it will not thrown an error.'
                ]
            }
        }
    }
]