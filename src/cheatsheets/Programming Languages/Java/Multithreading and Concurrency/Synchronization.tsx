import { type Components } from "../../../../components/Documentation"

export const JavaSynchronization: Components[] = [
    {
        title: "Java Synchronization",
        definitions: [
            "Synchronization in Java is a mechanism to control the access of multiple threads to shared resources, ensuring that only one thread can execute a critical section at a time and providing memory visibility guarantees.",
            "In Java, synchronization is achieved through intrinsic locks (monitors) associated with objects and classes, using the synchronized keyword for methods and blocks, along with higher-level concurrency utilities such as java.util.concurrent.locks.Lock, volatile variables, and atomic classes. It ensures mutual exclusion and happens-before relationships as defined by the Java Memory Model (JMM).",
            "Think of synchronization as a way to put a lock on a shared resource so that when one thread is using it, other threads have to wait their turn. This prevents mistakes when multiple threads try to change the same data at the same time."
        ],
        lists: [
            {
                title: "Synchronized Methods",
                definitions: [
                    "A synchronized method is a method declared with the synchronized keyword; when invoked, it locks the intrinsic lock of the object instance (for instance methods) or the Class object (for static methods) for the duration of the method call.",
                    "When a thread invokes a synchronized instance method, it acquires the monitor lock associated with that object. Other threads attempting to invoke any synchronized instance method on the same object will block until the lock is released. If the method is static, the lock is on the Class object.",
                    "If a method is marked synchronized, Java automatically puts a lock on the object (or class for static) when the method is called. Only one thread can be inside that method at a time for that object; others wait."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Instance synchronized method",
                                    code: `public synchronized void increment() {\n    count++;\n}`,
                                    explanations: [
                                        "The synchronized keyword is placed in the method signature.",
                                        "When called, the thread acquires the lock on 'this' object.",
                                        "If another thread already holds the lock, this thread blocks until release."
                                    ]
                                },
                                {
                                    description: "Static synchronized method",
                                    code: `public static synchronized void staticMethod() {\n    // critical section\n}`,
                                    explanations: [
                                        "For static methods, the lock is on the Class object (MyClass.class).",
                                        "Different from instance method locks, which are per-object."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Counter class with synchronized increment method.",
                                codeExamples: [
                                    {
                                        description: "Complete program showing thread-safe increment using synchronized method.",
                                        code: `class Counter {\n    private int count = 0;\n\n    public synchronized void increment() {\n        count++;\n    }\n\n    public int getCount() {\n        return count;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Counter counter = new Counter();\n        Thread t1 = new Thread(() -> {\n            for (int i = 0; i < 1000; i++) counter.increment();\n        });\n        Thread t2 = new Thread(() -> {\n            for (int i = 0; i < 1000; i++) counter.increment();\n        });\n        t1.start();\n        t2.start();\n        t1.join();\n        t2.join();\n        System.out.println("Final count: " + counter.getCount());\n    }\n}`,
                                        explanations: [
                                            "The increment method is synchronized, so only one thread can execute it at a time on the same Counter object.",
                                            "Both threads increment 1000 times each, expecting final count 2000.",
                                            "Without synchronization, race conditions would cause lost updates.",
                                            "The join() calls ensure main thread waits for both threads to finish."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Final count: 2000`,
                                    explanations: [
                                        "Because increment is synchronized, each increment is atomic.",
                                        "The final count is exactly 2000, demonstrating thread safety."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates the basic use of synchronized method.",
                                    "It ensures mutual exclusion on the count variable."
                                ]
                            },
                            {
                                description: "Demonstrating lock independence between instance and static synchronized methods.",
                                codeExamples: [
                                    {
                                        description: "Class with both instance and static synchronized methods, called by different threads.",
                                        code: `class MyClass {\n    public synchronized void instanceMethod() {\n        System.out.println(Thread.currentThread().getName() + " entered instance method");\n        try { Thread.sleep(1000); } catch (InterruptedException e) {}\n        System.out.println(Thread.currentThread().getName() + " exiting instance method");\n    }\n\n    public static synchronized void staticMethod() {\n        System.out.println(Thread.currentThread().getName() + " entered static method");\n        try { Thread.sleep(1000); } catch (InterruptedException e) {}\n        System.out.println(Thread.currentThread().getName() + " exiting static method");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        MyClass obj = new MyClass();\n        Thread t1 = new Thread(() -> obj.instanceMethod(), "Thread-1");\n        Thread t2 = new Thread(() -> MyClass.staticMethod(), "Thread-2");\n        t1.start();\n        t2.start();\n    }\n}`,
                                        explanations: [
                                            "The instance method locks on obj, the static method locks on MyClass.class.",
                                            "They do not block each other, so both can run concurrently.",
                                            "Output will show interleaving of messages from both threads."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Thread-1 entered instance method\nThread-2 entered static method\nThread-1 exiting instance method\nThread-2 exiting static method`,
                                    explanations: [
                                        "Both methods start at approximately the same time because they use different locks.",
                                        "The exact order of output lines may vary but both threads execute concurrently."
                                    ]
                                },
                                explanations: [
                                    "This illustrates that synchronized instance and static methods use different locks.",
                                    "To synchronize between them, you would need a shared lock object."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a thread-safe counter in a web application to track visits.",
                            "Synchronizing access to a shared resource like a database connection pool.",
                            "Making a singleton's getInstance() method thread-safe (though better with enum or holder).",
                            "Protecting a banking transaction method that updates account balances."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using synchronized on a method but accessing the same shared data from unsynchronized methods.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: read method not synchronized, causing visibility issues.",
                                        code: `class Counter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public int getCount() { return count; } // not synchronized\n}\n// In a multi-threaded environment, getCount() may read stale value`,
                                        explanations: [
                                            "Even though increment is synchronized, getCount is not.",
                                            "Without synchronization, the reading thread may not see the latest value due to memory visibility.",
                                            "To ensure visibility, getCount should also be synchronized or count declared volatile."
                                        ]
                                    },
                                    {
                                        description: "Corrected: make getCount synchronized or use volatile.",
                                        code: `class Counter {\n    private int count = 0;\n    public synchronized void increment() { count++; }\n    public synchronized int getCount() { return count; }\n}`,
                                        explanations: [
                                            "Now both read and write are synchronized on the same lock, ensuring visibility and atomicity."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Synchronization provides both atomicity and visibility; all accesses to shared mutable data must be synchronized."
                                ]
                            },
                            {
                                description: "Over-synchronizing by making all methods synchronized, leading to performance bottlenecks.",
                                codeExamples: [
                                    {
                                        description: "Bad practice: synchronizing every method even when not needed.",
                                        code: `class OverSynchronized {\n    public synchronized void readOnlyMethod() { ... } // no shared mutation\n    public synchronized void anotherReadOnly() { ... }\n}`,
                                        explanations: [
                                            "Synchronizing read-only methods reduces concurrency unnecessarily.",
                                            "Could use read-write locks or just volatile for simple reads.",
                                            "This may cause contention and degrade performance."
                                        ]
                                    },
                                    {
                                        description: "Better: use synchronized only for mutation, or use concurrent collections.",
                                        code: `class Better {\n    private final Object lock = new Object();\n    private int data;\n    public void read() { return data; } // if data is volatile, no lock needed\n    public void write(int val) { synchronized(lock) { data = val; } }\n}`,
                                        explanations: [
                                            "Using a separate lock and only synchronizing writes can be more efficient.",
                                            "Or use volatile for simple reads."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Synchronization should be minimal and targeted to critical sections."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Synchronized Methods Tutorial - https://docs.oracle.com/javase/tutorial/essential/concurrency/syncmeth.html",
                            "Java Language Specification, Chapter 17 (Threads and Locks) - https://docs.oracle.com/javase/specs/jls/se17/html/jls-17.html"
                        ]
                    }
                ]
            },
            {
                title: "Synchronized Blocks",
                definitions: [
                    "A synchronized block is a block of code inside a method or constructor that is synchronized on a specified object, providing finer-grained locking than synchronized methods.",
                    "The syntax is synchronized(lockObject) { ... }. The lock object is an arbitrary object reference; the thread must acquire the monitor lock on that object before executing the block. This allows locking only a portion of a method, improving concurrency.",
                    "Instead of locking the whole method, you can lock just a few lines of code using a synchronized block. You choose an object to serve as the lock."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic synchronized block syntax.",
                                    code: `Object lock = new Object();\n// ...\nsynchronized(lock) {\n    // critical section\n}`,
                                    explanations: [
                                        "The lock object is explicitly provided.",
                                        "The thread acquires the monitor lock on 'lock' before entering the block.",
                                        "The lock is released when the block exits, normally or via exception."
                                    ]
                                },
                                {
                                    description: "Synchronizing on 'this' inside a method.",
                                    code: `public void method() {\n    // non-critical code\n    synchronized(this) {\n        // critical section\n    }\n    // more non-critical code\n}`,
                                    explanations: [
                                        "This is equivalent to a synchronized instance method but only for part of the method.",
                                        "Using 'this' is common but may expose the lock externally; often a private final lock object is better."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using synchronized block to protect only a part of a method.",
                                codeExamples: [
                                    {
                                        description: "Example with a private lock object and partial synchronization.",
                                        code: `class PartialSync {\n    private final Object lock = new Object();\n    private int value;\n\n    public void update(int newValue) {\n        System.out.println("Doing non-critical work");\n        synchronized(lock) {\n            value = newValue;\n        }\n        System.out.println("More non-critical work");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        PartialSync obj = new PartialSync();\n        // multiple threads can execute non-critical parts concurrently\n        obj.update(5);\n    }\n}`,
                                        explanations: [
                                            "Only the assignment inside the synchronized block is protected.",
                                            "The lock object is private final, preventing external interference.",
                                            "The non-critical parts can run concurrently, improving performance."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Doing non-critical work\nMore non-critical work`,
                                    explanations: [
                                        "The program runs sequentially here; in a multithreaded scenario, non-critical parts overlap.",
                                        "The critical section is minimal."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates fine-grained locking, which is often more efficient than synchronizing the whole method."
                                ]
                            },
                            {
                                description: "Synchronizing on Class object for static block.",
                                codeExamples: [
                                    {
                                        description: "Static method with synchronized block using class literal.",
                                        code: `class StaticSync {\n    private static int counter = 0;\n\n    public static void increment() {\n        synchronized(StaticSync.class) {\n            counter++;\n        }\n    }\n}`,
                                        explanations: [
                                            "The lock is the Class object for StaticSync.",
                                            "Equivalent to a static synchronized method but with block scope.",
                                            "Useful when you want to lock only a part of a static method."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `No output as it is just a class definition.`,
                                    explanations: [
                                        "The code is a class fragment; no main method is shown.",
                                        "It compiles and can be used in a full program."
                                    ]
                                },
                                explanations: [
                                    "This shows how to synchronize a block on the class object."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Protecting a non-thread-safe collection inside a method while performing other thread-safe operations.",
                            "Locking only the write operation in a read-heavy scenario.",
                            "Using a private lock object to avoid lock contention with external code.",
                            "Synchronizing on a cache object to update entries atomically."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Synchronizing on a null object reference.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: lock object null.",
                                        code: `Object lock = null;\nsynchronized(lock) { // NullPointerException\n    // code\n}`,
                                        explanations: [
                                            "The synchronized statement requires a non-null object.",
                                            "This will throw NullPointerException at runtime."
                                        ]
                                    },
                                    {
                                        description: "Corrected: initialize lock object.",
                                        code: `Object lock = new Object();\nsynchronized(lock) {\n    // code\n}`,
                                        explanations: [
                                            "Now lock is non-null and works."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always ensure the lock object is initialized before use."
                                ]
                            },
                            {
                                description: "Using string literal or interned object as lock, causing unintended sharing.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: using string literal as lock.",
                                        code: `synchronized("lock") { ... } // "lock" is interned, shared across all classes`,
                                        explanations: [
                                            "String literals are interned, so the same String object may be used elsewhere.",
                                            "This can lead to deadlocks or unintended locking across different parts of the program.",
                                            "Avoid using String literals or boxed primitives as lock objects."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use a dedicated lock object.",
                                        code: `private final Object lock = new Object();\nsynchronized(lock) { ... }`,
                                        explanations: [
                                            "A private final Object is unique to this instance/class.",
                                            "No external sharing."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use a dedicated, preferably private final, lock object."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Intrinsic Locks and Synchronization - https://docs.oracle.com/javase/tutorial/essential/concurrency/locksync.html",
                            "Java Language Specification, Section 14.19 (synchronized Statement) - https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html#jls-14.19"
                        ]
                    }
                ]
            },
            {
                title: "Static Synchronization",
                definitions: [
                    "Static synchronization refers to synchronizing static methods or blocks using the Class object as the lock, ensuring that only one thread can execute any static synchronized method of that class at a time.",
                    "When a static method is declared synchronized, the lock acquired is the monitor associated with the Class object (e.g., MyClass.class). All static synchronized methods of that class share the same lock, providing mutual exclusion among them. It does not interact with instance method locks.",
                    "If a method is static and synchronized, the lock is on the class itself, not on any particular object. So all static synchronized methods of that class are mutually exclusive."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Static synchronized method.",
                                    code: `public static synchronized void method() {\n    // critical section\n}`,
                                    explanations: [
                                        "The lock is the Class object for the enclosing class.",
                                        "All static synchronized methods of this class use the same lock.",
                                        "Equivalent to synchronizing on ClassName.class inside a static block."
                                    ]
                                },
                                {
                                    description: "Static block synchronization.",
                                    code: `public static void method() {\n    synchronized(ClassName.class) {\n        // critical section\n    }\n}`,
                                    explanations: [
                                        "Explicitly locks on the Class object.",
                                        "Can be used to synchronize only part of a static method."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating mutual exclusion among static synchronized methods.",
                                codeExamples: [
                                    {
                                        description: "Two static synchronized methods in same class called by two threads.",
                                        code: `class StaticCounter {\n    private static int count = 0;\n\n    public static synchronized void increment() {\n        count++;\n    }\n\n    public static synchronized void decrement() {\n        count--;\n    }\n\n    public static int getCount() { return count; }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread t1 = new Thread(() -> {\n            for (int i = 0; i < 1000; i++) StaticCounter.increment();\n        });\n        Thread t2 = new Thread(() -> {\n            for (int i = 0; i < 1000; i++) StaticCounter.decrement();\n        });\n        t1.start();\n        t2.start();\n        t1.join();\n        t2.join();\n        System.out.println("Final count: " + StaticCounter.getCount()); // 0\n    }\n}`,
                                        explanations: [
                                            "Both increment and decrement are static synchronized, sharing the class lock.",
                                            "They cannot execute simultaneously, so no lost updates.",
                                            "Final count is 0 (1000 increments - 1000 decrements)."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Final count: 0`,
                                    explanations: [
                                        "The atomicity of increment and decrement ensures correct final value.",
                                        "Without synchronization, race conditions could give non-zero."
                                    ]
                                },
                                explanations: [
                                    "This shows that static synchronized methods are mutually exclusive."
                                ]
                            },
                            {
                                description: "Demonstrating independence from instance locks.",
                                codeExamples: [
                                    {
                                        description: "Class with both static and instance synchronized methods; two threads calling each.",
                                        code: `class MixedSync {\n    public static synchronized void staticMethod() {\n        System.out.println("Static method running");\n        try { Thread.sleep(1000); } catch (InterruptedException e) {}\n    }\n\n    public synchronized void instanceMethod() {\n        System.out.println("Instance method running");\n        try { Thread.sleep(1000); } catch (InterruptedException e) {}\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        MixedSync obj = new MixedSync();\n        Thread t1 = new Thread(() -> MixedSync.staticMethod());\n        Thread t2 = new Thread(() -> obj.instanceMethod());\n        t1.start();\n        t2.start();\n    }\n}`,
                                        explanations: [
                                            "Static method locks on MixedSync.class, instance method locks on obj.",
                                            "They do not block each other, so both run concurrently.",
                                            "Output will show interleaved messages."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Static method running\nInstance method running\n(and after 1 second both finish)`,
                                    explanations: [
                                        "Both methods start simultaneously because locks are different.",
                                        "The exact order may vary."
                                    ]
                                },
                                explanations: [
                                    "This illustrates the separation between class and instance locks."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Protecting a static counter used to generate unique IDs.",
                            "Synchronizing access to a static cache shared across all instances.",
                            "Coordinating initialization of static resources.",
                            "Implementing a thread-safe singleton using static synchronized method (though better patterns exist)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming instance and static synchronized methods block each other.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: expecting mutual exclusion between static and instance synchronized methods of same class.",
                                        code: `class Wrong {\n    public static synchronized void staticMethod() { ... }\n    public synchronized void instanceMethod() { ... }\n}\n// Two threads calling one static and one instance will NOT block each other.`,
                                        explanations: [
                                            "They use different locks (class vs object).",
                                            "If you need mutual exclusion, use a shared lock object."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use a shared private static lock object for both methods.",
                                        code: `class Correct {\n    private static final Object lock = new Object();\n    public static void staticMethod() {\n        synchronized(lock) { ... }\n    }\n    public void instanceMethod() {\n        synchronized(lock) { ... }\n    }\n}`,
                                        explanations: [
                                            "Now both methods synchronize on the same lock object, achieving mutual exclusion."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand that static and instance locks are distinct."
                                ]
                            },
                            {
                                description: "Using static synchronized for operations that don't need class-level lock, causing unnecessary contention.",
                                codeExamples: [
                                    {
                                        description: "Bad: all static methods synchronized even if they access different static variables.",
                                        code: `class OverSyncStatic {\n    private static int a;\n    private static int b;\n    public static synchronized void incrementA() { a++; }\n    public static synchronized void incrementB() { b++; }\n}`,
                                        explanations: [
                                            "Both methods share the same class lock, so they cannot run concurrently even though they access different data.",
                                            "Could use separate lock objects for finer granularity."
                                        ]
                                    },
                                    {
                                        description: "Better: use separate lock objects.",
                                        code: `class BetterStaticSync {\n    private static int a;\n    private static int b;\n    private static final Object lockA = new Object();\n    private static final Object lockB = new Object();\n    public static void incrementA() { synchronized(lockA) { a++; } }\n    public static void incrementB() { synchronized(lockB) { b++; } }\n}`,
                                        explanations: [
                                            "Now incrementA and incrementB can execute concurrently, improving performance."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Use fine-grained locking when static methods are independent."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Synchronized Methods - https://docs.oracle.com/javase/tutorial/essential/concurrency/syncmeth.html",
                            "Java Language Specification, Section 8.4.3.6 (synchronized Methods) - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4.3.6"
                        ]
                    }
                ]
            },
            {
                title: "wait(), notify(), and notifyAll()",
                definitions: [
                    "These are methods of the Object class used for inter-thread communication and coordination. They must be called from within a synchronized context (the thread must own the monitor lock of the object on which they are called).",
                    "wait() causes the current thread to release the lock and wait until another thread calls notify() or notifyAll() on the same object. notify() wakes up one randomly chosen waiting thread; notifyAll() wakes up all waiting threads. The awakened thread must reacquire the lock before continuing.",
                    "These methods let threads wait for a condition and be notified when the condition may have changed. It's like a thread saying 'I'll wait here until someone tells me to continue'."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic wait/notify pattern.",
                                    code: `synchronized(lock) {\n    while (!condition) {\n        lock.wait();\n    }\n    // proceed when condition true\n}\n\n// In another thread:\nsynchronized(lock) {\n    // change condition\n    lock.notify(); // or notifyAll()\n}`,
                                    explanations: [
                                        "The waiting thread must hold the lock on 'lock' to call wait().",
                                        "wait() releases the lock and suspends the thread.",
                                        "The notifying thread acquires the same lock, changes the condition, and calls notify()/notifyAll().",
                                        "The waiting thread wakes up, reacquires the lock, and checks the condition again (in a while loop)."
                                    ]
                                },
                                {
                                    description: "Using wait with timeout.",
                                    code: `synchronized(lock) {\n    lock.wait(1000); // waits at most 1 second\n}`,
                                    explanations: [
                                        "The thread will resume after 1 second even if no notification.",
                                        "Useful to avoid indefinite waiting."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Producer-consumer using wait/notifyAll with a shared queue.",
                                codeExamples: [
                                    {
                                        description: "Complete program with producer and consumer threads using a simple queue.",
                                        code: `import java.util.LinkedList;\nimport java.util.Queue;\n\nclass SharedQueue {\n    private Queue<Integer> queue = new LinkedList<>();\n    private int capacity = 5;\n\n    public synchronized void produce(int value) throws InterruptedException {\n        while (queue.size() == capacity) {\n            wait(); // wait if full\n        }\n        queue.add(value);\n        System.out.println("Produced: " + value);\n        notifyAll(); // notify consumers\n    }\n\n    public synchronized int consume() throws InterruptedException {\n        while (queue.isEmpty()) {\n            wait(); // wait if empty\n        }\n        int value = queue.poll();\n        System.out.println("Consumed: " + value);\n        notifyAll(); // notify producers\n        return value;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        SharedQueue sharedQueue = new SharedQueue();\n        Thread producer = new Thread(() -> {\n            for (int i = 1; i <= 10; i++) {\n                try { sharedQueue.produce(i); } catch (InterruptedException e) {}\n            }\n        });\n        Thread consumer = new Thread(() -> {\n            for (int i = 1; i <= 10; i++) {\n                try { sharedQueue.consume(); } catch (InterruptedException e) {}\n            }\n        });\n        producer.start();\n        consumer.start();\n    }\n}`,
                                        explanations: [
                                            "The produce method waits while queue is full; consume waits while empty.",
                                            "Both methods are synchronized on the SharedQueue object.",
                                            "notifyAll wakes all waiting threads; they check condition again.",
                                            "The output will show produced and consumed messages interleaved."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Produced: 1\nConsumed: 1\nProduced: 2\nConsumed: 2\n... (up to 10)`,
                                    explanations: [
                                        "The exact interleaving may vary, but each produce is followed by a consume (or may have multiple produces before consume depending on scheduling).",
                                        "The queue capacity is 5, so producer may produce several before consumer catches up."
                                    ]
                                },
                                explanations: [
                                    "This is a classic example of wait/notify for coordination.",
                                    "The while loop ensures correct behavior even with spurious wakeups."
                                ]
                            },
                            {
                                description: "Simple wait/notify with a flag.",
                                codeExamples: [
                                    {
                                        description: "Two threads synchronize on a boolean flag.",
                                        code: `class Flag {\n    private boolean ready = false;\n\n    public synchronized void waitForReady() throws InterruptedException {\n        while (!ready) {\n            wait();\n        }\n        System.out.println("Ready is true, proceeding");\n    }\n\n    public synchronized void setReady() {\n        ready = true;\n        notifyAll();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Flag flag = new Flag();\n        Thread waiter = new Thread(() -> {\n            try { flag.waitForReady(); } catch (InterruptedException e) {}\n        });\n        waiter.start();\n        Thread.sleep(1000);\n        Thread setter = new Thread(() -> flag.setReady());\n        setter.start();\n    }\n}`,
                                        explanations: [
                                            "The waiter thread waits until ready is true.",
                                            "The setter thread sets ready true and notifies.",
                                            "Output: 'Ready is true, proceeding' after setter runs."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Ready is true, proceeding`,
                                    explanations: [
                                        "The waiter thread wakes up after notification and exits wait.",
                                        "The flag is checked in a while loop."
                                    ]
                                },
                                explanations: [
                                    "Simple demonstration of wait/notify with a condition."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a blocking queue or producer-consumer scenario.",
                            "Coordinating worker threads in a thread pool (though usually handled by Executors).",
                            "Waiting for an asynchronous task to complete.",
                            "Implementing a countdown latch manually (better to use java.util.concurrent.CountDownLatch)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling wait/notify without holding the lock.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: wait called outside synchronized block.",
                                        code: `Object lock = new Object();\nlock.wait(); // IllegalMonitorStateException`,
                                        explanations: [
                                            "The current thread does not own the monitor on 'lock'.",
                                            "This throws IllegalMonitorStateException at runtime."
                                        ]
                                    },
                                    {
                                        description: "Corrected: call within synchronized block.",
                                        code: `synchronized(lock) {\n    lock.wait();\n}`,
                                        explanations: [
                                            "Now the thread holds the lock before calling wait."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always call wait/notify from within synchronized context."
                                ]
                            },
                            {
                                description: "Using if instead of while for condition check, leading to spurious wakeup issues.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: if condition may proceed incorrectly after spurious wakeup.",
                                        code: `synchronized(lock) {\n    if (!condition) {\n        lock.wait();\n    }\n    // proceed assuming condition true\n}`,
                                        explanations: [
                                            "A spurious wakeup could cause the thread to continue even if condition is still false.",
                                            "The thread would incorrectly execute the rest of the block.",
                                            "Always use while loop to re-check condition after waking."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use while loop.",
                                        code: `synchronized(lock) {\n    while (!condition) {\n        lock.wait();\n    }\n    // now condition is guaranteed true\n}`,
                                        explanations: [
                                            "The while loop ensures the condition is checked again after every wakeup.",
                                            "This is the recommended pattern."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Spurious wakeups are rare but possible; always use while."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Guarded Blocks Tutorial - https://docs.oracle.com/javase/tutorial/essential/concurrency/guardmeth.html",
                            "Java Object wait/notify API - https://docs.oracle.com/javase/8/docs/api/java/lang/Object.html#wait--"
                        ]
                    }
                ]
            },
            {
                title: "Volatile Keyword",
                definitions: [
                    "The volatile keyword is a field modifier that ensures that reads and writes to that field are directly from and to main memory, establishing a happens-before relationship between writes and subsequent reads.",
                    "In Java, a volatile field has the following properties: visibility - a write to a volatile field happens-before every subsequent read of that field, and atomicity for individual reads/writes (but not for compound actions). It prevents instruction reordering around the volatile access.",
                    "If you mark a variable as volatile, Java guarantees that any thread reading it will see the latest value written by any other thread. It's like a lightweight synchronization for simple variables."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Declaring a volatile field.",
                                    code: `public class SharedFlag {\n    private volatile boolean flag = false;\n\n    public void setFlag(boolean value) {\n        flag = value;\n    }\n\n    public boolean isFlag() {\n        return flag;\n    }\n}`,
                                    explanations: [
                                        "The volatile keyword is placed before the type.",
                                        "Writes to flag are immediately visible to other threads.",
                                        "Reads see the latest value from main memory."
                                    ]
                                },
                                {
                                    description: "Volatile with primitive types only (or references).",
                                    code: `private volatile int counter;\nprivate volatile Object reference;`,
                                    explanations: [
                                        "Volatile can be applied to all primitive types and object references.",
                                        "For objects, the reference is volatile but the object's fields are not automatically volatile."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using volatile as a stop flag for a thread.",
                                codeExamples: [
                                    {
                                        description: "Program where main thread stops a worker thread via volatile flag.",
                                        code: `class Worker implements Runnable {\n    private volatile boolean running = true;\n\n    public void stop() {\n        running = false;\n    }\n\n    @Override\n    public void run() {\n        while (running) {\n            // do work\n            System.out.println("Working...");\n            try { Thread.sleep(100); } catch (InterruptedException e) {}\n        }\n        System.out.println("Stopped");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Worker worker = new Worker();\n        Thread t = new Thread(worker);\n        t.start();\n        Thread.sleep(1000);\n        worker.stop();\n        t.join();\n    }\n}`,
                                        explanations: [
                                            "The running flag is volatile, so when main thread sets it false, the worker thread sees the change promptly.",
                                            "Without volatile, the worker might never see the update due to caching.",
                                            "The loop exits and thread terminates."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Working...\nWorking...\n... (several times)\nStopped`,
                                    explanations: [
                                        "The worker prints 'Working...' every 100ms until stop() is called.",
                                        "After volatile write, the worker sees running=false and exits."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates the visibility guarantee of volatile."
                                ]
                            },
                            {
                                description: "Volatile for safe publication of immutable object.",
                                codeExamples: [
                                    {
                                        description: "Publishing an immutable Configuration object using volatile.",
                                        code: `class Config {\n    private final String host;\n    private final int port;\n    Config(String host, int port) { this.host = host; this.port = port; }\n    // getters...\n}\n\nclass ConfigHolder {\n    private volatile Config config;\n\n    public void setConfig(Config config) {\n        this.config = config;\n    }\n\n    public Config getConfig() {\n        return config;\n    }\n}`,
                                        explanations: [
                                            "Config is immutable (final fields).",
                                            "Volatile ensures that when a thread reads config, it sees a fully constructed object.",
                                            "Without volatile, a thread might see a partially constructed Config."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `No output as it is a class fragment.`,
                                    explanations: [
                                        "The code is a snippet; no main method."
                                    ]
                                },
                                explanations: [
                                    "Volatile can be used for safe publication of immutable objects, a common pattern."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a thread-safe stop flag or cancellation token.",
                            "Publishing a new immutable state object to multiple threads.",
                            "Double-checked locking for lazy initialization (Java 5+ with volatile).",
                            "Simple state flags that don't require compound actions."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using volatile for compound actions like increment.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: volatile counter with ++ operation is not atomic.",
                                        code: `class Counter {\n    private volatile int count = 0;\n    public void increment() { count++; } // not thread-safe\n}`,
                                        explanations: [
                                            "The increment operation is read-modify-write, not atomic.",
                                            "Even though count is volatile, two threads can both read the same value, increment, and write, losing one update.",
                                            "Use AtomicInteger or synchronization for atomic increment."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use AtomicInteger.",
                                        code: `class Counter {\n    private final AtomicInteger count = new AtomicInteger(0);\n    public void increment() { count.incrementAndGet(); }\n}`,
                                        explanations: [
                                            "AtomicInteger provides atomic increment without explicit locking.",
                                            "This is thread-safe."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Volatile only guarantees visibility, not atomicity of compound operations."
                                ]
                            },
                            {
                                description: "Assuming volatile object reference makes its fields volatile.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: modifying object through volatile reference without additional sync.",
                                        code: `class Data {\n    public int value;\n}\nclass Holder {\n    private volatile Data data;\n    public void setData(Data d) { data = d; }\n    public void modify() { data.value = 10; } // not thread-safe for value\n}`,
                                        explanations: [
                                            "The volatile reference ensures visibility of the reference assignment, not the internal state of the object.",
                                            "Other threads may see stale value for data.value.",
                                            "Need synchronization or make Data immutable."
                                        ]
                                    },
                                    {
                                        description: "Corrected: make Data immutable or synchronize access.",
                                        code: `class Data {\n    private final int value;\n    Data(int value) { this.value = value; }\n    public int getValue() { return value; }\n}`,
                                        explanations: [
                                            "Immutable objects are safe to publish via volatile."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Volatile reference does not extend to the object's internals."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Atomic Access Tutorial - https://docs.oracle.com/javase/tutorial/essential/concurrency/atomic.html",
                            "Java Language Specification, Section 8.3.1.4 (volatile Fields) - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.3.1.4"
                        ]
                    }
                ]
            },
            {
                title: "ReentrantLock and Condition",
                definitions: [
                    "ReentrantLock is a concrete implementation of the Lock interface in java.util.concurrent.locks that provides more extensive locking operations than synchronized methods and blocks, including non-blocking attempts, interruptible locking, and timed lock acquisition. Condition objects can be used for wait/notify-like coordination.",
                    "ReentrantLock allows a thread to acquire the same lock multiple times (reentrant). It supports fair or non-fair locking policies. The associated Condition (obtained via lock.newCondition()) provides methods await(), signal(), signalAll() analogous to wait/notify but with additional features like timed waits and interruptible waiting.",
                    "ReentrantLock is a more flexible lock than the built-in synchronized. You can try to lock without blocking, give up after a timeout, or be interrupted while waiting. Condition is like an advanced wait/notify."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic ReentrantLock usage.",
                                    code: `Lock lock = new ReentrantLock();\nlock.lock();\ntry {\n    // critical section\n} finally {\n    lock.unlock();\n}`,
                                    explanations: [
                                        "lock() acquires the lock; if unavailable, the thread blocks.",
                                        "Always use try-finally to ensure unlock is called even on exception.",
                                        "unlock() must be called by the lock holder."
                                    ]
                                },
                                {
                                    description: "tryLock with timeout.",
                                    code: `if (lock.tryLock(1, TimeUnit.SECONDS)) {\n    try {\n        // critical section\n    } finally {\n        lock.unlock();\n    }\n} else {\n    // could not acquire lock within 1 second\n}`,
                                    explanations: [
                                        "tryLock(time, unit) attempts to acquire the lock, waiting up to specified time.",
                                        "Returns true if lock acquired, false otherwise.",
                                        "Allows alternative action if lock not obtained."
                                    ]
                                },
                                {
                                    description: "Using Condition for await/signal.",
                                    code: `Condition condition = lock.newCondition();\nlock.lock();\ntry {\n    while (!conditionMet) {\n        condition.await();\n    }\n    // proceed\n} finally {\n    lock.unlock();\n}\n\n// In another thread:\nlock.lock();\ntry {\n    conditionMet = true;\n    condition.signal(); // or signalAll()\n} finally {\n    lock.unlock();\n}`,
                                    explanations: [
                                        "Condition must be obtained from the lock.",
                                        "await() releases the lock and waits, similar to wait().",
                                        "signal() wakes one waiting thread; signalAll() wakes all.",
                                        "Must hold the lock when calling await/signal."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using ReentrantLock with tryLock to avoid blocking.",
                                codeExamples: [
                                    {
                                        description: "Program where a thread tries to acquire a lock held by another thread and falls back.",
                                        code: `import java.util.concurrent.locks.Lock;\nimport java.util.concurrent.locks.ReentrantLock;\nimport java.util.concurrent.TimeUnit;\n\npublic class Main {\n    private static final Lock lock = new ReentrantLock();\n\n    public static void main(String[] args) {\n        Thread holder = new Thread(() -> {\n            lock.lock();\n            System.out.println("Holder acquired lock");\n            try { Thread.sleep(2000); } catch (InterruptedException e) {}\n            lock.unlock();\n            System.out.println("Holder released lock");\n        });\n        holder.start();\n\n        try { Thread.sleep(100); } catch (InterruptedException e) {}\n\n        Thread requester = new Thread(() -> {\n            try {\n                if (lock.tryLock(500, TimeUnit.MILLISECONDS)) {\n                    try {\n                        System.out.println("Requester acquired lock");\n                    } finally {\n                        lock.unlock();\n                    }\n                } else {\n                    System.out.println("Requester could not acquire lock within 500ms");\n                }\n            } catch (InterruptedException e) {\n                e.printStackTrace();\n            }\n        });\n        requester.start();\n    }\n}`,
                                        explanations: [
                                            "Holder thread locks for 2 seconds.",
                                            "Requester tries to lock with 500ms timeout.",
                                            "Since holder holds lock, requester times out and prints failure.",
                                            "Demonstrates timed lock acquisition."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Holder acquired lock\nRequester could not acquire lock within 500ms\nHolder released lock`,
                                    explanations: [
                                        "The requester gives up after 500ms because lock still held.",
                                        "Holder releases after 2 seconds."
                                    ]
                                },
                                explanations: [
                                    "This shows how tryLock can avoid indefinite blocking."
                                ]
                            },
                            {
                                description: "Using Condition for producer-consumer with multiple conditions.",
                                codeExamples: [
                                    {
                                        description: "Bounded buffer with two conditions: notFull and notEmpty.",
                                        code: `import java.util.concurrent.locks.Condition;\nimport java.util.concurrent.locks.Lock;\nimport java.util.concurrent.locks.ReentrantLock;\n\nclass BoundedBuffer {\n    private final Lock lock = new ReentrantLock();\n    private final Condition notFull = lock.newCondition();\n    private final Condition notEmpty = lock.newCondition();\n    private final Object[] buffer = new Object[5];\n    private int putIndex, takeIndex, count;\n\n    public void put(Object item) throws InterruptedException {\n        lock.lock();\n        try {\n            while (count == buffer.length) {\n                notFull.await();\n            }\n            buffer[putIndex] = item;\n            putIndex = (putIndex + 1) % buffer.length;\n            count++;\n            System.out.println("Produced: " + item);\n            notEmpty.signal();\n        } finally {\n            lock.unlock();\n        }\n    }\n\n    public Object take() throws InterruptedException {\n        lock.lock();\n        try {\n            while (count == 0) {\n                notEmpty.await();\n            }\n            Object item = buffer[takeIndex];\n            takeIndex = (takeIndex + 1) % buffer.length;\n            count--;\n            System.out.println("Consumed: " + item);\n            notFull.signal();\n            return item;\n        } finally {\n            lock.unlock();\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        BoundedBuffer buffer = new BoundedBuffer();\n        Thread producer = new Thread(() -> {\n            for (int i = 1; i <= 10; i++) {\n                try { buffer.put(i); } catch (InterruptedException e) {}\n            }\n        });\n        Thread consumer = new Thread(() -> {\n            for (int i = 1; i <= 10; i++) {\n                try { buffer.take(); } catch (InterruptedException e) {}\n            }\n        });\n        producer.start();\n        consumer.start();\n    }\n}`,
                                        explanations: [
                                            "Two conditions: notFull for producers waiting, notEmpty for consumers.",
                                            "This is more efficient than using a single condition with notifyAll, as only relevant threads are signaled.",
                                            "Uses Lock and Condition instead of synchronized/wait/notify."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Produced: 1\nConsumed: 1\nProduced: 2\nConsumed: 2\n... (interleaved)`,
                                    explanations: [
                                        "Producer and consumer coordinate via conditions.",
                                        "The buffer size is 5; may have multiple produces before consumes."
                                    ]
                                },
                                explanations: [
                                    "Condition provides finer control than wait/notifyAll."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing a reentrant lock for recursive algorithms.",
                            "Building a timed cache that gives up if lock not acquired quickly.",
                            "Using multiple conditions for readers-writers problem.",
                            "Coordinating threads with more complex state than single condition."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to unlock in finally block, leading to deadlock.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: unlock not in finally.",
                                        code: `lock.lock();\n// critical section may throw exception\nlock.unlock(); // if exception, unlock never called`,
                                        explanations: [
                                            "If an exception occurs in critical section, unlock is skipped.",
                                            "The lock remains held forever, causing deadlock.",
                                            "Always use try-finally."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use try-finally.",
                                        code: `lock.lock();\ntry {\n    // critical section\n} finally {\n    lock.unlock();\n}`,
                                        explanations: [
                                            "unlock is guaranteed to execute even on exception."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always release lock in finally."
                                ]
                            },
                            {
                                description: "Calling await() or signal() without holding the lock.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: condition.await() without lock.",
                                        code: `condition.await(); // IllegalMonitorStateException`,
                                        explanations: [
                                            "The current thread must hold the associated lock.",
                                            "This throws IllegalMonitorStateException."
                                        ]
                                    },
                                    {
                                        description: "Corrected: acquire lock first.",
                                        code: `lock.lock();\ntry {\n    condition.await();\n} finally {\n    lock.unlock();\n}`,
                                        explanations: [
                                            "Now the lock is held."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Condition methods require lock ownership."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle ReentrantLock API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/locks/ReentrantLock.html",
                            "Java Concurrency in Practice (Book) - https://www.oreilly.com/library/view/java-concurrency-in/9780132702256/"
                        ]
                    }
                ]
            },
            {
                title: "Atomic Classes",
                definitions: [
                    "Atomic classes in java.util.concurrent.atomic provide lock-free, thread-safe operations on single variables using CAS (Compare-And-Swap) or similar hardware primitives.",
                    "Classes like AtomicInteger, AtomicLong, AtomicBoolean, and AtomicReference provide methods such as incrementAndGet(), getAndSet(), compareAndSet() that are atomic and non-blocking, avoiding the overhead of synchronization. They are designed for high-concurrency scenarios.",
                    "Atomic classes are like special variables that can be updated safely by multiple threads without using synchronized. They use low-level CPU instructions to guarantee atomic updates."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using AtomicInteger.",
                                    code: `AtomicInteger counter = new AtomicInteger(0);\ncounter.incrementAndGet(); // atomic ++counter\nint oldValue = counter.getAndIncrement(); // atomic counter++\ncounter.compareAndSet(expected, update); // CAS`,
                                    explanations: [
                                        "AtomicInteger wraps an int value and provides atomic operations.",
                                        "incrementAndGet increments and returns new value.",
                                        "getAndIncrement returns old value then increments.",
                                        "compareAndSet atomically sets to update if current equals expected, returns boolean."
                                    ]
                                },
                                {
                                    description: "Using AtomicReference for object updates.",
                                    code: `AtomicReference<MyObject> ref = new AtomicReference<>(initialObj);\nref.set(newObj); // atomic set\nMyObject old = ref.getAndSet(newObj); // returns old\nref.compareAndSet(expected, newObj);`,
                                    explanations: [
                                        "AtomicReference provides atomic operations on references.",
                                        "Useful for lock-free algorithms."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using AtomicInteger for thread-safe counter.",
                                codeExamples: [
                                    {
                                        description: "Complete program with multiple threads incrementing an AtomicInteger.",
                                        code: `import java.util.concurrent.atomic.AtomicInteger;\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        AtomicInteger counter = new AtomicInteger(0);\n        Thread t1 = new Thread(() -> {\n            for (int i = 0; i < 1000; i++) counter.incrementAndGet();\n        });\n        Thread t2 = new Thread(() -> {\n            for (int i = 0; i < 1000; i++) counter.incrementAndGet();\n        });\n        t1.start();\n        t2.start();\n        t1.join();\n        t2.join();\n        System.out.println("Final count: " + counter.get());\n    }\n}`,
                                        explanations: [
                                            "AtomicInteger.incrementAndGet is atomic, no race.",
                                            "No synchronized needed.",
                                            "Final count is 2000."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Final count: 2000`,
                                    explanations: [
                                        "Atomic operation ensures no lost updates."
                                    ]
                                },
                                explanations: [
                                    "This is the simplest use of atomic classes."
                                ]
                            },
                            {
                                description: "Using compareAndSet for lock-free update.",
                                codeExamples: [
                                    {
                                        description: "Atomic update of a shared integer with retry loop.",
                                        code: `import java.util.concurrent.atomic.AtomicInteger;\n\npublic class Main {\n    public static void main(String[] args) {\n        AtomicInteger value = new AtomicInteger(0);\n        int expected, newValue;\n        do {\n            expected = value.get();\n            newValue = expected + 1;\n        } while (!value.compareAndSet(expected, newValue));\n        System.out.println("Updated to: " + value.get());\n    }\n}`,
                                        explanations: [
                                            "The loop reads current value, computes new value, and tries CAS.",
                                            "If another thread changed the value, CAS fails, loop retries.",
                                            "This is a simple example of lock-free update."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Updated to: 1`,
                                    explanations: [
                                        "Initial 0, increment to 1.",
                                        "CAS succeeds because no concurrent modification in this single-threaded example."
                                    ]
                                },
                                explanations: [
                                    "Demonstrates CAS pattern."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Implementing thread-safe counters for statistics.",
                            "Creating non-blocking data structures like concurrent stack or queue.",
                            "Updating configuration state atomically.",
                            "Building ID generators."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using AtomicInteger but performing compound actions non-atomically (e.g., check-then-act).",
                                codeExamples: [
                                    {
                                        description: "Incorrect: if (counter.get() < max) counter.incrementAndGet(); is not atomic.",
                                        code: `if (counter.get() < max) {\n    counter.incrementAndGet(); // another thread may have incremented, exceeding max\n}`,
                                        explanations: [
                                            "The check and increment are separate, allowing race condition.",
                                            "Need to use compareAndSet in a loop or use a synchronized block."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use compareAndSet loop to enforce max.",
                                        code: `while (true) {\n    int current = counter.get();\n    if (current >= max) break;\n    if (counter.compareAndSet(current, current + 1)) break;\n}`,
                                        explanations: [
                                            "The CAS loop ensures atomicity of check and update."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Atomic classes provide atomic individual operations; compound checks need more."
                                ]
                            },
                            {
                                description: "Assuming AtomicReference protects the internal state of the referenced object.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: modifying object fields after atomic reference set without synchronization.",
                                        code: `AtomicReference<MyObj> ref = new AtomicReference<>(new MyObj());\nref.get().setValue(10); // not atomic and not visible to other threads unless value is volatile or synchronized`,
                                        explanations: [
                                            "The atomic reference ensures visibility of the reference itself, not the object's fields.",
                                            "Other threads may see stale value of setValue.",
                                            "Make the object immutable or synchronize."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use immutable object or synchronize.",
                                        code: `class MyObj {\n    private final int value;\n    MyObj(int v) { value = v; }\n    int getValue() { return value; }\n}\n// then use AtomicReference to swap immutable objects.`,
                                        explanations: [
                                            "Immutable objects solve the visibility of internal state."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Atomic reference is for the reference, not object contents."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle java.util.concurrent.atomic Package Summary - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/atomic/package-summary.html",
                            "Java Concurrency in Practice, Chapter 15 - https://www.oreilly.com/library/view/java-concurrency-in/9780132702256/"
                        ]
                    }
                ]
            }
        ]
    }
]