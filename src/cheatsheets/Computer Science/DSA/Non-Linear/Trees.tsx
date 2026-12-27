import { type Components } from "../../../../components/Documentation"

export const DSATrees: Components[] = [
    {
        title: "DSA Trees",
        definitions: [
            "Core Definition: A tree is a hierarchical, non-linear data structure composed of nodes connected by edges, with one distinguished root node and zero or more descendant subtrees.",
            "Technical Definition: In data structures, a rooted tree is a connected acyclic structure in which each non-root node has exactly one parent and may have zero or more children. A tree may be empty or consist of a root and recursively defined subtrees.",
            "Beginner-Friendly Explanation: A tree organizes information like an upside-down family tree: one node is at the top, called the root, and other nodes branch downward into children, grandchildren, and deeper levels."
        ],
        lists: [
            {
                title: "Tree Terminology and Structural Properties",
                definitions: [
                    "Core Definition: Tree terminology describes the structural relationships and measurements used to analyze hierarchical data.",
                    "Technical Definition: Terms such as root, parent, child, sibling, ancestor, descendant, leaf, subtree, depth, height, level, degree, and path formally characterize nodes and the topology of a rooted tree.",
                    "Beginner-Friendly Explanation: These are the vocabulary words used to describe where a node is, how it connects to other nodes, and how far it is from the top or bottom."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "General Python representation of a tree node using a class",
                                    code: `class Node:
    def __init__(self, value):
        self.value = value
        self.children = []

root = Node("A")
child = Node("B")
root.children.append(child)`,
                                    explanations: [
                                        "class Node defines a reusable node type.",
                                        "value stores the data associated with the node.",
                                        "children stores references to descendant nodes.",
                                        "root represents the top-level node.",
                                        "append() creates a parent-child relationship.",
                                        "The resulting structure is A -> B."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Create a small organizational hierarchy and inspect relationships",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class Node:
    def __init__(self, name):
        self.name = name
        self.children = []

# Step 1: Create nodes.
ceo = Node("CEO")
cto = Node("CTO")
cfo = Node("CFO")
developer = Node("Developer")

# Step 2: Establish parent-child relationships.
ceo.children.extend([cto, cfo])
cto.children.append(developer)

# Step 3: Display the structure.
print("Root:", ceo.name)
print("CEO children:", [node.name for node in ceo.children])
print("CTO children:", [node.name for node in cto.children])`,
                                        explanations: [
                                            "The CEO node becomes the root.",
                                            "CTO and CFO become direct children of CEO.",
                                            "Developer becomes a child of CTO.",
                                            "The children list models one-to-many hierarchical relationships."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Root: CEO
CEO children: ['CTO', 'CFO']
CTO children: ['Developer']`,
                                    explanations: [
                                        "CEO has no parent, so it is the root.",
                                        "CTO and CFO are siblings because they share CEO as their parent.",
                                        "Developer is a descendant of CEO through CTO."
                                    ]
                                },
                                explanations: [
                                    "The example demonstrates root, parent, child, sibling, and descendant concepts.",
                                    "The representation is intentionally generic and does not impose binary-search ordering."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Operating-system directory structures represent folders as internal nodes and files or empty folders as leaves.",
                            "Corporate organizational charts represent executives, departments, and subordinate roles hierarchically.",
                            "HTML and XML documents form nested element trees.",
                            "Compiler abstract syntax trees represent syntactic relationships between program constructs.",
                            "Decision systems can represent hierarchical alternatives using decision trees."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Confusing depth and height",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect assumption:
# depth(node) == height(node)

depth = 3
height = 3

print(depth == height)`,
                                        explanations: [
                                            "Depth and height describe different directions.",
                                            "Depth measures upward distance from the root.",
                                            "Height measures the longest downward distance to a leaf.",
                                            "They may happen to be numerically equal, but that does not make them equivalent."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `depth = 2
height = 3

print("Depth:", depth)
print("Height:", height)`,
                                        explanations: [
                                            "The values are stored and interpreted independently.",
                                            "Depth depends on the node's position relative to the root.",
                                            "Height depends on the longest path below the node."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use explicit directional definitions when debugging tree algorithms.",
                                    "Draw the tree and count edges upward and downward separately."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Tree - https://xlinux.nist.gov/dads/HTML/tree.html",
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Tree Representation in Python",
                definitions: [
                    "Core Definition: Tree representation is the technique used to store nodes, relationships, and tree metadata in memory.",
                    "Technical Definition: A tree can be represented using object references, nested structures, arrays, parent pointers, child collections, or specialized index-based layouts such as heaps.",
                    "Beginner-Friendly Explanation: Representation means deciding how Python objects will remember which nodes are connected to which other nodes."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Binary tree node syntax",
                                    code: `class TreeNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None`,
                                    explanations: [
                                        "value stores node data.",
                                        "left references the left child.",
                                        "right references the right child.",
                                        "None represents the absence of a child."
                                    ]
                                },
                                {
                                    description: "Complete binary tree array indexing",
                                    code: `left_index = 2 * i + 1
right_index = 2 * i + 2
parent_index = (i - 1) // 2`,
                                    explanations: [
                                        "The formulas assume zero-based indexing.",
                                        "They are valid for complete binary tree layouts.",
                                        "These formulas are fundamental to heap implementations."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Build a binary tree with explicit node references",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class TreeNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

# Step 1: Create nodes.
root = TreeNode(10)
root.left = TreeNode(5)
root.right = TreeNode(15)

# Step 2: Inspect the relationships.
print("Root:", root.value)
print("Left child:", root.left.value)
print("Right child:", root.right.value)`,
                                        explanations: [
                                            "Three separate nodes are created.",
                                            "10 is designated as the root by assigning it to root.",
                                            "5 becomes the left child.",
                                            "15 becomes the right child."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Root: 10
Left child: 5
Right child: 15`,
                                    explanations: [
                                        "The output directly reads the three node values.",
                                        "The object references establish the tree topology."
                                    ]
                                },
                                explanations: [
                                    "This pointer-style representation is the standard conceptual model for linked tree nodes."
                                ]
                            },
                            {
                                description: "Represent a complete binary tree as an array",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `tree = [10, 20, 30, 40, 50]

i = 1

left = 2 * i + 1
right = 2 * i + 2

print("Node:", tree[i])
print("Left child:", tree[left])
print("Right child:", tree[right])`,
                                        explanations: [
                                            "Index 1 contains the value 20.",
                                            "The left-child formula produces index 3.",
                                            "The right-child formula produces index 4.",
                                            "Indices 3 and 4 contain 40 and 50 respectively."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Node: 20
Left child: 40
Right child: 50`,
                                    explanations: [
                                        "The array layout follows the complete-tree indexing rules."
                                    ]
                                },
                                explanations: [
                                    "This layout is especially useful for heaps because complete trees require no explicit child pointers."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Heap-based priority queues use array representation to avoid explicit node objects.",
                            "Abstract syntax trees commonly use object-based nodes because different syntax nodes contain different metadata.",
                            "File-system trees use reference-based structures because directory contents vary dynamically.",
                            "Database index structures use specialized node layouts optimized for storage pages."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using one-based heap formulas with a zero-based Python list",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `tree = [10, 20, 30, 40]

i = 1
left = 2 * i
right = 2 * i + 1

print(tree[left], tree[right])`,
                                        explanations: [
                                            "These formulas correspond to a different indexing convention.",
                                            "Python lists are zero-based.",
                                            "Using the formulas incorrectly selects the wrong nodes."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `tree = [10, 20, 30, 40]

i = 1
left = 2 * i + 1
right = 2 * i + 2

print(tree[left])
print(right < len(tree))`,
                                        explanations: [
                                            "The zero-based formulas are used.",
                                            "The computed left child is index 3.",
                                            "The computed right child is index 4, which does not exist in this example."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always write the indexing convention beside an array-based tree implementation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python dataclasses Documentation - https://docs.python.org/3/library/dataclasses.html",
                            "NIST Dictionary of Algorithms and Data Structures — Tree - https://xlinux.nist.gov/dads/HTML/tree.html",
                            "Python Data Model Documentation - https://docs.python.org/3/reference/datamodel.html"
                        ]
                    }
                ]
            },

            {
                title: "Tree Traversal",
                definitions: [
                    "Core Definition: Tree traversal is the systematic process of visiting every relevant node according to a defined ordering.",
                    "Technical Definition: Common traversals include depth-first search variants—preorder, inorder, and postorder—and breadth-first or level-order traversal.",
                    "Beginner-Friendly Explanation: Traversal is a method for deciding the order in which you visit every node in the tree."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Recursive preorder traversal",
                                    code: `def preorder(node):
    if node is None:
        return

    print(node.value)
    preorder(node.left)
    preorder(node.right)`,
                                    explanations: [
                                        "The base case stops traversal at an absent child.",
                                        "The current node is processed first.",
                                        "The left subtree is traversed second.",
                                        "The right subtree is traversed third."
                                    ]
                                },
                                {
                                    description: "Recursive inorder traversal",
                                    code: `def inorder(node):
    if node is None:
        return

    inorder(node.left)
    print(node.value)
    inorder(node.right)`,
                                    explanations: [
                                        "The left subtree is processed before the current node.",
                                        "The current node is processed second.",
                                        "The right subtree is processed last."
                                    ]
                                },
                                {
                                    description: "Recursive postorder traversal",
                                    code: `def postorder(node):
    if node is None:
        return

    postorder(node.left)
    postorder(node.right)
    print(node.value)`,
                                    explanations: [
                                        "Both child subtrees are processed before the current node."
                                    ]
                                },
                                {
                                    description: "Level-order traversal with deque",
                                    code: `from collections import deque

def level_order(root):
    if root is None:
        return

    queue = deque([root])

    while queue:
        node = queue.popleft()
        print(node.value)

        if node.left:
            queue.append(node.left)

        if node.right:
            queue.append(node.right)`,
                                    explanations: [
                                        "deque provides efficient queue operations.",
                                        "The root begins the queue.",
                                        "popleft() removes nodes from the front.",
                                        "Children are appended to the back, producing breadth-first order."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compare preorder, inorder, postorder, and level-order traversal",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `from collections import deque

class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

root = Node(1)
root.left = Node(2)
root.right = Node(3)
root.left.left = Node(4)
root.left.right = Node(5)

def preorder(node, result):
    if node is None:
        return
    result.append(node.value)
    preorder(node.left, result)
    preorder(node.right, result)

def inorder(node, result):
    if node is None:
        return
    inorder(node.left, result)
    result.append(node.value)
    inorder(node.right, result)

def postorder(node, result):
    if node is None:
        return
    postorder(node.left, result)
    postorder(node.right, result)
    result.append(node.value)

def level_order(root):
    if root is None:
        return []

    result = []
    queue = deque([root])

    while queue:
        node = queue.popleft()
        result.append(node.value)

        if node.left:
            queue.append(node.left)

        if node.right:
            queue.append(node.right)

    return result

pre = []
ino = []
post = []

preorder(root, pre)
inorder(root, ino)
postorder(root, post)

print("Preorder:", pre)
print("Inorder:", ino)
print("Postorder:", post)
print("Level-order:", level_order(root))`,
                                        explanations: [
                                            "The tree has 1 as its root.",
                                            "Preorder processes each parent before children.",
                                            "Inorder visits the left subtree before the parent.",
                                            "Postorder processes both children before their parent.",
                                            "Level-order uses a queue and processes nodes by depth."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Preorder: [1, 2, 4, 5, 3]
Inorder: [4, 2, 5, 1, 3]
Postorder: [4, 5, 2, 3, 1]
Level-order: [1, 2, 3, 4, 5]`,
                                    explanations: [
                                        "Preorder begins with the root and recursively follows left then right.",
                                        "Inorder visits 4, then 2, then 5, then 1, then 3.",
                                        "Postorder visits descendants before each parent.",
                                        "Level-order visits all depth-0 nodes, then depth-1 nodes, then depth-2 nodes."
                                    ]
                                },
                                explanations: [
                                    "The four traversal orders solve different classes of problems.",
                                    "No single traversal order is universally optimal."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Preorder traversal can serialize a tree while retaining parent-before-child ordering.",
                            "Inorder traversal is used to produce ordered output from binary search trees.",
                            "Postorder traversal can safely delete or free child structures before parents.",
                            "Level-order traversal is useful in hierarchical network analysis and shortest-level searches."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect placement of the root operation in inorder traversal",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def inorder(node, result):
    if node is None:
        return

    result.append(node.value)
    inorder(node.left, result)
    inorder(node.right, result)`,
                                        explanations: [
                                            "This implementation is actually preorder behavior.",
                                            "The root is processed before the children.",
                                            "The ordering is therefore incorrect for inorder traversal."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def inorder(node, result):
    if node is None:
        return

    inorder(node.left, result)
    result.append(node.value)
    inorder(node.right, result)`,
                                        explanations: [
                                            "The left subtree is visited first.",
                                            "The node is processed second.",
                                            "The right subtree is visited third."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "When debugging traversal, label each operation as L, N, or R and verify the required ordering."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python collections.deque Documentation - https://docs.python.org/3/library/collections.html#collections.deque",
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                        ]
                    }
                ]
            },

            {
                title: "Binary Trees",
                definitions: [
                    "Core Definition: A binary tree is a tree in which each node has at most two children.",
                    "Technical Definition: A binary tree is recursively defined as either an empty tree or a root with a left binary subtree and a right binary subtree.",
                    "Beginner-Friendly Explanation: A binary tree is a branching structure where every node can have zero, one, or two children, conventionally called left and right."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Binary node class",
                                    code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None`,
                                    explanations: [
                                        "The node stores one value.",
                                        "left represents the first child position.",
                                        "right represents the second child position."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Determine whether a binary tree is full",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def is_full(node):
    if node is None:
        return True

    # A node with exactly one child violates the full-tree property.
    if (node.left is None) != (node.right is None):
        return False

    return is_full(node.left) and is_full(node.right)

root = Node(1)
root.left = Node(2)
root.right = Node(3)
root.left.left = Node(4)
root.left.right = Node(5)

print("Full binary tree:", is_full(root))`,
                                        explanations: [
                                            "The condition `(left is None) != (right is None)` detects exactly one child.",
                                            "Leaves have both children absent.",
                                            "Internal nodes must have both children.",
                                            "The function recursively verifies both subtrees."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Full binary tree: True`,
                                    explanations: [
                                        "Every internal node has exactly two children.",
                                        "Therefore the tree satisfies the full-tree property."
                                    ]
                                },
                                explanations: [
                                    "The example demonstrates a structural property independent of value ordering."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Expression trees represent binary operators and operands.",
                            "Binary heaps use complete binary trees internally.",
                            "Binary decision structures can represent two-way classification decisions.",
                            "Search trees use binary branching to organize ordered keys."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Mistaking a binary tree for a binary search tree",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `root = Node(10)
root.left = Node(20)
root.right = Node(5)

# Incorrect assumption:
# Any binary tree can be searched with BST comparisons.`,
                                        explanations: [
                                            "The structure has at most two children, so it is binary.",
                                            "But left value 20 is greater than root 10 and right value 5 is smaller.",
                                            "Therefore BST ordering is violated."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `root = Node(10)
root.left = Node(5)
root.right = Node(20)

# This structure satisfies the BST ordering invariant.`,
                                        explanations: [
                                            "The left value is smaller than 10.",
                                            "The right value is larger than 10."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Binary describes structure; binary search tree describes structure plus ordering."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Binary Tree - https://xlinux.nist.gov/dads/HTML/binarytree.html",
                            "MIT Press — Introduction to Algorithms - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Binary Search Trees (BST)",
                definitions: [
                    "Core Definition: A binary search tree is a binary tree whose nodes satisfy an ordering property that enables ordered searching.",
                    "Technical Definition: In a conventional BST, keys in the left subtree are less than the node's key and keys in the right subtree are greater, subject to the duplicate-key policy chosen by the implementation.",
                    "Beginner-Friendly Explanation: A BST keeps smaller values on the left and larger values on the right so that searching can discard an entire subtree at each comparison when the tree is well shaped."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "BST search",
                                    code: `def search(node, target):
    if node is None or node.value == target:
        return node

    if target < node.value:
        return search(node.left, target)

    return search(node.right, target)`,
                                    explanations: [
                                        "The function stops when the node is absent or the target is found.",
                                        "A smaller target causes a left-subtree search.",
                                        "A larger target causes a right-subtree search."
                                    ]
                                },
                                {
                                    description: "BST insertion",
                                    code: `def insert(node, value):
    if node is None:
        return Node(value)

    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)

    return node`,
                                    explanations: [
                                        "A missing position creates a new node.",
                                        "Smaller values are inserted into the left subtree.",
                                        "Larger values are inserted into the right subtree.",
                                        "The equality case ignores duplicates in this particular policy."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Insert values and search a BST",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)

    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)

    return node

def search(node, target):
    if node is None or node.value == target:
        return node

    if target < node.value:
        return search(node.left, target)

    return search(node.right, target)

def inorder(node, result):
    if node is None:
        return

    inorder(node.left, result)
    result.append(node.value)
    inorder(node.right, result)

# Step 1: Build the BST.
root = None
for value in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, value)

# Step 2: Generate sorted output.
result = []
inorder(root, result)

# Step 3: Search for a value.
found = search(root, 60)

print("Inorder:", result)
print("Found 60:", found is not None)
print("Found 99:", search(root, 99) is not None)`,
                                        explanations: [
                                            "50 becomes the root.",
                                            "30 and 70 become its left and right children.",
                                            "20 and 40 are placed under 30.",
                                            "60 and 80 are placed under 70.",
                                            "Inorder traversal returns keys in ascending order.",
                                            "Search for 60 follows 50 -> 70 -> 60.",
                                            "Search for 99 reaches an empty right child and fails."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Inorder: [20, 30, 40, 50, 60, 70, 80]
Found 60: True
Found 99: False`,
                                    explanations: [
                                        "The inorder result is sorted because the BST invariant is satisfied.",
                                        "60 exists in the tree.",
                                        "99 does not exist, so search returns None."
                                    ]
                                },
                                explanations: [
                                    "The tree shape is relatively balanced, giving efficient search paths."
                                ]
                            },
                            {
                                description: "BST deletion of a node with two children",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)
    return node

def min_node(node):
    current = node
    while current.left is not None:
        current = current.left
    return current

def delete(node, value):
    if node is None:
        return None

    if value < node.value:
        node.left = delete(node.left, value)
    elif value > node.value:
        node.right = delete(node.right, value)
    else:
        if node.left is None:
            return node.right
        if node.right is None:
            return node.left

        successor = min_node(node.right)
        node.value = successor.value
        node.right = delete(node.right, successor.value)

    return node

def inorder(node, result):
    if node is None:
        return
    inorder(node.left, result)
    result.append(node.value)
    inorder(node.right, result)

root = None
for value in [50, 30, 70, 20, 40, 60, 80]:
    root = insert(root, value)

root = delete(root, 50)

result = []
inorder(root, result)

print(result)`,
                                        explanations: [
                                            "50 has two children, so it cannot simply be removed without reconnecting both subtrees.",
                                            "The minimum node in the right subtree is 60.",
                                            "60 replaces 50.",
                                            "The original 60 node is then removed from the right subtree."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `[20, 30, 40, 60, 70, 80]`,
                                    explanations: [
                                        "The BST remains ordered after replacing 50 with its inorder successor 60."
                                    ]
                                },
                                explanations: [
                                    "The two-child deletion case is the most structurally involved standard BST deletion case."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Ordered in-memory sets can use balanced BST variants when ordered iteration is required.",
                            "Symbol tables can use search trees when deterministic ordered traversal is useful.",
                            "Range queries can be supported efficiently by navigating ordered subtrees.",
                            "Predecessor and successor relationships are naturally available in ordered search trees."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Breaking the BST invariant during insertion",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect insertion logic:
if value <= node.value:
    node.right = insert(node.right, value)
else:
    node.left = insert(node.left, value)`,
                                        explanations: [
                                            "The directions are reversed.",
                                            "Smaller values should be routed left in this implementation.",
                                            "Larger values should be routed right.",
                                            "This code destroys the ordering invariant."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `if value < node.value:
    node.left = insert(node.left, value)
elif value > node.value:
    node.right = insert(node.right, value)`,
                                        explanations: [
                                            "Smaller values go left.",
                                            "Larger values go right.",
                                            "Equal values are handled according to the selected duplicate policy."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "An inorder traversal is an effective debugging test for a BST."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Binary Search Tree - https://xlinux.nist.gov/dads/HTML/binarySearchTree.html",
                            "MIT Press — Introduction to Algorithms - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "MIT OpenCourseWare — Introduction to Algorithms - https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/"
                        ]
                    }
                ]
            },

            {
                title: "AVL Trees",
                definitions: [
                    "Core Definition: An AVL tree is a self-balancing binary search tree that maintains a strict height-balance condition.",
                    "Technical Definition: For every node, the heights of the left and right subtrees differ by at most one; rotations are used after updates to restore this invariant.",
                    "Beginner-Friendly Explanation: An AVL tree is a BST that automatically rearranges itself when it becomes too uneven, keeping searches fast."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Balance factor calculation",
                                    code: `def height(node):
    if node is None:
        return 0
    return node.height

def balance_factor(node):
    if node is None:
        return 0

    return height(node.left) - height(node.right)`,
                                    explanations: [
                                        "height(None) is defined as zero in this particular implementation.",
                                        "A node's stored height is used to calculate subtree height.",
                                        "The difference between left and right height is the balance factor."
                                    ]
                                },
                                {
                                    description: "Right rotation",
                                    code: `def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    return x`,
                                    explanations: [
                                        "x becomes the new root of the rotated subtree.",
                                        "The middle subtree is preserved.",
                                        "y becomes x's right child.",
                                        "The BST ordering relationship is preserved."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Complete AVL insertion implementation",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class AVLNode:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None
        self.height = 1

def height(node):
    return node.height if node else 0

def update_height(node):
    node.height = 1 + max(height(node.left), height(node.right))

def balance_factor(node):
    return height(node.left) - height(node.right)

def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    update_height(y)
    update_height(x)

    return x

def rotate_left(x):
    y = x.right
    middle = y.left

    y.left = x
    x.right = middle

    update_height(x)
    update_height(y)

    return y

def insert(node, value):
    if node is None:
        return AVLNode(value)

    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)
    else:
        return node

    update_height(node)

    balance = balance_factor(node)

    if balance > 1 and value < node.left.value:
        return rotate_right(node)

    if balance < -1 and value > node.right.value:
        return rotate_left(node)

    if balance > 1 and value > node.left.value:
        node.left = rotate_left(node.left)
        return rotate_right(node)

    if balance < -1 and value < node.right.value:
        node.right = rotate_right(node.right)
        return rotate_left(node)

    return node

root = None

for value in [30, 20, 10]:
    root = insert(root, value)

print("Root after balancing:", root.value)
print("Root height:", root.height)
print("Left child:", root.left.value)
print("Right child:", root.right.value)`,
                                        explanations: [
                                            "30 is inserted first.",
                                            "20 is inserted to the left.",
                                            "10 creates an LL imbalance at 30.",
                                            "A right rotation moves 20 to the root.",
                                            "30 becomes the right child of 20.",
                                            "Heights are recalculated after rotation."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Root after balancing: 20
Root height: 2
Left child: 10
Right child: 30`,
                                    explanations: [
                                        "The original chain 30 -> 20 -> 10 is transformed into 20 with children 10 and 30.",
                                        "The result is more balanced and has logarithmic-height behavior."
                                    ]
                                },
                                explanations: [
                                    "The example demonstrates the LL rotation case."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "AVL trees are appropriate for ordered in-memory collections where lookups are particularly important.",
                            "Index structures in applications may use AVL-like balancing when strict height bounds are beneficial.",
                            "Educational implementations frequently use AVL trees to demonstrate self-balancing BSTs and rotations."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to update heights after rotation",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    return x

# Height fields are now stale.`,
                                        explanations: [
                                            "The references have changed.",
                                            "The height values still reflect the old structure.",
                                            "Future balance-factor calculations can therefore become incorrect."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    update_height(y)
    update_height(x)

    return x`,
                                        explanations: [
                                            "The old root is updated first.",
                                            "The new subtree root is updated second.",
                                            "The balance calculations now reflect the new structure."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Height metadata is part of the AVL invariant and must be maintained consistently."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "MIT Press — Introduction to Algorithms - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "Adelson-Velsky and Landis, An algorithm for the organization of information - https://doi.org/10.1016/0020-0190(77)90072-3"
                        ]
                    }
                ]
            },

            {
                title: "Red-Black Trees",
                definitions: [
                    "Core Definition: A red-black tree is a self-balancing binary search tree whose nodes carry a color attribute and obey structural coloring rules.",
                    "Technical Definition: Red-black invariants constrain root color, red-node children, and black-height so that the tree remains approximately balanced and maintains O(log n) height.",
                    "Beginner-Friendly Explanation: A red-black tree adds red/black labels to a BST and uses those labels to prevent the tree from becoming excessively tall."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Node representation",
                                    code: `class RBNode:
    def __init__(self, value, color="RED"):
        self.value = value
        self.color = color
        self.left = None
        self.right = None
        self.parent = None`,
                                    explanations: [
                                        "value stores the search key.",
                                        "color stores RED or BLACK.",
                                        "left and right reference child nodes.",
                                        "parent enables upward navigation."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Inspect the basic red-black invariants using a small manually constructed tree",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class RBNode:
    def __init__(self, value, color="BLACK"):
        self.value = value
        self.color = color
        self.left = None
        self.right = None

root = RBNode(20, "BLACK")
root.left = RBNode(10, "RED")
root.right = RBNode(30, "RED")

print("Root:", root.value, root.color)
print("Left:", root.left.value, root.left.color)
print("Right:", root.right.value, root.right.color)
print("Red children are:", root.left.left, root.left.right)`,
                                        explanations: [
                                            "The root is black.",
                                            "Its two children are red.",
                                            "The children of the red nodes are absent, and absent NIL leaves are conceptually black.",
                                            "The example demonstrates the coloring idea but is not a complete insertion/deletion implementation."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Root: 20 BLACK
Left: 10 RED
Right: 30 RED
Red children are: None None`,
                                    explanations: [
                                        "The root is explicitly assigned BLACK.",
                                        "Both child nodes are RED.",
                                        "The displayed None values represent missing child references in this simplified implementation."
                                    ]
                                },
                                explanations: [
                                    "A production implementation requires complete insertion and deletion fix-up logic."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Ordered maps and sets in systems software can be implemented using red-black trees.",
                            "Compiler and operating-system components can benefit from predictable ordered-tree operations.",
                            "Libraries may prefer red-black trees when update performance and predictable logarithmic bounds are important."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Allowing a red node to have a red child",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `root = RBNode(20, "BLACK")
root.left = RBNode(10, "RED")
root.left.left = RBNode(5, "RED")

# Red node 10 has red child 5.`,
                                        explanations: [
                                            "The red-red condition violates a standard red-black invariant.",
                                            "The tree must be repaired through recoloring and/or rotations."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `root = RBNode(20, "BLACK")
root.left = RBNode(10, "BLACK")
root.left.left = RBNode(5, "RED")

# Red node 5 has no red child.`,
                                        explanations: [
                                            "The immediate red-red violation is removed.",
                                            "A complete implementation must still verify all other invariants."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Red-black debugging requires checking all invariants, not only node colors."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Red-Black Trees Lecture - https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-fall-2005/resources/lecture-10-red-black-trees-rotations-insertions-deletions/",
                            "MIT/GNU Scheme Reference — Red-Black Trees - https://web.mit.edu/scheme/scheme_v9.2/doc/mit-scheme-ref/Red_002dBlack-Trees.html",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Binary Heaps and Priority Queues",
                definitions: [
                    "Core Definition: A binary heap is a complete binary tree satisfying a heap-order property; a priority queue is an abstract data type commonly implemented with a heap.",
                    "Technical Definition: A min-heap ensures each parent key is less than or equal to its children, while a max-heap applies the reverse ordering. Python's heapq provides a heap-based priority-queue implementation centered on a min-heap.",
                    "Beginner-Friendly Explanation: A heap keeps the most important item at the top so that the next highest-priority or lowest-value item can be removed efficiently."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Python min-heap using heapq",
                                    code: `import heapq

heap = []

heapq.heappush(heap, 30)
heapq.heappush(heap, 10)
heapq.heappush(heap, 20)

smallest = heapq.heappop(heap)`,
                                    explanations: [
                                        "An empty Python list becomes the heap container.",
                                        "heappush() preserves heap order.",
                                        "heappop() removes and returns the smallest item."
                                    ]
                                },
                                {
                                    description: "Transform an existing list into a heap",
                                    code: `import heapq

values = [30, 10, 20, 5]
heapq.heapify(values)`,
                                    explanations: [
                                        "heapify() rearranges the list in-place.",
                                        "The list is transformed into a valid min-heap."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Use Python heapq as a priority queue",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `import heapq

# Step 1: Create an empty priority queue.
tasks = []

# Step 2: Add tasks using (priority, task).
heapq.heappush(tasks, (3, "Write report"))
heapq.heappush(tasks, (1, "Fix production bug"))
heapq.heappush(tasks, (2, "Review pull request"))

# Step 3: Process tasks in priority order.
while tasks:
    priority, task = heapq.heappop(tasks)
    print(priority, task)`,
                                        explanations: [
                                            "The tuple's first element is used as the priority.",
                                            "Lower numbers have higher priority in this min-heap.",
                                            "heappop() repeatedly returns the smallest priority.",
                                            "The tasks therefore execute in ascending priority order."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `1 Fix production bug
2 Review pull request
3 Write report`,
                                    explanations: [
                                        "Priority 1 is removed first because it is the smallest key.",
                                        "Priority 2 is removed next.",
                                        "Priority 3 is removed last."
                                    ]
                                },
                                explanations: [
                                    "This pattern is directly useful for scheduling and event processing."
                                ]
                            },
                            {
                                description: "Build a heap using heapify",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `import heapq

values = [9, 4, 7, 1, 3, 6]

heapq.heapify(values)

print("Heap:", values)
print("Minimum:", values[0])
print("Next:", heapq.heappop(values))`,
                                        explanations: [
                                            "heapify() transforms the list in-place.",
                                            "The exact internal list order is heap-structured, not sorted order.",
                                            "Index zero contains the minimum.",
                                            "heappop() removes the minimum while restoring heap order."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Heap: [1, 3, 6, 4, 9, 7]
Minimum: 1
Next: 1`,
                                    explanations: [
                                        "The displayed heap is one valid arrangement under the min-heap invariant.",
                                        "The root is the minimum value 1."
                                    ]
                                },
                                explanations: [
                                    "Different valid heaps can contain the same values with different internal arrangements."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Operating-system schedulers can prioritize work items using priority queues.",
                            "Network systems can prioritize packets or events.",
                            "Dijkstra's shortest-path algorithm commonly uses a priority queue.",
                            "Task scheduling systems can process jobs according to urgency.",
                            "Top-k queries can maintain only the most relevant elements with bounded-size heaps."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming the heap list is fully sorted",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import heapq

heap = [3, 1, 4, 2]
heapq.heapify(heap)

print(heap == sorted(heap))`,
                                        explanations: [
                                            "A heap only guarantees parent-child ordering.",
                                            "It does not guarantee global sorted order."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `import heapq

heap = [3, 1, 4, 2]
heapq.heapify(heap)

print("Minimum:", heap[0])
print("Sorted values:", sorted(heap))`,
                                        explanations: [
                                            "heap[0] is the minimum in a min-heap.",
                                            "sorted(heap) should be used when a globally sorted sequence is explicitly required."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The distinction between heap order and total order is fundamental."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Python heapq Documentation - https://docs.python.org/3/library/heapq.html",
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Trie / Prefix Tree",
                definitions: [
                    "Core Definition: A trie is a tree specialized for storing keys, especially strings, according to shared prefixes.",
                    "Technical Definition: A trie stores characters or symbols along paths so that strings sharing a common prefix share corresponding path nodes.",
                    "Beginner-Friendly Explanation: A trie stores words letter by letter so that words beginning with the same letters reuse the same branch."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Dictionary-based trie node",
                                    code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False`,
                                    explanations: [
                                        "children maps a character to the next trie node.",
                                        "is_end distinguishes a complete word from a prefix."
                                    ]
                                },
                                {
                                    description: "Trie insertion",
                                    code: `def insert(root, word):
    node = root

    for char in word:
        if char not in node.children:
            node.children[char] = TrieNode()

        node = node.children[char]

    node.is_end = True`,
                                    explanations: [
                                        "The algorithm processes one character at a time.",
                                        "A missing character branch is created.",
                                        "The traversal moves to the next node.",
                                        "The final node is marked as the end of a complete word."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Build a trie and perform exact and prefix searches",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()

            node = node.children[char]

        node.is_end = True

    def search(self, word):
        node = self.root

        for char in word:
            if char not in node.children:
                return False

            node = node.children[char]

        return node.is_end

    def starts_with(self, prefix):
        node = self.root

        for char in prefix:
            if char not in node.children:
                return False

            node = node.children[char]

        return True

trie = Trie()

for word in ["cat", "car", "care"]:
    trie.insert(word)

print("cat:", trie.search("cat"))
print("can:", trie.search("can"))
print("ca prefix:", trie.starts_with("ca"))
print("car prefix:", trie.starts_with("car"))`,
                                        explanations: [
                                            "cat, car, and care share the prefix ca.",
                                            "The trie stores the shared c -> a path only once.",
                                            "search() requires the final node to be marked as an end of word.",
                                            "starts_with() only requires the prefix path to exist."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `cat: True
can: False
ca prefix: True
car prefix: True`,
                                    explanations: [
                                        "cat was inserted and reaches an end-of-word marker.",
                                        "can is absent because there is no n branch after ca.",
                                        "ca exists as a prefix even though ca itself was not inserted.",
                                        "car is both a complete word and a valid prefix of care."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates the distinction between exact-key search and prefix search."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Autocomplete systems use tries to retrieve words matching a typed prefix.",
                            "Search interfaces use prefix trees to provide fast suggestions.",
                            "Spell-checking systems can use trie-like structures for vocabulary lookup.",
                            "Routing and digital-search applications can organize keys by shared symbols."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting the end-of-word marker",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect concept:
# Insert "car" and later treat every reached node as a complete word.

def search(word):
    # Reaching the final node is treated as success
    return True`,
                                        explanations: [
                                            "A trie can contain a prefix without that prefix being a complete stored word.",
                                            "For example, care contains car as a prefix, but ca may not be stored as a word.",
                                            "An explicit completion marker is required."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def search(word):
    node = root

    for char in word:
        if char not in node.children:
            return False
        node = node.children[char]

    return node.is_end`,
                                        explanations: [
                                            "The final node must exist.",
                                            "The final node must also have is_end=True."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Exact lookup and prefix lookup are different operations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Trie - https://xlinux.nist.gov/dads/HTML/trie.html",
                            "NIST Dictionary of Algorithms and Data Structures — Compact Trie - https://xlinux.nist.gov/dads/HTML/compactTrie.html",
                            "Fredkin, Trie Memory, Communications of the ACM - https://doi.org/10.1145/367390.367400"
                        ]
                    }
                ]
            },

            {
                title: "B-Trees and Multiway Search Trees",
                definitions: [
                    "Core Definition: A B-tree is a balanced multiway search tree designed to keep height small by allowing each node to contain multiple keys and children.",
                    "Technical Definition: A B-tree constrains the number of children and keys per node and keeps leaves at the same depth, making it particularly suitable for storage systems where node access can correspond to disk or page access.",
                    "Beginner-Friendly Explanation: A B-tree is a wide search tree rather than a narrow binary tree, allowing many values to be stored together so fewer levels must be visited."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Simplified B-tree node representation",
                                    code: `class BTreeNode:
    def __init__(self, leaf=False):
        self.keys = []
        self.children = []
        self.leaf = leaf`,
                                    explanations: [
                                        "keys stores multiple ordered keys.",
                                        "children stores references to multiple child nodes.",
                                        "leaf indicates whether the node is at the tree's leaf level."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrate multi-key node partitioning with a simplified search",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class BTreeNode:
    def __init__(self, keys=None):
        self.keys = keys or []
        self.children = []

def find_range(node, target):
    # Find the first key greater than or equal to target.
    index = 0

    while index < len(node.keys) and target > node.keys[index]:
        index += 1

    if index < len(node.keys) and target == node.keys[index]:
        return "Found"

    if not node.children:
        return "Not found"

    return find_range(node.children[index], target)

root = BTreeNode([20, 40])

root.children = [
    BTreeNode([5, 10, 15]),
    BTreeNode([25, 30, 35]),
    BTreeNode([45, 50, 60])
]

print(find_range(root, 30))
print(find_range(root, 55))`,
                                        explanations: [
                                            "The root contains two separator keys: 20 and 40.",
                                            "Values below 20 belong to the first child range.",
                                            "Values from 20 to below 40 belong to the middle child range.",
                                            "Values above 40 belong to the final child range.",
                                            "This simplified example demonstrates search partitioning but omits balancing operations."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Found
Not found`,
                                    explanations: [
                                        "30 is found in the middle child node.",
                                        "55 falls into the final child but is not present."
                                    ]
                                },
                                explanations: [
                                    "The example illustrates the multiway-search principle rather than a production-ready B-tree implementation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Database indexes use B-tree-family structures to reduce the number of storage-page accesses during queries.",
                            "File systems can use B-tree-family indexes for directory and metadata organization.",
                            "Large ordered indexes benefit from high fan-out because fewer levels need to be traversed."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Treating a B-tree node like a binary node",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `class WrongBTreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None

# This represents a binary node, not a multiway B-tree node.`,
                                        explanations: [
                                            "A B-tree node can contain multiple keys and multiple children.",
                                            "Restricting the node to left and right pointers changes the data structure into a binary-tree-like representation."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `class BTreeNode:
    def __init__(self):
        self.keys = []
        self.children = []
        self.leaf = True`,
                                        explanations: [
                                            "The node stores a collection of keys.",
                                            "The node can store multiple child references."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "The defining advantage of B-tree structure is high branching factor."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — B-tree - https://xlinux.nist.gov/dads/HTML/btree.html",
                            "Bayer and McCreight, Organization and Maintenance of Large Ordered Indices - https://doi.org/10.1007/BF00288683",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Expression Trees",
                definitions: [
                    "Core Definition: An expression tree is a tree representation of an expression where operands are typically leaves and operators are internal nodes.",
                    "Technical Definition: In a binary expression tree, an operator node contains references to operand subexpressions, allowing recursive evaluation and traversal into prefix, infix, or postfix representations.",
                    "Beginner-Friendly Explanation: An expression tree turns a mathematical or programming expression into a tree so the program can understand which operations happen on which values."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Expression tree node",
                                    code: `class ExprNode:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right`,
                                    explanations: [
                                        "value contains either an operator or an operand.",
                                        "left and right represent operand subexpressions."
                                    ]
                                },
                                {
                                    description: "Recursive expression evaluation",
                                    code: `def evaluate(node):
    if node.left is None and node.right is None:
        return node.value

    left_value = evaluate(node.left)
    right_value = evaluate(node.right)

    if node.value == "+":
        return left_value + right_value
    if node.value == "*":
        return left_value * right_value

    raise ValueError("Unsupported operator")`,
                                    explanations: [
                                        "A leaf is directly returned as an operand.",
                                        "Child expressions are evaluated first.",
                                        "The operator combines the two results.",
                                        "Unsupported operators produce an explicit exception."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Evaluate the expression (2 + 3) * 4",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class ExprNode:
    def __init__(self, value, left=None, right=None):
        self.value = value
        self.left = left
        self.right = right

def evaluate(node):
    if node.left is None and node.right is None:
        return node.value

    left_value = evaluate(node.left)
    right_value = evaluate(node.right)

    if node.value == "+":
        return left_value + right_value

    if node.value == "*":
        return left_value * right_value

    raise ValueError("Unsupported operator")

tree = ExprNode(
    "*",
    ExprNode("+", ExprNode(2), ExprNode(3)),
    ExprNode(4)
)

print("Result:", evaluate(tree))`,
                                        explanations: [
                                            "The root operator is multiplication.",
                                            "Its left subtree represents 2 + 3.",
                                            "The left subtree evaluates to 5.",
                                            "The root then calculates 5 * 4."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Result: 20`,
                                    explanations: [
                                        "2 + 3 evaluates to 5.",
                                        "5 * 4 evaluates to 20."
                                    ]
                                },
                                explanations: [
                                    "The tree structure preserves grouping without needing textual parentheses during evaluation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Compilers use AST-like structures to represent expressions and program constructs.",
                            "Calculators can represent parsed mathematical expressions as trees.",
                            "Query processors can represent logical and arithmetic expressions structurally."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Ignoring operator precedence when building the tree",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect structure for 2 + 3 * 4:
tree = ExprNode(
    "*",
    ExprNode("+", ExprNode(2), ExprNode(3)),
    ExprNode(4)
)

# This represents (2 + 3) * 4.`,
                                        explanations: [
                                            "Multiplication has higher precedence than addition.",
                                            "The correct structure should make multiplication the child of addition."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `tree = ExprNode(
    "+",
    ExprNode(2),
    ExprNode("*", ExprNode(3), ExprNode(4))
)

# This represents 2 + (3 * 4).`,
                                        explanations: [
                                            "The multiplication subtree is evaluated first.",
                                            "The overall result becomes 2 + 12."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Expression-tree construction must encode language precedence rules correctly."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "Python Abstract Syntax Trees Documentation - https://docs.python.org/3/library/ast.html",
                            "Aho, Lam, Sethi, Ullman — Compilers: Principles, Techniques, and Tools - https://www.pearson.com/en-us/subject-catalog/p/compilers-principles-techniques-and-tools/P200000003183"
                        ]
                    }
                ]
            },

            {
                title: "Tree Algorithms: Search, Minimum, Maximum, Successor, and Predecessor",
                definitions: [
                    "Core Definition: Tree query algorithms retrieve structural or ordered information from tree nodes.",
                    "Technical Definition: In BSTs, search, minimum, maximum, successor, and predecessor operations exploit the ordering invariant to navigate only relevant branches.",
                    "Beginner-Friendly Explanation: These operations answer questions such as 'Does this value exist?', 'What is the smallest value?', or 'What comes immediately before this value?'"
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Minimum in a BST",
                                    code: `def minimum(node):
    current = node

    while current.left is not None:
        current = current.left

    return current`,
                                    explanations: [
                                        "Every smaller key is on the left.",
                                        "The leftmost node therefore contains the minimum key."
                                    ]
                                },
                                {
                                    description: "Maximum in a BST",
                                    code: `def maximum(node):
    current = node

    while current.right is not None:
        current = current.right

    return current`,
                                    explanations: [
                                        "Every larger key is on the right.",
                                        "The rightmost node therefore contains the maximum key."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Find minimum and maximum values",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def minimum(node):
    while node.left is not None:
        node = node.left
    return node

def maximum(node):
    while node.right is not None:
        node = node.right
    return node

root = Node(50)
root.left = Node(30)
root.right = Node(70)
root.left.left = Node(20)
root.left.right = Node(40)
root.right.right = Node(80)

print("Minimum:", minimum(root).value)
print("Maximum:", maximum(root).value)`,
                                        explanations: [
                                            "minimum() repeatedly moves left until no left child exists.",
                                            "maximum() repeatedly moves right until no right child exists."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Minimum: 20
Maximum: 80`,
                                    explanations: [
                                        "20 is the leftmost node.",
                                        "80 is the rightmost node."
                                    ]
                                },
                                explanations: [
                                    "The result follows directly from the BST ordering invariant."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Ordered collections can use minimum and maximum operations to retrieve boundary values.",
                            "Range-processing algorithms can combine successor traversal with a lower-bound search.",
                            "Scheduling systems can use ordered trees to locate the next eligible key."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Applying BST minimum logic to an arbitrary binary tree",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# In an arbitrary binary tree:
def minimum(node):
    while node.left is not None:
        node = node.left
    return node

# This is not guaranteed to find the minimum value.`,
                                        explanations: [
                                            "The leftmost node is guaranteed to be the minimum only under the BST invariant.",
                                            "An arbitrary binary tree can contain smaller values on the right."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def minimum_arbitrary_tree(node):
    if node is None:
        return None

    values = [node.value]

    left = minimum_arbitrary_tree(node.left)
    right = minimum_arbitrary_tree(node.right)

    if left is not None:
        values.append(left.value)

    if right is not None:
        values.append(right.value)

    return type(node)(min(values))`,
                                        explanations: [
                                            "An arbitrary binary tree requires examining all relevant nodes unless stronger information is available.",
                                            "In production code, it is usually better to return the minimum value directly rather than reconstructing nodes."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Algorithmic shortcuts depend on structural invariants."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures — Binary Search Tree - https://xlinux.nist.gov/dads/HTML/binarySearchTree.html",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Tree Complexity, Height, Balance, and Degeneration",
                definitions: [
                    "Core Definition: Tree complexity is primarily determined by the number of nodes and the height of the structure, with height often controlling the number of nodes visited by tree operations.",
                    "Technical Definition: For many rooted-tree algorithms, traversal costs O(n), while ordered search-tree operations cost O(h), where h is tree height; balance determines whether h is logarithmic or linear.",
                    "Beginner-Friendly Explanation: A tree is fast when its branches are arranged so that you do not have to walk through a very long chain of nodes."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Compute tree height",
                                    code: `def height(node):
    if node is None:
        return -1

    return 1 + max(
        height(node.left),
        height(node.right)
    )`,
                                    explanations: [
                                        "The empty tree has height -1 under an edge-counting convention.",
                                        "A leaf therefore has height 0.",
                                        "The height is one plus the larger child height."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compare a balanced-looking and skewed tree",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def height(node):
    if node is None:
        return -1

    return 1 + max(height(node.left), height(node.right))

balanced = Node(4)
balanced.left = Node(2)
balanced.right = Node(6)
balanced.left.left = Node(1)
balanced.left.right = Node(3)
balanced.right.left = Node(5)
balanced.right.right = Node(7)

skewed = Node(1)
skewed.right = Node(2)
skewed.right.right = Node(3)
skewed.right.right.right = Node(4)

print("Balanced height:", height(balanced))
print("Skewed height:", height(skewed))`,
                                        explanations: [
                                            "The first tree branches in multiple directions.",
                                            "The second tree forms a one-sided chain.",
                                            "The chain has greater height relative to its number of nodes."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Balanced height: 2
Skewed height: 3`,
                                    explanations: [
                                        "Under the edge-counting convention, the balanced tree has height 2.",
                                        "The skewed tree has height 3."
                                    ]
                                },
                                explanations: [
                                    "Higher tree height generally means longer root-to-target paths for height-dependent operations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Database indexes use balancing to reduce access depth.",
                            "Search-intensive applications use balanced search trees to avoid worst-case chains.",
                            "Recursive tree algorithms may need iterative alternatives for pathological depths."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Claiming all BST searches are O(log n)",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `# Incorrect universal claim:
# BST search = O(log n)

# A skewed tree can instead have:
# BST search = O(n)`,
                                        explanations: [
                                            "Ordinary BSTs do not automatically balance themselves.",
                                            "A sorted insertion sequence can produce a chain."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `# Correct asymptotic statement:
# BST search = O(h)
# where h is the tree height.
#
# If h = O(log n), search is O(log n).
# If h = O(n), search is O(n).`,
                                        explanations: [
                                            "The height parameter makes the dependency explicit.",
                                            "Balance determines the relationship between h and n."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always express BST complexity as O(h) before substituting a height bound."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures",
                            "Python sys Documentation — Recursion Limit - https://docs.python.org/3/library/sys.html#sys.setrecursionlimit",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/"
                        ]
                    }
                ]
            },

            {
                title: "Advanced Tree Design: Rotations, Invariants, and Recursive Reasoning",
                definitions: [
                    "Core Definition: Advanced tree design relies on invariants and local structural transformations to maintain global correctness.",
                    "Technical Definition: Rotations preserve inorder key ordering while changing local parent-child relationships, making them fundamental to self-balancing search trees.",
                    "Beginner-Friendly Explanation: A tree can sometimes be repaired by carefully rearranging a small group of nodes without changing the sorted order of the data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Left rotation",
                                    code: `def rotate_left(x):
    y = x.right
    middle = y.left

    y.left = x
    x.right = middle

    return y`,
                                    explanations: [
                                        "y is the right child of x.",
                                        "y becomes the new root of this subtree.",
                                        "The former left subtree of y becomes the new right subtree of x.",
                                        "The inorder order remains unchanged."
                                    ]
                                },
                                {
                                    description: "Right rotation",
                                    code: `def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    return x`,
                                    explanations: [
                                        "x is the left child of y.",
                                        "x becomes the new subtree root.",
                                        "The former right subtree of x becomes the new left subtree of y."
                                    ]
                                }
                            ],
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Verify that a rotation preserves inorder ordering",
                                codeExamples: [
                                    {
                                        description: "Complete executable Python example",
                                        code: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

def inorder(node, result):
    if node is None:
        return
    inorder(node.left, result)
    result.append(node.value)
    inorder(node.right, result)

def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    return x

root = Node(30)
root.left = Node(20)
root.left.left = Node(10)
root.left.right = Node(25)

before = []
inorder(root, before)

root = rotate_right(root)

after = []
inorder(root, after)

print("Before:", before)
print("After:", after)
print("New root:", root.value)`,
                                        explanations: [
                                            "Before rotation, the inorder sequence is 10, 20, 25, 30.",
                                            "The right rotation changes shape but not ordering.",
                                            "20 becomes the new root.",
                                            "25 remains between 20 and 30."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Before: [10, 20, 25, 30]
After: [10, 20, 25, 30]
New root: 20`,
                                    explanations: [
                                        "The identical inorder sequences demonstrate ordering preservation.",
                                        "The root changes from 30 to 20."
                                    ]
                                },
                                explanations: [
                                    "Preserving inorder order is a powerful correctness criterion for BST rotations."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "AVL implementations use rotations to restore strict height balance.",
                            "Red-black tree implementations use rotations as part of insertion and deletion fix-up.",
                            "Augmented search trees can use rotations while maintaining additional subtree metadata."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Losing the middle subtree during rotation",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `def rotate_right(y):
    x = y.left
    x.right = y
    y.left = None

    return x`,
                                        explanations: [
                                            "The original x.right subtree is discarded.",
                                            "Any keys stored in that subtree become unreachable.",
                                            "The BST structure is therefore corrupted."
                                        ]
                                    },
                                    {
                                        description: "Correct",
                                        code: `def rotate_right(y):
    x = y.left
    middle = x.right

    x.right = y
    y.left = middle

    return x`,
                                        explanations: [
                                            "The middle subtree is saved before pointers change.",
                                            "It is then attached to its correct new position."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Reference preservation is essential during pointer-based tree mutation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "MIT OpenCourseWare — Red-Black Trees, Rotations, Insertions, Deletions - https://ocw.mit.edu/courses/6-046j-introduction-to-algorithms-fall-2005/resources/lecture-10-red-black-trees-rotations-insertions-deletions/",
                            "Introduction to Algorithms, MIT Press - https://mitpress.mit.edu/9780262046305/introduction-to-algorithms/",
                            "NIST Dictionary of Algorithms and Data Structures - https://www.nist.gov/publications/dictionary-algorithms-and-data-structures"
                        ]
                    }
                ]
            }
        ]
    }
]