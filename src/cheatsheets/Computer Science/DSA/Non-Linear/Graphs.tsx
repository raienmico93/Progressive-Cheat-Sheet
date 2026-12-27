import { type Components } from "../../../../components/Documentation"

export const DSAGraphs: Components[] = [
    {
        title: "DSA Graphs",
        definitions: [
            "Core Definition: A graph is a non-linear data structure consisting of a collection of vertices and edges that represent relationships or connections between entities.",
            "Technical Definition: A graph G = (V, E) consists of a set V of vertices and a set E of edges connecting pairs of vertices. Depending on the graph model, edges may be directed or undirected, weighted or unweighted, and may allow or prohibit loops and parallel edges.",
            "Beginner-Friendly Explanation: A graph is a network of points connected by lines, where the points represent things and the connections represent relationships between them."
        ],
        lists: [
            {
                title: "Graph Terminology and Structural Properties",
                definitions: [
                    "Core Definition: Graph terminology provides the vocabulary required to describe vertices, edges, paths, connectivity, direction, weights, and structural relationships.",
                    "Technical Definition: Graph properties characterize the topology and constraints of G = (V, E), including degree, adjacency, paths, cycles, components, connectivity, density, and graph classes.",
                    "Beginner-Friendly Explanation: These are the words used to describe what the points and connections in a graph mean and how they relate to one another."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic mathematical and Python-style graph representation",
                                    code: `# Mathematical form:
# G = (V, E)

vertices = {"A", "B", "C"}

edges = {
    ("A", "B"),
    ("B", "C")
}

graph = {
    "vertices": vertices,
    "edges": edges
}`,
                                    explanations: [
                                        "V is represented by the vertices set.",
                                        "E is represented by the edges set.",
                                        "The graph dictionary groups both components.",
                                        "The representation models an undirected graph conceptually."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Inspect basic graph relationships",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A"],
    "D": ["B"]
}

# Inspect the vertices.
print("Vertices:", list(graph.keys()))

# Inspect A's neighbors.
print("Neighbors of A:", graph["A"])

# Calculate A's degree in this undirected representation.
print("Degree of A:", len(graph["A"]))`,
                                        explanations: [
                                            "The dictionary keys represent vertices.",
                                            "Each list contains adjacent vertices.",
                                            "A is adjacent to B and C.",
                                            "Therefore A has degree 2."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Vertices: ['A', 'B', 'C', 'D']
Neighbors of A: ['B', 'C']
Degree of A: 2`,
                                    explanations: [
                                        "The graph contains four vertices.",
                                        "A has two incident connections represented in its adjacency list."
                                    ]
                                },
                                explanations: [
                                    "Adjacency lists provide a direct way to inspect a vertex's neighboring vertices."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Users and friendships in social networks can be represented as vertices and relationships.",
                            "Cities and roads can be modeled as vertices and edges.",
                            "Web pages and hyperlinks can form a directed graph.",
                            "Tasks and dependencies can form directed dependency graphs.",
                            "Computers and communication links can form network graphs."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Confusing directed and undirected edges",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `graph = {
    "A": ["B"],
    "B": []
}

# This does not represent symmetric A-B connectivity.`,
                                        explanations: [
                                            "If the intended graph is undirected, B must also contain A as a neighbor.",
                                            "The current representation describes A -> B rather than an undirected connection."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `graph = {
    "A": ["B"],
    "B": ["A"]
}

# A and B are mutually adjacent.`,
                                        explanations: [
                                            "Both adjacency lists contain the other vertex.",
                                            "The representation now models an undirected edge."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always identify edge direction before implementing graph operations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Graph - https://xlinux.nist.gov/dads/HTML/graph.html",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Graph Representations",
                definitions: [
                    "Core Definition: Graph representation is the method used to encode vertices and edges in memory.",
                    "Technical Definition: Common representations include adjacency matrices, adjacency lists, edge lists, and specialized compressed or implicit representations; the appropriate choice depends on graph density and algorithmic access patterns.",
                    "Beginner-Friendly Explanation: Graph representation is simply the way a program stores which points are connected to which other points."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Adjacency list",
                                    code: `graph = {
    0: [1, 2],
    1: [0, 3],
    2: [0],
    3: [1]
}`,
                                    explanations: [
                                        "Each key represents a vertex.",
                                        "Each value is the collection of adjacent vertices."
                                    ]
                                },
                                {
                                    description: "Weighted adjacency list",
                                    code: `graph = {
    "A": [("B", 5), ("C", 2)],
    "B": [("A", 5), ("C", 1)],
    "C": [("A", 2), ("B", 1)]
}`,
                                    explanations: [
                                        "Each neighbor is represented as a tuple.",
                                        "The first tuple element is the neighboring vertex.",
                                        "The second element is the edge weight."
                                    ]
                                },
                                {
                                    description: "Adjacency matrix",
                                    code: `matrix = [
    [0, 1, 0],
    [1, 0, 1],
    [0, 1, 0]
]`,
                                    explanations: [
                                        "Rows and columns correspond to vertices.",
                                        "A 1 represents an edge in this unweighted example.",
                                        "A 0 represents no direct edge."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Build the same undirected graph using an adjacency list and matrix",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `vertices = ["A", "B", "C"]

# Adjacency list.
adjacency_list = {
    "A": ["B"],
    "B": ["A", "C"],
    "C": ["B"]
}

# Adjacency matrix.
adjacency_matrix = [
    [0, 1, 0],
    [1, 0, 1],
    [0, 1, 0]
]

print("A neighbors:", adjacency_list["A"])
print("A-B exists:", adjacency_matrix[0][1] == 1)
print("A-C exists:", adjacency_matrix[0][2] == 1)`,
                                        explanations: [
                                            "Both representations describe the same path A-B-C.",
                                            "The list directly stores A's neighbor B.",
                                            "The matrix stores the A-B relationship at row 0, column 1.",
                                            "The A-C matrix entry is zero, so no direct A-C edge exists."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `A neighbors: ['B']
A-B exists: True
A-C exists: False`,
                                    explanations: [
                                        "The two representations encode equivalent graph information."
                                    ]
                                },
                                explanations: [
                                    "The example illustrates the same graph under two different memory layouts."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Sparse road networks commonly use adjacency lists.",
                            "Dense network relationships can sometimes be represented efficiently with matrices.",
                            "Graph algorithms that process all edges often begin naturally from an edge list.",
                            "Weighted routing networks use adjacency lists containing destination and cost."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using zero as both a valid weight and an absent-edge marker",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `matrix = [
    [0, 0],
    [0, 0]
]

# This representation cannot distinguish:
# no edge
# from
# a valid zero-weight edge.`,
                                        explanations: [
                                            "Zero can represent a legitimate edge weight.",
                                            "A separate infinity or sentinel convention is needed when zero-weight edges are valid."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `INF = float("inf")

matrix = [
    [0, 0],
    [0, 0]
]

# Conceptually distinguish the absence of an edge
# using INF in an algorithm-specific distance matrix.`,
                                        explanations: [
                                            "The representation or algorithm should explicitly distinguish absent edges from zero-cost edges."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Representation conventions must be compatible with the graph's valid weight domain."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Graph - https://xlinux.nist.gov/dads/HTML/graph.html",
                            "MIT OpenCourseWare — Introduction to Algorithms Lecture Notes - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/pages/lecture-notes/",
                            "Python Data Structures Documentation - https://docs.python.org/3/tutorial/datastructures.html"
                        ]
                    }
                ]
            },

            {
                title: "Breadth-First Search (BFS)",
                definitions: [
                    "Core Definition: Breadth-first search explores a graph by visiting vertices in increasing distance from a starting vertex.",
                    "Technical Definition: BFS systematically explores adjacent vertices before proceeding to vertices at greater depth and is typically implemented using a FIFO queue; in an unweighted graph it can compute shortest path distances measured in number of edges from the source.",
                    "Beginner-Friendly Explanation: BFS explores nearby nodes first, then nodes one step farther away, similar to ripples spreading outward from a starting point."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Standard BFS traversal",
                                    code: `from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])

    while queue:
        node = queue.popleft()

        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return visited`,
                                    explanations: [
                                        "visited prevents repeated exploration.",
                                        "deque provides an efficient FIFO queue.",
                                        "popleft() removes the oldest queued vertex.",
                                        "Unvisited neighbors are discovered and enqueued."
                                    ]
                                },
                                {
                                    description: "BFS shortest-distance computation",
                                    code: `from collections import deque

def bfs_distances(graph, start):
    distance = {start: 0}
    queue = deque([start])

    while queue:
        node = queue.popleft()

        for neighbor in graph[node]:
            if neighbor not in distance:
                distance[neighbor] = distance[node] + 1
                queue.append(neighbor)

    return distance`,
                                    explanations: [
                                        "The source has distance zero.",
                                        "Every newly discovered neighbor has distance one greater than the current vertex.",
                                        "Because BFS proceeds by levels, the first assigned distance is minimal in an unweighted graph."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Perform BFS traversal",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `from collections import deque

graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "E"],
    "D": ["B"],
    "E": ["C"]
}

def bfs(graph, start):
    visited = {start}
    queue = deque([start])
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return order

print("BFS:", bfs(graph, "A"))`,
                                        explanations: [
                                            "A is visited first.",
                                            "B and C are discovered from A.",
                                            "D is discovered from B, and E is discovered from C.",
                                            "The queue ensures vertices are processed by increasing distance from A."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `BFS: ['A', 'B', 'C', 'D', 'E']`,
                                    explanations: [
                                        "A is at distance 0.",
                                        "B and C are at distance 1.",
                                        "D and E are at distance 2.",
                                        "The adjacency ordering determines the ordering between vertices at the same level."
                                    ]
                                },
                                explanations: [
                                    "BFS guarantees level ordering, but when multiple same-level vertices exist, exact output order depends on neighbor iteration order."
                                ]
                            },
                            {
                                description: "Find shortest distances in an unweighted graph",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `from collections import deque

graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C", "E"],
    "E": ["D"]
}

def bfs_distances(graph, start):
    distance = {start: 0}
    queue = deque([start])

    while queue:
        node = queue.popleft()

        for neighbor in graph[node]:
            if neighbor not in distance:
                distance[neighbor] = distance[node] + 1
                queue.append(neighbor)

    return distance

print(bfs_distances(graph, "A"))`,
                                        explanations: [
                                            "A receives distance zero.",
                                            "B and C receive distance one.",
                                            "D receives distance two.",
                                            "E receives distance three through D."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `{'A': 0, 'B': 1, 'C': 1, 'D': 2, 'E': 3}`,
                                    explanations: [
                                        "The values represent minimum numbers of edges from A."
                                    ]
                                },
                                explanations: [
                                    "BFS is suitable because every edge has equal cost."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Social-network analysis can find users within a fixed number of connections.",
                            "Unweighted maze solving can find a path using the fewest moves.",
                            "Network analysis can find minimum-hop routes.",
                            "Bipartite graph testing can assign alternating levels to vertices."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using a stack instead of a queue",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def bfs(graph, start):
    visited = {start}
    stack = [start]

    while stack:
        node = stack.pop()

        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                stack.append(neighbor)

    return visited`,
                                        explanations: [
                                            "pop() removes the newest item and creates LIFO behavior.",
                                            "That structure is associated with DFS rather than standard BFS.",
                                            "The traversal loses BFS level-order semantics."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `from collections import deque

def bfs(graph, start):
    visited = {start}
    queue = deque([start])

    while queue:
        node = queue.popleft()

        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return visited`,
                                        explanations: [
                                            "popleft() removes the oldest item.",
                                            "The queue therefore implements FIFO behavior required by BFS."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The central implementation distinction between BFS and iterative DFS is FIFO versus LIFO."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Breadth-First Search - https://xlinux.nist.gov/dads/HTML/breadthfirst.html",
                            "Python collections.deque Documentation - https://docs.python.org/3/library/collections.html#collections.deque",
                            "MIT OpenCourseWare — Breadth-First Search - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-13-breadth-first-search/"
                        ]
                    }
                ]
            },

            {
                title: "Depth-First Search (DFS)",
                definitions: [
                    "Core Definition: Depth-first search explores a graph by following one path as deeply as possible before backtracking.",
                    "Technical Definition: DFS systematically marks vertices as discovered and finished, using recursion or an explicit stack, and forms a depth-first forest over a graph.",
                    "Beginner-Friendly Explanation: DFS follows one branch deep into the graph before going back and trying another branch."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Recursive DFS",
                                    code: `def dfs(graph, node, visited):
    visited.add(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)`,
                                    explanations: [
                                        "The current node is marked visited.",
                                        "Every unvisited neighbor is recursively explored.",
                                        "Recursion provides the implicit stack."
                                    ]
                                },
                                {
                                    description: "Iterative DFS",
                                    code: `def dfs_iterative(graph, start):
    visited = {start}
    stack = [start]

    while stack:
        node = stack.pop()

        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                stack.append(neighbor)

    return visited`,
                                    explanations: [
                                        "The list is used as a LIFO stack.",
                                        "pop() removes the latest inserted vertex.",
                                        "Explicit stack management avoids recursion for the main traversal."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Perform recursive DFS",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["E"],
    "D": [],
    "E": []
}

def dfs(graph, node, visited, order):
    visited.add(node)
    order.append(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited, order)

order = []
dfs(graph, "A", set(), order)

print("DFS:", order)`,
                                        explanations: [
                                            "DFS begins at A.",
                                            "The algorithm follows B before C because B appears first in A's adjacency list.",
                                            "D is fully explored before returning to A.",
                                            "The traversal then explores C and E."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `DFS: ['A', 'B', 'D', 'C', 'E']`,
                                    explanations: [
                                        "DFS follows the A -> B -> D branch before returning to explore C -> E."
                                    ]
                                },
                                explanations: [
                                    "Traversal order is not uniquely defined; neighbor ordering can change the exact DFS sequence."
                                ]
                            }, {
                                description: "Use DFS to discover connected components",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `graph = {
    1: [2],
    2: [1, 3],
    3: [2],
    4: [5],
    5: [4],
    6: []
}

def dfs(graph, node, visited, component):
    visited.add(node)
    component.append(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited, component)

def connected_components(graph):
    visited = set()
    components = []

    for node in graph:
        if node not in visited:
            component = []
            dfs(graph, node, visited, component)
            components.append(component)

    return components

print("Components:", connected_components(graph))`,
                                        explanations: [
                                            "The first DFS finds vertices 1, 2, and 3.",
                                            "The next unvisited vertex 4 begins another component.",
                                            "Vertex 5 joins component 4.",
                                            "Vertex 6 is isolated and becomes a component by itself."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Components: [[1, 2, 3], [4, 5], [6]]`,
                                    explanations: ["Each inner list represents one connected component."]
                                },
                                explanations: [
                                    "Repeated DFS from unvisited vertices partitions an undirected graph into connected components."
                                ]
                            }
                        ]
                    },
                    
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "DFS can explore directories and dependency structures.",
                            "Compilers can use DFS-based graph traversals for dependency analysis.",
                            "Network analysis can identify connected components.",
                            "Puzzle and backtracking problems often use DFS-like exploration."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Omitting visited tracking",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def dfs(graph, node):
    for neighbor in graph[node]:
        dfs(graph, neighbor)

# Cycles can cause infinite recursion.`,
                                        explanations: [
                                            "A graph may contain cycles.",
                                            "Without visited tracking, DFS can repeatedly revisit the same vertices.",
                                            "The function can eventually exceed recursion depth."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def dfs(graph, node, visited):
    if node in visited:
        return

    visited.add(node)

    for neighbor in graph[node]:
        dfs(graph, neighbor, visited)`,
                                        explanations: [
                                            "The visited set prevents repeated exploration.",
                                            "Already processed vertices terminate immediately."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Unlike a tree, a general graph can contain cycles, so visited tracking is fundamental."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Depth-First Search - https://xlinux.nist.gov/dads/HTML/depthfirst.html",
                            "Python sys Documentation — Recursion Limit - https://docs.python.org/3/library/sys.html#sys.setrecursionlimit",
                            "MIT OpenCourseWare — Depth-First Search and Topological Sorting - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-14-depth-first-search-dfs-topological-sort/"
                        ]
                    }
                ]
            },

            {
                title: "Shortest Paths and Edge Relaxation",
                definitions: [
                    "Core Definition: A shortest-path problem seeks a minimum-cost route between vertices according to edge weights.",
                    "Technical Definition: Shortest-path algorithms maintain tentative distances and repeatedly perform relaxation, attempting to improve dist[v] using an edge (u, v) according to dist[v] > dist[u] + w(u,v).",
                    "Beginner-Friendly Explanation: A shortest-path algorithm tries to determine the cheapest or fewest-step way to travel from one point to another."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General relaxation",
                                    code: `if distance[u] + weight < distance[v]:
    distance[v] = distance[u] + weight
    predecessor[v] = u`,
                                    explanations: [
                                        "distance[u] is the best known distance to u.",
                                        "weight is the edge cost from u to v.",
                                        "The candidate path is distance[u] + weight.",
                                        "If the candidate improves v, the distance and predecessor are updated."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Perform one relaxation step",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `distance = {
    "A": 0,
    "B": float("inf")
}

predecessor = {
    "A": None,
    "B": None
}

weight = 5

if distance["A"] + weight < distance["B"]:
    distance["B"] = distance["A"] + weight
    predecessor["B"] = "A"

print("Distance to B:", distance["B"])
print("Predecessor of B:", predecessor["B"])`,
                                        explanations: [
                                            "A initially has distance zero.",
                                            "The edge A -> B costs 5.",
                                            "The candidate distance to B is 0 + 5.",
                                            "Infinity is larger than 5, so B is updated."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Distance to B: 5
Predecessor of B: A`,
                                    explanations: [
                                        "The relaxation establishes A as B's predecessor and distance 5 as the best known route."
                                    ]
                                },
                                explanations: [
                                    "Relaxation is a central primitive underlying several shortest-path algorithms."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Navigation applications use weighted shortest paths for travel cost estimation.",
                            "Packet-routing systems can model communication costs as edge weights.",
                            "Logistics systems can optimize routes according to time, fuel, distance, or monetary cost.",
                            "Dependency analysis can model transition costs between states."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using a finite sentinel that can be mistaken for a real distance",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `distance = {
    "A": 0,
    "B": 999
}

# 999 might be a legitimate path cost.`,
                                        explanations: [
                                            "A finite magic number may be smaller than an actual valid path.",
                                            "This can cause incorrect comparisons."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `distance = {
    "A": 0,
    "B": float("inf")
}

# Infinity represents an initially unreachable distance.`,
                                        explanations: [
                                            "float('inf') avoids choosing an arbitrary finite upper bound in ordinary algorithmic implementations."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use a semantically appropriate infinity representation unless a problem explicitly defines a safe finite bound."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — DAG Shortest Paths - https://xlinux.nist.gov/dads/HTML/dagShortPath.html",
                            "MIT OpenCourseWare — Single-Source Shortest Paths - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-15-single-source-shortest-paths/",
                            "MIT OpenCourseWare — Dijkstra - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-16-dijkstra/",
                            "MIT OpenCourseWare — Bellman-Ford - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-17-bellman-ford/"
                        ]
                    }
                ]
            },

            {
                title: "Dijkstra's Algorithm",
                definitions: [
                    "Core Definition: Dijkstra's algorithm computes shortest paths from a source vertex in a graph with non-negative edge weights.",
                    "Technical Definition: Dijkstra maintains tentative distances and repeatedly selects the unprocessed vertex with minimum tentative distance, then relaxes its outgoing edges; with a binary heap priority queue, a common implementation runs in O((V + E) log V) under standard assumptions.",
                    "Beginner-Friendly Explanation: Dijkstra repeatedly chooses the currently cheapest unexplored location and uses it to improve the estimated cost of reaching nearby locations."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Dijkstra using heapq",
                                    code: `import heapq

def dijkstra(graph, source):
    distance = {node: float("inf") for node in graph}
    distance[source] = 0

    heap = [(0, source)]

    while heap:
        current_distance, node = heapq.heappop(heap)

        if current_distance != distance[node]:
            continue

        for neighbor, weight in graph[node]:
            candidate = current_distance + weight

            if candidate < distance[neighbor]:
                distance[neighbor] = candidate
                heapq.heappush(heap, (candidate, neighbor))

    return distance`,
                                    explanations: [
                                        "distance stores the best known source distance.",
                                        "heap stores candidate vertices ordered by tentative distance.",
                                        "Stale entries are ignored when their stored distance no longer equals the current best distance.",
                                        "Each improving relaxation inserts a new priority-queue entry."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Find shortest distances from A",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `import heapq

graph = {
    "A": [("B", 4), ("C", 1)],
    "B": [("D", 1)],
    "C": [("B", 2), ("D", 5)],
    "D": []
}

def dijkstra(graph, source):
    distance = {node: float("inf") for node in graph}
    distance[source] = 0

    heap = [(0, source)]

    while heap:
        current_distance, node = heapq.heappop(heap)

        if current_distance != distance[node]:
            continue

        for neighbor, weight in graph[node]:
            candidate = current_distance + weight

            if candidate < distance[neighbor]:
                distance[neighbor] = candidate
                heapq.heappush(heap, (candidate, neighbor))

    return distance

print(dijkstra(graph, "A"))`,
                                        explanations: [
                                            "A begins at distance zero.",
                                            "C is reached from A with cost 1.",
                                            "C reaches B with additional cost 2, giving B cost 3, which improves B's direct cost 4.",
                                            "B then reaches D with additional cost 1, giving D cost 4."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `{'A': 0, 'B': 3, 'C': 1, 'D': 4}`,
                                    explanations: [
                                        "The shortest route to B is A -> C -> B with cost 3.",
                                        "The shortest route to D is A -> C -> B -> D with cost 4."
                                    ]
                                },
                                explanations: [
                                    "The algorithm succeeds because every edge weight is non-negative."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Road-network routing can use non-negative travel costs.",
                            "Network routing can minimize latency or transmission cost when edge costs are non-negative.",
                            "Game AI can calculate movement costs across weighted maps."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using Dijkstra with negative edge weights",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `graph = {
    "A": [("B", 2)],
    "B": [("C", -5)],
    "A2": []
}

# Dijkstra's standard correctness assumptions
# are violated by the negative edge.`,
                                        explanations: [
                                            "Negative weights can invalidate the greedy finalization property used by standard Dijkstra.",
                                            "Bellman-Ford is the conventional alternative when negative weights must be supported."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `graph = {
    "A": [("B", 2)],
    "B": [("C", 3)],
    "C": []
}

# All edge weights are non-negative.
# Dijkstra is appropriate here.`,
                                        explanations: [
                                            "Every edge has a weight greater than or equal to zero.",
                                            "The standard Dijkstra correctness condition is satisfied."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always inspect edge-weight restrictions before selecting Dijkstra."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python heapq Documentation - https://docs.python.org/3/library/heapq.html",
                            "MIT OpenCourseWare — Dijkstra - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-16-dijkstra/",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Bellman-Ford Algorithm",
                definitions: [
                    "Core Definition: Bellman-Ford computes single-source shortest paths while supporting negative edge weights and detecting reachable negative-weight cycles.",
                    "Technical Definition: Bellman-Ford repeatedly relaxes every edge for up to V - 1 rounds; if any edge can still be relaxed after those rounds, a reachable negative cycle exists under the standard formulation.",
                    "Beginner-Friendly Explanation: Bellman-Ford repeatedly checks every connection to improve route estimates and can detect situations where continually getting cheaper would never end."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Bellman-Ford using an edge list",
                                    code: `def bellman_ford(vertices, edges, source):
    distance = {vertex: float("inf") for vertex in vertices}
    distance[source] = 0

    for _ in range(len(vertices) - 1):
        changed = False

        for u, v, weight in edges:
            if distance[u] != float("inf") and distance[u] + weight < distance[v]:
                distance[v] = distance[u] + weight
                changed = True

        if not changed:
            break

    for u, v, weight in edges:
        if distance[u] != float("inf") and distance[u] + weight < distance[v]:
            raise ValueError("Reachable negative-weight cycle")

    return distance`,
                                    explanations: [
                                        "distance stores tentative shortest distances.",
                                        "Each pass relaxes every edge.",
                                        "The changed flag allows early termination.",
                                        "The final pass checks for a reachable negative cycle."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compute shortest paths with a negative edge",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `vertices = {"A", "B", "C", "D"}

edges = [
    ("A", "B", 4),
    ("A", "C", 5),
    ("B", "C", -2),
    ("C", "D", 3)
]

def bellman_ford(vertices, edges, source):
    distance = {vertex: float("inf") for vertex in vertices}
    distance[source] = 0

    for _ in range(len(vertices) - 1):
        changed = False

        for u, v, weight in edges:
            if distance[u] != float("inf") and distance[u] + weight < distance[v]:
                distance[v] = distance[u] + weight
                changed = True

        if not changed:
            break

    for u, v, weight in edges:
        if distance[u] != float("inf") and distance[u] + weight < distance[v]:
            raise ValueError("Reachable negative-weight cycle")

    return distance

print(bellman_ford(vertices, edges, "A"))`,
                                        explanations: [
                                            "A reaches B with cost 4.",
                                            "A reaches C directly with cost 5.",
                                            "B reaches C with additional cost -2, improving C to 2.",
                                            "C reaches D with additional cost 3, producing D = 5.",
                                            "No negative cycle exists in this graph."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `{'A': 0, 'B': 4, 'C': 2, 'D': 5}`,
                                    explanations: [
                                        "The negative edge B -> C is safely incorporated by repeated relaxation.",
                                        "The shortest path to C is A -> B -> C with cost 2."
                                    ]
                                },
                                explanations: [
                                    "Bellman-Ford is appropriate because the graph contains a negative edge."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Currency-conversion graphs can contain negative logarithmic edge values and use negative-cycle detection conceptually for arbitrage analysis.",
                            "Network models with gains or credits can produce negative edge costs.",
                            "Constraint systems can be modeled with difference constraints."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Failing to detect negative cycles",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `for _ in range(len(vertices) - 1):
    for u, v, weight in edges:
        if distance[u] + weight < distance[v]:
            distance[v] = distance[u] + weight

# No additional negative-cycle check.`,
                                        explanations: [
                                            "Shortest-path values may continue decreasing if a reachable negative cycle exists.",
                                            "Without the final scan, the implementation may incorrectly report finite shortest distances."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `for u, v, weight in edges:
    if distance[u] != float("inf") and distance[u] + weight < distance[v]:
        raise ValueError("Reachable negative-weight cycle")`,
                                        explanations: [
                                            "The extra scan detects an improvement after V - 1 passes.",
                                            "Such an improvement implies a reachable negative cycle in the standard Bellman-Ford setting."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Negative-cycle detection is an essential part of a complete Bellman-Ford implementation when cycles matter."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Bellman-Ford - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-17-bellman-ford/",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "NIST Dictionary of Algorithms and Data Structures — DAG Shortest Paths - https://xlinux.nist.gov/dads/HTML/dagShortPath.html"
                        ]
                    }
                ]
            },

            {
                title: "Minimum Spanning Trees (MST)",
                definitions: [
                    "Core Definition: A minimum spanning tree is a spanning tree of a connected weighted undirected graph whose total edge weight is minimum.",
                    "Technical Definition: An MST is a minimum-weight spanning tree containing every vertex of the graph; Kruskal's and Prim's algorithms are classic greedy methods for constructing one.",
                    "Beginner-Friendly Explanation: An MST connects all locations using the smallest possible total connection cost without creating cycles."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Kruskal's algorithm with DSU",
                                    code: `edges.sort(key=lambda edge: edge[2])

for u, v, weight in edges:
    if find(u) != find(v):
        union(u, v)
        mst.append((u, v, weight))`,
                                    explanations: [
                                        "Edges are sorted by increasing weight.",
                                        "find() determines component membership.",
                                        "An edge is accepted only when its endpoints belong to different components.",
                                        "union() merges the resulting components."
                                    ]
                                },
                                {
                                    description: "Prim's algorithm using heapq",
                                    code: `import heapq

heap = [(0, start, None)]

while heap:
    weight, node, parent = heapq.heappop(heap)

    if node in visited:
        continue

    visited.add(node)

    if parent is not None:
        mst.append((parent, node, weight))

    for neighbor, edge_weight in graph[node]:
        if neighbor not in visited:
            heapq.heappush(heap, (edge_weight, neighbor, node))`,
                                    explanations: [
                                        "The heap chooses the cheapest frontier edge.",
                                        "Visited vertices form the growing tree.",
                                        "Each accepted edge connects a new vertex to the current tree."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Find an MST using Kruskal's algorithm",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `edges = [
    ("A", "B", 4),
    ("A", "C", 3),
    ("B", "C", 1),
    ("B", "D", 2),
    ("C", "D", 5)
]

parent = {vertex: vertex for vertex in "ABCD"}

def find(vertex):
    while parent[vertex] != vertex:
        parent[vertex] = parent[parent[vertex]]
        vertex = parent[vertex]

    return vertex

def union(a, b):
    root_a = find(a)
    root_b = find(b)

    if root_a != root_b:
        parent[root_b] = root_a
        return True

    return False

mst = []
total_weight = 0

for u, v, weight in sorted(edges, key=lambda edge: edge[2]):
    if union(u, v):
        mst.append((u, v, weight))
        total_weight += weight

print("MST:", mst)
print("Total weight:", total_weight)`,
                                        explanations: [
                                            "Edges are considered in weight order: 1, 2, 3, 4, 5.",
                                            "B-C with weight 1 is accepted.",
                                            "B-D with weight 2 is accepted.",
                                            "A-C with weight 3 is accepted and connects the remaining component.",
                                            "A-B with weight 4 would create a cycle, so it is rejected.",
                                            "C-D with weight 5 is also unnecessary."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `MST: [('B', 'C', 1), ('B', 'D', 2), ('A', 'C', 3)]
Total weight: 6`,
                                    explanations: [
                                        "The chosen three edges connect all four vertices.",
                                        "Three edges are required because a spanning tree on four vertices contains V - 1 = 3 edges.",
                                        "Their total weight is 1 + 2 + 3 = 6."
                                    ]
                                },
                                explanations: [
                                    "Kruskal's algorithm rejects edges that would create cycles."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Telecommunication network design can use MSTs to minimize infrastructure connection cost.",
                            "Electrical network planning can use MST-like optimization to connect locations economically.",
                            "Cluster-analysis techniques can derive groups from MST edge structure.",
                            "Road and pipeline planning can use spanning structures when total connection cost is the primary objective."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Confusing MST with shortest paths",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect assumption:
# MST guarantees the shortest route
# between every pair of vertices.`,
                                        explanations: [
                                            "MST minimizes total tree weight.",
                                            "The unique route between two vertices in the MST is not necessarily their shortest path in the original graph."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `# Use a shortest-path algorithm when
# the problem asks for minimum distance
# between a source and destination.
#
# Use an MST algorithm when the problem
# asks for minimum total network connection cost.`,
                                        explanations: [
                                            "The objective function determines the appropriate algorithm."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "MST and shortest-path optimization solve different problems."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Minimum Spanning Tree - https://xlinux.nist.gov/dads/HTML/minimumSpanningTree.html",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Disjoint Set Union (Union-Find)",
                definitions: [
                    "Core Definition: Disjoint Set Union is a data structure that maintains a collection of mutually disjoint sets and efficiently supports finding set representatives and merging sets.",
                    "Technical Definition: DSU maintains a partition of elements using parent pointers, commonly enhanced with path compression and union by rank or size; it is particularly useful for Kruskal's MST algorithm and dynamic connectivity.",
                    "Beginner-Friendly Explanation: DSU keeps track of which items belong to the same group and lets you quickly combine two groups."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "DSU with path compression and union by size",
                                    code: `class DSU:
    def __init__(self, items):
        self.parent = {item: item for item in items}
        self.size = {item: 1 for item in items}

    def find(self, item):
        if self.parent[item] != item:
            self.parent[item] = self.find(self.parent[item])

        return self.parent[item]

    def union(self, a, b):
        root_a = self.find(a)
        root_b = self.find(b)

        if root_a == root_b:
            return False

        if self.size[root_a] < self.size[root_b]:
            root_a, root_b = root_b, root_a

        self.parent[root_b] = root_a
        self.size[root_a] += self.size[root_b]

        return True`,
                                    explanations: [
                                        "Each item initially represents its own set.",
                                        "find() follows parent pointers to a representative.",
                                        "Path compression shortens future find paths.",
                                        "union() merges roots and uses set size to control tree growth."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Merge groups and test connectivity",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class DSU:
    def __init__(self, items):
        self.parent = {item: item for item in items}
        self.size = {item: 1 for item in items}

    def find(self, item):
        if self.parent[item] != item:
            self.parent[item] = self.find(self.parent[item])

        return self.parent[item]

    def union(self, a, b):
        root_a = self.find(a)
        root_b = self.find(b)

        if root_a == root_b:
            return False

        if self.size[root_a] < self.size[root_b]:
            root_a, root_b = root_b, root_a

        self.parent[root_b] = root_a
        self.size[root_a] += self.size[root_b]

        return True

dsu = DSU([1, 2, 3, 4])

dsu.union(1, 2)
dsu.union(2, 3)

print("1 and 3 connected:", dsu.find(1) == dsu.find(3))
print("1 and 4 connected:", dsu.find(1) == dsu.find(4))`,
                                        explanations: [
                                            "Initially all four elements are separate sets.",
                                            "union(1, 2) creates a group containing 1 and 2.",
                                            "union(2, 3) expands that group to contain 1, 2, and 3.",
                                            "Element 4 remains separate."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `1 and 3 connected: True
1 and 4 connected: False`,
                                    explanations: [
                                        "1 and 3 share the same representative.",
                                        "4 has a different representative."
                                    ]
                                },
                                explanations: [
                                    "DSU answers connectivity questions without explicitly traversing the original graph."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Kruskal's algorithm uses DSU to determine whether an edge joins two existing components.",
                            "Dynamic connectivity systems can use DSU to merge groups of related entities.",
                            "Clustering procedures can use DSU to maintain membership sets."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Unioning arbitrary nodes without finding their roots",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def union(a, b):
    parent[b] = a

# This may attach a node beneath a non-root
# and violate intended union-by-size/rank logic.`,
                                        explanations: [
                                            "The implementation should merge representative roots.",
                                            "Ignoring roots can produce incorrect set metadata and weaken balancing guarantees."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def union(a, b):
    root_a = find(a)
    root_b = find(b)

    if root_a == root_b:
        return False

    parent[root_b] = root_a
    return True`,
                                        explanations: [
                                            "find() retrieves representatives before the merge.",
                                            "The roots are then connected."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "DSU correctness depends on maintaining the parent forest invariant."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures"
                        ]
                    }
                ]
            },

            {
                title: "Topological Sorting and Directed Acyclic Graphs (DAGs)",
                definitions: [
                    "Core Definition: Topological sorting produces a linear ordering of vertices in a directed acyclic graph such that every directed edge points from an earlier vertex to a later vertex.",
                    "Technical Definition: A topological order of a DAG is an ordering of vertices satisfying u before v for every edge u -> v; it exists exactly when the directed graph is acyclic.",
                    "Beginner-Friendly Explanation: Topological sorting creates an order in which tasks can be completed without doing something before its prerequisites."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Kahn's algorithm",
                                    code: `from collections import deque

def topological_sort(graph):
    indegree = {node: 0 for node in graph}

    for node in graph:
        for neighbor in graph[node]:
            indegree[neighbor] += 1

    queue = deque(
        node for node in graph
        if indegree[node] == 0
    )

    order = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor in graph[node]:
            indegree[neighbor] -= 1

            if indegree[neighbor] == 0:
                queue.append(neighbor)

    if len(order) != len(graph):
        raise ValueError("Graph contains a cycle")

    return order`,
                                    explanations: [
                                        "indegree counts incoming edges.",
                                        "Vertices with no prerequisites enter the queue.",
                                        "Removing a vertex conceptually removes its outgoing dependency edges.",
                                        "A neighbor enters the queue when its indegree becomes zero.",
                                        "If not all vertices are processed, a cycle exists."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Schedule tasks using Kahn's algorithm",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `from collections import deque

graph = {
    "Learn Python": ["Build Project"],
    "Study DSA": ["Build Project"],
    "Build Project": ["Deploy"],
    "Deploy": []
}

def topological_sort(graph):
    indegree = {node: 0 for node in graph}

    for node in graph:
        for neighbor in graph[node]:
            indegree[neighbor] += 1

    queue = deque(
        node for node in graph
        if indegree[node] == 0
    )

    order = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor in graph[node]:
            indegree[neighbor] -= 1

            if indegree[neighbor] == 0:
                queue.append(neighbor)

    if len(order) != len(graph):
        raise ValueError("Graph contains a cycle")

    return order

print(topological_sort(graph))`,
                                        explanations: [
                                            "Learn Python and Study DSA have no prerequisites.",
                                            "Build Project depends on both.",
                                            "Deploy depends on Build Project.",
                                            "Therefore prerequisites must precede dependent tasks."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `['Learn Python', 'Study DSA', 'Build Project', 'Deploy']`,
                                    explanations: [
                                        "Both prerequisite-free tasks appear before Build Project.",
                                        "Build Project appears before Deploy.",
                                        "The exact ordering of the two independent prerequisites can vary."
                                    ]
                                },
                                explanations: [
                                    "A topological ordering is often non-unique."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Software build systems use topological ordering to compile dependencies before dependent components.",
                            "Course planning can order subjects according to prerequisite relationships.",
                            "Package managers can determine installation order from dependency graphs.",
                            "Workflow systems can schedule tasks according to prerequisites."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Attempting topological sorting on a cyclic graph",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `graph = {
    "A": ["B"],
    "B": ["C"],
    "C": ["A"]
}

# No valid topological ordering exists.`,
                                        explanations: [
                                            "A depends on B, B depends on C, and C depends on A.",
                                            "Each vertex ultimately depends on itself through the cycle."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `graph = {
    "A": ["B"],
    "B": ["C"],
    "C": []
}

# A -> B -> C is a valid DAG ordering.`,
                                        explanations: [
                                            "There is no directed cycle.",
                                            "A can precede B, and B can precede C."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Cycle detection is a prerequisite for interpreting topological-sort failure correctly."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Topological Sort - https://xlinux.nist.gov/dads/HTML/topologicalSort.html",
                            "NIST Dictionary of Algorithms and Data Structures — Topological Order - https://xlinux.nist.gov/dads/HTML/topologicalOrder.html",
                            "MIT OpenCourseWare — DFS and Topological Sorting - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-14-depth-first-search-dfs-topological-sort/"
                        ]
                    }
                ]
            },

            {
                title: "Cycle Detection",
                definitions: [
                    "Core Definition: Cycle detection determines whether a graph contains a cyclic sequence of edges and vertices.",
                    "Technical Definition: Cycle detection uses graph traversal with structural state such as parent tracking for undirected graphs or recursion-stack/three-color state for directed graphs.",
                    "Beginner-Friendly Explanation: Cycle detection checks whether you can follow connections and eventually return to where you started in a way that forms a loop."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Directed cycle detection with DFS states",
                                    code: `def has_cycle(graph):
    state = {node: 0 for node in graph}

    def dfs(node):
        state[node] = 1

        for neighbor in graph[node]:
            if state[neighbor] == 1:
                return True

            if state[neighbor] == 0 and dfs(neighbor):
                return True

        state[node] = 2
        return False

    return any(
        state[node] == 0 and dfs(node)
        for node in graph
    )`,
                                    explanations: [
                                        "State 0 means unvisited.",
                                        "State 1 means currently active in the recursion stack.",
                                        "State 2 means completely processed.",
                                        "An edge to a gray node identifies a directed cycle."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Detect a directed cycle",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `graph = {
    "A": ["B"],
    "B": ["C"],
    "C": ["A"],
    "D": []
}

def has_cycle(graph):
    state = {node: 0 for node in graph}

    def dfs(node):
        state[node] = 1

        for neighbor in graph[node]:
            if state[neighbor] == 1:
                return True

            if state[neighbor] == 0 and dfs(neighbor):
                return True

        state[node] = 2
        return False

    for node in graph:
        if state[node] == 0 and dfs(node):
            return True

    return False

print("Contains cycle:", has_cycle(graph))`,
                                        explanations: [
                                            "DFS enters A, then B, then C.",
                                            "C points back to A.",
                                            "A is still active when C reaches it.",
                                            "Therefore a cycle exists."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Contains cycle: True`,
                                    explanations: [
                                        "The directed cycle is A -> B -> C -> A."
                                    ]
                                },
                                explanations: [
                                    "The active-recursion-stack concept is central to directed DFS cycle detection."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Build systems detect circular dependencies before compiling.",
                            "Package-management systems detect circular dependency chains.",
                            "Workflow engines reject impossible circular prerequisites.",
                            "Deadlock analysis can model waiting relationships as directed graphs."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Treating every visited neighbor as a cycle in an undirected graph",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# In an undirected graph:
# A -> B is immediately represented as
# both A -> B and B -> A.
#
# Treating B's edge back to A as a cycle
# creates a false positive.`,
                                        explanations: [
                                            "The edge leading back to the immediate parent is expected.",
                                            "The parent must be excluded from cycle detection."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def dfs(node, parent):
    visited.add(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            if dfs(neighbor, node):
                return True
        elif neighbor != parent:
            return True

    return False`,
                                        explanations: [
                                            "The parent edge is intentionally ignored.",
                                            "A visited neighbor that is not the parent indicates another connection forming a cycle."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The directed and undirected cycle-detection invariants are different."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Depth-First Search - https://xlinux.nist.gov/dads/HTML/depthfirst.html",
                            "NIST Dictionary of Algorithms and Data Structures — Topological Sort - https://xlinux.nist.gov/dads/HTML/topologicalSort.html",
                            "MIT OpenCourseWare — DFS and Topological Sorting - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/resources/lecture-14-depth-first-search-dfs-topological-sort/"
                        ]
                    }
                ]
            },

            {
                title: "Strongly Connected Components (SCC)",
                definitions: [
                    "Core Definition: A strongly connected component is a maximal set of vertices in a directed graph such that every vertex is reachable from every other vertex in the component.",
                    "Technical Definition: SCC algorithms partition a directed graph into maximal mutually reachable vertex sets; Kosaraju's algorithm and Tarjan's algorithm are standard linear-time approaches.",
                    "Beginner-Friendly Explanation: An SCC is a group of points in a directed network where every point can eventually reach every other point in the same group."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Kosaraju-style outline",
                                    code: `# Phase 1:
# Run DFS on the original graph
# and record vertices by finishing time.

# Phase 2:
# Reverse every edge.

# Phase 3:
# Process vertices in decreasing finishing-time order
# and run DFS on the reversed graph.`,
                                    explanations: [
                                        "The first DFS establishes an order related to component dependencies.",
                                        "The transpose reverses all directed edges.",
                                        "DFS on the transpose in the appropriate order recovers SCC boundaries."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Find SCCs using a compact Kosaraju implementation",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `graph = {
    1: [2],
    2: [3],
    3: [1, 4],
    4: [5],
    5: [4]
}

def reverse_graph(graph):
    reversed_graph = {node: [] for node in graph}

    for node in graph:
        for neighbor in graph[node]:
            reversed_graph[neighbor].append(node)

    return reversed_graph

def dfs(graph, node, visited, order):
    visited.add(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited, order)

    order.append(node)

def collect(graph, node, visited, component):
    visited.add(node)
    component.append(node)

    for neighbor in graph[node]:
        if neighbor not in visited:
            collect(graph, neighbor, visited, component)

def kosaraju(graph):
    visited = set()
    order = []

    for node in graph:
        if node not in visited:
            dfs(graph, node, visited, order)

    reversed_graph = reverse_graph(graph)

    visited.clear()
    components = []

    for node in reversed(order):
        if node not in visited:
            component = []
            collect(reversed_graph, node, visited, component)
            components.append(component)

    return components

print("SCCs:", kosaraju(graph))`,
                                        explanations: [
                                            "Vertices 1, 2, and 3 form a cycle and therefore one SCC.",
                                            "Vertices 4 and 5 form another cycle and therefore another SCC.",
                                            "The reversed graph is used in the second phase."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `SCCs: [[1, 2, 3], [4, 5]]`,
                                    explanations: [
                                        "1, 2, and 3 are mutually reachable.",
                                        "4 and 5 are mutually reachable.",
                                        "There is no reverse reachability connecting the two groups into one SCC."
                                    ]
                                },
                                explanations: [
                                    "Kosaraju demonstrates how two DFS passes can partition a directed graph into maximal mutually reachable components."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Dependency analysis can identify mutually dependent modules.",
                            "Web graphs can reveal strongly interconnected groups of pages.",
                            "Control-flow analysis can identify cyclic regions in directed program graphs."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Failing to reverse every directed edge",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect:
# Keep the original graph in the second phase.

reversed_graph = graph

# Kosaraju requires the transpose graph.`,
                                        explanations: [
                                            "The second DFS phase depends on reversed edges.",
                                            "Using the original graph breaks the SCC decomposition logic."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `reversed_graph = {node: [] for node in graph}

for node in graph:
    for neighbor in graph[node]:
        reversed_graph[neighbor].append(node)`,
                                        explanations: [
                                            "Every original edge node -> neighbor becomes neighbor -> node."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The transpose operation is fundamental to the Kosaraju algorithm."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                        ]
                    }
                ]
            },

            {
                title: "Bipartite Graphs and Graph Coloring",
                definitions: [
                    "Core Definition: A bipartite graph is a graph whose vertices can be divided into two disjoint sets such that every edge connects vertices from different sets.",
                    "Technical Definition: A graph is bipartite if and only if it contains no odd cycle; BFS or DFS can test bipartiteness by attempting to assign two alternating colors to adjacent vertices.",
                    "Beginner-Friendly Explanation: A bipartite graph can be split into two groups so that every connection goes between the groups rather than within the same group."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "BFS bipartite test",
                                    code: `from collections import deque

def is_bipartite(graph):
    color = {}

    for start in graph:
        if start in color:
            continue

        color[start] = 0
        queue = deque([start])

        while queue:
            node = queue.popleft()

            for neighbor in graph[node]:
                if neighbor not in color:
                    color[neighbor] = 1 - color[node]
                    queue.append(neighbor)
                elif color[neighbor] == color[node]:
                    return False

    return True`,
                                    explanations: [
                                        "Each connected component receives a starting color.",
                                        "Every edge forces its endpoint to receive the opposite color.",
                                        "An equal-color adjacent pair proves that two-coloring is impossible."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Test whether a graph is bipartite",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `from collections import deque

graph = {
    "A": ["B", "D"],
    "B": ["A", "C"],
    "C": ["B", "D"],
    "D": ["A", "C"]
}

def is_bipartite(graph):
    color = {}

    for start in graph:
        if start in color:
            continue

        color[start] = 0
        queue = deque([start])

        while queue:
            node = queue.popleft()

            for neighbor in graph[node]:
                if neighbor not in color:
                    color[neighbor] = 1 - color[node]
                    queue.append(neighbor)
                elif color[neighbor] == color[node]:
                    return False

    return True

print("Bipartite:", is_bipartite(graph))`,
                                        explanations: [
                                            "A and C can receive one color.",
                                            "B and D can receive the other color.",
                                            "Every edge crosses between those two groups."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Bipartite: True`,
                                    explanations: [
                                        "The cycle has even length and can be two-colored."
                                    ]
                                },
                                explanations: [
                                    "Bipartite testing is frequently expressed as graph coloring with two colors."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Job-applicant assignment can model applicants and jobs as two partitions.",
                            "Student-course enrollment can form bipartite relationships.",
                            "Matching problems can represent two distinct entity classes.",
                            "Conflict-free two-group assignment can use bipartite graph modeling."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Checking only one connected component",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect:
# Only start BFS from vertex A.

# A disconnected component can still contain
# an odd cycle.`,
                                        explanations: [
                                            "A graph can contain multiple components.",
                                            "Testing only one component does not establish global bipartiteness."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `for start in graph:
    if start not in color:
        # Start a new BFS/DFS component check.
        ...`,
                                        explanations: [
                                            "Every uncolored vertex starts a new component search."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Full graph coverage is required for graph-wide properties."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                        ]
                    }
                ]
            },

            {
                title: "Advanced Connectivity: Bridges and Articulation Points",
                definitions: [
                    "Core Definition: A bridge is an edge whose removal increases the number of connected components, while an articulation point is a vertex whose removal increases the number of connected components.",
                    "Technical Definition: DFS-based low-link analysis identifies bridges and articulation points by comparing discovery times with the lowest reachable discovery time in descendant subtrees.",
                    "Beginner-Friendly Explanation: A bridge is a connection whose removal breaks a network, while an articulation point is a location whose removal separates parts of the network."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Low-link update principle",
                                    code: `disc[u] = time
low[u] = time
time += 1

for v in graph[u]:
    if v == parent:
        continue

    if disc[v] == -1:
        dfs(v, u)
        low[u] = min(low[u], low[v])
    else:
        low[u] = min(low[u], disc[v])`,
                                    explanations: [
                                        "disc stores discovery order.",
                                        "low stores the earliest reachable discovery time.",
                                        "Tree edges recurse into unvisited vertices.",
                                        "Back edges update low using the neighbor's discovery time."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Find bridges in an undirected graph",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `graph = {
    1: [2],
    2: [1, 3, 4],
    3: [2, 4],
    4: [2, 3, 5],
    5: [4]
}

def find_bridges(graph):
    time = 0
    discovery = {node: -1 for node in graph}
    low = {node: -1 for node in graph}
    bridges = []

    def dfs(u, parent):
        nonlocal time

        discovery[u] = low[u] = time
        time += 1

        for v in graph[u]:
            if v == parent:
                continue

            if discovery[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])

                if low[v] > discovery[u]:
                    bridges.append((u, v))
            else:
                low[u] = min(low[u], discovery[v])

    for node in graph:
        if discovery[node] == -1:
            dfs(node, -1)

    return bridges

print("Bridges:", find_bridges(graph))`,
                                        explanations: [
                                            "The edge 2-3 lies within a cycle and is not a bridge.",
                                            "The edge 2-4 also lies within the cyclic region.",
                                            "The edge 1-2 connects vertex 1 to the rest of the graph.",
                                            "The edge 4-5 connects vertex 5 to the rest of the graph.",
                                            "Removing either 1-2 or 4-5 disconnects part of the graph."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Bridges: [(4, 5), (1, 2)]`,
                                    explanations: [
                                        "The exact bridge ordering reflects DFS traversal order.",
                                        "Both identified edges are structurally critical."
                                    ]
                                },
                                explanations: [
                                    "Bridge detection uses DFS low-link values to determine whether a subtree has an alternate route to an ancestor."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Communication networks can identify links whose failure partitions the network.",
                            "Transportation networks can identify roads acting as critical connectors.",
                            "Infrastructure analysis can identify single points of failure.",
                            "Distributed-system topology analysis can identify structural vulnerabilities."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Treating the parent edge as a back edge",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `for v in graph[u]:
    if discovery[v] != -1:
        low[u] = min(low[u], discovery[v])

# The parent edge is incorrectly treated
# like an ordinary back edge.`,
                                        explanations: [
                                            "In an undirected DFS representation, the parent appears as an already visited neighbor.",
                                            "Ignoring this distinction corrupts low-link calculations."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `for v in graph[u]:
    if v == parent:
        continue

    if discovery[v] == -1:
        dfs(v, u)
    else:
        low[u] = min(low[u], discovery[v])`,
                                        explanations: [
                                            "The immediate parent edge is explicitly skipped.",
                                            "Other already visited neighbors are treated as back edges."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Correct parent-edge handling is essential to undirected low-link algorithms."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                        ]
                    }
                ]
            },

            {
                title: "Floyd-Warshall Algorithm",
                definitions: [
                    "Core Definition: Floyd-Warshall is a dynamic-programming algorithm for finding shortest paths between every pair of vertices.",
                    "Technical Definition: Floyd-Warshall incrementally permits intermediate vertices from a growing set and updates dist[i][j] using dist[i][k] + dist[k][j], achieving O(V^3) time and O(V^2) space.",
                    "Beginner-Friendly Explanation: Floyd-Warshall compares whether going through another point makes every pair of locations cheaper to reach."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Core Floyd-Warshall recurrence",
                                    code: `for k in range(n):
    for i in range(n):
        for j in range(n):
            distance[i][j] = min(
                distance[i][j],
                distance[i][k] + distance[k][j]
            )`,
                                    explanations: [
                                        "k is the newly permitted intermediate vertex.",
                                        "i is the source vertex.",
                                        "j is the destination vertex.",
                                        "The algorithm compares the existing route with one passing through k."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compute all-pairs shortest distances",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `INF = float("inf")

distance = [
    [0,   3, INF],
    [INF, 0,   2],
    [1, INF,   0]
]

n = len(distance)

for k in range(n):
    for i in range(n):
        for j in range(n):
            distance[i][j] = min(
                distance[i][j],
                distance[i][k] + distance[k][j]
            )

for row in distance:
    print(row)`,
                                        explanations: [
                                            "The initial matrix contains direct distances and infinity for unreachable pairs.",
                                            "The algorithm progressively considers each vertex as an intermediate point.",
                                            "Previously unreachable or expensive routes may become reachable or cheaper through an intermediate vertex."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[0, 3, 5]
[3, 0, 2]
[1, 4, 0]`,
                                    explanations: [
                                        "A to C improves through B: 3 + 2 = 5.",
                                        "B to A improves through C: 2 + 1 = 3.",
                                        "B to C remains 2.",
                                        "C to B improves through A: 1 + 3 = 4."
                                    ]
                                },
                                explanations: [
                                    "The output contains the shortest distance between every ordered pair of vertices."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Dense transportation networks can require distances between many location pairs.",
                            "Network analysis can calculate all-pairs reachability or shortest distances.",
                            "Small graph optimization problems can use Floyd-Warshall for straightforward implementation."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using the wrong loop order",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `for i in range(n):
    for j in range(n):
        for k in range(n):
            distance[i][j] = min(
                distance[i][j],
                distance[i][k] + distance[k][j]
            )`,
                                        explanations: [
                                            "The standard in-place Floyd-Warshall formulation requires the intermediate-vertex dimension k to be processed outermost.",
                                            "Changing loop order can break the dynamic-programming invariant in the in-place algorithm."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `for k in range(n):
    for i in range(n):
        for j in range(n):
            distance[i][j] = min(
                distance[i][j],
                distance[i][k] + distance[k][j]
            )`,
                                        explanations: [
                                            "Each iteration of k permits one additional intermediate vertex.",
                                            "The in-place update therefore preserves the required dynamic-programming interpretation."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Loop order is part of the correctness argument for the standard in-place recurrence."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/",
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures"
                        ]
                    }
                ]
            },

            {
                title: "Graph Complexity and Algorithm Selection",
                definitions: [
                    "Core Definition: Graph complexity describes the time and space resources required by graph algorithms as a function of vertices and edges.",
                    "Technical Definition: Graph algorithms are commonly analyzed in terms of V = |V| and E = |E|; adjacency-list traversals frequently achieve O(V + E), while matrix-based algorithms may require O(V^2) or O(V^3) resources.",
                    "Beginner-Friendly Explanation: Graph algorithms become faster or slower depending on how many points and connections the graph contains and how the graph is stored."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Parameterized complexity notation",
                                    code: `# Let:
# V = number of vertices
# E = number of edges
#
# Example graph:
V = 1000
E = 3000

print("Vertices:", V)
print("Edges:", E)`,
                                    explanations: [
                                        "V and E are the principal graph-size parameters.",
                                        "Many graph algorithms are expressed directly using these variables."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compare algorithm selection by graph constraints",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `def choose_algorithm(weighted, negative_edges, all_pairs):
    if all_pairs:
        return "Floyd-Warshall or another APSP method"

    if not weighted:
        return "BFS"

    if negative_edges:
        return "Bellman-Ford"

    return "Dijkstra"

print(choose_algorithm(False, False, False))
print(choose_algorithm(True, True, False))
print(choose_algorithm(True, False, False))
print(choose_algorithm(True, False, True))`,
                                        explanations: [
                                            "Unweighted shortest paths use BFS.",
                                            "Negative edge weights require a method such as Bellman-Ford.",
                                            "Non-negative weighted shortest paths can use Dijkstra.",
                                            "All-pairs requirements suggest an APSP algorithm such as Floyd-Warshall when its complexity is suitable."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `BFS
Bellman-Ford
Dijkstra
Floyd-Warshall or another APSP method`,
                                    explanations: [
                                        "The selection is driven by the graph's mathematical constraints rather than by algorithm popularity."
                                    ]
                                },
                                explanations: [
                                    "Correct algorithm selection begins by identifying the exact graph problem and its restrictions."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Large sparse networks benefit from adjacency-list-based O(V + E) algorithms.",
                            "Dense small graphs can make matrix-oriented algorithms practical.",
                            "Negative-weight optimization requires algorithms compatible with negative edges.",
                            "All-pairs analysis may favor dynamic programming when V is moderate."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Choosing an algorithm without considering edge weights",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect decision:
# "The graph is weighted, therefore use Dijkstra."

# This ignores possible negative weights.`,
                                        explanations: [
                                            "Dijkstra requires non-negative edge weights.",
                                            "The weight domain must be inspected before algorithm selection."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `# Decision rule:
#
# Unweighted -> BFS
# Non-negative weighted -> Dijkstra
# Negative weighted -> Bellman-Ford
# DAG weighted -> DAG shortest paths can be used`,
                                        explanations: [
                                            "The graph's structural and weight restrictions determine the valid algorithm family."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Algorithm selection should follow problem constraints rather than a one-size-fits-all rule."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Introduction to Algorithms Lecture Notes - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/pages/lecture-notes/",
                            "NIST Dictionary of Algorithms and Data Structures — Graph - https://xlinux.nist.gov/dads/HTML/graph.html",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            }
        ]
    }
]