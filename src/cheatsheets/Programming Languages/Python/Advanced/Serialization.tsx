import { type Components } from "../../../../components/Documentation"

export const PythonSerialization: Components[] = [
    {
        title: "Python Data Serialization",
        definitions: [
            "Core Definition: Data serialization is the process of converting a Python object or data structure into a format that can be stored (for example, in a file or database) or transmitted (for example, over a network) and later reconstructed into an equivalent object in memory. The reverse process is called deserialization.",
            "Technical Definition: Serialization encodes an in-memory object graph into a byte stream or text stream according to a specific format (binary or textual). In Python, serialization is implemented by modules such as pickle, json, marshal, shelve, csv and plistlib. Each module defines its own type-support rules, encoding scheme, protocol version, and security properties. The process must preserve enough type and structural information for faithful reconstruction, subject to the constraints of the chosen format.",
            "Beginner-Friendly Explanation: Serialization is like packing your Python objects into a suitcase so you can store them or send them somewhere, then unpacking the suitcase later to get the same objects back."
        ]
    },
    {
        title: "pickle — Python Object Serialization",
        definitions: [
            "Core Definition: pickle is a standard library module that implements binary protocols for serializing and deserializing arbitrary Python object hierarchies.",
            "Technical Definition: pickle converts a Python object graph into a byte stream using a versioned protocol, recording class names and reconstruction instructions (via __reduce__ or __reduce_ex__) so that the exact object structure can be rebuilt; it supports recursive references, shared objects and user-defined classes whose modules are importable at load time.",
            "Beginner-Friendly Explanation: pickle is like a magic vacuum sealer for Python objects — it compresses almost anything into a bag of bytes and restores it exactly later, including custom classes."
        ],
        lists: [
            {
                title: "Basic Pickling and Unpickling",
                definitions: [
                    "Core Definition: Pickling writes a Python object to a byte stream; unpickling reconstructs the object from that stream.",
                    "Technical Definition: pickle.dump(obj, file, protocol) serializes obj to a binary file; pickle.load(file) reads and reconstructs; pickle.dumps/loads operate on bytes objects in memory; the default protocol is DEFAULT_PROTOCOL (currently 5 in Python 3.14+), but older protocols are available for compatibility.",
                    "Beginner-Friendly Explanation: dump saves your object to a file; load brings it back exactly as it was."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General pickle.dump/load syntax with component breakdown",
                            code: `# import pickle\n# with open("file.pkl", "wb") as f:\n#     pickle.dump(obj, f)\n# with open("file.pkl", "rb") as f:\n#     obj = pickle.load(f)\n\nimport pickle\n\ndata = {"name": "Ada", "age": 36, "skills": ["Python", "C"]}\n\nwith open("data.pkl", "wb") as f:\n    pickle.dump(data, f)\n\nwith open("data.pkl", "rb") as f:\n    restored = pickle.load(f)\n\nprint(restored)\nprint(restored == data)`,
                            explanations: [
                                "The file must be opened in binary mode ('wb' for writing, 'rb' for reading).",
                                "pickle.dump writes the serialized byte stream to the file.",
                                "pickle.load reads the byte stream and reconstructs the object.",
                                "The restored object compares equal to the original."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Pickle and unpickle a dictionary containing nested structures",
                        codeExamples: [
                            {
                                description: "Round-trip a nested dictionary",
                                code: `import pickle\n\n# Step 1: build a nested object\nprofile = {\n    "name": "Ada",\n    "age": 36,\n    "languages": ["Python", "C"],\n    "address": {"city": "London", "zip": "SW1"},\n}\n\n# Step 2: serialize to a file\nwith open("profile.pkl", "wb") as f:\n    pickle.dump(profile, f)\n\n# Step 3: deserialize\nwith open("profile.pkl", "rb") as f:\n    loaded = pickle.load(f)\n\n# Step 4: verify round-trip fidelity\nprint(loaded)\nprint(loaded == profile)\nprint(loaded["address"]["city"])\nprint(type(loaded["languages"]))`,
                                explanations: [
                                    "Step 1 creates a dictionary with a nested dictionary and a list.",
                                    "Step 2 writes the pickle to a binary file.",
                                    "Step 3 reads it back.",
                                    "Step 4 confirms the restored object equals the original and preserves nested types."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `{'name': 'Ada', 'age': 36, 'languages': ['Python', 'C'], 'address': {'city': 'London', 'zip': 'SW1'}}\nTrue\nLondon\n<class 'list'>`,
                            explanations: [
                                "The restored dictionary matches the original.",
                                "Equality is True, confirming faithful reconstruction.",
                                "Nested access works.",
                                "The list type is preserved, unlike JSON which converts tuples to lists and loses custom types."
                            ]
                        },
                        explanations: [
                            "Execution flow: pickle.dump walks the object graph, writing opcodes that describe each object and its references.",
                            "pickle.load reads opcodes and rebuilds the objects, resolving class references by importing the defining modules.",
                            "Shared references within the same pickle are preserved, so two names pointing to one list remain aliased after loading."
                        ]
                    }
                ],
                commonCases: [
                    "Saving and loading machine-learning model weights (within a trusted environment).",
                    "Caching expensive computation results to disk.",
                    "Sending Python objects between multiprocessing workers.",
                    "Persisting application state across restarts."
                ]
            },
            {
                title: "Pickle Protocol Versions",
                definitions: [
                    "Core Definition: A pickle protocol is a versioned specification of the binary opcodes used to encode objects.",
                    "Technical Definition: Protocol 0 is ASCII and human-readable; protocol 1 is an early binary format; protocol 2 adds new-style class support and efficient pickling of instances; protocol 3 adds bytes support (Python 3 only); protocol 4 adds large object support and frame opcodes; protocol 5 adds out-of-band buffers for zero-copy pickling of large arrays.",
                    "Beginner-Friendly Explanation: Higher protocols are faster and more compact but require newer Python versions to read."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General protocol selection with component breakdown",
                            code: `import pickle\n\ndata = {"x": 1, "y": [2, 3]}\n\n# Protocol 0: ASCII, human-readable\ns0 = pickle.dumps(data, protocol=0)\nprint("protocol 0:", s0[:30])\n\n# Protocol 5: most efficient (Python 3.8+)\ns5 = pickle.dumps(data, protocol=5)\nprint("protocol 5:", s5[:30])\n\n# Default protocol\nprint("default:", pickle.DEFAULT_PROTOCOL)\n\n# Highest available\nprint("highest:", pickle.HIGHEST_PROTOCOL)`,
                            explanations: [
                                "protocol=0 produces ASCII opcodes readable as text.",
                                "protocol=5 produces compact binary and supports out-of-band buffers.",
                                "DEFAULT_PROTOCOL is the recommended default for the running interpreter.",
                                "HIGHEST_PROTOCOL is the maximum supported by the interpreter."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Compare protocol sizes and read a protocol-0 pickle as text",
                        codeExamples: [
                            {
                                description: "Protocol comparison",
                                code: `import pickle\n\ndata = {"name": "Ada", "values": list(range(100))}\n\nfor protocol in (0, 2, 4, 5):\n    blob = pickle.dumps(data, protocol=protocol)\n    print(f"protocol {protocol}: {len(blob)} bytes")\n\n# Protocol 0 is human-readable\nblob0 = pickle.dumps(data, protocol=0)\nprint(blob0[:60])\n\n# Round-trip with each protocol\nfor protocol in (0, 2, 4, 5):\n    blob = pickle.dumps(data, protocol=protocol)\n    assert pickle.loads(blob) == data\nprint("all round-trips OK")`,
                                explanations: [
                                    "Each protocol produces a different byte size.",
                                    "Protocol 0 output is ASCII and can be partially read as text.",
                                    "All protocols round-trip correctly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `protocol 0: 418 bytes\nprotocol 2: 358 bytes\nprotocol 4: 355 bytes\nprotocol 5: 355 bytes\nb'\\x80\\x04\\x95...' (binary)\nall round-trips OK`,
                            explanations: [
                                "Protocol 0 is the largest because it uses ASCII opcodes.",
                                "Protocols 4 and 5 are the most compact.",
                                "The round-trip assertion passed for every protocol."
                            ]
                        },
                        explanations: [
                            "Execution flow: each protocol writes a different set of opcodes to encode the same object graph.",
                            "Higher protocols use more compact binary encodings and may use framing for large data.",
                            "The choice of protocol affects both file size and the minimum Python version required to read it."
                        ]
                    }
                ],
                commonCases: [
                    "Writing data with protocol 4 or 5 for modern applications.",
                    "Using protocol 0 to inspect a pickle's structure for debugging.",
                    "Choosing protocol 2 when compatibility with Python 2.7 is required.",
                    "Using protocol 5 with buffer_callback for zero-copy transfer of NumPy arrays."
                ]
            },
            {
                title: "Security Risks and Safe Alternatives",
                definitions: [
                    "Core Definition: Unpickling data from an untrusted source is a critical security vulnerability because pickle can execute arbitrary code during deserialization.",
                    "Technical Definition: The pickle format includes opcodes such as GLOBAL and REDUCE that instruct the unpickler to import a named object and call it with arguments; a malicious pickle can therefore invoke os.system, subprocess.Popen or any other importable callable, achieving remote code execution.",
                    "Beginner-Friendly Explanation: Pickle files can be booby-trapped to run harmful commands on your computer when you open them, so only unpickle data you created yourself or fully trust."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Safe and unsafe patterns with component breakdown",
                            code: `# UNSAFE: never do this with untrusted data\n# with open("untrusted.pkl", "rb") as f:\n#     obj = pickle.load(f)   # may execute arbitrary code\n\n# SAFE: use JSON for untrusted data\nimport json\n\nsafe_data = json.loads('{"name": "Ada", "age": 36}')\nprint(safe_data)\n\n# SAFE: restricted unpickler with an allowlist\nimport pickle\nimport io\n\nclass RestrictedUnpickler(pickle.Unpickler):\n    ALLOWED = {("builtins", "dict"), ("builtins", "list"), ("builtins", "str"), ("builtins", "int")}\n    def find_class(self, module, name):\n        if (module, name) in self.ALLOWED:\n            return super().find_class(module, name)\n        raise pickle.UnpicklingError(f"forbidden: {module}.{name}")\n\nblob = pickle.dumps({"a": 1})\nrestored = RestrictedUnpickler(io.BytesIO(blob)).load()\nprint(restored)`,
                            explanations: [
                                "The commented block shows the dangerous pattern.",
                                "JSON is safe because it cannot express function calls.",
                                "A restricted unpickler overrides find_class to allow only specific modules and names.",
                                "Any attempt to import a forbidden class raises UnpicklingError."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrate the risk conceptually and show a JSON-based safe workflow",
                        codeExamples: [
                            {
                                description: "Safe JSON serialization versus restricted unpickling",
                                code: `import json\nimport pickle\nimport io\n\n# Step 1: safe JSON round-trip\ndata = {"user": "ada", "roles": ["admin", "user"]}\njson_text = json.dumps(data)\nprint("json:", json_text)\nrestored = json.loads(json_text)\nprint("restored:", restored)\n\n# Step 2: restricted unpickler\nclass SafeUnpickler(pickle.Unpickler):\n    ALLOWED = {("builtins", "dict"), ("builtins", "list"), ("builtins", "str"), ("builtins", "int")}\n    def find_class(self, module, name):\n        if (module, name) not in self.ALLOWED:\n            raise pickle.UnpicklingError(f"blocked: {module}.{name}")\n        return super().find_class(module, name)\n\nblob = pickle.dumps({"a": 1, "b": [2, 3]})\nresult = SafeUnpickler(io.BytesIO(blob)).load()\nprint("pickle result:", result)\n\n# Step 3: blocked class\nclass Dangerous:\n    pass\n\nbad_blob = pickle.dumps(Dangerous())\ntry:\n    SafeUnpickler(io.BytesIO(bad_blob)).load()\nexcept pickle.UnpicklingError as err:\n    print("blocked:", err)`,
                                explanations: [
                                    "Step 1 shows a safe JSON round-trip.",
                                    "Step 2 defines a restricted unpickler with an allowlist.",
                                    "Step 3 shows that a non-allowlisted class is blocked."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `json: {"user": "ada", "roles": ["admin", "user"]}\nrestored: {'user': 'ada', 'roles': ['admin', 'user']}\npickle result: {'a': 1, 'b': [2, 3]}\nblocked: blocked: __main__.Dangerous`,
                            explanations: [
                                "The JSON round-trip succeeded safely.",
                                "The restricted unpickler allowed built-in types.",
                                "The Dangerous class was blocked with an UnpicklingError."
                            ]
                        },
                        explanations: [
                            "Execution flow: find_class is called for every GLOBAL opcode in the pickle; rejecting unknown classes prevents arbitrary imports.",
                            "JSON never generates GLOBAL opcodes because it has no concept of function calls.",
                            "The allowlist approach is a defence-in-depth measure, not a guarantee of safety."
                        ]
                    }
                ],
                commonCases: [
                    "Rejecting pickle for any data received over a network or from a user upload.",
                    "Using JSON for configuration files and API payloads.",
                    "Signing pickle payloads with HMAC when the format is mandated.",
                    "Building a restricted unpickler for a known set of safe classes."
                ]
            },
            {
                header: "References",
                references: [
                    "Python Documentation – pickle — Python object serialization - https://docs.python.org/3/library/pickle.html",
                    "PEP 307 – Extensions to the pickle protocol - https://peps.python.org/pep-0307/",
                    "PEP 3154 – Pickle protocol 4 - https://peps.python.org/pep-3154/",
                    "PEP 574 – Pickle protocol 5 with out-of-band data - https://peps.python.org/pep-0574/",
                    "Python Documentation – copyreg — Register pickle support functions - https://docs.python.org/3/library/copyreg.html"
                ]
            }
        ]
    },
    {
        title: "json — JSON Encoder and Decoder",
        definitions: [
            "Core Definition: json is a standard library module that encodes Python objects to JSON (JavaScript Object Notation) strings and decodes JSON strings back into Python objects.",
            "Technical Definition: json implements the JSON specification (RFC 7159, ECMA-404) and exposes an API with dump/dumps for encoding and load/loads for decoding; it supports a fixed set of Python types (dict, list, str, int, float, bool, None) and provides extension points (default for encoding, object_hook for decoding) to handle custom types.",
            "Beginner-Friendly Explanation: json is like a universal translator that turns Python data into a text format that any programming language can read, and turns that text back into Python data."
        ],
        lists: [
            {
                title: "Encoding with dump and dumps",
                definitions: [
                    "Core Definition: json.dumps converts a Python object to a JSON string; json.dump writes it to a file-like object.",
                    "Technical Definition: The encoder walks the object graph and emits JSON tokens; dict becomes a JSON object, list and tuple become arrays, str becomes a string, int and float become numbers, True/False become true/false, and None becomes null; non-serializable objects trigger the default callback or raise TypeError.",
                    "Beginner-Friendly Explanation: dumps turns your Python data into a JSON text string; dump writes that string to a file."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General encoding syntax with component breakdown",
                            code: `# import json\n# json.dumps(obj, *, indent=None, sort_keys=False, ensure_ascii=True, default=None)\n# json.dump(obj, fp, ...)\n\nimport json\n\ndata = {"name": "Ada", "age": 36, "skills": ["Python", "C"], "active": True}\n\n# Basic string\ncompact = json.dumps(data)\nprint(compact)\n\n# Pretty-printed\npretty = json.dumps(data, indent=2, sort_keys=True)\nprint(pretty)\n\n# Write to file\nwith open("data.json", "w", encoding="utf-8") as f:\n    json.dump(data, f, indent=2)`,
                            explanations: [
                                "dumps returns a JSON string.",
                                "indent adds newlines and spaces for readability.",
                                "sort_keys orders keys alphabetically.",
                                "dump writes directly to a file object opened in text mode."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Encode a nested structure with custom formatting options",
                        codeExamples: [
                            {
                                description: "Encoding options in practice",
                                code: `import json\n\ndata = {\n    "z_last": 1,\n    "a_first": 2,\n    "nested": {"b": 3, "a": 4},\n    "unicode": "café",\n}\n\n# Default compact output\nprint(json.dumps(data))\n\n# Pretty-printed and sorted\nprint(json.dumps(data, indent=2, sort_keys=True))\n\n# ensure_ascii=False preserves unicode characters\nprint(json.dumps(data, ensure_ascii=False))\n\n# Separators control spacing\nprint(json.dumps(data, separators=(",", ":")))`,
                                explanations: [
                                    "Default output is compact with spaces after separators.",
                                    "indent and sort_keys make the output readable and deterministic.",
                                    "ensure_ascii=False writes the actual unicode character.",
                                    "Custom separators remove all optional whitespace."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `{"z_last": 1, "a_first": 2, "nested": {"b": 3, "a": 4}, "unicode": "caf\\u00e9"}\n{\n  "a_first": 2,\n  "nested": {\n    "a": 4,\n    "b": 3\n  },\n  "unicode": "caf\\u00e9",\n  "z_last": 1\n}\n{"z_last": 1, "a_first": 2, "nested": {"b": 3, "a": 4}, "unicode": "café"}\n{"z_last":1,"a_first":2,"nested":{"b":3,"a":4},"unicode":"caf\\u00e9"}`,
                            explanations: [
                                "Line 1 shows the default compact encoding with escaped unicode.",
                                "Lines 2-11 show the pretty-printed, sorted output.",
                                "Line 12 shows the unescaped unicode character.",
                                "Line 13 shows the minimal whitespace encoding."
                            ]
                        },
                        explanations: [
                            "Execution flow: the encoder recursively visits each object and emits the corresponding JSON tokens.",
                            "indent inserts newlines and spaces; sort_keys orders dict keys; ensure_ascii controls unicode escaping.",
                            "The output is a valid JSON string in every case."
                        ]
                    }
                ],
                commonCases: [
                    "Writing a configuration file that humans can edit.",
                    "Preparing data for a REST API request body.",
                    "Storing structured logs in JSON Lines format.",
                    "Pretty-printing API responses for debugging."
                ]
            },
            {
                title: "Decoding with load and loads",
                definitions: [
                    "Core Definition: json.loads parses a JSON string into a Python object; json.load reads JSON from a file-like object.",
                    "Technical Definition: The decoder parses the JSON text according to RFC 7159 and produces Python objects: JSON objects become dicts, arrays become lists, strings become str, numbers become int or float, true/false become bool, and null becomes None; optional hooks such as object_hook, parse_int and parse_float customise the conversion.",
                    "Beginner-Friendly Explanation: loads turns a JSON text string into Python data; load reads JSON from a file and does the same."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General decoding syntax with component breakdown",
                            code: `# import json\n# json.loads(s, *, object_hook=None, parse_int=None, parse_float=None)\n# json.load(fp, ...)\n\nimport json\n\ntext = '{"name": "Ada", "age": 36, "skills": ["Python", "C"]}'\n\n# Basic parse\ndata = json.loads(text)\nprint(data)\nprint(type(data))\n\n# Read from file\nwith open("data.json", "r", encoding="utf-8") as f:\n    loaded = json.load(f)\nprint(loaded["name"])`,
                            explanations: [
                                "loads parses a string; load reads from a file.",
                                "JSON objects become dicts and arrays become lists.",
                                "The encoding should be specified explicitly for files."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Parse JSON with a custom object_hook to reconstruct a class",
                        codeExamples: [
                            {
                                description: "Decoding with object_hook",
                                code: `import json\n\n# Step 1: parse a simple document\ntext = '{"name": "Ada", "age": 36, "skills": ["Python", "C"]}'\ndata = json.loads(text)\nprint(data)\nprint(type(data["skills"]))\n\n# Step 2: custom object_hook\nclass Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    def __repr__(self):\n        return f"Point({self.x}, {self.y})"\n\ndef point_hook(d):\n    if "x" in d and "y" in d:\n        return Point(d["x"], d["y"])\n    return d\n\ntext2 = '[{"x": 1, "y": 2}, {"x": 3, "y": 4}]'\npoints = json.loads(text2, object_hook=point_hook)\nprint(points)\n\n# Step 3: handle malformed JSON\ntry:\n    json.loads('{"a": 1,}')\nexcept json.JSONDecodeError as err:\n    print("error:", err)`,
                                explanations: [
                                    "Step 1 shows the default conversion.",
                                    "Step 2 uses object_hook to convert dicts with x and y into Point objects.",
                                    "Step 3 shows the error raised for trailing commas."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `{'name': 'Ada', 'age': 36, 'skills': ['Python', 'C']}\n<class 'list'>\n[Point(1, 2), Point(3, 4)]\nerror: Expecting property name enclosed in double quotes: line 1 column 8 (char 7)`,
                            explanations: [
                                "The JSON array became a Python list.",
                                "The object_hook converted each matching dict into a Point.",
                                "The malformed JSON raised a JSONDecodeError with a line and column hint."
                            ]
                        },
                        explanations: [
                            "Execution flow: the decoder tokenizes the input and builds Python objects; object_hook is called for each JSON object after its keys and values are parsed.",
                            "The hook can return any object, which is then used in place of the dict.",
                            "JSONDecodeError is a subclass of ValueError and includes position information."
                        ]
                    }
                ],
                commonCases: [
                    "Reading a JSON configuration file at application startup.",
                    "Parsing API responses from web services.",
                    "Loading JSON Lines files line by line.",
                    "Reconstructing domain objects from JSON with a custom hook."
                ]
            },
            {
                title: "Custom Encoders for Non-Serializable Types",
                definitions: [
                    "Core Definition: A custom encoder extends json.JSONEncoder or supplies a default function to serialize types that JSON does not natively support.",
                    "Technical Definition: The default callback is invoked for any object the encoder cannot handle; it must return a JSON-serializable representation of the object or raise TypeError; alternatively, subclassing JSONEncoder and overriding default allows the same behaviour with a class-based API.",
                    "Beginner-Friendly Explanation: When JSON does not know how to write one of your objects, you can teach it by providing a function that converts the object into something JSON understands."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General custom encoder syntax with component breakdown",
                            code: `# import json\n# from datetime import datetime\n# from decimal import Decimal\n# import json\n\ndef default_handler(obj):\n    if isinstance(obj, datetime):\n        return {"__type__": "datetime", "value": obj.isoformat()}\n    if isinstance(obj, Decimal):\n        return {"__type__": "decimal", "value": str(obj)}\n    if isinstance(obj, set):\n        return {"__type__": "set", "value": sorted(obj)}\n    raise TypeError(f"cannot serialize {type(obj)}")\n\njson.dumps({"when": datetime.now(), "price": Decimal("9.99"), "tags": {"a", "b"}}, default=default_handler)`,
                            explanations: [
                                "The default function is called for objects the encoder cannot handle.",
                                "Each custom type is converted to a tagged dict that JSON can represent.",
                                "An unknown type raises TypeError with a clear message."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Encode and decode datetime, Decimal and set with matching hooks",
                        codeExamples: [
                            {
                                description: "Custom encoder and decoder pair",
                                code: `import json\nfrom datetime import datetime\nfrom decimal import Decimal\n\n# Encoder\ndef default_handler(obj):\n    if isinstance(obj, datetime):\n        return {"__type__": "datetime", "value": obj.isoformat()}\n    if isinstance(obj, Decimal):\n        return {"__type__": "decimal", "value": str(obj)}\n    if isinstance(obj, set):\n        return {"__type__": "set", "value": sorted(obj)}\n    raise TypeError(f"cannot serialize {type(obj)}")\n\n# Decoder\ndef object_hook(d):\n    t = d.get("__type__")\n    if t == "datetime":\n        return datetime.fromisoformat(d["value"])\n    if t == "decimal":\n        return Decimal(d["value"])\n    if t == "set":\n        return set(d["value"])\n    return d\n\ndata = {\n    "when": datetime(2024, 1, 1, 12, 0),\n    "price": Decimal("9.99"),\n    "tags": {"python", "json"},\n}\n\ntext = json.dumps(data, default=default_handler, indent=2)\nprint(text)\n\nrestored = json.loads(text, object_hook=object_hook)\nprint(restored)\nprint(type(restored["when"]), type(restored["price"]), type(restored["tags"]))`,
                                explanations: [
                                    "The encoder converts each custom type to a tagged dict.",
                                    "The decoder recognises the tags and reconstructs the original types.",
                                    "The round-trip preserves datetime, Decimal and set."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `{\n  "when": {\n    "__type__": "datetime",\n    "value": "2024-01-01T12:00:00"\n  },\n  "price": {\n    "__type__": "decimal",\n    "value": "9.99"\n  },\n  "tags": {\n    "__type__": "set",\n    "value": ["json", "python"]\n  }\n}\n{'when': datetime.datetime(2024, 1, 1, 12, 0), 'price': Decimal('9.99'), 'tags': {'json', 'python'}}\n<class 'datetime.datetime'> <class 'decimal.Decimal'> <class 'set'>`,
                            explanations: [
                                "The JSON output uses tagged dicts for each custom type.",
                                "The restored Python object contains the original types.",
                                "The type checks confirm faithful round-tripping."
                            ]
                        },
                        explanations: [
                            "Execution flow: the encoder calls default for each unsupported object; the decoder calls object_hook for each JSON object.",
                            "The tag __type__ distinguishes custom representations from ordinary dicts.",
                            "Both hooks must agree on the tag names and value formats."
                        ]
                    }
                ],
                commonCases: [
                    "Serializing datetime and Decimal values in API responses.",
                    "Encoding sets as sorted JSON arrays.",
                    "Serializing custom class instances with a __dict__ representation.",
                    "Supporting round-trip persistence of rich Python types in JSON."
                ]
            },
            {
                header: "References",
                references: [
                    "Python Documentation – json — JSON encoder and decoder - https://docs.python.org/3/library/json.html",
                    "RFC 7159 – The JavaScript Object Notation (JSON) Data Interchange Format - https://datatracker.ietf.org/doc/html/rfc7159",
                    "ECMA-404 – The JSON Data Interchange Syntax - https://ecma-international.org/publications-and-standards/standards/ecma-404/",
                    "Python Documentation – json.JSONEncoder - https://docs.python.org/3/library/json.html#json.JSONEncoder"
                ]
            }
        ]
    },
    {
        title: "marshal — Internal Python Object Serialization",
        definitions: [
            "Core Definition: marshal is a standard library module that serializes a limited set of built-in Python objects to a compact binary format.",
            "Technical Definition: marshal writes Python values using a versioned binary format that is Python-specific but architecture-independent; the format is undocumented and may change between Python versions; it exists primarily to support .pyc files and is not intended for general persistence.",
            "Beginner-Friendly Explanation: marshal is a low-level, fast serializer that Python itself uses for compiled bytecode files; it is not meant for saving your own data."
        ],
        lists: [
            {
                title: "Basic marshal.dump and marshal.load",
                definitions: [
                    "Core Definition: marshal.dump writes a value to a binary file; marshal.load reads a value back.",
                    "Technical Definition: marshal.dump(value, file, version) and marshal.load(file) operate on binary files; dumps and loads operate on bytes; the format version is specified with the version argument (default is marshal.version), and the allow_code parameter (Python 3.13+) controls whether code objects may be serialized.",
                    "Beginner-Friendly Explanation: marshal writes simple Python values to a binary file and reads them back, but it is mainly used internally by Python."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General marshal syntax with component breakdown",
                            code: `# import marshal\n# marshal.dump(value, file, version=marshal.version, /, *, allow_code=True)\n# marshal.load(file, /, *, allow_code=True)\n\nimport marshal\n\ndata = {"a": 1, "b": [2, 3], "c": (4, 5)}\n\nwith open("data.marshal", "wb") as f:\n    marshal.dump(data, f)\n\nwith open("data.marshal", "rb") as f:\n    restored = marshal.load(f)\n\nprint(restored)\nprint(marshal.version)`,
                            explanations: [
                                "The file must be opened in binary mode.",
                                "The version argument selects the format version.",
                                "allow_code=False prevents code objects from being serialized.",
                                "marshal.version reports the current format version."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Serialize a supported container and confirm types",
                        codeExamples: [
                            {
                                description: "marshal round-trip",
                                code: `import marshal\n\ndata = {\n    "int": 42,\n    "float": 3.14,\n    "str": "hello",\n    "bytes": b"raw",\n    "list": [1, 2, 3],\n    "tuple": (4, 5),\n    "set": {6, 7},\n    "none": None,\n}\n\nwith open("data.marshal", "wb") as f:\n    marshal.dump(data, f)\n\nwith open("data.marshal", "rb") as f:\n    restored = marshal.load(f)\n\nprint(restored == data)\nprint(type(restored["set"]))\nprint(type(restored["tuple"]))\n\n# Unsupported type\ntry:\n    marshal.dumps(object())\nexcept ValueError as err:\n    print("ValueError:", err)`,
                                explanations: [
                                    "The dict of supported types round-trips.",
                                    "Sets and tuples are preserved with their types.",
                                    "An unsupported type raises ValueError."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `True\n<class 'set'>\n<class 'tuple'>\nValueError: unmarshallable object`,
                            explanations: [
                                "The restored dict equals the original.",
                                "The set and tuple types are preserved.",
                                "An arbitrary object cannot be marshalled."
                            ]
                        },
                        explanations: [
                            "Execution flow: marshal writes a type tag and the value for each supported type.",
                            "Containers are written recursively.",
                            "Unsupported types raise ValueError after possibly writing partial garbage."
                        ]
                    }
                ],
                commonCases: [
                    "Reading and writing .pyc files in the import system.",
                    "Fast serialization of simple built-in types in internal tools.",
                    "Serializing code objects for advanced metaprogramming (with allow_code=True).",
                    "Benchmarking against pickle for simple types."
                ]
            },
            {
                header: "References",
                references: [
                    "Python Documentation – marshal — Internal Python object serialization - https://docs.python.org/3/library/marshal.html",
                    "Python Documentation – The import system (.pyc files) - https://docs.python.org/3/reference/import.html#bytecode-caching",
                    "CPython Source – Python/marshal.c - https://github.com/python/cpython/blob/main/Python/marshal.c"
                ]
            }
        ]
    },
    {
        title: "shelve — Python Object Persistence",
        definitions: [
            "Core Definition: shelve is a standard library module that provides a persistent, dictionary-like object backed by dbm and pickle.",
            "Technical Definition: A shelf is a dbm database whose keys are strings and whose values are pickled Python objects; the module exposes open(), which returns a Shelf object supporting most dict methods, with optional writeback caching for mutable values.",
            "Beginner-Friendly Explanation: shelve is like a dictionary that lives on disk and can store almost any Python object as a value."
        ],
        lists: [
            {
                title: "Opening and Using a Shelf",
                definitions: [
                    "Core Definition: shelve.open(filename) opens or creates a shelf; assignments and lookups behave like a dictionary.",
                    "Technical Definition: shelve.open returns a Shelf object backed by a dbm implementation; values are pickled on assignment and unpickled on access; the writeback parameter controls whether accessed values are cached in memory and written back on sync or close.",
                    "Beginner-Friendly Explanation: You open a shelf, use it like a dict, and close it to save everything."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General shelve syntax with component breakdown",
                            code: `# import shelve\n# with shelve.open("mydb") as db:\n#     db["key"] = value\n#     value = db["key"]\n\nimport shelve\n\nwith shelve.open("mydb") as db:\n    db["profile"] = {"name": "Ada", "age": 36}\n    db["scores"] = [95, 88, 70]\n\nwith shelve.open("mydb") as db:\n    print(db["profile"])\n    print(db["scores"])\n    print(list(db.keys()))`,
                            explanations: [
                                "shelve.open creates or opens a database file.",
                                "Assignments pickle the value and store it under a string key.",
                                "The with statement ensures the shelf is closed and flushed.",
                                "Values are unpickled on access."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Store and retrieve objects with and without writeback",
                        codeExamples: [
                            {
                                description: "Shelf usage patterns",
                                code: `import shelve\n\n# Step 1: write entries\nwith shelve.open("demo_shelf") as db:\n    db["count"] = 0\n    db["items"] = ["a", "b"]\n    print("keys:", list(db.keys()))\n\n# Step 2: read entries\nwith shelve.open("demo_shelf") as db:\n    print("count:", db["count"])\n    print("items:", db["items"])\n\n# Step 3: mutation without writeback is lost\nwith shelve.open("demo_shelf") as db:\n    items = db["items"]\n    items.append("c")\n    # not reassigned, so the change is not persisted\n\nwith shelve.open("demo_shelf") as db:\n    print("after mutation:", db["items"])\n\n# Step 4: writeback=True persists in-place mutations\nwith shelve.open("demo_shelf", writeback=True) as db:\n    db["items"].append("d")\n\nwith shelve.open("demo_shelf") as db:\n    print("after writeback:", db["items"])`,
                                explanations: [
                                    "Step 1 stores two entries.",
                                    "Step 2 reads them back.",
                                    "Step 3 shows that mutating a retrieved list without reassigning does not persist.",
                                    "Step 4 shows that writeback=True persists the in-place mutation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `keys: ['count', 'items']\ncount: 0\nitems: ['a', 'b']\nafter mutation: ['a', 'b']\nafter writeback: ['a', 'b', 'd']`,
                            explanations: [
                                "The keys and values are read back correctly.",
                                "The mutation without writeback was lost.",
                                "The mutation with writeback was persisted."
                            ]
                        },
                        explanations: [
                            "Execution flow: shelve.open wraps a dbm database; assignments pickle the value and store the bytes.",
                            "Without writeback, the shelf has no way to detect in-place mutation of a retrieved object.",
                            "With writeback, accessed objects are cached and written back on close."
                        ]
                    }
                ],
                commonCases: [
                    "Caching intermediate results of a long computation.",
                    "Storing user preferences in a simple desktop application.",
                    "Persisting a small dataset between script runs.",
                    "Prototyping a data store before moving to a real database."
                ]
            },
            {
                header: "References",
                references: [
                    "Python Documentation – shelve — Python object persistence - https://docs.python.org/3/library/shelve.html",
                    "Python Documentation – dbm — Interfaces to Unix “databases” - https://docs.python.org/3/library/dbm.html",
                    "Python Documentation – pickle — Python object serialization - https://docs.python.org/3/library/pickle.html"
                ]
            }
        ]
    },
    {
        title: "csv — CSV File Reading and Writing",
        definitions: [
            "Core Definition: csv is a standard library module that reads and writes tabular data in comma-separated values (CSV) format.",
            "Technical Definition: The csv module provides reader and writer objects that process sequences of fields, plus DictReader and DictWriter that map rows to dictionaries; it supports dialects and formatting parameters to handle the variations in CSV files produced by different applications.",
            "Beginner-Friendly Explanation: csv reads and writes spreadsheet-like data where each line is a row and commas separate the columns."
        ],
        lists: [
            {
                title: "Reading CSV Files",
                definitions: [
                    "Core Definition: csv.reader returns an iterator over rows, each row being a list of strings; csv.DictReader returns rows as dictionaries keyed by the header row.",
                    "Technical Definition: The reader parses each line according to the dialect's delimiter, quotechar and escapechar, handling quoted fields that contain the delimiter or newlines; it requires the file to be opened with newline='' to handle embedded line endings correctly.",
                    "Beginner-Friendly Explanation: csv.reader gives you each row as a list; DictReader gives you each row as a dictionary using the header as keys."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General reader syntax with component breakdown",
                            code: `# import csv\n# with open("data.csv", newline="") as f:\n#     reader = csv.reader(f)\n#     for row in reader:\n#         ...\n#     dict_reader = csv.DictReader(f)\n\nimport csv\n\nwith open("people.csv", newline="", encoding="utf-8") as f:\n    reader = csv.reader(f)\n    for row in reader:\n        print(row)\n\nwith open("people.csv", newline="", encoding="utf-8") as f:\n    dict_reader = csv.DictReader(f)\n    for record in dict_reader:\n        print(record["name"], record["age"])`,
                            explanations: [
                                "The file must be opened with newline='' to handle embedded newlines correctly.",
                                "csv.reader yields each row as a list of strings.",
                                "DictReader uses the first row as field names and yields dictionaries."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read a CSV file with csv.reader and DictReader",
                        codeExamples: [
                            {
                                description: "Reading with both readers",
                                code: `import csv\nimport io\n\n# Step 1: prepare sample CSV text\ntext = """name,age,city\nAda,36,London\nBob,41,Paris\nCara,29,Berlin\n"""\n\n# Step 2: csv.reader\nf = io.StringIO(text)\nreader = csv.reader(f)\nheader = next(reader)\nprint("header:", header)\nfor row in reader:\n    print(row)\n\n# Step 3: DictReader\nf = io.StringIO(text)\ndict_reader = csv.DictReader(f)\nfor record in dict_reader:\n    print(record["name"], "is", record["age"])`,
                                explanations: [
                                    "Step 1 prepares CSV text in memory.",
                                    "Step 2 reads rows as lists and separates the header.",
                                    "Step 3 reads rows as dictionaries."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `header: ['name', 'age', 'city']\n['Ada', '36', 'London']\n['Bob', '41', 'Paris']\n['Cara', '29', 'Berlin']\nAda is 36\nBob is 41\nCara is 29`,
                            explanations: [
                                "The header is a list of field names.",
                                "Each data row is a list of strings.",
                                "DictReader yields dictionaries keyed by the header."
                            ]
                        },
                        explanations: [
                            "Execution flow: the reader parses each line according to the dialect, splitting on the delimiter and handling quotes.",
                            "DictReader wraps the reader and maps each row to a dict using the header.",
                            "All values remain strings until explicitly converted."
                        ]
                    }
                ],
                commonCases: [
                    "Importing data from Excel or Google Sheets exports.",
                    "Processing log files with a fixed column structure.",
                    "Streaming large tabular datasets line by line.",
                    "Reading configuration tables stored as CSV."
                ]
            },
            {
                title: "Writing CSV Files",
                definitions: [
                    "Core Definition: csv.writer writes rows to a file-like object; csv.DictWriter writes dictionaries using a specified fieldnames list.",
                    "Technical Definition: The writer converts each field to a string and quotes it as needed according to the dialect; lineterminator defaults to '\\r\\n' and can be overridden; DictWriter.writeheader writes the header row from fieldnames.",
                    "Beginner-Friendly Explanation: csv.writer takes lists and writes CSV lines; DictWriter takes dictionaries and writes CSV lines using the keys as headers."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General writer syntax with component breakdown",
                            code: `# import csv\n# with open("out.csv", "w", newline="") as f:\n#     writer = csv.writer(f)\n#     writer.writerow(["a", "b"])\n#     writer.writerows([[1, 2], [3, 4]])\n\n# with open("out.csv", "w", newline="") as f:\n#     dict_writer = csv.DictWriter(f, fieldnames=["name", "age"])\n#     dict_writer.writeheader()\n#     dict_writer.writerow({"name": "Ada", "age": 36})\n\nimport csv\n\nrows = [["name", "age"], ["Ada", 36], ["Bob", 41]]\nwith open("out.csv", "w", newline="", encoding="utf-8") as f:\n    writer = csv.writer(f)\n    writer.writerows(rows)\n\nrecords = [{"name": "Ada", "age": 36}, {"name": "Bob", "age": 41}]\nwith open("out_dict.csv", "w", newline="", encoding="utf-8") as f:\n    dict_writer = csv.DictWriter(f, fieldnames=["name", "age"])\n    dict_writer.writeheader()\n    dict_writer.writerows(records)`,
                            explanations: [
                                "The file must be opened with newline='' for correct line endings.",
                                "writerow writes a single row; writerows writes many.",
                                "DictWriter requires a fieldnames argument.",
                                "writeheader writes the header row from fieldnames."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Write rows with csv.writer and DictWriter",
                        codeExamples: [
                            {
                                description: "Writing CSV data",
                                code: `import csv\nimport io\n\n# Step 1: csv.writer\nbuf = io.StringIO()\nwriter = csv.writer(buf)\nwriter.writerow(["name", "age"])\nwriter.writerow(["Ada", 36])\nwriter.writerow(["Bob", 41])\nprint(buf.getvalue())\n\n# Step 2: DictWriter\nbuf2 = io.StringIO()\ndict_writer = csv.DictWriter(buf2, fieldnames=["name", "age"])\ndict_writer.writeheader()\ndict_writer.writerows([{"name": "Cara", "age": 29}, {"name": "Dan", "age": 35}])\nprint(buf2.getvalue())\n\n# Step 3: custom lineterminator\nbuf3 = io.StringIO()\nwriter3 = csv.writer(buf3, lineterminator="\\n")\nwriter3.writerow(["x", "y"])\nprint(repr(buf3.getvalue()))`,
                                explanations: [
                                    "Step 1 writes rows as lists.",
                                    "Step 2 writes rows as dictionaries with a header.",
                                    "Step 3 overrides the default line terminator."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `name,age\r\nAda,36\r\nBob,41\r\n\r\nname,age\r\nCara,29\r\nDan,35\r\n\r\n'x,y\\n'`,
                            explanations: [
                                "The default lineterminator is '\\r\\n'.",
                                "DictWriter produced the header and data rows.",
                                "The custom lineterminator produced '\\n' only."
                            ]
                        },
                        explanations: [
                            "Execution flow: the writer converts each field to a string and applies quoting rules.",
                            "DictWriter maps dictionary keys to fieldnames in order.",
                            "The lineterminator is appended after each row."
                        ]
                    }
                ],
                commonCases: [
                    "Exporting query results to CSV for analysis in Excel.",
                    "Writing logs in a structured, delimited format.",
                    "Producing CSV files for import into another system.",
                    "Generating reports with tabular data."
                ]
            },
            {
                header: "References",
                references: [
                    "Python Documentation – csv — CSV File Reading and Writing - https://docs.python.org/3/library/csv.html",
                    "PEP 305 – CSV File API - https://peps.python.org/pep-0305/",
                    "RFC 4180 – Common Format and MIME Type for Comma-Separated Values (CSV) Files - https://datatracker.ietf.org/doc/html/rfc4180"
                ]
            }
        ]
    },
    {
        title: "plistlib — Apple Property List Serialization",
        definitions: [
            "Core Definition: plistlib is a standard library module that reads and writes Apple property list (.plist) files in XML or binary format.",
            "Technical Definition: plistlib serializes a subset of Python types (dict, list, str, int, float, bool, bytes, datetime) to the property list format used by macOS and iOS; it supports both XML plists and binary plists, selected with the fmt parameter.",
            "Beginner-Friendly Explanation: plistlib reads and writes the configuration files used by Mac and iPhone apps."
        ],
        lists: [
            {
                title: "Reading and Writing plist Files",
                definitions: [
                    "Core Definition: plistlib.load reads a plist from a file object; plistlib.dump writes a plist to a file object; loads and dumps operate on bytes.",
                    "Technical Definition: The module maps plist types to Python types: dict to dict, array to list, string to str, integer to int, real to float, true/false to bool, data to bytes, and date to datetime; the fmt argument selects FMT_XML or FMT_BINARY.",
                    "Beginner-Friendly Explanation: load reads a plist file into Python data; dump writes Python data as a plist file."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General plistlib syntax with component breakdown",
                            code: `# import plistlib\n# with open("file.plist", "rb") as f:\n#     data = plistlib.load(f)\n# with open("file.plist", "wb") as f:\n#     plistlib.dump(data, f, fmt=plistlib.FMT_XML)\n\nimport plistlib\n\nconfig = {\n    "name": "MyApp",\n    "version": 2,\n    "enabled": True,\n    "threshold": 0.75,\n    "tags": ["a", "b"],\n}\n\nwith open("config.plist", "wb") as f:\n    plistlib.dump(config, f, fmt=plistlib.FMT_XML)\n\nwith open("config.plist", "rb") as f:\n    loaded = plistlib.load(f)\n\nprint(loaded)\nprint(type(loaded["enabled"]))`,
                            explanations: [
                                "The file is opened in binary mode for both reading and writing.",
                                "fmt=plistlib.FMT_XML writes an XML plist.",
                                "fmt=plistlib.FMT_BINARY writes a binary plist.",
                                "Types are preserved for supported values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Write and read an XML plist and a binary plist",
                        codeExamples: [
                            {
                                description: "plistlib round-trip",
                                code: `import plistlib\nimport datetime\n\ndata = {\n    "name": "Demo",\n    "count": 3,\n    "ratio": 0.5,\n    "active": True,\n    "tags": ["x", "y"],\n    "created": datetime.datetime(2024, 1, 1, 12, 0),\n}\n\n# XML plist\nwith open("demo_xml.plist", "wb") as f:\n    plistlib.dump(data, f, fmt=plistlib.FMT_XML)\n\nwith open("demo_xml.plist", "rb") as f:\n    loaded = plistlib.load(f)\nprint("xml:", loaded["name"], loaded["created"])\n\n# Binary plist\nwith open("demo_bin.plist", "wb") as f:\n    plistlib.dump(data, f, fmt=plistlib.FMT_BINARY)\n\nwith open("demo_bin.plist", "rb") as f:\n    loaded_bin = plistlib.load(f)\nprint("binary:", loaded_bin["name"], loaded_bin["count"])\n\n# Unsupported type\ntry:\n    plistlib.dumps({"s": {1, 2}})\nexcept TypeError as err:\n    print("TypeError:", err)`,
                                explanations: [
                                    "Both XML and binary plists are written and read.",
                                    "The datetime is preserved.",
                                    "A set raises TypeError because it is not supported."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `xml: Demo 2024-01-01 12:00:00\nbinary: Demo 3\nTypeError: unsupported type: <class 'set'>`,
                            explanations: [
                                "The XML plist round-trip preserved the name and datetime.",
                                "The binary plist round-trip preserved the name and count.",
                                "A set is not a supported plist type."
                            ]
                        },
                        explanations: [
                            "Execution flow: plistlib.dump converts each Python value to the corresponding plist type and writes the XML or binary representation.",
                            "plistlib.load parses the file and reconstructs the Python types.",
                            "Unsupported types raise TypeError before any output is written."
                        ]
                    }
                ],
                commonCases: [
                    "Reading macOS application preferences.",
                    "Generating iOS app configuration files.",
                    "Converting plist files to JSON or Python dicts.",
                    "Modifying system configuration programmatically."
                ]
            },
            {
                header: "References",
                references: [
                    "Python Documentation – plistlib — Generate and parse Apple .plist files - https://docs.python.org/3/library/plistlib.html",
                    "Apple Developer Documentation – Property List Programming Guide - https://developer.apple.com/library/archive/documentation/Cocoa/Conceptual/PropertyLists/",
                    "Python Documentation – plistlib.FMT_XML and FMT_BINARY - https://docs.python.org/3/library/plistlib.html#plistlib.FMT_XML"
                ]
            }
        ]
    },
    {
        title: "Choosing the Right Serialization Format",
        definitions: [
            "Core Definition: The choice of serialization format depends on the data types, the trust boundary, the need for human readability, interoperability requirements and performance constraints.",
            "Technical Definition: Each format has a distinct type system, security model and wire representation; pickle supports arbitrary Python objects but is unsafe for untrusted data; json is universally interoperable but limited to basic types; csv handles tabular data only; marshal is Python-internal; shelve adds persistence; plistlib targets Apple platforms.",
            "Beginner-Friendly Explanation: Use JSON for sharing data with other programs, pickle for saving your own Python objects quickly, CSV for spreadsheets, and never trust pickle data from strangers."
        ],
        lists: [
            {
                title: "Format Comparison and Selection Criteria",
                definitions: [
                    "Core Definition: A format comparison evaluates each module on type support, safety, readability, interoperability, performance and persistence.",
                    "Technical Definition: The key dimensions are: type fidelity (does it preserve custom classes?), security (can deserialization execute code?), portability (can other languages read it?), human readability, and speed/memory efficiency.",
                    "Beginner-Friendly Explanation: Each format is good at something different, and the best choice depends on what you are doing."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Illustrative selection flow",
                            code: `# Decision guide (not executable, illustrative)\n#\n# Is the data tabular?\n#   yes -> csv\n# Is the data Apple-specific?\n#   yes -> plistlib\n# Must other languages read it?\n#   yes -> json (or YAML, MessagePack, Protobuf)\n# Is it only Python objects in a fully trusted environment?\n#   yes -> pickle\n# Is the data untrusted?\n#   yes -> json, csv or another data-only format\n# Do you need a persistent dict of picklable objects?\n#   yes -> shelve\n# Is it internal Python bytecode?\n#   yes -> marshal (internal use only)\n\nimport json\n\ndata = {"format": "json", "safe": True}\nprint(json.dumps(data))`,
                            explanations: [
                                "The comments summarise the decision process.",
                                "The executable part shows a simple JSON serialization.",
                                "The decision depends primarily on the trust boundary and the target consumer."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Compare the same data in three formats",
                        codeExamples: [
                            {
                                description: "JSON, pickle and CSV side by side",
                                code: `import json\nimport pickle\nimport csv\nimport io\n\n# Step 1: the same data in three formats\ndata = {"name": "Ada", "age": 36, "skills": ["Python", "C"]}\n\n# JSON\njson_text = json.dumps(data)\nprint("JSON:", json_text)\n\n# Pickle\npickle_bytes = pickle.dumps(data)\nprint("Pickle length:", len(pickle_bytes))\nprint("Pickle restored:", pickle.loads(pickle_bytes) == data)\n\n# CSV (tabular representation)\nbuf = io.StringIO()\nwriter = csv.writer(buf)\nwriter.writerow(["name", "age", "skills"])\nwriter.writerow([data["name"], data["age"], ";".join(data["skills"])])\nprint("CSV:")\nprint(buf.getvalue())`,
                                explanations: [
                                    "JSON produces a readable text string.",
                                    "Pickle produces compact bytes and round-trips exactly.",
                                    "CSV flattens the list into a single field, losing structure."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `JSON: {"name": "Ada", "age": 36, "skills": ["Python", "C"]}\nPickle length: 87\nPickle restored: True\nCSV:\nname,age,skills\nAda,36,Python;C\r\n`,
                            explanations: [
                                "JSON preserved the structure and is human-readable.",
                                "Pickle produced a compact binary representation and round-tripped exactly.",
                                "CSV flattened the list and added a line terminator."
                            ]
                        },
                        explanations: [
                            "Execution flow: each module applies its own encoding rules to the same Python data.",
                            "The trade-offs are visible in the output: readability versus compactness versus structural fidelity.",
                            "The choice depends on which trade-off matters most for the application."
                        ]
                    }
                ],
                commonCases: [
                    "Using JSON for REST APIs and configuration files.",
                    "Using pickle for local caches and machine-learning checkpoints within a trusted environment.",
                    "Using CSV for data exchange with spreadsheets and databases.",
                    "Using plistlib for macOS and iOS integration.",
                    "Using shelve for simple persistent dictionaries in desktop tools."
                ]
            },
            {
                header: "References",
                references: [
                    "Python Documentation – pickle — Python object serialization (Comparison with json) - https://docs.python.org/3/library/pickle.html#comparison-with-json",
                    "Python Documentation – json — JSON encoder and decoder - https://docs.python.org/3/library/json.html",
                    "Python Documentation – csv — CSV File Reading and Writing - https://docs.python.org/3/library/csv.html",
                    "Python Documentation – marshal — Internal Python object serialization - https://docs.python.org/3/library/marshal.html",
                    "Python Documentation – shelve — Python object persistence - https://docs.python.org/3/library/shelve.html",
                    "Python Documentation – plistlib — Generate and parse Apple .plist files - https://docs.python.org/3/library/plistlib.html"
                ]
            }
        ]
    }
]