import { type Components } from "../../../../components/Documentation"

export const JSStorageAPI: Components[] = [
    {
        title: "JS Storage API",
        definitions: [
            "The Web Storage API provides mechanisms by which browsers can store key-value pairs in a much more intuitive fashion than using cookies.",
            "The Storage API encompasses two global objects, `localStorage` and `sessionStorage`, which implement the `Storage` interface. It allows synchronous access to a storage area associated with the current origin, with data stored as strings and subject to a size limit (usually around 5MB per origin).",
            "Think of it like a small notebook attached to your web browser. `localStorage` is a notebook that remembers things even after you close the browser, while `sessionStorage` is a temporary note that is thrown away when you close the tab. You can write notes (key-value pairs) and read them back later using JavaScript."
        ],
        lists: [
            {
                title: "localStorage",
                definitions: [
                    "A read-only property of the `window` object that returns a `Storage` object for the current origin's persistent storage area.",
                    "Per the HTML Standard, `localStorage` provides access to a storage area that is shared across all tabs and windows from the same origin and persists even after the browser is closed and reopened. Data stored in `localStorage` has no expiration time.",
                    "Imagine a durable box in your browser. Whatever you put inside this box stays there even after you turn off your computer and come back later. It's like a permanent storage room for each website, but only that website can access its own box."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General syntax for setItem",
                                    code: `localStorage.setItem(key, value);`,
                                    explanations: [
                                        "`key` is a string representing the name of the item.",
                                        "`value` is converted to a string and stored under that key.",
                                        "If the key already exists, its value is updated."
                                    ]
                                },
                                {
                                    description: "General syntax for getItem",
                                    code: `const value = localStorage.getItem(key);`,
                                    explanations: [
                                        "`key` is the string name of the item to retrieve.",
                                        "Returns the stored string, or `null` if the key does not exist."
                                    ]
                                },
                                {
                                    description: "General syntax for removeItem",
                                    code: `localStorage.removeItem(key);`,
                                    explanations: [
                                        "Removes the key-value pair associated with the given key.",
                                        "If the key does not exist, no action is taken."
                                    ]
                                },
                                {
                                    description: "General syntax for clear",
                                    code: `localStorage.clear();`,
                                    explanations: [
                                        "Removes all key-value pairs from the storage area."
                                    ]
                                },
                                {
                                    description: "General syntax for key(index)",
                                    code: `const keyName = localStorage.key(index);`,
                                    explanations: [
                                        "Returns the name of the key at the given index (0-based).",
                                        "Returns `null` if the index is out of range."
                                    ]
                                },
                                {
                                    description: "Property: length",
                                    code: `const count = localStorage.length;`,
                                    explanations: ["Returns the number of stored items."]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Storing and retrieving a simple string",
                                codeExamples: [
                                    {
                                        description: "JavaScript",
                                        code: `// Store a value\nlocalStorage.setItem('username', 'john_doe');\n\n// Retrieve the value\nconst username = localStorage.getItem('username');\nconsole.log(username);`,
                                        explanations: [
                                            "`setItem` stores the string 'john_doe' under key 'username'.",
                                            "`getItem` retrieves it and assigns to `username`.",
                                            "The console prints the stored value."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `john_doe`,
                                    explanations: [
                                        "The value was successfully stored and retrieved."
                                    ]
                                },
                                explanations: [
                                    "Simple string storage works out of the box."
                                ]
                            },
                            {
                                description: "Storing and retrieving an object using JSON",
                                codeExamples: [
                                    {
                                        description: "JavaScript",
                                        code: `const user = { name: 'Alice', age: 30 };\n// Store as JSON string\nlocalStorage.setItem('user', JSON.stringify(user));\n\n// Retrieve and parse\nconst storedUser = JSON.parse(localStorage.getItem('user'));\nconsole.log(storedUser.name);`,
                                        explanations: [
                                            "`JSON.stringify` converts the object to a string.",
                                            "`setItem` stores that string.",
                                            "`getItem` retrieves the string, then `JSON.parse` converts it back to an object.",
                                            "Accessing `.name` prints 'Alice'."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Alice`,
                                    explanations: [
                                        "The object was correctly serialized and deserialized."
                                    ]
                                },
                                explanations: [
                                    "For complex data types, JSON serialization is essential."
                                ]
                            },
                            {
                                description: "Iterating over all stored items",
                                codeExamples: [
                                    {
                                        description: "JavaScript",
                                        code: `for (let i = 0; i < localStorage.length; i++) {\n  const key = localStorage.key(i);\n  const value = localStorage.getItem(key);\n  console.log(key + ' = ' + value);\n}`,
                                        explanations: [
                                            "Loop from 0 to length-1.",
                                            "`key(i)` gets the key at index i.",
                                            "`getItem` retrieves the corresponding value.",
                                            "Logs each key-value pair."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `username = john_doe\nuser = {"name":"Alice","age":30}`,
                                    explanations: [
                                        "The order of iteration may vary by browser but typically insertion order.",
                                        "Output shows all stored items."
                                    ]
                                },
                                explanations: [
                                    "Useful for debugging or bulk operations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A shopping cart website stores the cart items in `localStorage` so the user can continue shopping after closing and reopening the browser.",
                            "A theme switcher saves the user's preferred color scheme (dark/light) to `localStorage` and applies it on subsequent visits.",
                            "A single-page application caches authentication token in `localStorage` to keep the user logged in across sessions.",
                            "A form autosave feature stores draft input values so users can recover their work after an accidental refresh."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "QuotaExceededError when exceeding storage limit",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `try {\n  for (let i = 0; i < 100000; i++) {\n    localStorage.setItem('key' + i, 'x'.repeat(1000));\n  }\n} catch (e) {\n  console.error(e);\n}`,
                                        explanations: [
                                            "Attempting to store huge amounts of data may exceed the 5MB quota.",
                                            "A `QuotaExceededError` is thrown.",
                                            "The loop is not handling the quota properly, and the error is only logged after the fact."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `try {\n  for (let i = 0; i < 100; i++) {\n    localStorage.setItem('key' + i, 'x'.repeat(1000));\n  }\n} catch (e) {\n  console.error('Storage quota exceeded');\n  // Optionally clear some items or notify user\n}`,
                                        explanations: [
                                            "Limiting the loop or checking remaining space.",
                                            "Handle the exception gracefully."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always be aware of storage limits and handle quota errors."
                                ]
                            },
                            {
                                description: "Storing non-string value without conversion",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `localStorage.setItem('count', 42);\nconst count = localStorage.getItem('count');\nconsole.log(count + 1); // "421" not 43`,
                                        explanations: [
                                            "The number 42 is automatically converted to string '42'.",
                                            "`getItem` returns the string '42'.",
                                            "Adding 1 to a string concatenates, resulting in '421' instead of 43."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `localStorage.setItem('count', '42');\nconst count = parseInt(localStorage.getItem('count'));\nconsole.log(count + 1); // 43`,
                                        explanations: [
                                            "Store as string explicitly.",
                                            "Parse the string back to number before arithmetic."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always remember that storage values are strings; convert as needed."
                                ]
                            },
                            {
                                description: "Accessing localStorage in privacy mode or disabled cookies",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `localStorage.setItem('test', 'value');\n// In some browsers' private mode, this throws SecurityError`,
                                        explanations: [
                                            "In certain privacy settings or if storage is disabled, accessing `localStorage` may throw a `SecurityError`.",
                                            "The code assumes storage is available."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `function isStorageAvailable() {\n  try {\n    localStorage.setItem('__test__', '1');\n    localStorage.removeItem('__test__');\n    return true;\n  } catch (e) {\n    return false;\n  }\n}\nif (isStorageAvailable()) {\n  localStorage.setItem('test', 'value');\n}`,
                                        explanations: [
                                            "Check availability before using storage.",
                                            "Use a try-catch test."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Feature detection is important for robustness."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MDN Web Docs: Window.localStorage - https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
                            "WHATWG HTML Standard: Web Storage - https://html.spec.whatwg.org/multipage/webstorage.html"
                        ]
                    }
                ]
            },
            {
                title: "sessionStorage",
                definitions: [
                    "A read-only property of the `window` object that returns a `Storage` object for the current origin's session-specific storage area.",
                    "Per the HTML Standard, `sessionStorage` provides a storage area that is scoped to the lifetime of the current tab or window. Data is accessible only within the same tab that created it and is cleared when the tab or window is closed. The storage is per-origin and per-tab.",
                    "Imagine a temporary notepad that belongs to a single browser tab. Whatever you write on it disappears when you close that tab, but while the tab is open, you can read and update the notes as you navigate within the same website."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Storing data",
                                    code: `sessionStorage.setItem('key', 'value');`,
                                    explanations: [
                                        "Identical usage to `localStorage.setItem`.",
                                        "Stores string 'value' under key 'key' in the current tab's session storage."
                                    ]
                                },
                                {
                                    description: "Retrieving data",
                                    code: `const value = sessionStorage.getItem('key');`,
                                    explanations: [
                                        "Returns the value or `null` if not present."
                                    ]
                                },
                                {
                                    description: "Removing data",
                                    code: `sessionStorage.removeItem('key');`,
                                    explanations: [
                                        "Removes the specified key."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Basic usage",
                                codeExamples: [
                                    {
                                        description: "JavaScript",
                                        code: `// Save temporary data\nsessionStorage.setItem('tempToken', 'abc123');\n\n// Retrieve after page reload (same tab)\nconsole.log(sessionStorage.getItem('tempToken'));\n\n// Clear when done\nsessionStorage.removeItem('tempToken');`,
                                        explanations: [
                                            "The token is stored in the current tab's session.",
                                            "If the page is reloaded in the same tab, the token persists.",
                                            "After removal, `getItem` would return `null`."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `abc123`,
                                    explanations: [
                                        "Shows that the value is accessible after storage."
                                    ]
                                },
                                explanations: [
                                    "Illustrates the temporary nature within a tab."
                                ]
                            },
                            {
                                description: "Isolation between tabs",
                                codeExamples: [
                                    {
                                        description: "JavaScript (Tab 1)",
                                        code: `sessionStorage.setItem('shared', 'value1');`,
                                        explanations: [
                                            "Stores 'value1' in Tab 1's session storage."
                                        ]
                                    },
                                    {
                                        description: "JavaScript (Tab 2, new tab same origin)",
                                        code: `console.log(sessionStorage.getItem('shared')); // null`,
                                        explanations: [
                                            "Tab 2 has its own session storage, so 'shared' does not exist.",
                                            "Outputs `null`."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `null`,
                                    explanations: [
                                        "Demonstrates that each tab has a separate storage area."
                                    ]
                                },
                                explanations: [
                                    "Useful for scenarios where you need per-tab isolation (e.g., multiple independent forms)."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A multi-step form wizard stores intermediate data in `sessionStorage` so that refreshing the page does not lose the user's progress, but closing the tab discards it.",
                            "A banking website stores a short-lived session token in `sessionStorage` to keep the user authenticated during the tab's lifetime.",
                            "An e-commerce site uses `sessionStorage` to track the current tab's cart without sharing with other tabs.",
                            "A game stores the current level state in `sessionStorage` to allow a quick resume within the same tab."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Expecting `storage` event to fire for sessionStorage changes",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `// In tab 1\nsessionStorage.setItem('test', 'value');\n// In tab 2 (same origin)\nwindow.addEventListener('storage', (e) => {\n  console.log('Storage changed', e.key);\n});\n// The event will NOT fire because sessionStorage is tab-specific.`,
                                        explanations: [
                                            "The `storage` event only fires for changes to `localStorage` (and `sessionStorage` in some older implementations but not across tabs).",
                                            "Tab 2's listener will never be triggered by Tab 1's sessionStorage changes."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `// Use localStorage for cross-tab communication\nlocalStorage.setItem('test', 'value');\n// In other tabs, the 'storage' event will fire.`,
                                        explanations: [
                                            "For cross-tab notifications, use `localStorage`."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand that sessionStorage is per-tab and does not generate storage events for other tabs."
                                ]
                            },
                            {
                                description: "Assuming sessionStorage persists after browser restart",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `sessionStorage.setItem('user', 'alice');\n// User closes browser completely and reopens; sessionStorage is empty.`,
                                        explanations: [
                                            "SessionStorage is cleared when the browser session ends (all tabs closed).",
                                            "Expecting the data to persist leads to missing data."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `// Use localStorage for persistence across sessions\nlocalStorage.setItem('user', 'alice');`,
                                        explanations: [
                                            "Use localStorage if data must survive browser restarts."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Choose the appropriate storage based on persistence requirements."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MDN Web Docs: Window.sessionStorage - https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage",
                            "WHATWG HTML Standard: Web Storage - https://html.spec.whatwg.org/multipage/webstorage.html"
                        ]
                    }
                ]
            },
            {
                title: "Storage Event",
                definitions: [
                    "The `storage` event is fired on `window` when a storage area (`localStorage` or `sessionStorage`) is modified from another document of the same origin.",
                    "According to the HTML Standard, the `storage` event is fired at the `Window` object when a storage area changes. The event is fired on every `Window` object that can access the storage except the one that caused the change. For `sessionStorage`, the event is only fired for changes made in the same top-level browsing context (i.e., the same tab), which is rarely useful; for `localStorage`, it fires across all tabs/windows of the same origin.",
                    "Imagine you have two browser tabs open to the same website. If you save a note in one tab using `localStorage`, the other tab can be automatically notified that something changed, allowing it to update its display without needing to refresh."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Listening for storage events",
                                    code: `window.addEventListener('storage', (event) => {\n  console.log('Storage changed');\n  console.log('Key:', event.key);\n  console.log('Old value:', event.oldValue);\n  console.log('New value:', event.newValue);\n  console.log('URL:', event.url);\n  console.log('Storage area:', event.storageArea);\n});`,
                                    explanations: [
                                        "Attach an event listener to the `window` object.",
                                        "The callback receives the `StorageEvent` object with details about the change.",
                                        "This listener will be invoked in other tabs/windows when `localStorage` changes."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Cross-tab synchronization with localStorage",
                                codeExamples: [
                                    {
                                        description: "Tab 1",
                                        code: `// When user clicks a button, store updated preference\nbutton.addEventListener('click', () => {\n  localStorage.setItem('theme', 'dark');\n});`,
                                        explanations: [
                                            "Tab 1 updates the 'theme' key in localStorage."
                                        ]
                                    },
                                    {
                                        description: "Tab 2 (listener)",
                                        code: `window.addEventListener('storage', (event) => {\n  if (event.key === 'theme') {\n    document.body.className = event.newValue;\n  }\n});`,
                                        explanations: [
                                            "Tab 2 listens for storage changes.",
                                            "When 'theme' changes, it applies the new theme to the body."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `// In Tab 2, the body class changes to 'dark' without reloading.`,
                                    explanations: [
                                        "The storage event allowed Tab 2 to react immediately."
                                    ]
                                },
                                explanations: [
                                    "This pattern is useful for keeping UI in sync across tabs."
                                ]
                            },
                            {
                                description: "Handling clear()",
                                codeExamples: [
                                    {
                                        description: "Tab 1",
                                        code: `localStorage.clear();`,
                                        explanations: ["Clears all localStorage data."]
                                    },
                                    {
                                        description: "Tab 2",
                                        code: `window.addEventListener('storage', (event) => {\n  if (event.key === null) {\n    console.log('All storage cleared');\n    // Reset UI\n  }\n});`,
                                        explanations: [
                                            "When `clear()` is called, the event fires with key `null`.",
                                            "Tab 2 detects this and resets its state."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `All storage cleared`,
                                    explanations: ["Tab 2 logs the message."]
                                },
                                explanations: [
                                    "Checking for `key === null` identifies a full clear."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A user logs out in one tab; other tabs receive a storage event and redirect to the login page.",
                            "A settings page changes the site theme, and all open tabs update their theme instantly.",
                            "A collaborative editor uses localStorage changes as a simple signaling mechanism between tabs.",
                            "An e-commerce site updates the cart count in all tabs when an item is added in one tab."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Expecting the event in the same tab",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `localStorage.setItem('key', 'value');\nwindow.addEventListener('storage', (e) => console.log('Changed'));\n// The listener will not fire for the setItem above because it's in the same document.`,
                                        explanations: [
                                            "The storage event only fires in other documents.",
                                            "The local change does not trigger the listener."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `// If you need to notify the same tab, use a custom event or call a function directly.\nfunction updateLocalAndNotify(key, value) {\n  localStorage.setItem(key, value);\n  // Notify same tab logic\n  handleStorageChange({key, oldValue: null, newValue: value});\n}`,
                                        explanations: [
                                            "Manually call the handler after the change."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand the event's scope."
                                ]
                            },
                            {
                                description: "Relying on storage event for sessionStorage across tabs",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `// Tab 1\nsessionStorage.setItem('key', 'value');\n// Tab 2 listens for storage event expecting to catch it; will not fire.`,
                                        explanations: [
                                            "sessionStorage is per-tab, so changes in one tab do not affect another tab's sessionStorage.",
                                            "No storage event is fired across tabs for sessionStorage."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `// For cross-tab communication, use localStorage instead.`,
                                        explanations: [
                                            "Use localStorage for cross-tab signaling."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use the right storage mechanism."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MDN Web Docs: StorageEvent - https://developer.mozilla.org/en-US/docs/Web/API/StorageEvent",
                            "WHATWG HTML Standard: Storage event - https://html.spec.whatwg.org/multipage/webstorage.html#the-storage-event"
                        ]
                    }
                ]
            }
        ]
    }
]