import { type Components } from "../../../../components/Documentation";

export const jQueryUtilities: Components[] = [
    {
        title: "Topic Overview: jQuery Utilities and Miscellaneous",
        definitions: [
            `Core Definition: A set of static helper methods in the jQuery library that operate on arrays, objects, and JavaScript values, providing iteration, merging, filtering, mapping, searching, and type-checking functionality.`,
            `Technical Definition: Functions defined on the jQuery object (usually accessed as $.method) that implement cross‑browser equivalents of ES5/ES6 array methods, deep/shallow object merging, strict equality searching, and robust type introspection using Object.prototype.toString.`,
            `Beginner‑Friendly Explanation: Useful shortcuts that come with jQuery. They help you loop over lists, combine settings, filter or transform arrays, find the position of an item, and check what kind of value a variable holds – all with less code and fewer browser worries.`
        ],
        lists: [
            {
        title: "$.each()",
        definitions: [
            `Core Definition: A generic iterator that executes a callback function for each element of an array or each property of an object.`,
            `Technical Definition: jQuery.each(collection, callback) invokes callback(index, value) for array‑like collections or callback(key, value) for plain objects. The callback's this keyword refers to the current value. Returning false from the callback stops iteration.`,
            `Beginner‑Friendly Explanation: A way to loop over every item in a list or every key‑value pair in an object. You give it a function to run for each item, and you can stop early by returning false.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Iterate over an array',
                            code: `$.each([10, 20, 30], function(index, value) {\n  console.log(index, value);\n});`,
                            explanations: [
                                `The first argument is the array to iterate.`,
                                `The callback receives index and value for each element.`,
                                `Inside the callback, this also refers to the current value.`
                            ]
                        },
                        {
                            description: 'Iterate over an object',
                            code: `$.each({a: 1, b: 2}, function(key, value) {\n  console.log(key, value);\n});`,
                            explanations: [
                                `For objects, the first callback parameter is the property name (key).`,
                                `The second parameter is the property value.`,
                                `Iteration order follows the object's own property enumeration order.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Sum numbers in an array and stop early when sum exceeds a threshold',
                        codeExample: {
                            code: `var total = 0;\n$.each([5, 10, 20, 50], function(i, val) {\n  total += val;\n  if (total > 30) {\n    console.log('Stopped at index ' + i);\n    return false; // break the loop\n  }\n});\nconsole.log('Total = ' + total);`,
                            explanations: [
                                `The callback adds each value to total.`,
                                `When total becomes 35 (after adding 20), the condition total > 30 is true.`,
                                `The callback returns false, so iteration stops immediately.`,
                                `The value 50 is never processed.`
                            ]
                        },
                        outputExample: {
                            outputCode: `Stopped at index 2\nTotal = 35`,
                            explanations: [
                                `Index 2 corresponds to the value 20.`,
                                `The final total is 5 + 10 + 20 = 35.`
                            ]
                        }
                    },
                    {
                        description: 'Print all key‑value pairs of an object',
                        codeExample: {
                            code: `var config = {url: 'api.example.com', timeout: 5000, retries: 3};\n$.each(config, function(key, value) {\n  console.log(key + ': ' + value);\n});`,
                            explanations: [
                                `$.each iterates over the object's enumerable properties.`,
                                `The callback logs each key and its corresponding value.`,
                                `No new object or array is created.`
                            ]
                        },
                        outputExample: {
                            outputCode: `url: api.example.com\ntimeout: 5000\nretries: 3`,
                            explanations: [
                                `The output shows all three properties in enumeration order.`,
                                `The original config object remains unchanged.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Iterating over a jQuery selection to attach event handlers or modify CSS.`,
                    `Looping through a configuration object to build a query string or form fields.`,
                    `Stopping iteration as soon as a matching item is found in a large list.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Using break or continue inside $.each callback',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `$.each([1, 2, 3], function(i, v) {\n  if (v === 2) break; // SyntaxError\n  console.log(v);\n});`,
                                explanation: `break and continue are only allowed inside native loops, not inside callbacks.`
                            },
                            {
                                description: 'Correct',
                                code: `$.each([1, 2, 3], function(i, v) {\n  if (v === 2) return false; // stops iteration\n  console.log(v);\n});`,
                                explanation: `Returning false from the callback stops the $.each loop, mimicking break.`
                            }
                        ]
                    },
                    {
                        description: 'Expecting $.each to return a transformed array',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var doubled = $.each([1, 2, 3], function(i, v) {\n  return v * 2;\n});\n// doubled is [1,2,3], not [2,4,6]`,
                                explanation: `$.each always returns the original collection; it ignores callback return values except false.`
                            },
                            {
                                description: 'Correct',
                                code: `var doubled = $.map([1, 2, 3], function(v) {\n  return v * 2;\n});\n// doubled is [2,4,6]`,
                                explanation: `Use $.map() when you need a new array with transformed values.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.each() – https://api.jquery.com/jquery.each/`,
                    `jQuery Upgrade Guide – https://jquery.com/upgrade-guide/3.0/`
                ]
            }
        ]
    },
    {
        title: "$.extend()",
        definitions: [
            `Core Definition: A utility that merges the contents of two or more objects into the first target object.`,
            `Technical Definition: jQuery.extend([deep], target, object1, ..., objectN) copies properties from source objects to target. If deep is true, a recursive merge is performed. The function returns the modified target object.`,
            `Beginner‑Friendly Explanation: A way to combine several objects into one. You usually start with an empty object to avoid changing the original objects. You can also do a deep copy so nested objects are not shared.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Shallow merge into empty object',
                            code: `var defaults = {color: 'blue', size: 'M'};\nvar options = {size: 'L', weight: 100};\nvar settings = $.extend({}, defaults, options);\nconsole.log(settings);`,
                            explanations: [
                                `An empty object {} is the target.`,
                                `Properties from defaults are copied first.`,
                                `Properties from options overwrite same‑name properties and add new ones.`,
                                `The result is {color: 'blue', size: 'L', weight: 100}.`
                            ]
                        },
                        {
                            description: 'Deep merge',
                            code: `var obj1 = {a: {b: 1, c: 2}};\nvar obj2 = {a: {c: 3, d: 4}};\nvar merged = $.extend(true, {}, obj1, obj2);\nconsole.log(merged.a);`,
                            explanations: [
                                `The first argument true enables deep merging.`,
                                `Nested object properties are merged recursively instead of being replaced.`,
                                `The result's a property becomes {b:1, c:3, d:4}.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Create settings object with defaults and user overrides',
                        codeExample: {
                            code: `var defaults = {timeout: 1000, retries: 2, headers: {'Content-Type': 'application/json'}};\nvar userOptions = {retries: 5, url: 'api.example.com'};\nvar config = $.extend({}, defaults, userOptions);\nconsole.log(config);`,
                            explanations: [
                                `An empty target object prevents mutation of defaults.`,
                                `The retries property is overwritten from 2 to 5.`,
                                `The headers object is copied by reference (shallow merge).`,
                                `The url property is added from userOptions.`
                            ]
                        },
                        outputExample: {
                            outputCode: `{timeout: 1000, retries: 5, headers: {'Content-Type': 'application/json'}, url: 'api.example.com'}`,
                            explanations: [
                                `timeout remains from defaults.`,
                                `retries is overridden.`,
                                `headers is shared with defaults.headers because the merge is shallow.`
                            ]
                        }
                    },
                    {
                        description: 'Deep clone an object with nested data',
                        codeExample: {
                            code: `var original = {user: {name: 'Alice', age: 25}, scores: [90, 85]};\nvar clone = $.extend(true, {}, original);\nclone.user.age = 26;\nclone.scores.push(95);\nconsole.log(original.user.age, original.scores.length);\nconsole.log(clone.user.age, clone.scores.length);`,
                            explanations: [
                                `true enables deep copy.`,
                                `Changing clone.user.age does not affect original.user.age.`,
                                `Pushing to clone.scores does not modify original.scores.`,
                                `The output shows original remains 25 and length 2, while clone becomes 26 and length 3.`
                            ]
                        },
                        outputExample: {
                            outputCode: `25 2\n26 3`,
                            explanations: [
                                `Original object is unchanged due to deep cloning.`,
                                `Clone is fully independent.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Merging plugin default options with user‑provided configuration.`,
                    `Cloning complex state objects for undo/redo functionality.`,
                    `Combining multiple configuration objects from different modules.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Forgetting to provide an empty target object',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var defaults = {color: 'red'};\nvar options = {size: 'big'};\n$.extend(defaults, options);\n// defaults is now {color:'red', size:'big'} - mutated!`,
                                explanation: `The first object defaults is mutated, which may cause side effects elsewhere.`
                            },
                            {
                                description: 'Correct',
                                code: `var defaults = {color: 'red'};\nvar options = {size: 'big'};\nvar merged = $.extend({}, defaults, options);\n// defaults remains {color:'red'}, merged is {color:'red', size:'big'}`,
                                explanation: `Passing {} as the target preserves the original objects.`
                            }
                        ]
                    },
                    {
                        description: 'Assuming deep merge handles arrays by concatenation',
                        codeExamples: [
                            {
                                description: 'Incorrect expectation',
                                code: `var a = {list: [1,2]};\nvar b = {list: [3,4]};\nvar merged = $.extend(true, {}, a, b);\n// merged.list is [3,4], not [1,2,3,4]`,
                                explanation: `jQuery deep merge treats arrays as objects and overwrites indices, not concatenates.`
                            },
                            {
                                description: 'Correct approach for array concatenation',
                                code: `var a = {list: [1,2]};\nvar b = {list: [3,4]};\nvar merged = $.extend(true, {}, a, b);\nmerged.list = a.list.concat(b.list);\n// merged.list is [1,2,3,4]`,
                                explanation: `Use Array.prototype.concat if concatenation is required.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.extend() – https://api.jquery.com/jquery.extend/`,
                    `jQuery.merge() – https://api.jquery.com/jquery.merge/`,
                    `MDN Object.assign – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/assign`
                ]
            }
        ]
    },
    {
        title: "$.grep()",
        definitions: [
            `Core Definition: A function that filters an array based on a predicate callback and returns a new array with elements that pass the test.`,
            `Technical Definition: jQuery.grep(array, function(value, index), invert) iterates over the array, calling the callback for each element. If invert is false or omitted, elements for which the callback returns true are kept; if invert is true, elements for which the callback returns false are kept. The original array is not modified.`,
            `Beginner‑Friendly Explanation: A helper that goes through an array, keeps only the items you say are good, and gives you a fresh array with those items. You can also tell it to keep the bad ones instead.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Filter array with predicate',
                            code: `var numbers = [1, 2, 3, 4, 5];\nvar evens = $.grep(numbers, function(value) {\n  return value % 2 === 0;\n});\nconsole.log(evens);`,
                            explanations: [
                                `The callback returns true for even numbers.`,
                                `Only even numbers are included in the new array.`,
                                `numbers remains unchanged.`
                            ]
                        },
                        {
                            description: 'Use invert to keep failing elements',
                            code: `var words = ['apple', 'banana', 'cherry'];\nvar notStartingWithB = $.grep(words, function(word) {\n  return word.charAt(0) === 'b';\n}, true);\nconsole.log(notStartingWithB);`,
                            explanations: [
                                `The predicate returns true for words starting with 'b'.`,
                                `The third argument true inverts the filter, keeping words where predicate returns false.`,
                                `Result: ['apple', 'cherry'].`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Filter objects from an array by property value',
                        codeExample: {
                            code: `var users = [\n  {name: 'Alice', active: true},\n  {name: 'Bob', active: false},\n  {name: 'Carol', active: true}\n];\nvar activeUsers = $.grep(users, function(user) {\n  return user.active;\n});\nconsole.log(activeUsers);`,
                            explanations: [
                                `The callback returns the active property for each user object.`,
                                `Only users with active: true are kept.`,
                                `The result is a new array containing Alice and Carol objects.`,
                                `The original users array is not changed.`
                            ]
                        },
                        outputExample: {
                            outputCode: `[{name:'Alice', active:true}, {name:'Carol', active:true}]`,
                            explanations: [
                                `Bob is excluded because active is false.`,
                                `The new array contains references to the original objects.`
                            ]
                        }
                    },
                    {
                        description: 'Invert filter to find items not in a category',
                        codeExample: {
                            code: `var items = ['book', 'pen', 'laptop', 'desk'];\nvar nonElectronics = $.grep(items, function(item) {\n  return item === 'laptop';\n}, true);\nconsole.log(nonElectronics);`,
                            explanations: [
                                `The predicate returns true only for 'laptop'.`,
                                `invert: true keeps items where the predicate returns false.`,
                                `Result: ['book', 'pen', 'desk'].`
                            ]
                        },
                        outputExample: {
                            outputCode: `['book', 'pen', 'desk']`,
                            explanations: [
                                `Only 'laptop' is excluded.`,
                                `The original array is unchanged.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Filtering a list of DOM elements based on data attributes.`,
                    `Selecting only checked checkboxes from a group.`,
                    `Creating a subset of objects that meet a complex condition.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Expecting the original array to be filtered in place',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var nums = [1, 2, 3];\n$.grep(nums, function(v) { return v > 1; });\nconsole.log(nums); // still [1,2,3]`,
                                explanation: `$.grep returns a new array; it does not modify the input.`
                            },
                            {
                                description: 'Correct',
                                code: `var nums = [1, 2, 3];\nvar filtered = $.grep(nums, function(v) { return v > 1; });\nconsole.log(filtered); // [2,3]`,
                                explanation: `Assign the result to a new variable.`
                            }
                        ]
                    },
                    {
                        description: 'Misunderstanding the invert parameter',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var arr = [1, 2, 3, 4];\nvar result = $.grep(arr, function(v) { return v % 2 === 0; }, true);\n// Expected odds? Actually result is [1,3] because invert keeps false returns.`,
                                explanation: `With invert true, you keep elements where predicate returns false.`
                            },
                            {
                                description: 'Correct usage for odds without invert',
                                code: `var result = $.grep(arr, function(v) { return v % 2 !== 0; });\n// result [1,3]`,
                                explanation: `Simply negate the predicate condition.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.grep() – https://api.jquery.com/jquery.grep/`,
                    `MDN Array.prototype.filter – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter`
                ]
            }
        ]
    },
    {
        title: "$.map()",
        definitions: [
            `Core Definition: A utility that applies a callback to each element of an array or object and returns a new flattened array of the results.`,
            `Technical Definition: jQuery.map(array, callback(value, index)) or jQuery.map(object, callback(value, key)) transforms each element/property using the callback. If the callback returns an array, its elements are concatenated into the result (one‑level flattening). If it returns null or undefined, that result is omitted. The original collection is not modified.`,
            `Beginner‑Friendly Explanation: A way to change every item in a list into something else and get a brand new list. If your function returns a small list for each item, those small lists are automatically combined into one big list.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Map array values to doubled values',
                            code: `var arr = [1, 2, 3];\nvar doubled = $.map(arr, function(value) {\n  return value * 2;\n});\nconsole.log(doubled);`,
                            explanations: [
                                `The callback multiplies each value by 2.`,
                                `The returned numbers are collected into a new array.`,
                                `Result: [2,4,6].`
                            ]
                        },
                        {
                            description: 'Flatten an array of arrays',
                            code: `var nested = [[1, 2], [3, 4], [5]];\nvar flat = $.map(nested, function(inner) {\n  return inner;\n});\nconsole.log(flat);`,
                            explanations: [
                                `The callback returns each inner array as is.`,
                                `jQuery.map detects array return values and concatenates them.`,
                                `Result: [1,2,3,4,5].`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Map object values to an array of lengths',
                        codeExample: {
                            code: `var fruits = {apple: 'red', banana: 'yellow', cherry: 'red'};\nvar lengths = $.map(fruits, function(value, key) {\n  return key.length;\n});\nconsole.log(lengths);`,
                            explanations: [
                                `The callback receives value and key for each property.`,
                                `It returns the length of the key string.`,
                                `The results are collected in an array: [5, 6, 6].`
                            ]
                        },
                        outputExample: {
                            outputCode: `[5, 6, 6]`,
                            explanations: [
                                `'apple' length = 5, 'banana' length = 6, 'cherry' length = 6.`,
                                `The output order follows object enumeration.`
                            ]
                        }
                    },
                    {
                        description: 'Flatten and filter null values from mapping',
                        codeExample: {
                            code: `var data = [1, 2, 3, 4];\nvar result = $.map(data, function(v) {\n  if (v % 2 === 0) return v * 10;\n  return null; // skip odd numbers\n});\nconsole.log(result);`,
                            explanations: [
                                `Even numbers are multiplied by 10.`,
                                `Odd numbers return null, which is omitted.`,
                                `Result: [20, 40].`
                            ]
                        },
                        outputExample: {
                            outputCode: `[20, 40]`,
                            explanations: [
                                `2 maps to 20, 4 maps to 40.`,
                                `1 and 3 are skipped because they returned null.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Extracting an array of IDs from an array of objects.`,
                    `Flattening a list of arrays returned by an API into a single list.`,
                    `Mapping form field names to their values for submission.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Expecting deep flattening of multi‑level arrays',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var nested = [[1, [2, 3]], [4]];\nvar flat = $.map(nested, function(inner) { return inner; });\n// flat is [1, [2,3], 4], not [1,2,3,4]`,
                                explanation: `$.map flattens only one level.`
                            },
                            {
                                description: 'Correct for one‑level flattening',
                                code: `var nested = [[1, 2], [3, 4]];\nvar flat = $.map(nested, function(inner) { return inner; });\n// flat is [1,2,3,4]`,
                                explanation: `One level of nesting is correctly flattened.`
                            }
                        ]
                    },
                    {
                        description: 'Using $.each instead of $.map for transformation',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var arr = [1, 2, 3];\nvar result = [];\n$.each(arr, function(i, v) {\n  result.push(v * 2);\n});`,
                                explanation: `This works but is more verbose than $.map.`
                            },
                            {
                                description: 'Correct',
                                code: `var result = $.map(arr, function(v) {\n  return v * 2;\n});`,
                                explanation: `$.map handles the collection of results automatically.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.map() – https://api.jquery.com/jquery.map/`,
                    `MDN Array.prototype.map – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map`
                ]
            }
        ]
    },
    {
        title: "$.inArray()",
        definitions: [
            `Core Definition: A utility that searches for a specified value within an array and returns its index, or -1 if not found.`,
            `Technical Definition: jQuery.inArray(value, array, fromIndex) delegates to Array.prototype.indexOf after checking for a null array. It uses strict equality (===) for comparison. The optional fromIndex parameter specifies the position to start searching.`,
            `Beginner‑Friendly Explanation: A way to find where an item is in a list. If the item exists, you get its position (starting at 0). If not, you get -1. It's case‑sensitive and exact match only.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Find index of a string',
                            code: `var fruits = ['apple', 'banana', 'cherry'];\nvar index = $.inArray('banana', fruits);\nconsole.log(index);`,
                            explanations: [
                                `Searches for 'banana' in the fruits array.`,
                                `Returns 1 because 'banana' is at index 1.`,
                                `If not found, returns -1.`
                            ]
                        },
                        {
                            description: 'Check existence using comparison with -1',
                            code: `var list = [10, 20, 30];\nif ($.inArray(20, list) !== -1) {\n  console.log('Found');\n} else {\n  console.log('Not found');\n}`,
                            explanations: [
                                `$.inArray returns 1 for 20.`,
                                `1 !== -1 is true, so 'Found' is printed.`,
                                `This is the common pattern for existence check.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Find index of a number, demonstrating strict equality',
                        codeExample: {
                            code: `var arr = [1, '1', true];\nconsole.log($.inArray(1, arr));\nconsole.log($.inArray('1', arr));\nconsole.log($.inArray(true, arr));`,
                            explanations: [
                                `Searching for number 1 returns 0.`,
                                `Searching for string '1' returns 1.`,
                                `Searching for boolean true returns 2.`,
                                `Strict equality prevents type coercion.`
                            ]
                        },
                        outputExample: {
                            outputCode: `0\n1\n2`,
                            explanations: [
                                `Each value has a unique index because types are distinct.`,
                                `If loose equality were used, all three would be considered equal.`
                            ]
                        }
                    },
                    {
                        description: 'Remove an item from an array using $.inArray',
                        codeExample: {
                            code: `var items = ['a', 'b', 'c', 'd'];\nvar idx = $.inArray('c', items);\nif (idx !== -1) {\n  items.splice(idx, 1);\n}\nconsole.log(items);`,
                            explanations: [
                                `Find the index of 'c' (2).`,
                                `If found, splice removes one element at that index.`,
                                `The array is modified in place.`,
                                `Result: ['a', 'b', 'd'].`
                            ]
                        },
                        outputExample: {
                            outputCode: `['a', 'b', 'd']`,
                            explanations: [
                                `'c' is removed from the original array.`,
                                `The splice method changes the original array.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Checking if a selected value is within a list of allowed options.`,
                    `Removing a specific item from an array of tags or IDs.`,
                    `Finding the position of an element before insertion or reordering.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Expecting loose equality (type coercion)',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var arr = [1, 2, 3];\nvar idx = $.inArray('1', arr);\n// idx is -1, not 0`,
                                explanation: `$.inArray uses strict equality, so '1' (string) does not match 1 (number).`
                            },
                            {
                                description: 'Correct',
                                code: `var idx = $.inArray(1, arr);\n// idx is 0`,
                                explanation: `Use the same data type as the array elements.`
                            }
                        ]
                    },
                    {
                        description: 'Using $.inArray on an array‑like object',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var nodes = document.querySelectorAll('div');\nvar idx = $.inArray(someDiv, nodes);\n// Returns -1 because nodes is not a true array (though it may work in some browsers).`,
                                explanation: `$.inArray expects an array; array‑like objects may not support indexOf.`
                            },
                            {
                                description: 'Correct',
                                code: `var nodesArray = Array.prototype.slice.call(document.querySelectorAll('div'));\nvar idx = $.inArray(someDiv, nodesArray);`,
                                explanation: `Convert the array‑like object to a real array first.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.inArray() – https://api.jquery.com/jquery.inarray/`,
                    `MDN Array.prototype.indexOf – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf`
                ]
            }
        ]
    },
    {
        title: "$.isArray()",
        definitions: [
            `Core Definition: A utility that determines whether a given value is an array.`,
            `Technical Definition: jQuery.isArray(obj) returns true if obj is an array, false otherwise. It uses Array.isArray when available, falling back to Object.prototype.toString for cross‑realm arrays.`,
            `Beginner‑Friendly Explanation: A quick way to ask “is this thing a list?” It answers true or false.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Check if a value is an array',
                            code: `console.log($.isArray([1, 2, 3]));\nconsole.log($.isArray({length: 3}));\nconsole.log($.isArray('string'));`,
                            explanations: [
                                `Array literal returns true.`,
                                `Object with length property returns false.`,
                                `String returns false.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Validate function argument as array',
                        codeExample: {
                            code: `function processData(data) {\n  if (!$.isArray(data)) {\n    data = [];\n  }\n  return data.length;\n}\nconsole.log(processData([1,2]));\nconsole.log(processData('not array'));`,
                            explanations: [
                                `If data is not an array, it is replaced with an empty array.`,
                                `processData([1,2]) returns 2.`,
                                `processData('not array') returns 0.`
                            ]
                        },
                        outputExample: {
                            outputCode: `2\n0`,
                            explanations: [
                                `First call uses the original array length.`,
                                `Second call falls back to empty array.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Checking if an API response is an array before iterating.`,
                    `Distinguishing arrays from objects in deep merge functions.`,
                    `Validating user input that may be a single value or a list.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Expecting $.isArray to return true for array‑like objects',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `var args = arguments; // inside function\nif ($.isArray(args)) { ... } // false`,
                                explanation: `arguments is array‑like, not a real array.`
                            },
                            {
                                description: 'Correct',
                                code: `var argsArray = Array.prototype.slice.call(arguments);\nif ($.isArray(argsArray)) { ... } // true`,
                                explanation: `Convert to array first.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.isArray() – https://api.jquery.com/jquery.isarray/`,
                    `MDN Array.isArray – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray`
                ]
            }
        ]
    },
    {
        title: "$.isFunction()",
        definitions: [
            `Core Definition: A utility that determines whether a given value is a function.`,
            `Technical Definition: jQuery.isFunction(obj) returns true if obj is a function. Deprecated as of jQuery 3.3; recommended replacement is typeof obj === "function".`,
            `Beginner‑Friendly Explanation: A way to check if a variable contains a function (something you can call). It used to be handy, but now you should use typeof instead.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Check if a variable is a function (deprecated)',
                            code: `function myFunc() {}\nconsole.log($.isFunction(myFunc));\nconsole.log($.isFunction('not function'));`,
                            explanations: [
                                `myFunc is a function, so true.`,
                                `A string is not a function, so false.`
                            ]
                        },
                        {
                            description: 'Recommended replacement using typeof',
                            code: `console.log(typeof myFunc === 'function');`,
                            explanations: [
                                `typeof returns 'function' for callable values.`,
                                `This check is simple, fast, and not deprecated.`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Safe callback invocation with typeof',
                        codeExample: {
                            code: `function run(callback) {\n  if (typeof callback === 'function') {\n    callback();\n  } else {\n    console.log('Not a function');\n  }\n}\nrun(function() { console.log('Called'); });\nrun('test');`,
                            explanations: [
                                `The first call passes a function, so 'Called' is printed.`,
                                `The second call passes a string, so 'Not a function' is printed.`,
                                `This avoids TypeError from calling a non‑function.`
                            ]
                        },
                        outputExample: {
                            outputCode: `Called\nNot a function`,
                            explanations: [
                                `The function is executed only when the type check passes.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Checking if an event handler was provided before binding.`,
                    `Validating plugin callback options.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Using $.isFunction in new jQuery 3.3+ code',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `if ($.isFunction(fn)) { ... }`,
                                explanation: `This still works but is deprecated and may be removed in future major versions.`
                            },
                            {
                                description: 'Correct',
                                code: `if (typeof fn === 'function') { ... }`,
                                explanation: `Use the native typeof operator.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.isFunction() – https://api.jquery.com/jquery.isfunction/`,
                    `jQuery 3.3 Upgrade Guide – https://jquery.com/upgrade-guide/3.3/#deprecated`
                ]
            }
        ]
    },
    {
        title: "$.type()",
        definitions: [
            `Core Definition: A utility that returns a string representing the internal JavaScript class of a value.`,
            `Technical Definition: jQuery.type(obj) uses Object.prototype.toString.call(obj) for objects and functions, and typeof for primitives. It returns lowercase strings such as "array", "object", "function", "date", "regexp", "number", "string", "boolean", "null", "undefined", "error", "symbol", etc.`,
            `Beginner‑Friendly Explanation: A way to ask “what kind of value is this?” It gives you a short word like “array” or “null”, which is more helpful than typeof for some things.`
        ],
        sublists: [
            {
                header: 'Syntax',
                syntax: {
                    codeExamples: [
                        {
                            description: 'Check types of various values',
                            code: `console.log($.type([]));\nconsole.log($.type({}));\nconsole.log($.type(null));\nconsole.log($.type(function(){}));\nconsole.log($.type(new Date()));`,
                            explanations: [
                                `[] returns "array".`,
                                `{} returns "object".`,
                                `null returns "null".`,
                                `function returns "function".`,
                                `Date object returns "date".`
                            ]
                        }
                    ]
                }
            },
            {
                header: 'Examples',
                examples: [
                    {
                        description: 'Build an error message based on type',
                        codeExample: {
                            code: `function validate(value) {\n  var type = $.type(value);\n  if (type !== 'number') {\n    throw new TypeError('Expected number, got ' + type);\n  }\n  return true;\n}\nvalidate(5);\nvalidate('5');`,
                            explanations: [
                                `validate(5) passes because type is 'number'.`,
                                `validate('5') throws a TypeError with message 'Expected number, got string'.`
                            ]
                        },
                        outputExample: {
                            outputCode: `// validate(5) returns true\n// validate('5') throws: TypeError: Expected number, got string`,
                            explanations: [
                                `The $.type function gives a clear type string for the error.`
                            ]
                        }
                    }
                ]
            },
            {
                header: 'Real-World Cases',
                definitions: [
                    `Constructing detailed error messages.`,
                    `Implementing type‑based switch statements in utility functions.`,
                    `Ensuring cross‑browser detection of Date, RegExp, and Array.`
                ]
            },
            {
                header: 'Common Errors',
                examples: [
                    {
                        description: 'Expecting $.type to return the constructor name',
                        codeExamples: [
                            {
                                description: 'Incorrect',
                                code: `class MyClass {}\nvar obj = new MyClass();\nconsole.log($.type(obj)); // "object", not "MyClass"`,
                                explanation: `$.type returns the internal class, not the constructor name.`
                            },
                            {
                                description: 'Correct for custom class check',
                                code: `console.log(obj instanceof MyClass); // true`,
                                explanation: `Use instanceof for custom class detection.`
                            }
                        ]
                    }
                ]
            },
            {
                header: 'References',
                references: [
                    `jQuery.type() – https://api.jquery.com/jquery.type/`,
                    `MDN Object.prototype.toString – https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/toString`
                ]
            }
        ]
    }
]
    }
]