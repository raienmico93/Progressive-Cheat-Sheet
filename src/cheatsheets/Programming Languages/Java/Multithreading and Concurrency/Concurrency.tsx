import { type Components } from "../../../../components/Documentation"

export const JavaConcurrency: Components[] = [
    {
        title: "Java Concurrency",
        definitions: [
            "Java Concurrency is the ability of a Java program to execute multiple threads simultaneously, managing shared resources and coordinating their execution to improve performance and responsiveness.",
            "Java provides built-in support for concurrency through threads, synchronization mechanisms, the java.util.concurrent package, and the Java Memory Model (JMM), enabling developers to write safe and efficient multi-threaded applications.",
            "Think of Java Concurrency as allowing your program to do multiple things at once, like having several workers in an office. You need to coordinate them so they don't step on each other's toes."
        ],
        lists: [
            {
                title: "Threads and Runnable",
                definitions: [
                    "A thread is a lightweight subprocess, the smallest unit of processing. In Java, threads are represented by the Thread class or by implementing the Runnable interface.",
                    "Java threads are managed by the JVM and the underlying OS. A thread can be created by extending Thread and overriding run() or by passing a Runnable to a Thread constructor. The start() method begins execution in a new call stack.",
                    "A thread is like a separate line of execution inside your program. You can create multiple threads to do different tasks at the same time."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a thread by extending Thread.",
                                    code: `class MyThread extends Thread {\n    @Override\n    public void run() {\n        System.out.println("Running in MyThread");\n    }\n}\n\n// Usage:\nMyThread t = new MyThread();\nt.start(); // invokes run() in a new thread`,
                                    explanations: [
                                        "Extend Thread and override run().",
                                        "Call start() to begin execution; do not call run() directly, as that would run in the current thread.",
                                        "Each instance can be started exactly once."
                                    ]
                                },
                                {
                                    description: "Creating a thread by implementing Runnable.",
                                    code: `class MyRunnable implements Runnable {\n    @Override\n    public void run() {\n        System.out.println("Running in MyRunnable");\n    }\n}\n\n// Usage:\nThread t = new Thread(new MyRunnable());\nt.start();`,
                                    explanations: [
                                        "Runnable is a functional interface with a single run() method.",
                                        "This approach is preferred because it allows the class to extend another class.",
                                        "The Runnable object is passed to a Thread constructor."
                                    ]
                                },
                                {
                                    description: "Using lambda expression for Runnable (Java 8+).",
                                    code: `Thread t = new Thread(() -> System.out.println("Running with lambda"));\nt.start();`,
                                    explanations: [
                                        "Runnable is a functional interface, so a lambda can be used.",
                                        "This is concise and recommended for simple tasks."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Creating two threads that run concurrently.",
                                codeExamples: [
                                    {
                                        description: "Program with two threads printing numbers.",
                                        code: `public class Main {\n    public static void main(String[] args) {\n        Thread t1 = new Thread(() -> {\n            for (int i = 0; i < 5; i++) {\n                System.out.println("Thread 1: " + i);\n                try { Thread.sleep(100); } catch (InterruptedException e) {}\n            }\n        });\n        Thread t2 = new Thread(() -> {\n            for (int i = 0; i < 5; i++) {\n                System.out.println("Thread 2: " + i);\n                try { Thread.sleep(100); } catch (InterruptedException e) {}\n            }\n        });\n        t1.start();\n        t2.start();\n    }\n}`,
                                        explanations: [
                                            "Two threads are created using lambda expressions.",
                                            "Each prints numbers 0 to 4 with a small sleep to interleave output.",
                                            "The output will show interleaving because both threads run concurrently."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Thread 1: 0\nThread 2: 0\nThread 1: 1\nThread 2: 1\n...`,
                                    explanations: [
                                        "Exact interleaving depends on thread scheduling.",
                                        "Each thread prints its own sequence."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates basic thread creation and concurrent execution."
                                ]
                            },
                            {
                                description: "Using join to wait for thread completion.",
                                codeExamples: [
                                    {
                                        description: "Main thread waits for worker thread.",
                                        code: `public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread worker = new Thread(() -> {\n            try { Thread.sleep(2000); } catch (InterruptedException e) {}\n            System.out.println("Worker finished");\n        });\n        worker.start();\n        System.out.println("Main waiting for worker...");\n        worker.join(); // waits for worker to finish\n        System.out.println("Main continues");\n    }\n}`,
                                        explanations: [
                                            "The main thread starts worker, then calls join() on it.",
                                            "join() blocks until worker completes.",
                                            "Output shows main waiting, then worker finished, then main continues."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Main waiting for worker...\nWorker finished\nMain continues`,
                                    explanations: [
                                        "The main thread prints its message, then waits for 2 seconds until worker prints and finishes, then main prints final message."
                                    ]
                                },
                                explanations: [
                                    "join() is useful for coordinating thread execution."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Handling a long-running computation in the background while the UI remains responsive.",
                            "Processing multiple incoming network requests concurrently in a server.",
                            "Running periodic tasks using a scheduler with threads.",
                            "Parallelizing independent tasks to reduce overall processing time."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling run() instead of start() to start a thread.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: calling run() directly executes in current thread.",
                                        code: `Thread t = new Thread(() -> System.out.println("Hello"));\nt.run(); // runs in main thread, no new thread created`,
                                        explanations: [
                                            "run() is just a normal method call; it does not start a new thread.",
                                            "The code executes in the current thread, not concurrently.",
                                            "No concurrency achieved."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use start().",
                                        code: `Thread t = new Thread(() -> System.out.println("Hello"));\nt.start(); // creates new thread`,
                                        explanations: [
                                            "start() creates a new OS thread and invokes run() in that thread."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use start() to launch a thread, not run()."
                                ]
                            },
                            {
                                description: "Starting the same thread twice.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: calling start() twice.",
                                        code: `Thread t = new Thread(() -> System.out.println("Hi"));\nt.start();\nt.start(); // IllegalThreadStateException`,
                                        explanations: [
                                            "A thread cannot be restarted after it has already been started.",
                                            "The second start() throws IllegalThreadStateException."
                                        ]
                                    },
                                    {
                                        description: "Corrected: create a new Thread instance for each task.",
                                        code: `Thread t1 = new Thread(() -> System.out.println("Hi"));\nt1.start();\nThread t2 = new Thread(() -> System.out.println("Hi"));\nt2.start();`,
                                        explanations: [
                                            "Each thread instance is started once."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Threads are single-use; create new instances as needed."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Thread Class - https://docs.oracle.com/javase/8/docs/api/java/lang/Thread.html",
                            "Java Tutorials: Defining and Starting a Thread - https://docs.oracle.com/javase/tutorial/essential/concurrency/runthread.html"
                        ]
                    }
                ]
            },
            {
                title: "Executor Framework and Thread Pools",
                definitions: [
                    "The Executor framework provides a higher-level replacement for directly managing threads, decoupling task submission from execution policy using Executor, ExecutorService, and ThreadPoolExecutor.",
                    "ExecutorService extends Executor and adds lifecycle management (shutdown, termination) and methods for submitting Callable tasks that return Future objects. Thread pools reuse a fixed number of threads to execute many tasks, reducing overhead.",
                    "Instead of creating a new thread for every task, you can use a pool of worker threads. You submit tasks to the pool, and it assigns them to available threads, managing the queue and execution."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a fixed thread pool and submitting tasks.",
                                    code: `ExecutorService executor = Executors.newFixedThreadPool(4);\nexecutor.submit(() -> {\n    // task code\n});\n// ... more submissions\n// Shutdown gracefully\nexecutor.shutdown();\ntry {\n    if (!executor.awaitTermination(60, TimeUnit.SECONDS)) {\n        executor.shutdownNow();\n    }\n} catch (InterruptedException e) {\n    executor.shutdownNow();\n}`,
                                    explanations: [
                                        "Executors.newFixedThreadPool(4) creates a pool with 4 threads.",
                                        "submit() accepts a Runnable or Callable.",
                                        "shutdown() initiates orderly shutdown; no new tasks accepted, but existing tasks finish.",
                                        "awaitTermination waits for completion; shutdownNow() cancels running tasks."
                                    ]
                                },
                                {
                                    description: "Using Callable and Future to get results.",
                                    code: `ExecutorService executor = Executors.newSingleThreadExecutor();\nFuture<Integer> future = executor.submit(() -> {\n    Thread.sleep(1000);\n    return 42;\n});\n// later:\ntry {\n    Integer result = future.get(); // blocks until available\n    System.out.println("Result: " + result);\n} catch (InterruptedException | ExecutionException e) {\n    e.printStackTrace();\n} finally {\n    executor.shutdown();\n}`,
                                    explanations: [
                                        "Callable is a functional interface that returns a value.",
                                        "submit returns a Future representing the pending result.",
                                        "future.get() blocks until the task completes and returns the result.",
                                        "Exceptions thrown by the task are wrapped in ExecutionException."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using fixed thread pool to execute multiple tasks concurrently.",
                                codeExamples: [
                                    {
                                        description: "Program that processes a list of numbers in parallel.",
                                        code: `import java.util.ArrayList;\nimport java.util.List;\nimport java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        ExecutorService executor = Executors.newFixedThreadPool(3);\n        List<Future<Integer>> futures = new ArrayList<>();\n        for (int i = 1; i <= 5; i++) {\n            final int num = i;\n            futures.add(executor.submit(() -> {\n                Thread.sleep(1000); // simulate work\n                return num * num;\n            }));\n        }\n        for (Future<Integer> f : futures) {\n            try {\n                System.out.println("Result: " + f.get());\n            } catch (ExecutionException e) {\n                e.printStackTrace();\n            }\n        }\n        executor.shutdown();\n    }\n}`,
                                        explanations: [
                                            "A pool of 3 threads executes 5 tasks, so up to 3 run concurrently.",
                                            "Each task computes square of a number after 1 second sleep.",
                                            "The main thread collects futures and prints results as they complete (but get() may block if called before completion).",
                                            "Output order may vary because tasks finish at different times."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Result: 1\nResult: 4\nResult: 9\nResult: 16\nResult: 25`,
                                    explanations: [
                                        "Each task returns its result, printed in the order futures are retrieved.",
                                        "Exact timing may cause some futures to be ready before others, but this simple loop calls get() sequentially, so it might block until first finishes, then second, etc."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates basic ExecutorService usage with Callable."
                                ]
                            },
                            {
                                description: "Using ScheduledExecutorService for periodic tasks.",
                                codeExamples: [
                                    {
                                        description: "Scheduling a task to run after a delay and periodically.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);\n        \n        // Run once after 2 seconds\n        scheduler.schedule(() -> System.out.println("One-time task"), 2, TimeUnit.SECONDS);\n        \n        // Run every 1 second after initial 1 second delay\n        scheduler.scheduleAtFixedRate(() -> System.out.println("Periodic task"), 1, 1, TimeUnit.SECONDS);\n        \n        Thread.sleep(5000);\n        scheduler.shutdown();\n    }\n}`,
                                        explanations: [
                                            "ScheduledExecutorService allows scheduling tasks with delays.",
                                            "schedule() runs a task once after a delay.",
                                            "scheduleAtFixedRate() runs a task periodically with fixed interval.",
                                            "After 5 seconds, the scheduler is shut down."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Periodic task\nPeriodic task\nOne-time task\nPeriodic task\nPeriodic task\nPeriodic task`,
                                    explanations: [
                                        "The periodic task starts after 1 second and repeats every second.",
                                        "The one-time task starts after 2 seconds.",
                                        "The exact order may vary due to scheduling."
                                    ]
                                },
                                explanations: [
                                    "ScheduledExecutorService is useful for recurring tasks."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Web server handling concurrent requests using a thread pool.",
                            "Batch processing system that divides work among multiple threads.",
                            "Background task scheduling for cleaning up temporary files.",
                            "Asynchronous API calls where results are combined later."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Forgetting to shut down the executor, causing JVM to not exit.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: no shutdown called.",
                                        code: `ExecutorService executor = Executors.newFixedThreadPool(2);\nexecutor.submit(() -> System.out.println("Task"));\n// program may not exit because threads are still alive`,
                                        explanations: [
                                            "Thread pool threads are non-daemon by default.",
                                            "The JVM waits for all non-daemon threads to finish.",
                                            "Without shutdown(), the pool threads remain alive, preventing JVM exit."
                                        ]
                                    },
                                    {
                                        description: "Corrected: call shutdown().",
                                        code: `ExecutorService executor = Executors.newFixedThreadPool(2);\nexecutor.submit(() -> System.out.println("Task"));\nexecutor.shutdown();`,
                                        explanations: [
                                            "shutdown() allows previously submitted tasks to execute, then terminates pool threads."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always shut down the executor when done to allow JVM to exit."
                                ]
                            },
                            {
                                description: "Using an unbounded queue with a large number of tasks, causing OutOfMemoryError.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: newFixedThreadPool with unbounded LinkedBlockingQueue and many tasks.",
                                        code: `ExecutorService executor = Executors.newFixedThreadPool(4);\nfor (int i = 0; i < 1_000_000; i++) {\n    executor.submit(() -> { try { Thread.sleep(10000); } catch (InterruptedException e) {} });\n}\n// queue grows indefinitely, may run out of memory`,
                                        explanations: [
                                            "newFixedThreadPool uses an unbounded LinkedBlockingQueue.",
                                            "If tasks are produced faster than consumed, the queue can grow without bound, causing memory exhaustion.",
                                            "Use a bounded queue and a rejection policy, or a limited production rate."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use ThreadPoolExecutor with bounded queue.",
                                        code: `ThreadPoolExecutor executor = new ThreadPoolExecutor(\n    4, 4, 0L, TimeUnit.MILLISECONDS,\n    new ArrayBlockingQueue<>(100),\n    new ThreadPoolExecutor.CallerRunsPolicy()\n);`,
                                        explanations: [
                                            "A bounded queue (ArrayBlockingQueue) limits the number of queued tasks.",
                                            "CallerRunsPolicy makes the submitting thread run the task if the queue is full, applying backpressure.",
                                            "This prevents unbounded memory usage."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be mindful of queue size; use bounded queues in production."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle ExecutorService API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/ExecutorService.html",
                            "Java Tutorials: Executors - https://docs.oracle.com/javase/tutorial/essential/concurrency/executors.html"
                        ]
                    }
                ]
            },
            {
                title: "Concurrent Collections",
                definitions: [
                    "Concurrent collections are thread-safe versions of standard collection classes that allow safe concurrent access and modification by multiple threads without external synchronization.",
                    "The java.util.concurrent package provides collections such as ConcurrentHashMap, CopyOnWriteArrayList, BlockingQueue implementations (ArrayBlockingQueue, LinkedBlockingQueue), and others. They use fine-grained locking or lock-free algorithms for high concurrency.",
                    "These are special collections that you can use safely in multi-threaded code without worrying about synchronization. They handle locking internally."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using ConcurrentHashMap.",
                                    code: `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();\nmap.put("key", 1);\nmap.get("key");\nmap.computeIfAbsent("newKey", k -> 2);`,
                                    explanations: [
                                        "ConcurrentHashMap allows concurrent reads and updates without locking the entire map.",
                                        "It does not allow null keys or values.",
                                        "computeIfAbsent atomically computes and stores if key absent."
                                    ]
                                },
                                {
                                    description: "Using CopyOnWriteArrayList.",
                                    code: `List<String> list = new CopyOnWriteArrayList<>();\nlist.add("a");\nlist.add("b");\nfor (String s : list) {\n    System.out.println(s);\n    // safe to modify during iteration\n    list.add("c");\n}`,
                                    explanations: [
                                        "CopyOnWriteArrayList creates a new copy of the array on every modification.",
                                        "Iterators work on a snapshot, so no ConcurrentModificationException.",
                                        "Best for read-heavy scenarios with infrequent writes."
                                    ]
                                },
                                {
                                    description: "Using BlockingQueue.",
                                    code: `BlockingQueue<String> queue = new LinkedBlockingQueue<>(10);\nqueue.put("item"); // blocks if full\nString item = queue.take(); // blocks if empty`,
                                    explanations: [
                                        "BlockingQueue supports operations that wait for the queue to become non-empty or non-full.",
                                        "put() blocks if capacity is reached; take() blocks if empty.",
                                        "Useful for producer-consumer coordination."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using ConcurrentHashMap for a shared cache.",
                                codeExamples: [
                                    {
                                        description: "Multiple threads updating a shared map safely.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        ConcurrentHashMap<String, Integer> cache = new ConcurrentHashMap<>();\n        ExecutorService executor = Executors.newFixedThreadPool(4);\n        for (int i = 0; i < 1000; i++) {\n            final int value = i;\n            executor.submit(() -> {\n                cache.compute("counter", (k, v) -> v == null ? 1 : v + 1);\n            });\n        }\n        executor.shutdown();\n        executor.awaitTermination(1, TimeUnit.MINUTES);\n        System.out.println("Total updates: " + cache.get("counter"));\n    }\n}`,
                                        explanations: [
                                            "ConcurrentHashMap's compute method atomically updates the value.",
                                            "Multiple threads can call compute concurrently without external synchronization.",
                                            "The final count should be 1000."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Total updates: 1000`,
                                    explanations: [
                                        "Atomic compute ensures no lost updates."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates safe concurrent updates to a shared map."
                                ]
                            },
                            {
                                description: "Producer-consumer with BlockingQueue.",
                                codeExamples: [
                                    {
                                        description: "Using LinkedBlockingQueue to coordinate producer and consumer.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        BlockingQueue<Integer> queue = new LinkedBlockingQueue<>(5);\n        Thread producer = new Thread(() -> {\n            for (int i = 1; i <= 10; i++) {\n                try {\n                    queue.put(i);\n                    System.out.println("Produced: " + i);\n                } catch (InterruptedException e) {}\n            }\n        });\n        Thread consumer = new Thread(() -> {\n            for (int i = 1; i <= 10; i++) {\n                try {\n                    int val = queue.take();\n                    System.out.println("Consumed: " + val);\n                } catch (InterruptedException e) {}\n            }\n        });\n        producer.start();\n        consumer.start();\n    }\n}`,
                                        explanations: [
                                            "The queue has capacity 5; producer blocks when full.",
                                            "Consumer blocks when empty.",
                                            "The output shows produced and consumed messages interleaved.",
                                            "No explicit synchronization needed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Produced: 1\nConsumed: 1\nProduced: 2\nConsumed: 2\n... (may have multiple produces before consumes)`,
                                    explanations: [
                                        "The blocking behavior ensures smooth flow.",
                                        "Exact order depends on thread scheduling."
                                    ]
                                },
                                explanations: [
                                    "BlockingQueue simplifies producer-consumer implementation."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Using ConcurrentHashMap for in-memory caching of user sessions.",
                            "CopyOnWriteArrayList for maintaining a list of event listeners that can be modified during notification.",
                            "BlockingQueue for task queues in thread pools.",
                            "ConcurrentSkipListMap for sorted concurrent map (e.g., leaderboard)."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using null keys/values in ConcurrentHashMap, causing NullPointerException.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: null key or value.",
                                        code: `ConcurrentHashMap<String, String> map = new ConcurrentHashMap<>();\nmap.put(null, "value"); // NullPointerException\nmap.put("key", null); // NullPointerException`,
                                        explanations: [
                                            "ConcurrentHashMap does not allow null keys or values.",
                                            "This is different from HashMap which allows one null key and any null values."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use sentinel values or avoid null.",
                                        code: `map.put("key", ""); // use empty string or other placeholder`,
                                        explanations: [
                                            "Avoid nulls or wrap with Optional."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be aware of ConcurrentHashMap's null restriction."
                                ]
                            },
                            {
                                description: "Assuming iterators of ConcurrentHashMap reflect all updates immediately.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: expecting iterator to see all concurrent modifications.",
                                        code: `ConcurrentHashMap<String, Integer> map = new ConcurrentHashMap<>();\nmap.put("a", 1);\nIterator<String> it = map.keySet().iterator();\nmap.put("b", 2); // after iterator creation\nwhile (it.hasNext()) {\n    System.out.println(it.next());\n}`,
                                        explanations: [
                                            "The iterator may or may not see the new entry 'b'.",
                                            "ConcurrentHashMap iterators are weakly consistent; they reflect some but not necessarily all changes after creation."
                                        ]
                                    },
                                    {
                                        description: "Corrected: if you need a snapshot, copy the collection or use a different approach.",
                                        code: `Map<String, Integer> snapshot = new HashMap<>(map); // snapshot at a point in time\nfor (String key : snapshot.keySet()) {\n    System.out.println(key);\n}`,
                                        explanations: [
                                            "Creating a copy with HashMap gives a consistent view at the time of copy.",
                                            "Alternatively, use entrySet().forEach() but still weakly consistent."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Understand weak consistency semantics for concurrent collections."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle ConcurrentHashMap API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/ConcurrentHashMap.html",
                            "Java Tutorials: Concurrent Collections - https://docs.oracle.com/javase/tutorial/essential/concurrency/collections.html"
                        ]
                    }
                ]
            },
            {
                title: "Synchronization Utilities (CountDownLatch, CyclicBarrier, Semaphore)",
                definitions: [
                    "These are higher-level synchronization aids in java.util.concurrent that allow threads to coordinate their execution without low-level wait/notify.",
                    "CountDownLatch allows one or more threads to wait until a set of operations being performed in other threads completes. CyclicBarrier allows a set of threads to all wait for each other to reach a common barrier point. Semaphore controls access to a shared resource through permits.",
                    "These are tools that help threads work together: CountDownLatch is like waiting for everyone to finish; CyclicBarrier is like meeting at a checkpoint; Semaphore is like a limited number of tickets to enter a room."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "CountDownLatch example.",
                                    code: `CountDownLatch latch = new CountDownLatch(3);\n// in worker threads: latch.countDown();\n// in waiting thread: latch.await();`,
                                    explanations: [
                                        "Initialize with count of events to wait for.",
                                        "countDown() decrements the count.",
                                        "await() blocks until count reaches zero."
                                    ]
                                },
                                {
                                    description: "CyclicBarrier example.",
                                    code: `CyclicBarrier barrier = new CyclicBarrier(3, () -> System.out.println("All parties arrived"));\n// each thread calls barrier.await();`,
                                    explanations: [
                                        "Initialize with number of parties.",
                                        "When all 3 threads call await(), the barrier action (if provided) runs and all threads proceed.",
                                        "Barrier is reusable; after broken, can be used again."
                                    ]
                                },
                                {
                                    description: "Semaphore example.",
                                    code: `Semaphore semaphore = new Semaphore(2); // 2 permits\nsemaphore.acquire(); // blocks if no permit\ntry {\n    // critical section\n} finally {\n    semaphore.release();\n}`,
                                    explanations: [
                                        "Initialize with number of permits.",
                                        "acquire() takes one permit, blocking if none available.",
                                        "release() returns a permit.",
                                        "Can also use tryAcquire() for non-blocking."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using CountDownLatch to wait for multiple tasks to complete.",
                                codeExamples: [
                                    {
                                        description: "Main thread waits for three worker threads to finish initialization.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        int numWorkers = 3;\n        CountDownLatch latch = new CountDownLatch(numWorkers);\n        ExecutorService executor = Executors.newFixedThreadPool(numWorkers);\n        for (int i = 0; i < numWorkers; i++) {\n            executor.submit(() -> {\n                try {\n                    Thread.sleep(1000);\n                    System.out.println("Worker finished");\n                    latch.countDown();\n                } catch (InterruptedException e) {}\n            });\n        }\n        System.out.println("Main waiting for workers...");\n        latch.await();\n        System.out.println("All workers completed, proceeding");\n        executor.shutdown();\n    }\n}`,
                                        explanations: [
                                            "The latch is initialized to 3.",
                                            "Each worker calls countDown() when done.",
                                            "Main thread calls await() until all 3 count down.",
                                            "Output shows waiting, then worker finished messages, then final message."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Main waiting for workers...\nWorker finished\nWorker finished\nWorker finished\nAll workers completed, proceeding`,
                                    explanations: [
                                        "The main thread waits until all workers have called countDown().",
                                        "The exact order of worker messages may vary."
                                    ]
                                },
                                explanations: [
                                    "CountDownLatch is ideal for waiting for a set number of events."
                                ]
                            },
                            {
                                description: "CyclicBarrier to synchronize threads at a meeting point.",
                                codeExamples: [
                                    {
                                        description: "Three threads perform part of work then wait at barrier before continuing.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        int parties = 3;\n        CyclicBarrier barrier = new CyclicBarrier(parties, () -> System.out.println("All parties reached barrier, phase complete"));\n        ExecutorService executor = Executors.newFixedThreadPool(parties);\n        for (int i = 0; i < parties; i++) {\n            final int id = i;\n            executor.submit(() -> {\n                try {\n                    System.out.println("Thread " + id + " doing first part");\n                    Thread.sleep(1000);\n                    barrier.await(); // wait for others\n                    System.out.println("Thread " + id + " proceeding after barrier");\n                } catch (InterruptedException | BrokenBarrierException e) {\n                    e.printStackTrace();\n                }\n            });\n        }\n        executor.shutdown();\n    }\n}`,
                                        explanations: [
                                            "The barrier is set for 3 parties.",
                                            "Each thread prints starting message, sleeps, then awaits barrier.",
                                            "When all 3 await, the barrier action prints, and all threads continue.",
                                            "Output shows first parts, then barrier message, then after-barrier messages."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Thread 0 doing first part\nThread 1 doing first part\nThread 2 doing first part\nAll parties reached barrier, phase complete\nThread 0 proceeding after barrier\nThread 1 proceeding after barrier\nThread 2 proceeding after barrier`,
                                    explanations: [
                                        "All threads reach barrier, then released simultaneously."
                                    ]
                                },
                                explanations: [
                                    "CyclicBarrier is useful for multi-phase algorithms."
                                ]
                            },
                            {
                                description: "Semaphore to limit concurrent access to a resource.",
                                codeExamples: [
                                    {
                                        description: "Simulating a database connection pool with max 2 connections.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Semaphore pool = new Semaphore(2);\n        ExecutorService executor = Executors.newFixedThreadPool(5);\n        for (int i = 0; i < 5; i++) {\n            executor.submit(() -> {\n                try {\n                    pool.acquire();\n                    System.out.println(Thread.currentThread().getName() + " acquired permit");\n                    Thread.sleep(1000);\n                } catch (InterruptedException e) {\n                    e.printStackTrace();\n                } finally {\n                    System.out.println(Thread.currentThread().getName() + " releasing permit");\n                    pool.release();\n                }\n            });\n        }\n        executor.shutdown();\n    }\n}`,
                                        explanations: [
                                            "Semaphore with 2 permits limits concurrent access to 2 threads at a time.",
                                            "Other threads block on acquire until a permit is released.",
                                            "Output shows at most two threads acquire at once."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `pool-1-thread-1 acquired permit\npool-1-thread-2 acquired permit\npool-1-thread-2 releasing permit\npool-1-thread-3 acquired permit\n...`,
                                    explanations: [
                                        "The exact interleaving may vary but no more than 2 acquire messages without a release between."
                                    ]
                                },
                                explanations: [
                                    "Semaphore is useful for controlling resource access."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Waiting for multiple microservices to respond before composing a final response (CountDownLatch).",
                            "Synchronizing steps in a parallel data processing pipeline (CyclicBarrier).",
                            "Limiting simultaneous database connections in a connection pool (Semaphore).",
                            "Implementing a simple rate limiter."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "CountDownLatch count goes negative or never reaches zero, causing await to block forever.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: countDown called more times than initial count.",
                                        code: `CountDownLatch latch = new CountDownLatch(2);\nlatch.countDown();\nlatch.countDown();\nlatch.countDown(); // count goes negative, but no error; however, if too few countDowns, await hangs`,
                                        explanations: [
                                            "countDown() beyond zero has no effect, but if not enough calls, await blocks indefinitely.",
                                            "Ensure all paths call countDown exactly once per event."
                                        ]
                                    },
                                    {
                                        description: "Corrected: ensure proper countDown calls.",
                                        code: `CountDownLatch latch = new CountDownLatch(2);\n// each worker calls countDown once\n// no extra calls`,
                                        explanations: [
                                            "Keep a clear mapping between tasks and countDown calls."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Be careful with latch count management."
                                ]
                            },
                            {
                                description: "CyclicBarrier broken due to one thread throwing exception, causing others to get BrokenBarrierException.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: thread throws exception inside await.",
                                        code: `CyclicBarrier barrier = new CyclicBarrier(2);\nThread t1 = new Thread(() -> {\n    try { barrier.await(); } catch (Exception e) {}\n});\nThread t2 = new Thread(() -> {\n    try {\n        barrier.await();\n        throw new RuntimeException(); // after await, may break barrier for subsequent cycles\n    } catch (Exception e) {}\n});`,
                                        explanations: [
                                            "If a thread exits await with exception, the barrier is broken and other threads get BrokenBarrierException.",
                                            "Handle exceptions properly and possibly reset barrier."
                                        ]
                                    },
                                    {
                                        description: "Corrected: catch and handle exceptions, decide whether to reset.",
                                        code: `try {\n    barrier.await();\n} catch (InterruptedException | BrokenBarrierException e) {\n    // handle, possibly reset barrier\n}`,
                                        explanations: [
                                            "Always handle BrokenBarrierException."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "CyclicBarrier is fragile to exceptions; robust error handling needed."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle CountDownLatch API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/CountDownLatch.html",
                            "Oracle CyclicBarrier API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/CyclicBarrier.html",
                            "Oracle Semaphore API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/Semaphore.html"
                        ]
                    }
                ]
            },
            {
                title: "CompletableFuture and Asynchronous Programming",
                definitions: [
                    "CompletableFuture is a class in java.util.concurrent that represents a future result of an asynchronous computation, providing methods to compose, combine, and handle asynchronous operations in a non-blocking way.",
                    "CompletableFuture implements Future and CompletionStage, allowing you to chain dependent actions using thenApply, thenAccept, thenCompose, thenCombine, and handle exceptions with exceptionally and handle. It supports both synchronous and asynchronous execution.",
                    "Think of CompletableFuture as a promise: you can start a task in the background, then specify what to do when it finishes, without blocking the main thread."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a CompletableFuture and chaining actions.",
                                    code: `CompletableFuture.supplyAsync(() -> {\n    // long computation\n    return 42;\n}).thenApply(result -> result * 2)\n  .thenAccept(finalResult -> System.out.println("Result: " + finalResult));`,
                                    explanations: [
                                        "supplyAsync runs a Supplier in the common ForkJoinPool (or custom executor).",
                                        "thenApply transforms the result.",
                                        "thenAccept consumes the result for side effect.",
                                        "The chain is non-blocking; main thread continues."
                                    ]
                                },
                                {
                                    description: "Combining two futures.",
                                    code: `CompletableFuture<Integer> future1 = CompletableFuture.supplyAsync(() -> 10);\nCompletableFuture<Integer> future2 = CompletableFuture.supplyAsync(() -> 20);\nCompletableFuture<Integer> combined = future1.thenCombine(future2, (a, b) -> a + b);\ncombined.thenAccept(System.out::println);`,
                                    explanations: [
                                        "thenCombine waits for both futures and applies a function.",
                                        "Result is 30."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Chaining asynchronous operations to fetch and process data.",
                                codeExamples: [
                                    {
                                        description: "Simulating a REST call and processing result.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {\n            // simulate network call\n            try { Thread.sleep(1000); } catch (InterruptedException e) {}\n            return "Hello";\n        }).thenApply(s -> s + " World")\n          .thenApply(String::toUpperCase);\n        \n        System.out.println("Result: " + future.get());\n    }\n}`,
                                        explanations: [
                                            "supplyAsync runs a task that returns 'Hello' after 1s.",
                                            "thenApply appends ' World'.",
                                            "thenApply converts to uppercase.",
                                            "future.get() blocks main thread until completion, printing 'HELLO WORLD'."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Result: HELLO WORLD`,
                                    explanations: [
                                        "The chain transforms the string step by step.",
                                        "get() returns the final result."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates simple chaining of CompletableFuture."
                                ]
                            },
                            {
                                description: "Handling exceptions with exceptionally.",
                                codeExamples: [
                                    {
                                        description: "If an exception occurs, provide a fallback.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        CompletableFuture<Integer> future = CompletableFuture.supplyAsync(() -> {\n            if (Math.random() > 0.5) {\n                throw new RuntimeException("Random failure");\n            }\n            return 42;\n        }).exceptionally(ex -> {\n            System.out.println("Exception: " + ex.getMessage());\n            return -1; // fallback value\n        });\n        System.out.println("Result: " + future.get());\n    }\n}`,
                                        explanations: [
                                            "The supplier may throw exception randomly.",
                                            "exceptionally catches exception and provides a fallback.",
                                            "The result is either 42 or -1."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `(either no exception message and Result: 42, or Exception: Random failure and Result: -1)`,
                                    explanations: [
                                        "Output depends on random condition.",
                                        "Shows error handling without blocking."
                                    ]
                                },
                                explanations: [
                                    "exceptionally is used for error recovery."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Calling multiple external APIs and combining their responses asynchronously.",
                            "Performing database queries and updating UI without blocking the main thread.",
                            "Implementing retry logic with async operations.",
                            "Orchestrating microservices with non-blocking calls."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Blocking the main thread with get() or join() inside a CompletableFuture chain, defeating asynchrony.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: calling get() in a synchronous manner within an async pipeline.",
                                        code: `CompletableFuture.supplyAsync(() -> 10)\n    .thenApply(x -> {\n        int y = CompletableFuture.supplyAsync(() -> 20).join(); // blocking inside async\n        return x + y;\n    });`,
                                        explanations: [
                                            "join() blocks the current thread, reducing concurrency.",
                                            "Better to use thenCompose for dependent futures."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use thenCompose.",
                                        code: `CompletableFuture.supplyAsync(() -> 10)\n    .thenCompose(x -> CompletableFuture.supplyAsync(() -> 20)\n        .thenApply(y -> x + y));`,
                                        explanations: [
                                            "thenCompose chains dependent futures without blocking."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Avoid blocking calls inside asynchronous chains; use composition methods."
                                ]
                            },
                            {
                                description: "Not handling exceptions, causing them to be silently swallowed if not observed.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: ignoring exception handling and not calling get or join.",
                                        code: `CompletableFuture.supplyAsync(() -> {\n    throw new RuntimeException("Error");\n});\n// No exception handler, no get() -> exception is lost`,
                                        explanations: [
                                            "If the future is not observed, the exception may go unnoticed.",
                                            "Always handle or retrieve the result."
                                        ]
                                    },
                                    {
                                        description: "Corrected: add exceptionally or call get().",
                                        code: `CompletableFuture.supplyAsync(() -> {\n    throw new RuntimeException("Error");\n}).exceptionally(ex -> {\n    ex.printStackTrace();\n    return null;\n});`,
                                        explanations: [
                                            "Handling exceptions ensures they are not lost."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always handle exceptions in CompletableFuture chains."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle CompletableFuture API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/CompletableFuture.html",
                            "Java Tutorials: Asynchronous Programming - https://docs.oracle.com/javase/tutorial/essential/concurrency/async.html"
                        ]
                    }
                ]
            },
            {
                title: "Fork/Join Framework",
                definitions: [
                    "The Fork/Join framework is designed for parallelizing recursive algorithms by splitting tasks into smaller subtasks (fork) and combining their results (join), using a work-stealing thread pool.",
                    "ForkJoinPool is an ExecutorService that manages worker threads and uses work-stealing to balance load. Tasks extend RecursiveTask<V> (returns result) or RecursiveAction (no result). The compute() method defines the task logic, calling fork() to submit subtasks and join() to wait for them.",
                    "It's like divide and conquer: break a big task into small pieces, give them to workers, and combine results. The framework efficiently distributes work across CPU cores."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a ForkJoinPool and submitting a RecursiveTask.",
                                    code: `ForkJoinPool pool = new ForkJoinPool();\nMyTask task = new MyTask(data);\nInteger result = pool.invoke(task); // blocks until done`,
                                    explanations: [
                                        "ForkJoinPool.commonPool() can also be used.",
                                        "MyTask extends RecursiveTask<Integer> and implements compute().",
                                        "invoke() submits and waits for completion."
                                    ]
                                },
                                {
                                    description: "Simple RecursiveTask implementation.",
                                    code: `class SumTask extends RecursiveTask<Integer> {\n    private int[] array;\n    private int start, end;\n    private static final int THRESHOLD = 1000;\n    \n    SumTask(int[] array, int start, int end) {\n        this.array = array;\n        this.start = start;\n        this.end = end;\n    }\n    \n    @Override\n    protected Integer compute() {\n        if (end - start <= THRESHOLD) {\n            int sum = 0;\n            for (int i = start; i < end; i++) sum += array[i];\n            return sum;\n        } else {\n            int mid = start + (end - start) / 2;\n            SumTask left = new SumTask(array, start, mid);\n            SumTask right = new SumTask(array, mid, end);\n            left.fork();\n            right.fork();\n            return left.join() + right.join();\n        }\n    }\n}`,
                                    explanations: [
                                        "If the problem is small, compute directly.",
                                        "Otherwise, split into two subtasks, fork them, and join results.",
                                        "fork() submits subtask to pool; join() waits and returns result."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Summing an array of integers using Fork/Join.",
                                codeExamples: [
                                    {
                                        description: "Complete program that sums a large array in parallel.",
                                        code: `import java.util.concurrent.*;\n\nclass SumTask extends RecursiveTask<Long> {\n    private final int[] array;\n    private final int start, end;\n    private static final int THRESHOLD = 1000;\n    \n    SumTask(int[] array, int start, int end) {\n        this.array = array;\n        this.start = start;\n        this.end = end;\n    }\n    \n    @Override\n    protected Long compute() {\n        if (end - start <= THRESHOLD) {\n            long sum = 0;\n            for (int i = start; i < end; i++) sum += array[i];\n            return sum;\n        } else {\n            int mid = start + (end - start) / 2;\n            SumTask left = new SumTask(array, start, mid);\n            SumTask right = new SumTask(array, mid, end);\n            left.fork();\n            right.fork();\n            return left.join() + right.join();\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] array = new int[100_000];\n        for (int i = 0; i < array.length; i++) array[i] = i + 1;\n        ForkJoinPool pool = new ForkJoinPool();\n        Long sum = pool.invoke(new SumTask(array, 0, array.length));\n        System.out.println("Sum: " + sum);\n        pool.shutdown();\n    }\n}`,
                                        explanations: [
                                            "The array of 100k integers is summed using divide and conquer.",
                                            "Each split creates two subtasks until threshold 1000, then computes directly.",
                                            "The final sum is printed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Sum: 5000050000`,
                                    explanations: [
                                        "Sum of 1 to 100000 is 5000050000."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates the classic fork/join pattern."
                                ]
                            },
                            {
                                description: "Using RecursiveAction for tasks without return value.",
                                codeExamples: [
                                    {
                                        description: "Doubling values in an array using RecursiveAction.",
                                        code: `import java.util.concurrent.*;\n\nclass DoubleTask extends RecursiveAction {\n    private final int[] array;\n    private final int start, end;\n    private static final int THRESHOLD = 1000;\n    \n    DoubleTask(int[] array, int start, int end) {\n        this.array = array;\n        this.start = start;\n        this.end = end;\n    }\n    \n    @Override\n    protected void compute() {\n        if (end - start <= THRESHOLD) {\n            for (int i = start; i < end; i++) array[i] *= 2;\n        } else {\n            int mid = start + (end - start) / 2;\n            DoubleTask left = new DoubleTask(array, start, mid);\n            DoubleTask right = new DoubleTask(array, mid, end);\n            invokeAll(left, right);\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] array = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};\n        ForkJoinPool pool = new ForkJoinPool();\n        pool.invoke(new DoubleTask(array, 0, array.length));\n        for (int val : array) System.out.print(val + " ");\n        pool.shutdown();\n    }\n}`,
                                        explanations: [
                                            "DoubleTask extends RecursiveAction, compute() returns void.",
                                            "Uses invokeAll to fork and join subtasks.",
                                            "After execution, array values are doubled."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `2 4 6 8 10 12 14 16 18 20`,
                                    explanations: [
                                        "Each element multiplied by 2."
                                    ]
                                },
                                explanations: [
                                    "RecursiveAction is for tasks with no return."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Parallel sorting (e.g., merge sort) using fork/join.",
                            "Matrix multiplication with divide and conquer.",
                            "Large data processing (e.g., summing, filtering) in parallel.",
                            "Image processing where each region is processed independently."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Not using a threshold, causing too many small tasks and overhead.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: splitting until single element.",
                                        code: `class BadTask extends RecursiveTask<Long> {\n    protected Long compute() {\n        if (end - start <= 1) { // too small threshold\n            // compute\n        }\n    }\n}`,
                                        explanations: [
                                            "Splitting down to single element creates huge number of tasks, overhead of fork/join may exceed benefit.",
                                            "Choose a reasonable threshold based on task size and overhead."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use a sensible threshold.",
                                        code: `private static final int THRESHOLD = 1000;`,
                                        explanations: [
                                            "For most CPU-bound tasks, a threshold of several hundred to a few thousand is reasonable."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Threshold tuning is important for performance."
                                ]
                            },
                            {
                                description: "Using ForkJoinPool for blocking I/O tasks, causing thread starvation.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: submitting I/O-bound tasks to ForkJoinPool.commonPool().",
                                        code: `ForkJoinPool.commonPool().submit(() -> {\n    // blocking network call\n    Thread.sleep(5000);\n});`,
                                        explanations: [
                                            "ForkJoinPool uses daemon threads and is designed for CPU-bound work.",
                                            "Blocking tasks can exhaust the common pool, affecting other parallel operations.",
                                            "Use a dedicated ExecutorService for I/O."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use a cached thread pool for I/O.",
                                        code: `ExecutorService ioExecutor = Executors.newCachedThreadPool();\nioExecutor.submit(() -> { Thread.sleep(5000); });`,
                                        explanations: [
                                            "Cached thread pool handles blocking tasks without affecting CPU-bound pool."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Match thread pool type to task characteristics."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle ForkJoinPool API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/ForkJoinPool.html",
                            "Java Tutorials: Fork/Join - https://docs.oracle.com/javase/tutorial/essential/concurrency/forkjoin.html"
                        ]
                    }
                ]
            },
            {
                title: "Deadlock and Thread Safety",
                definitions: [
                    "Deadlock is a situation where two or more threads are blocked forever, each waiting for a lock held by another. Thread safety is the property of code that ensures safe execution by multiple threads simultaneously.",
                    "Deadlock occurs when threads acquire locks in different order, creating a cycle of dependencies. Thread safety can be achieved through synchronization, immutability, or confinement. The Java Memory Model defines rules for visibility and ordering.",
                    "Deadlock is like two people each holding a key and wanting the other's key; neither can proceed. Thread safety means your code works correctly even when many threads use it at once."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Example of deadlock-prone code.",
                                    code: `class Deadlock {\n    static Object lock1 = new Object();\n    static Object lock2 = new Object();\n    \n    static void method1() {\n        synchronized(lock1) {\n            synchronized(lock2) { ... }\n        }\n    }\n    \n    static void method2() {\n        synchronized(lock2) {\n            synchronized(lock1) { ... } // reversed order\n        }\n    }\n}`,
                                    explanations: [
                                        "If one thread calls method1 and another calls method2, they may each hold one lock and wait for the other.",
                                        "This creates a deadlock.",
                                        "Always acquire locks in a consistent global order."
                                    ]
                                },
                                {
                                    description: "Using immutable objects for thread safety.",
                                    code: `final class ImmutablePoint {\n    private final int x;\n    private final int y;\n    ImmutablePoint(int x, int y) { this.x = x; this.y = y; }\n    public int getX() { return x; }\n    public int getY() { return y; }\n}`,
                                    explanations: [
                                        "Final fields and no setters make the object immutable.",
                                        "Immutable objects are inherently thread-safe because their state cannot change after construction.",
                                        "Multiple threads can access them without synchronization."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating deadlock with two threads and two locks.",
                                codeExamples: [
                                    {
                                        description: "Program that will deadlock.",
                                        code: `public class Main {\n    static Object lock1 = new Object();\n    static Object lock2 = new Object();\n    \n    public static void main(String[] args) {\n        Thread t1 = new Thread(() -> {\n            synchronized(lock1) {\n                System.out.println("Thread 1: holding lock1");\n                try { Thread.sleep(100); } catch (InterruptedException e) {}\n                synchronized(lock2) {\n                    System.out.println("Thread 1: acquired lock2");\n                }\n            }\n        });\n        Thread t2 = new Thread(() -> {\n            synchronized(lock2) {\n                System.out.println("Thread 2: holding lock2");\n                try { Thread.sleep(100); } catch (InterruptedException e) {}\n                synchronized(lock1) {\n                    System.out.println("Thread 2: acquired lock1");\n                }\n            }\n        });\n        t1.start();\n        t2.start();\n    }\n}`,
                                        explanations: [
                                            "Thread 1 locks lock1, then tries lock2; Thread 2 locks lock2, then tries lock1.",
                                            "Both hold one lock and wait for the other, causing deadlock.",
                                            "Program hangs without printing final messages."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Thread 1: holding lock1\nThread 2: holding lock2\n(program hangs)`,
                                    explanations: [
                                        "Both threads print holding messages, then block indefinitely."
                                    ]
                                },
                                explanations: [
                                    "This is a classic deadlock scenario."
                                ]
                            },
                            {
                                description: "Avoiding deadlock by consistent lock ordering.",
                                codeExamples: [
                                    {
                                        description: "Same locks but always acquired in same order.",
                                        code: `public class Main {\n    static Object lock1 = new Object();\n    static Object lock2 = new Object();\n    \n    static void safeMethod() {\n        synchronized(lock1) {\n            synchronized(lock2) { ... }\n        }\n    }\n    \n    static void anotherSafeMethod() {\n        synchronized(lock1) { // same first lock\n            synchronized(lock2) { ... }\n        }\n    }\n}`,
                                        explanations: [
                                            "All code paths acquire lock1 before lock2.",
                                            "No deadlock possible because no cycle."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `No output; just safe code.`,
                                    explanations: [
                                        "Safe lock ordering prevents deadlock."
                                    ]
                                },
                                explanations: [
                                    "Consistent lock ordering is a key deadlock prevention strategy."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Database deadlocks when two transactions lock rows in different order.",
                            "Thread pools where tasks wait for each other causing starvation.",
                            "GUI updates from background threads requiring EDT thread safety.",
                            "Designing thread-safe cache or registry."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling external method while holding a lock, which may acquire another lock, leading to deadlock.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: holding lock and calling unknown method.",
                                        code: `synchronized(lockA) {\n    someExternalService.call(); // may synchronize on lockB\n}`,
                                        explanations: [
                                            "If the external method tries to acquire another lock that another thread holds, possible deadlock.",
                                            "Avoid calling foreign methods while holding locks."
                                        ]
                                    },
                                    {
                                        description: "Corrected: reduce lock scope or use a copy.",
                                        code: `synchronized(lockA) {\n    // get necessary data\n}\nsomeExternalService.call(); // outside lock`,
                                        explanations: [
                                            "Call external methods outside synchronized block when possible."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Keep lock scope minimal and avoid nested locks with unknown code."
                                ]
                            },
                            {
                                description: "Assuming a class is thread-safe because a method is synchronized, but compound operations are not atomic.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: check-then-act on synchronized method.",
                                        code: `class Counter {\n    private int count = 0;\n    public synchronized int getCount() { return count; }\n    public synchronized void increment() { count++; }\n}\n// usage:\nif (counter.getCount() < max) {\n    counter.increment(); // not atomic as a pair\n}`,
                                        explanations: [
                                            "Between getCount and increment, another thread may modify count.",
                                            "The compound operation is not protected.",
                                            "Need to make the entire check-and-increment atomic."
                                        ]
                                    },
                                    {
                                        description: "Corrected: add a synchronized method for the compound operation.",
                                        code: `public synchronized boolean incrementIfLessThan(int max) {\n    if (count < max) {\n        count++;\n        return true;\n    }\n    return false;\n}`,
                                        explanations: [
                                            "Now the check and increment are atomic."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Synchronized methods provide atomicity per method, not across multiple method calls."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Tutorials: Deadlock - https://docs.oracle.com/javase/tutorial/essential/concurrency/deadlock.html",
                            "Effective Java, Item 79: Avoid Excessive Synchronization - https://www.oreilly.com/library/view/effective-java/9780134686097/"
                        ]
                    }
                ]
            },
            {
                title: "Java Memory Model and Happens-Before",
                definitions: [
                    "The Java Memory Model (JMM) specifies how threads interact through memory, defining when writes to shared variables are visible to other threads and establishing ordering guarantees.",
                    "The JMM defines a happens-before relationship: if action A happens-before action B, then A's effects are visible to B. Rules include program order, monitor lock, volatile write/read, thread start/join, and transitivity. Proper synchronization establishes happens-before, preventing data races.",
                    "The Java Memory Model is the rulebook that decides when a change made by one thread is visible to another. It ensures that if you follow the rules, you won't see stale or inconsistent data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Happens-before relationships with synchronized.",
                                    code: `// Thread A:\nsynchronized(lock) {\n    x = 10;\n}\n// Thread B:\nsynchronized(lock) {\n    System.out.println(x); // guaranteed to see x=10 if A's lock release happens-before B's lock acquire\n}`,
                                    explanations: [
                                        "Unlock on a monitor happens-before subsequent lock on same monitor.",
                                        "Thus writes before unlock are visible to thread after lock."
                                    ]
                                },
                                {
                                    description: "Happens-before with volatile.",
                                    code: `volatile boolean flag = false;\nint data = 0;\n// Thread A:\ndata = 42;\nflag = true; // write to volatile\n// Thread B:\nif (flag) { // read volatile\n    System.out.println(data); // guaranteed to see data=42\n}`,
                                    explanations: [
                                        "Write to volatile happens-before read of same volatile.",
                                        "All writes before volatile write are visible after volatile read."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Safe publication of an object using volatile.",
                                codeExamples: [
                                    {
                                        description: "Publishing a fully constructed object.",
                                        code: `class Holder {\n    private volatile Config config;\n    \n    public void setConfig(Config config) {\n        this.config = config;\n    }\n    \n    public Config getConfig() {\n        return config;\n    }\n}\n\nclass Config {\n    private final String host;\n    private final int port;\n    Config(String host, int port) {\n        this.host = host;\n        this.port = port;\n    }\n}`,
                                        explanations: [
                                            "Config is immutable (final fields).",
                                            "Volatile reference ensures any thread reading config sees a fully constructed Config object.",
                                            "Happens-before: write to volatile config happens-before read of config."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `No output; class definition only.`,
                                    explanations: [
                                        "Illustrates safe publication pattern."
                                    ]
                                },
                                explanations: [
                                    "This is a common pattern for immutable configuration."
                                ]
                            },
                            {
                                description: "Using join to ensure happens-before.",
                                codeExamples: [
                                    {
                                        description: "Main thread sees writes from worker thread after join.",
                                        code: `Thread t = new Thread(() -> {\n    sharedValue = 42;\n});\nt.start();\nt.join(); // happens-before: all writes in thread before join are visible\naSystem.out.println(sharedValue); // guaranteed to print 42`,
                                        explanations: [
                                            "join() establishes happens-before between thread actions and the caller.",
                                            "The main thread is guaranteed to see the updated sharedValue."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `42`,
                                    explanations: [
                                        "After join, the write is visible."
                                    ]
                                },
                                explanations: [
                                    "Thread join is a simple way to ensure visibility."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Ensuring configuration updates are visible to all threads.",
                            "Publishing immutable results from a background thread.",
                            "Using volatile flags to stop threads safely.",
                            "Designing concurrent data structures that rely on happens-before guarantees."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming data visibility without proper synchronization.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: shared variable not volatile, no synchronization.",
                                        code: `boolean running = true;\n// Thread A:\nrunning = false;\n// Thread B:\nwhile (running) {\n    // may never exit because running not volatile\n}`,
                                        explanations: [
                                            "Without volatile or synchronization, Thread B may never see the update.",
                                            "This is a classic visibility bug."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use volatile.",
                                        code: `volatile boolean running = true;`,
                                        explanations: [
                                            "Volatile ensures visibility of the update."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use proper synchronization for shared mutable data."
                                ]
                            },
                            {
                                description: "Relying on constructor completion without proper publication.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: publishing object without safe publication.",
                                        code: `class Unsafe {\n    private int value;\n    Unsafe() { value = 42; }\n    static Unsafe instance;\n    static void initialize() {\n        instance = new Unsafe(); // another thread may see partially constructed object\n    }\n}`,
                                        explanations: [
                                            "Without synchronization, another thread could read instance before constructor finishes.",
                                            "The object may appear with default value 0.",
                                            "Need to use volatile or synchronization for safe publication."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use volatile or holder pattern.",
                                        code: `static volatile Unsafe instance;\nstatic void initialize() {\n    instance = new Unsafe();\n}`,
                                        explanations: [
                                            "Volatile write ensures constructor completes before reference is published."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Safe publication is critical for objects shared across threads."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Java Language Specification, Chapter 17 (Threads and Locks) - https://docs.oracle.com/javase/specs/jls/se17/html/jls-17.html",
                            "Java Concurrency in Practice, Chapter 16 - https://www.oreilly.com/library/view/java-concurrency-in/9780132702256/"
                        ]
                    }
                ]
            }
        ]
    }
]