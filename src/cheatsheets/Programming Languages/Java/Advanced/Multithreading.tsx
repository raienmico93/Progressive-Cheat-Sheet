import { type Components } from "../../../../components/Documentation"

export const JavaMultithreading: Components[] = [
    {
        title: "Java Multithreading",
        definitions: [
            "Core Definition: Java multithreading is the execution of multiple threads of control within a Java application so that independent or cooperating tasks can make progress concurrently.",
            "Technical Definition: Java multithreading is based on the java.lang.Thread abstraction, the Java Memory Model, intrinsic monitors and synchronization, and the higher-level concurrency APIs in java.util.concurrent. Modern Java also supports virtual threads in addition to traditional platform threads.",
            "Beginner-Friendly Explanation: Multithreading allows a Java program to have several paths of execution instead of doing every task one after another. For example, one thread can process a file while another handles user requests."
        ],
    },
    {
        title: "1. Threads and Thread Lifecycle",
        definitions: [
            "Core Definition: A thread is an independent path of execution within a Java Virtual Machine.",
            "Technical Definition: java.lang.Thread is the Java abstraction representing a thread of execution. A Thread may represent a platform thread or a virtual thread, and its lifecycle involves states such as NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, and TERMINATED.",
            "Beginner-Friendly Explanation: A thread is like a worker inside your program. Each worker can execute its own sequence of instructions."
        ],
        lists: [
            {
                title: "Creating a Thread with Runnable",
                definitions: [
                    "Core Definition: Runnable defines a unit of work that can be executed by a thread without producing a direct return value.",
                    "Technical Definition: java.lang.Runnable is a functional interface containing the void run() method, which can be supplied to a Thread or executor.",
                    "Beginner-Friendly Explanation: Runnable represents the instructions a thread should perform."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General Runnable syntax.",
                            code: `Runnable task = () -> {
    // task instructions
};

Thread thread = new Thread(task);
thread.start();`,
                            explanations: [
                                "Runnable stores the task logic.",
                                "Thread receives the Runnable.",
                                "start() requests execution of the new thread.",
                                "The JVM invokes the Runnable's run() method."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating a thread with a Runnable lambda.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    public static void main(String[] args) {
        Runnable task = () -> {
            // This code executes in the worker thread.
            System.out.println("Task thread: "
                    + Thread.currentThread().getName());
        };

        // Create a platform thread for the task.
        Thread worker = new Thread(task, "Worker");

        // Start the new thread.
        worker.start();

        // Wait for the worker to finish.
        try {
            worker.join();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}`,
                                explanations: [
                                    "Runnable contains the task code.",
                                    "The Thread constructor gives the thread the name Worker.",
                                    "start() creates an independent execution path.",
                                    "join() makes the main thread wait for the worker.",
                                    "InterruptedException is handled by restoring the interrupt status."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Task thread: Worker`,
                            explanations: [
                                "The task prints the name assigned to the worker thread.",
                                "join() ensures the application waits for the worker before main terminates."
                            ]
                        },
                        explanations: [
                            "A thread task is best modeled independently from the thread object itself.",
                            "The same Runnable can be submitted to an executor later without redesigning the task logic."
                        ]
                    }
                ],
                commonCases: [
                    "Background processing.",
                    "Small independent tasks.",
                    "Legacy applications that directly create threads.",
                    "Teaching basic thread concepts."
                ]
            },

            {
                title: "Thread Lifecycle and States",
                definitions: [
                    "Core Definition: The thread lifecycle describes the states a Thread can occupy from creation to termination.",
                    "Technical Definition: java.lang.Thread.State defines NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, and TERMINATED states.",
                    "Beginner-Friendly Explanation: A thread starts as new, becomes runnable, may wait or block, and eventually finishes."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Inspecting a thread state.",
                            code: `Thread worker = new Thread(() -> {
    System.out.println("Running");
});

System.out.println(worker.getState());

worker.start();

try {
    worker.join();
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();
}

System.out.println(worker.getState());`,
                            explanations: [
                                "A newly constructed thread is in the NEW state.",
                                "start() moves the thread into an execution-related state.",
                                "After completion, the thread enters TERMINATED.",
                                "The exact intermediate state should not be assumed because scheduling is nondeterministic."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Observe lifecycle states.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    public static void main(String[] args) {
        Thread worker = new Thread(() -> {
            // Sleep creates a timed waiting period.
            try {
                Thread.sleep(100);
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        // The thread has not been started yet.
        System.out.println("Before start: "
                + worker.getState());

        worker.start();

        try {
            // Wait until the thread terminates.
            worker.join();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        System.out.println("After completion: "
                + worker.getState());
    }
}`,
                                explanations: [
                                    "Before start(), the thread is NEW.",
                                    "During sleep(), it can enter TIMED_WAITING.",
                                    "join() waits for completion.",
                                    "After completion, getState() returns TERMINATED."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Before start: NEW
After completion: TERMINATED`,
                            explanations: [
                                "The example intentionally prints only deterministic states.",
                                "It does not attempt to assert the thread's intermediate state because scheduling can change it."
                            ]
                        },
                        explanations: [
                            "Do not write concurrent programs that depend on a thread being in a particular intermediate state at a precise moment."
                        ]
                    }
                ],
                commonCases: [
                    "Thread debugging.",
                    "Thread dumps.",
                    "Deadlock and blocking analysis.",
                    "Understanding synchronization behavior."
                ]
            },

            {
                title: "sleep(), start(), and join()",
                definitions: [
                    "Core Definition: These methods control fundamental aspects of thread execution and coordination.",
                    "Technical Definition: start() schedules a Thread for execution; sleep() suspends the currently executing thread for a specified duration; join() waits for another thread to terminate.",
                    "Beginner-Friendly Explanation: start begins a worker, sleep pauses the current worker, and join tells one thread to wait for another."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Core lifecycle methods.",
                            code: `Thread worker = new Thread(() -> {
    // Worker code.
});

worker.start();

try {
    worker.join();
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();
}`,
                            explanations: [
                                "start() begins the new thread.",
                                "join() waits for its termination.",
                                "InterruptedException is handled because waiting can be interrupted."
                            ]
                        },
                        {
                            description: "Timed sleeping.",
                            code: `try {
    Thread.sleep(500);
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();
}`,
                            explanations: [
                                "sleep() affects the current thread.",
                                "The duration is expressed in milliseconds when using the one-argument form.",
                                "sleep() does not release intrinsic locks held by the current thread."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Coordinating completion with join().",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    public static void main(String[] args) {
        Thread worker = new Thread(() -> {
            // Perform background work.
            System.out.println("Work completed");
        });

        // Start the worker.
        worker.start();

        try {
            // Ensure worker completion before main continues.
            worker.join();
        } catch (InterruptedException e) {
            // Restore interruption status.
            Thread.currentThread().interrupt();
        }

        System.out.println("Main continues");
    }
}`,
                                explanations: [
                                    "worker.start() begins concurrent execution.",
                                    "worker.join() establishes completion ordering.",
                                    "Only after the worker has terminated does main print its message.",
                                    "The output order is therefore deterministic for the two printed lines."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Work completed
Main continues`,
                            explanations: [
                                "The main thread waits for the worker because of join().",
                                "Therefore Main continues appears after Work completed."
                            ]
                        },
                        explanations: [
                            "join() is a coordination mechanism; sleep() should not be substituted for it when completion must be guaranteed."
                        ]
                    }
                ],
                commonCases: [
                    "Waiting for background work.",
                    "Sequential shutdown.",
                    "Simple thread demonstrations.",
                    "Coordinating startup and completion."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling run() instead of start().",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Thread worker = new Thread(() -> {
    System.out.println(Thread.currentThread().getName());
});

// This executes synchronously in main.
worker.run();`,
                                explanations: [
                                    "run() is an ordinary method invocation.",
                                    "No new thread is started.",
                                    "The task executes on the calling thread."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Thread worker = new Thread(() -> {
    System.out.println(Thread.currentThread().getName());
});

// Start a new execution path.
worker.start();`,
                                explanations: [
                                    "start() asks the JVM to start the new thread.",
                                    "The task can then execute independently."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect which thread is executing the task by printing Thread.currentThread().getName()."
                        ]
                    },
                    {
                        description: "Starting a Thread object twice.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Thread worker = new Thread(() -> {
    System.out.println("Running");
});

worker.start();
worker.start();`,
                                explanations: [
                                    "A Thread instance may be started only once.",
                                    "The second start() throws IllegalThreadStateException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Thread worker1 = new Thread(() ->
        System.out.println("Worker 1"));

Thread worker2 = new Thread(() ->
        System.out.println("Worker 2"));

worker1.start();
worker2.start();`,
                                explanations: [
                                    "Each Thread object is started only once.",
                                    "Separate Thread instances are used for separate executions."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: search for multiple start() calls on the same Thread reference."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Thread, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Thread.html",
                    "Java Language Specification 26, Chapter 17: Threads and Locks - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-17.html",
                    "Java Virtual Machine Specification, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/specs/jvms/index.html"
                ]
            }
        ]
    },

    {
        title: "2. Runnable, Callable, and Task Abstractions",
        definitions: [
            "Core Definition: Runnable and Callable represent units of work that can be executed independently from the mechanism used to schedule them.",
            "Technical Definition: Runnable is a functional interface with void run(), while Callable<V> is a functional interface whose call() method returns V and may throw Exception. Callable tasks are commonly submitted to ExecutorService and represented by Future results.",
            "Beginner-Friendly Explanation: Runnable is for work that does not return a result; Callable is for work that produces a result."
        ],
        lists: [
            {
                title: "Runnable",
                definitions: [
                    "Core Definition: Runnable represents a task with no result.",
                    "Technical Definition: Runnable declares the single abstract method void run().",
                    "Beginner-Friendly Explanation: Runnable contains instructions that simply need to be performed."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Runnable implementation.",
                            code: `Runnable task = () -> {
    System.out.println("Running task");
};`,
                            explanations: [
                                "The lambda implements Runnable.run().",
                                "No value is returned.",
                                "The task can be passed to Thread or Executor APIs."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Runnable submitted to an executor.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor =
                Executors.newSingleThreadExecutor();

        Runnable task = () -> {
            // Perform work.
            System.out.println("Runnable executed");
        };

        executor.submit(task);

        // Shut down after accepting submitted work.
        executor.shutdown();
    }
}`,
                                explanations: [
                                    "The executor owns the execution thread.",
                                    "Runnable contains the task.",
                                    "submit() schedules the task.",
                                    "shutdown() prevents new tasks while allowing submitted tasks to finish."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Runnable executed`,
                            explanations: [
                                "The executor executes the submitted Runnable before shutdown completes its lifecycle."
                            ]
                        },
                        explanations: [
                            "Using Runnable with ExecutorService is generally preferable to manually managing a thread for every short-lived task."
                        ]
                    }
                ],
                commonCases: [
                    "Logging tasks.",
                    "Background updates.",
                    "Non-returning service work.",
                    "ExecutorService tasks."
                ]
            },

            {
                title: "Callable",
                definitions: [
                    "Core Definition: Callable represents a task that returns a result.",
                    "Technical Definition: Callable<V> declares V call() throws Exception and integrates with Future-based asynchronous execution.",
                    "Beginner-Friendly Explanation: Callable is like Runnable, but the task can calculate and return an answer."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Callable syntax.",
                            code: `Callable<Integer> task = () -> {
    return 10 + 20;
};

Future<Integer> future = executor.submit(task);`,
                            explanations: [
                                "Callable<Integer> states that the task returns Integer.",
                                "submit() produces a Future<Integer>.",
                                "The result can later be retrieved using get()."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Callable returning a calculation result.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.Callable;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor =
                Executors.newSingleThreadExecutor();

        Callable<Integer> task = () -> {
            // Calculate a value.
            return 40 + 2;
        };

        Future<Integer> future = executor.submit(task);

        try {
            // Retrieve the completed result.
            System.out.println(future.get());
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            executor.shutdown();
        }
    }
}`,
                                explanations: [
                                    "Callable computes 42.",
                                    "submit() returns a Future representing the pending result.",
                                    "get() waits if necessary and then returns 42.",
                                    "The executor is shut down in finally."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `42`,
                            explanations: [
                                "The Callable returns 40 + 2.",
                                "Future.get() retrieves that value."
                            ]
                        },
                        explanations: [
                            "Callable is useful when the result of background work must be consumed by the caller."
                        ]
                    }
                ],
                commonCases: [
                    "Database queries.",
                    "Parallel calculations.",
                    "Remote-operation wrappers.",
                    "Background computations returning values."
                ]
            },

            {
                title: "Future",
                definitions: [
                    "Core Definition: Future represents the result of an asynchronous computation.",
                    "Technical Definition: java.util.concurrent.Future provides operations for checking completion, waiting for a result, retrieving exceptions, and attempting cancellation.",
                    "Beginner-Friendly Explanation: Future is a placeholder for an answer that may not be ready yet."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Future result workflow.",
                            code: `Future<String> future = executor.submit(() -> {
    return "Done";
});

String result = future.get();`,
                            explanations: [
                                "submit() schedules the task.",
                                "Future represents its eventual result.",
                                "get() returns the result when available."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Checking completion before retrieving the result.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

public class Main {
    public static void main(String[] args)
            throws Exception {

        ExecutorService executor =
                Executors.newSingleThreadExecutor();

        Future<String> future = executor.submit(() -> {
            // Return a result.
            return "Completed";
        });

        // Wait for the task and retrieve its result.
        System.out.println(future.get());

        // Shut down the executor.
        executor.shutdown();
    }
}`,
                                explanations: [
                                    "The task produces a String.",
                                    "future.get() waits for completion.",
                                    "The completed String is printed.",
                                    "The executor is shut down afterward."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Completed`,
                            explanations: [
                                "get() returns the value produced by the Callable-compatible lambda."
                            ]
                        },
                        explanations: [
                            "Future is a basic abstraction for one asynchronous result; more complex dependent workflows are usually better represented with CompletableFuture."
                        ]
                    }
                ],
                commonCases: [
                    "Parallel data loading.",
                    "Background calculations.",
                    "Asynchronous service calls.",
                    "Legacy executor-based APIs."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting to retrieve the Future result before shutting down assumptions are made.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Future<Integer> future = executor.submit(() -> 42);

executor.shutdown();

System.out.println("Result submitted: " + future);`,
                                explanations: [
                                    "Printing Future is not the same as retrieving the task result.",
                                    "The code does not demonstrate successful result retrieval."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Future<Integer> future = executor.submit(() -> 42);

try {
    System.out.println("Result: " + future.get());
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();
} catch (ExecutionException e) {
    e.printStackTrace();
} finally {
    executor.shutdown();
}`,
                                explanations: [
                                    "get() retrieves the actual result.",
                                    "InterruptedException and ExecutionException are handled explicitly."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: determine whether the variable represents the task itself, a Future, or the actual computed result."
                        ]
                    },
                    {
                        description: "Calling a Runnable task directly when asynchronous execution is intended.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Runnable task = () -> {
    System.out.println("Task");
};

task.run();`,
                                explanations: [
                                    "run() executes on the current thread.",
                                    "No asynchronous execution occurs."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Runnable task = () -> {
    System.out.println("Task");
};

executor.submit(task);`,
                                explanations: [
                                    "The executor schedules the task for execution by its worker mechanism."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: print the current thread name inside the task to verify where execution occurs."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Runnable, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Runnable.html",
                    "Callable, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/Callable.html",
                    "Future, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/Future.html"
                ]
            }
        ]
    },

    {
        title: "3. Executor Framework and Thread Pools",
        definitions: [
            "Core Definition: The Executor Framework separates task submission from the mechanics of thread creation and scheduling.",
            "Technical Definition: java.util.concurrent defines Executor, ExecutorService, ScheduledExecutorService, ThreadFactory, and related implementations for managed asynchronous execution.",
            "Beginner-Friendly Explanation: Instead of manually creating one thread for every job, you can give tasks to an executor that manages how they run."
        ],
        lists: [
            {
                title: "Executor",
                definitions: [
                    "Core Definition: Executor is an abstraction for executing submitted Runnable tasks.",
                    "Technical Definition: java.util.concurrent.Executor is a functional interface whose execute(Runnable) method delegates execution to an implementation-defined execution mechanism.",
                    "Beginner-Friendly Explanation: Executor is the simplest standard interface for saying, 'run this task somewhere.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Executor syntax.",
                            code: `Executor executor = task -> {
    new Thread(task).start();
};

executor.execute(() ->
    System.out.println("Running"));`,
                            explanations: [
                                "The Executor defines how Runnable is executed.",
                                "The example implementation creates a new thread.",
                                "execute() accepts a Runnable."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using an Executor abstraction.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.Executor;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args) {
        Executor executor =
                Executors.newSingleThreadExecutor();

        executor.execute(() -> {
            // Execute the submitted task.
            System.out.println("Task executed");
        });

        ((java.util.concurrent.ExecutorService) executor)
                .shutdown();
    }
}`,
                                explanations: [
                                    "The executor reference uses the general Executor interface.",
                                    "execute() submits the Runnable.",
                                    "The concrete executor is shut down through ExecutorService."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Task executed`,
                            explanations: [
                                "The executor runs the submitted Runnable."
                            ]
                        },
                        explanations: [
                            "In production code, retaining the ExecutorService reference is usually preferable when shutdown is needed."
                        ]
                    }
                ],
                commonCases: [
                    "Task execution abstraction.",
                    "Framework APIs accepting executors.",
                    "Decoupling task producers from scheduling policies."
                ]
            },

            {
                title: "ExecutorService",
                definitions: [
                    "Core Definition: ExecutorService is a managed executor that supports task submission, result tracking, and lifecycle control.",
                    "Technical Definition: ExecutorService extends Executor and provides methods such as submit(), invokeAll(), invokeAny(), shutdown(), shutdownNow(), and termination monitoring.",
                    "Beginner-Friendly Explanation: ExecutorService is a task manager that can run jobs and be cleanly started and stopped."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Fixed thread pool syntax.",
                            code: `ExecutorService executor =
        Executors.newFixedThreadPool(4);

executor.submit(() -> {
    // Task
});

executor.shutdown();`,
                            explanations: [
                                "newFixedThreadPool(4) creates an executor configured with four worker threads.",
                                "submit() queues or dispatches work.",
                                "shutdown() initiates orderly termination."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Executing several tasks with a fixed-size pool.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor =
                Executors.newFixedThreadPool(2);

        for (int i = 1; i <= 4; i++) {
            final int taskNumber = i;

            executor.submit(() -> {
                // Execute one unit of work.
                System.out.println(
                        "Task " + taskNumber
                        + " on "
                        + Thread.currentThread().getName());
            });
        }

        // Stop accepting new tasks.
        executor.shutdown();
    }
}`,
                                explanations: [
                                    "Two worker threads are configured.",
                                    "Four tasks are submitted.",
                                    "At most the configured number of pool workers execute tasks concurrently under the pool policy.",
                                    "Task-to-thread assignment is not deterministic.",
                                    "shutdown() preserves already accepted work."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Task 1 on pool-1-thread-1
Task 2 on pool-1-thread-2
Task 3 on pool-1-thread-1
Task 4 on pool-1-thread-2`,
                            explanations: [
                                "The exact interleaving and task-to-thread mapping can vary.",
                                "The important property is that the executor controls worker management rather than the application creating four raw threads."
                            ]
                        },
                        explanations: [
                            "ExecutorService is the standard abstraction for many traditional platform-thread workloads.",
                            "Pool size should be based on workload characteristics rather than copied blindly from another application."
                        ]
                    }
                ],
                commonCases: [
                    "Web-server task processing.",
                    "Parallel batch jobs.",
                    "Background service operations.",
                    "CPU-bound worker pools.",
                    "Traditional I/O-oriented worker pools."
                ]
            },

            {
                title: "ScheduledExecutorService",
                definitions: [
                    "Core Definition: ScheduledExecutorService supports delayed and periodic execution of tasks.",
                    "Technical Definition: ScheduledExecutorService extends ExecutorService with scheduling methods such as schedule(), scheduleAtFixedRate(), and scheduleWithFixedDelay().",
                    "Beginner-Friendly Explanation: It is an executor that can run a task later or repeatedly."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Delayed scheduling.",
                            code: `ScheduledExecutorService scheduler =
        Executors.newScheduledThreadPool(1);

scheduler.schedule(
        () -> System.out.println("Executed"),
        1,
        TimeUnit.SECONDS
);`,
                            explanations: [
                                "A scheduled executor is created.",
                                "The task is scheduled for one second later.",
                                "TimeUnit specifies the delay unit."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Scheduling a delayed task.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        ScheduledExecutorService scheduler =
                Executors.newScheduledThreadPool(1);

        scheduler.schedule(() -> {
            // Run after the specified delay.
            System.out.println("Delayed task");
        }, 1, TimeUnit.SECONDS);

        // Allow enough time for the demonstration task.
        Thread.sleep(1500);

        // Shut down the scheduler.
        scheduler.shutdown();
    }
}`,
                                explanations: [
                                    "schedule() delays task submission to execution.",
                                    "Thread.sleep() is used only in this demonstration to keep the main program alive long enough to observe the task.",
                                    "The scheduler is then shut down."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Delayed task`,
                            explanations: [
                                "The task executes after approximately one second.",
                                "The actual execution time may vary because scheduling is not an exact real-time guarantee."
                            ]
                        },
                        explanations: [
                            "In real applications, prefer coordination based on task completion or lifecycle rather than sleeping merely to guess when a scheduled task should finish."
                        ]
                    }
                ],
                commonCases: [
                    "Periodic cleanup.",
                    "Metrics collection.",
                    "Timeout management.",
                    "Scheduled maintenance."
                ]
            },

            {
                title: "Executor Lifecycle",
                definitions: [
                    "Core Definition: Executor lifecycle management controls when an executor accepts tasks, stops accepting tasks, and terminates worker resources.",
                    "Technical Definition: ExecutorService defines orderly shutdown and immediate shutdown-attempt operations with awaitTermination() for termination coordination.",
                    "Beginner-Friendly Explanation: An executor needs to be properly closed so worker resources do not remain alive unnecessarily."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Graceful shutdown pattern.",
                            code: `executor.shutdown();

try {
    if (!executor.awaitTermination(10, TimeUnit.SECONDS)) {
        executor.shutdownNow();
    }
} catch (InterruptedException e) {
    executor.shutdownNow();
    Thread.currentThread().interrupt();
}`,
                            explanations: [
                                "shutdown() initiates orderly termination.",
                                "awaitTermination() waits for completion up to a timeout.",
                                "shutdownNow() requests interruption of active tasks if termination takes too long.",
                                "The interrupt status is restored when shutdown coordination is interrupted."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Graceful executor shutdown.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor =
                Executors.newFixedThreadPool(2);

        executor.submit(() -> {
            // Perform short task work.
            System.out.println("Task finished");
        });

        // Stop new submissions.
        executor.shutdown();

        try {
            // Wait for existing work to terminate.
            if (!executor.awaitTermination(5, TimeUnit.SECONDS)) {
                // Request interruption if necessary.
                executor.shutdownNow();
            }
        } catch (InterruptedException e) {
            // Request immediate shutdown.
            executor.shutdownNow();

            // Preserve interruption.
            Thread.currentThread().interrupt();
        }
    }
}`,
                                explanations: [
                                    "The executor accepts one task.",
                                    "shutdown() prevents additional submissions.",
                                    "awaitTermination() gives accepted work time to complete.",
                                    "shutdownNow() is used only if graceful termination does not finish in time.",
                                    "Interruption is preserved."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Task finished`,
                            explanations: [
                                "The task completes before executor termination."
                            ]
                        },
                        explanations: [
                            "A structured shutdown sequence is important in services, tests, command-line applications, and application containers."
                        ]
                    }
                ],
                commonCases: [
                    "Application shutdown.",
                    "Service lifecycle management.",
                    "Resource cleanup.",
                    "Integration tests."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting to shut down an ExecutorService.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `ExecutorService executor =
        Executors.newFixedThreadPool(4);

executor.submit(() ->
        System.out.println("Work"));`,
                                explanations: [
                                    "The executor is not explicitly shut down.",
                                    "Its lifecycle can therefore outlive the intended work."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `ExecutorService executor =
        Executors.newFixedThreadPool(4);

try {
    executor.submit(() ->
            System.out.println("Work"));
} finally {
    executor.shutdown();
}`,
                                explanations: [
                                    "The executor is shut down even if surrounding logic fails.",
                                    "Production applications may use more complete graceful-shutdown logic."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect thread dumps when a program unexpectedly remains alive; executor worker threads are a common cause."
                        ]
                    },
                    {
                        description: "Using a blocking operation inside every step of a worker pipeline.",
                        codeExamples: [
                            {
                                description: "Problematic",
                                code: `Future<Integer> future = executor.submit(() -> 42);

// Immediate blocking
int result = future.get();`,
                                explanations: [
                                    "The result is requested immediately.",
                                    "If performed repeatedly in a submission loop, this can reduce useful concurrency."
                                ]
                            },
                            {
                                description: "Improved",
                                code: `Future<Integer> first =
        executor.submit(() -> 42);

Future<Integer> second =
        executor.submit(() -> 99);

int result1 = first.get();
int result2 = second.get();`,
                                explanations: [
                                    "Both tasks can be submitted before waiting for results.",
                                    "The tasks therefore have an opportunity to execute concurrently."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: look for get() calls occurring immediately after each submit() in loops; consider submitting work first and collecting results afterward."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "ExecutorService, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/ExecutorService.html",
                    "Executors, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/Executors.html",
                    "ScheduledExecutorService, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/ScheduledExecutorService.html",
                    "Java SE 26 Concurrency Package - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html"
                ]
            }
        ]
    },

    {
        title: "4. Synchronization and Intrinsic Locks",
        definitions: [
            "Core Definition: Synchronization coordinates access to shared state so concurrent operations do not produce invalid results.",
            "Technical Definition: Java intrinsic synchronization is implemented through object monitors associated with synchronized methods and synchronized statements. An intrinsic lock provides mutual exclusion for critical sections and participates in the Java Memory Model's happens-before rules.",
            "Beginner-Friendly Explanation: Synchronization is a way to make sure only the appropriate thread accesses shared data at a time."
        ],
        lists: [
            {
                title: "synchronized Method",
                definitions: [
                    "Core Definition: A synchronized method automatically acquires an intrinsic monitor before entering the method and releases it when leaving.",
                    "Technical Definition: A synchronized instance method synchronizes on its receiver object; a synchronized static method synchronizes on the Class object associated with its declaring class.",
                    "Beginner-Friendly Explanation: Adding synchronized puts a lock around the method."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Synchronized instance method.",
                            code: `public synchronized void increment() {
    count++;
}`,
                            explanations: [
                                "`synchronized` causes the method to acquire the instance monitor.",
                                "Only one thread at a time can execute synchronized code protected by the same monitor.",
                                "The monitor is released after the method completes or exits abruptly."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Thread-safe counter using synchronized method.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    static class Counter {
        private int value;

        // Protect the read-modify-write operation.
        public synchronized void increment() {
            value++;
        }

        // Protect reading the same shared state.
        public synchronized int getValue() {
            return value;
        }
    }

    public static void main(String[] args)
            throws InterruptedException {

        Counter counter = new Counter();

        Thread first = new Thread(() -> {
            // Perform 1000 increments.
            for (int i = 0; i < 1000; i++) {
                counter.increment();
            }
        });

        Thread second = new Thread(() -> {
            // Perform another 1000 increments.
            for (int i = 0; i < 1000; i++) {
                counter.increment();
            }
        });

        first.start();
        second.start();

        first.join();
        second.join();

        // Both threads have completed.
        System.out.println(counter.getValue());
    }
}`,
                                explanations: [
                                    "Both worker threads modify shared state.",
                                    "increment() is synchronized, so only one thread at a time can execute that critical section on the same Counter instance.",
                                    "join() ensures both workers finish before reading the final value.",
                                    "The expected final count is 2000."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2000`,
                            explanations: [
                                "Each thread performs 1000 protected increments.",
                                "Synchronization prevents lost updates in the read-modify-write sequence."
                            ]
                        },
                        explanations: [
                            "The synchronized modifier protects both mutual exclusion and the relevant memory-consistency relationship."
                        ]
                    }
                ],
                commonCases: [
                    "Counters.",
                    "Shared object state.",
                    "Thread-safe service methods.",
                    "Simple critical sections."
                ]
            },

            {
                title: "synchronized Block",
                definitions: [
                    "Core Definition: A synchronized block protects only a selected region of code using a specified monitor.",
                    "Technical Definition: A synchronized statement evaluates an expression producing a reference and acquires that object's monitor for the duration of the statement.",
                    "Beginner-Friendly Explanation: A synchronized block lets you lock only the small part of the method that needs protection."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General synchronized block.",
                            code: `synchronized (lock) {
    // Critical section
}`,
                            explanations: [
                                "`lock` identifies the monitor object.",
                                "The enclosed statements execute while the monitor is held.",
                                "The monitor is released when the block exits."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Synchronizing only the critical update.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    static class Counter {
        private int value;

        private final Object lock = new Object();

        public void increment() {
            // Only the shared-state update is protected.
            synchronized (lock) {
                value++;
            }
        }

        public int getValue() {
            // Protect the corresponding read.
            synchronized (lock) {
                return value;
            }
        }
    }

    public static void main(String[] args) {
        Counter counter = new Counter();

        counter.increment();
        counter.increment();

        System.out.println(counter.getValue());
    }
}`,
                                explanations: [
                                    "A private lock object is used exclusively by Counter.",
                                    "Only shared-state operations enter the critical section.",
                                    "The program increments twice and reads the protected value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2`,
                            explanations: [
                                "Two successful increment operations produce a final value of 2."
                            ]
                        },
                        explanations: [
                            "Using a private final lock object makes the synchronization policy explicit and avoids exposing the monitor to unrelated application code."
                        ]
                    }
                ],
                commonCases: [
                    "Fine-grained synchronization.",
                    "Protecting small mutable regions.",
                    "Multiple independent synchronized operations in one method."
                ]
            },

            {
                title: "Intrinsic Monitor and Reentrancy",
                definitions: [
                    "Core Definition: Every Java object can serve as a monitor for intrinsic synchronization.",
                    "Technical Definition: An object monitor provides mutual exclusion; synchronized locking is reentrant, meaning a thread that already owns the monitor can acquire it again.",
                    "Beginner-Friendly Explanation: A thread that already holds an object's synchronized lock is allowed to enter another synchronized method or block using the same object."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Reentrant synchronized method call.",
                            code: `public synchronized void outer() {
    inner();
}

public synchronized void inner() {
    System.out.println("Inner");
}`,
                            explanations: [
                                "outer() obtains the instance monitor.",
                                "inner() synchronizes on the same object.",
                                "Because synchronized locking is reentrant, the same thread may acquire the monitor again."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating reentrancy.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    static class Service {
        public synchronized void first() {
            // Re-enter the same object's monitor.
            second();
        }

        public synchronized void second() {
            // This is valid because locking is reentrant.
            System.out.println("Second method");
        }
    }

    public static void main(String[] args) {
        Service service = new Service();
        service.first();
    }
}`,
                                explanations: [
                                    "first() acquires the Service object's monitor.",
                                    "first() calls second() on the same object.",
                                    "second() can acquire the same monitor again because synchronization is reentrant.",
                                    "The second method prints the message."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Second method`,
                            explanations: [
                                "The nested synchronized call succeeds because the same thread already owns the monitor."
                            ]
                        },
                        explanations: [
                            "Reentrancy is a fundamental property of Java intrinsic locks."
                        ]
                    }
                ],
                commonCases: [
                    "Nested synchronized operations.",
                    "Object-oriented synchronized services.",
                    "Shared-state components."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Synchronizing on a newly created object each time.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `public void increment() {
    synchronized (new Object()) {
        count++;
    }
}`,
                                explanations: [
                                    "A new lock object is created for every invocation.",
                                    "Concurrent calls do not coordinate through one shared monitor.",
                                    "The intended mutual exclusion is therefore not established."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `private final Object lock = new Object();

public void increment() {
    synchronized (lock) {
        count++;
    }
}`,
                                explanations: [
                                    "All invocations synchronize on the same lock object.",
                                    "The monitor has stable identity for the lifetime of the object."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: verify that all operations intended to coordinate use the same lock object."
                        ]
                    },
                    {
                        description: "Protecting writes but not corresponding reads.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `synchronized (lock) {
    count++;
}

// Unsynchronized read
return count;`,
                                explanations: [
                                    "The read is outside the synchronization protocol.",
                                    "The synchronization discipline is incomplete."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `synchronized (lock) {
    count++;
}

synchronized (lock) {
    return count;
}`,
                                explanations: [
                                    "Both operations use the same synchronization mechanism.",
                                    "The read participates in the intended happens-before relationship."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect every read and write of shared mutable state, not only the obvious writes."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification 26, 17.1 Synchronization - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-17.html#jls-17.1",
                    "Object, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Object.html",
                    "Java Language Specification 26, 8.4.3.6 synchronized Methods - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-8.html"
                ]
            }
        ]
    },

    {
        title: "5. wait(), notify(), notifyAll(), and Thread Coordination",
        definitions: [
            "Core Definition: Thread coordination allows threads to wait for conditions and signal other threads when state changes.",
            "Technical Definition: Object.wait(), notify(), and notifyAll() provide monitor-based coordination using an object's wait set. A thread must own the object's monitor to invoke these methods correctly.",
            "Beginner-Friendly Explanation: One thread can wait until something becomes true, while another thread signals that progress may now be possible."
        ],
        lists: [
            {
                title: "wait()",
                definitions: [
                    "Core Definition: wait() causes the current thread to release the object's monitor and wait until it is notified, interrupted, or otherwise awakened according to the method's semantics.",
                    "Technical Definition: Object.wait() places the current thread in the object's wait set and atomically releases the monitor associated with the invocation.",
                    "Beginner-Friendly Explanation: wait() means 'I cannot continue yet; let another thread use the lock and wake me when the condition may have changed.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Typical condition-wait pattern.",
                            code: `synchronized (lock) {
    while (!condition) {
        lock.wait();
    }

    // Condition is currently satisfied.
}`,
                            explanations: [
                                "The thread must own the lock before calling wait().",
                                "The condition is checked in a while loop.",
                                "wait() temporarily releases the monitor.",
                                "After waking and reacquiring the monitor, the condition is checked again."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Condition-based waiting with wait().",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    static class Signal {
        private boolean ready;
        private final Object lock = new Object();

        public void awaitReady() throws InterruptedException {
            synchronized (lock) {
                // Recheck after every wakeup.
                while (!ready) {
                    lock.wait();
                }
            }
        }

        public void makeReady() {
            synchronized (lock) {
                // Change the condition.
                ready = true;

                // Wake waiting threads.
                lock.notifyAll();
            }
        }
    }

    public static void main(String[] args)
            throws InterruptedException {

        Signal signal = new Signal();

        Thread waitingThread = new Thread(() -> {
            try {
                signal.awaitReady();
                System.out.println("Ready");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        waitingThread.start();

        // Give the waiting thread an opportunity to wait.
        Thread.sleep(100);

        signal.makeReady();

        waitingThread.join();
    }
}`,
                                explanations: [
                                    "The waiting thread enters awaitReady().",
                                    "While ready is false, it calls wait().",
                                    "makeReady() changes the condition under the same lock.",
                                    "notifyAll() wakes waiting threads.",
                                    "The waiting thread reacquires the lock, verifies ready, and continues."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Ready`,
                            explanations: [
                                "The waiting thread prints only after the ready condition becomes true."
                            ]
                        },
                        explanations: [
                            "The Thread.sleep(100) in this demonstration is only to make the waiting sequence easier to observe. Correct coordination is provided by the condition and monitor, not by the timing assumption."
                        ]
                    }
                ],
                commonCases: [
                    "Condition-based coordination.",
                    "Legacy producer-consumer code.",
                    "Low-level monitor coordination."
                ]
            },

            {
                title: "notify() and notifyAll()",
                definitions: [
                    "Core Definition: notify() wakes one waiting thread, while notifyAll() wakes all threads waiting on the object's monitor.",
                    "Technical Definition: Both methods operate on the object's wait set and must be invoked while owning the object's monitor.",
                    "Beginner-Friendly Explanation: notify wakes one waiter; notifyAll wakes every waiter so they can compete to reacquire the lock."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Notification syntax.",
                            code: `synchronized (lock) {
    condition = true;
    lock.notifyAll();
}`,
                            explanations: [
                                "The state change occurs while holding the same lock.",
                                "notifyAll() signals all waiting threads.",
                                "Woken threads must reacquire the monitor before continuing."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Signaling all waiting threads.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    static final Object LOCK = new Object();
    static boolean ready = false;

    public static void main(String[] args)
            throws InterruptedException {

        Thread a = new Thread(() -> waitUntilReady("A"));
        Thread b = new Thread(() -> waitUntilReady("B"));

        a.start();
        b.start();

        Thread.sleep(100);

        synchronized (LOCK) {
            // Update the shared condition.
            ready = true;

            // Wake all waiting threads.
            LOCK.notifyAll();
        }

        a.join();
        b.join();
    }

    static void waitUntilReady(String name) {
        try {
            synchronized (LOCK) {
                while (!ready) {
                    LOCK.wait();
                }

                System.out.println(name + " ready");
            }
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }
}`,
                                explanations: [
                                    "Threads A and B wait while ready is false.",
                                    "The main thread changes ready to true.",
                                    "notifyAll() wakes both waiters.",
                                    "Each thread reacquires the monitor and rechecks the condition."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A ready
B ready`,
                            explanations: [
                                "Both waiting threads observe ready == true after reacquiring the lock.",
                                "The order between A and B is not generally guaranteed."
                            ]
                        },
                        explanations: [
                            "The demonstration emphasizes condition rechecking rather than relying on notification itself as proof that a thread may proceed."
                        ]
                    }
                ],
                commonCases: [
                    "Multiple condition waiters.",
                    "Legacy monitor-based coordination.",
                    "Custom low-level synchronization primitives."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling wait() outside synchronized context.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Object lock = new Object();

lock.wait();`,
                                explanations: [
                                    "The current thread does not own the lock's monitor.",
                                    "The operation results in IllegalMonitorStateException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Object lock = new Object();

synchronized (lock) {
    lock.wait();
}`,
                                explanations: [
                                    "The synchronized block acquires the monitor.",
                                    "wait() may then be invoked correctly."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: whenever IllegalMonitorStateException occurs, verify monitor ownership at the wait/notify call."
                        ]
                    },
                    {
                        description: "Using if instead of while for condition waiting.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `synchronized (lock) {
    if (!ready) {
        lock.wait();
    }

    // Assume ready is true.
}`,
                                explanations: [
                                    "A thread can wake without the condition being valid.",
                                    "Another thread may change the shared state before the awakened thread continues."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `synchronized (lock) {
    while (!ready) {
        lock.wait();
    }

    // ready is true when control continues.
}`,
                                explanations: [
                                    "The condition is rechecked after every wakeup.",
                                    "The loop handles spurious wakeups and competing state changes."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: review every wait() call and verify that it appears inside a condition-checking while loop."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Object.wait(), Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Object.html#wait()",
                    "Object.notify(), Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Object.html#notify()",
                    "Java Language Specification 26, 17.2 Wait Sets and Notification - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-17.html#jls-17.2"
                ]
            }
        ]
    },

    {
        title: "6. volatile and Java Memory Model",
        definitions: [
            "Core Definition: volatile provides visibility and ordering guarantees for access to a shared variable between threads without providing general mutual exclusion.",
            "Technical Definition: Under the Java Memory Model, a write to a volatile field happens-before every subsequent read of that field. The memory model defines synchronization order, program order, happens-before relationships, and data-race semantics.",
            "Beginner-Friendly Explanation: volatile helps threads see updated values of a shared variable, but it does not make every multi-step operation automatically thread-safe."
        ],
        lists: [
            {
                title: "volatile Field",
                definitions: [
                    "Core Definition: A volatile field is a shared field with special memory-visibility and ordering semantics.",
                    "Technical Definition: Reads and writes of volatile variables are synchronization actions, and a write happens-before subsequent reads of that same volatile variable.",
                    "Beginner-Friendly Explanation: volatile tells Java that different threads may use this variable and that changes should be visible across threads."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "volatile declaration.",
                            code: `private volatile boolean running = true;`,
                            explanations: [
                                "The field is shared by multiple threads.",
                                "Reads and writes have volatile memory-consistency effects.",
                                "volatile does not make compound expressions atomic."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using volatile as a stop flag.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    static class Worker implements Runnable {
        // Shared visibility flag.
        private volatile boolean running = true;

        public void stop() {
            // Request termination.
            running = false;
        }

        @Override
        public void run() {
            while (running) {
                // Simulate repeated work.
                Thread.yield();
            }

            System.out.println("Worker stopped");
        }
    }

    public static void main(String[] args)
            throws InterruptedException {

        Worker worker = new Worker();
        Thread thread = new Thread(worker);

        thread.start();

        // Request termination.
        worker.stop();

        thread.join();
    }
}`,
                                explanations: [
                                    "The worker repeatedly reads running.",
                                    "stop() writes false to the volatile field.",
                                    "The volatile semantics ensure the write participates in the required visibility relationship.",
                                    "The worker exits the loop when it observes false."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Worker stopped`,
                            explanations: [
                                "The worker eventually observes the volatile false value and exits."
                            ]
                        },
                        explanations: [
                            "This is a common use of volatile: a simple cross-thread state indicator where the value itself is sufficient to coordinate termination."
                        ]
                    }
                ],
                commonCases: [
                    "Stop flags.",
                    "Simple state publication.",
                    "Visibility of immutable references.",
                    "Low-level concurrency protocols."
                ]
            },

            {
                title: "Atomicity versus Visibility",
                definitions: [
                    "Core Definition: Visibility means that one thread can observe another thread's updates, whereas atomicity means an operation occurs as an indivisible unit from the perspective required by the program.",
                    "Technical Definition: volatile addresses memory visibility and ordering but does not transform compound read-modify-write sequences into atomic operations.",
                    "Beginner-Friendly Explanation: A variable can be visible to every thread while an operation on that variable can still be interrupted or interleaved incorrectly."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Non-atomic compound operation.",
                            code: `private volatile int count;

count++;`,
                            explanations: [
                                "count++ conceptually reads count.",
                                "It computes count + 1.",
                                "It writes the new value.",
                                "The full read-modify-write operation is not made atomic merely by volatile."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Correct counter using AtomicInteger instead of volatile int.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) {
        AtomicInteger count = new AtomicInteger();

        // Atomically increment.
        count.incrementAndGet();

        // Read the current value.
        System.out.println(count.get());
    }
}`,
                                explanations: [
                                    "AtomicInteger provides atomic update methods.",
                                    "incrementAndGet() performs an atomic increment operation.",
                                    "get() reads the current value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1`,
                            explanations: [
                                "The counter begins at zero and is incremented once."
                            ]
                        },
                        explanations: [
                            "AtomicInteger is a better abstraction than volatile int when individual atomic updates are required."
                        ]
                    }
                ],
                commonCases: [
                    "Counters.",
                    "Sequence numbers.",
                    "State flags.",
                    "Lock-free single-variable updates."
                ]
            },

            {
                title: "Happens-Before Relationship",
                definitions: [
                    "Core Definition: Happens-before is a formal ordering relationship that establishes when the effects of one action are visible and ordered before another action.",
                    "Technical Definition: The Java Memory Model defines happens-before through program order and synchronization relationships such as monitor unlock/lock, volatile write/read, Thread.start(), Thread.join(), and concurrency-library synchronization actions.",
                    "Beginner-Friendly Explanation: Happens-before is Java's rule for determining when one thread's earlier actions are guaranteed to be visible before another thread's later actions."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "join() creates a completion relationship.",
                            code: `Thread worker = new Thread(() -> {
    result = 42;
});

worker.start();
worker.join();

System.out.println(result);`,
                            explanations: [
                                "The worker writes result.",
                                "join() waits for worker termination.",
                                "Actions in the worker happen-before another thread successfully returns from join().",
                                "The main thread can therefore observe the worker's completed actions subject to the memory model."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Publication through thread start and join.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    static int result;

    public static void main(String[] args)
            throws InterruptedException {

        Thread worker = new Thread(() -> {
            // Write shared state.
            result = 42;
        });

        // Start worker.
        worker.start();

        // Wait for worker completion.
        worker.join();

        // Read the completed result.
        System.out.println(result);
    }
}`,
                                explanations: [
                                    "The worker writes result.",
                                    "The worker is started with start().",
                                    "main waits with join().",
                                    "The join relationship establishes the required ordering from worker actions to the successful return from join().",
                                    "The final value is therefore 42."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `42`,
                            explanations: [
                                "The main thread reads result after successfully joining the worker."
                            ]
                        },
                        explanations: [
                            "This illustrates why joining a thread is more than waiting for time to pass: it establishes a specified memory-consistency relationship."
                        ]
                    }
                ],
                commonCases: [
                    "Concurrency correctness analysis.",
                    "Safe publication.",
                    "Thread completion coordination.",
                    "Debugging visibility bugs."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using volatile to protect a compound increment.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `private volatile int count;

void increment() {
    count++;
}`,
                                explanations: [
                                    "The volatile field has visibility semantics.",
                                    "The increment remains a compound read-modify-write operation.",
                                    "Concurrent increments can interfere."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `private final AtomicInteger count =
        new AtomicInteger();

void increment() {
    count.incrementAndGet();
}`,
                                explanations: [
                                    "AtomicInteger provides the atomic update needed for the operation."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify whether the operation consists of more than one conceptual memory action."
                        ]
                    },
                    {
                        description: "Assuming sleep() creates memory synchronization.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Thread.sleep(1000);
// Assume another thread's writes are now visible.`,
                                explanations: [
                                    "A delay does not by itself establish the required happens-before relationship.",
                                    "Correct synchronization must use defined concurrency mechanisms."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `worker.start();
worker.join();
// Actions before join are ordered before
// actions after a successful join.`,
                                explanations: [
                                    "join() provides a specified synchronization relationship."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: replace timing assumptions with explicit synchronization relationships."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification 26, Chapter 17: Threads and Locks - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-17.html",
                    "Java Language Specification 26, 17.4.5 Happens-Before Order - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-17.html#jls-17.4.5",
                    "java.util.concurrent Package, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html"
                ]
            }
        ]
    },

    {
        title: "7. Atomic Variables and Lock-Free Updates",
        definitions: [
            "Core Definition: Atomic variables provide thread-safe operations on individual values without requiring explicit intrinsic synchronization for each operation.",
            "Technical Definition: java.util.concurrent.atomic provides classes such as AtomicInteger, AtomicLong, AtomicBoolean, and AtomicReference that support atomic read-modify-write operations and memory-consistency semantics appropriate to their APIs.",
            "Beginner-Friendly Explanation: Atomic variables let multiple threads safely update certain values without writing synchronized blocks around every update."
        ],
        lists: [
            {
                title: "AtomicInteger",
                definitions: [
                    "Core Definition: AtomicInteger is a mutable integer supporting atomic operations.",
                    "Technical Definition: AtomicInteger provides atomic read, write, increment, decrement, compare-and-set, and update operations.",
                    "Beginner-Friendly Explanation: AtomicInteger is a counter or shared integer that multiple threads can safely update using its atomic methods."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "AtomicInteger operations.",
                            code: `AtomicInteger counter = new AtomicInteger(0);

counter.incrementAndGet();

int value = counter.get();`,
                            explanations: [
                                "The initial value is zero.",
                                "incrementAndGet() atomically increments the value.",
                                "get() reads the current value."
                            ]
                        },
                        {
                            description: "Compare-and-set.",
                            code: `counter.compareAndSet(0, 100);`,
                            explanations: [
                                "The update occurs only if the current value equals the expected value.",
                                "The operation is atomic."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Atomic counter from multiple threads.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        AtomicInteger counter =
                new AtomicInteger(0);

        Thread first = new Thread(() -> {
            // Perform 1000 atomic increments.
            for (int i = 0; i < 1000; i++) {
                counter.incrementAndGet();
            }
        });

        Thread second = new Thread(() -> {
            // Perform another 1000 atomic increments.
            for (int i = 0; i < 1000; i++) {
                counter.incrementAndGet();
            }
        });

        first.start();
        second.start();

        first.join();
        second.join();

        System.out.println(counter.get());
    }
}`,
                                explanations: [
                                    "Both threads update the same AtomicInteger.",
                                    "incrementAndGet() is atomic.",
                                    "join() ensures both threads finish.",
                                    "The total is 2000."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2000`,
                            explanations: [
                                "Each thread performs 1000 atomic increments."
                            ]
                        },
                        explanations: [
                            "AtomicInteger is often appropriate when the shared state is a single integer and no larger invariant needs protection."
                        ]
                    }
                ],
                commonCases: [
                    "Counters.",
                    "Sequence numbers.",
                    "Statistics.",
                    "Reference counts.",
                    "Simple state machines."
                ]
            },

            {
                title: "compareAndSet",
                definitions: [
                    "Core Definition: compareAndSet atomically changes a variable only if its current value matches an expected value.",
                    "Technical Definition: CAS is a read-modify-write primitive that conditionally updates atomic state without acquiring a conventional monitor lock.",
                    "Beginner-Friendly Explanation: It means 'change this value, but only if nobody has changed it from what I expected.'"
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "CAS syntax.",
                            code: `boolean changed =
        state.compareAndSet(expected, update);`,
                            explanations: [
                                "expected is the value the caller believes is currently present.",
                                "update is the new value.",
                                "The method returns true when the update succeeds."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Single-threaded CAS demonstration.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args) {
        AtomicInteger state =
                new AtomicInteger(10);

        // Change 10 to 20 only if the value is still 10.
        boolean success =
                state.compareAndSet(10, 20);

        System.out.println(success);
        System.out.println(state.get());
    }
}`,
                                explanations: [
                                    "The initial state is 10.",
                                    "CAS expects 10 and requests update to 20.",
                                    "The expected value matches, so the update succeeds.",
                                    "The final state is 20."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `true
20`,
                            explanations: [
                                "CAS returns true because the current value matched the expected value.",
                                "The atomic variable is updated to 20."
                            ]
                        },
                        explanations: [
                            "In concurrent code, another thread may change the value before CAS executes, causing a false result and requiring appropriate retry or fallback logic."
                        ]
                    }
                ],
                commonCases: [
                    "State transitions.",
                    "Lock-free counters.",
                    "Nonblocking data structures.",
                    "Optimistic concurrency."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using get() followed by set() as though the pair were atomic.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `int current = counter.get();

if (current < 10) {
    counter.set(current + 1);
}`,
                                explanations: [
                                    "Another thread can modify the value between get() and set().",
                                    "The combined operation is not atomic."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `counter.updateAndGet(value ->
        value < 10 ? value + 1 : value);`,
                                explanations: [
                                    "updateAndGet() provides an atomic update operation over the current value.",
                                    "The transformation is applied according to AtomicInteger semantics."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: look for multi-step read-then-write sequences on shared atomic values."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "java.util.concurrent.atomic Package, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/atomic/package-summary.html",
                    "AtomicInteger, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html",
                    "AtomicLong, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/atomic/AtomicLong.html",
                    "AtomicReference, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/atomic/AtomicReference.html"
                ]
            }
        ]
    },

    {
        title: "8. Locks, Conditions, Semaphores, and Coordination Utilities",
        definitions: [
            "Core Definition: Explicit locks and synchronizers provide higher-level or more flexible coordination mechanisms than basic synchronized statements.",
            "Technical Definition: java.util.concurrent.locks provides Lock, ReentrantLock, ReadWriteLock, ReentrantReadWriteLock, and Condition, while java.util.concurrent provides synchronizers such as Semaphore, CountDownLatch, CyclicBarrier, Phaser, and Exchanger.",
            "Beginner-Friendly Explanation: These classes are specialized tools for controlling who can enter a critical section, how many threads can proceed, or when groups of threads should move forward."
        ],
        lists: [
            {
                title: "ReentrantLock",
                definitions: [
                    "Core Definition: ReentrantLock is an explicit lock implementing the Lock interface.",
                    "Technical Definition: ReentrantLock provides monitor-like mutual exclusion plus explicit lock acquisition and release, interruptible acquisition, timed acquisition, and optional fairness configuration.",
                    "Beginner-Friendly Explanation: ReentrantLock is like synchronized locking with more control."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Basic ReentrantLock pattern.",
                            code: `Lock lock = new ReentrantLock();

lock.lock();

try {
    // Critical section.
} finally {
    lock.unlock();
}`,
                            explanations: [
                                "lock() acquires the lock.",
                                "The critical section executes while it is held.",
                                "finally guarantees unlock() is attempted even when an exception occurs."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Thread-safe counter using ReentrantLock.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.locks.Lock;
import java.util.concurrent.locks.ReentrantLock;

public class Main {
    static class Counter {
        private int value;
        private final Lock lock = new ReentrantLock();

        public void increment() {
            lock.lock();

            try {
                // Protected update.
                value++;
            } finally {
                // Always release the lock.
                lock.unlock();
            }
        }

        public int getValue() {
            lock.lock();

            try {
                return value;
            } finally {
                lock.unlock();
            }
        }
    }

    public static void main(String[] args) {
        Counter counter = new Counter();

        counter.increment();
        counter.increment();

        System.out.println(counter.getValue());
    }
}`,
                                explanations: [
                                    "ReentrantLock protects the shared integer.",
                                    "try/finally ensures the lock is released.",
                                    "The protected operations are explicit rather than represented by synchronized syntax."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2`,
                            explanations: [
                                "The counter is incremented twice under the explicit lock."
                            ]
                        },
                        explanations: [
                            "The main advantage of ReentrantLock is not basic mutual exclusion—it is the additional control offered by the Lock API."
                        ]
                    }
                ],
                commonCases: [
                    "Timed locking.",
                    "Interruptible lock acquisition.",
                    "Multiple condition queues.",
                    "More explicit concurrency control."
                ]
            },

            {
                title: "ReadWriteLock",
                definitions: [
                    "Core Definition: ReadWriteLock separates shared read access from exclusive write access.",
                    "Technical Definition: ReadWriteLock provides separate read and write Lock objects, allowing concurrent reads when no writer holds the write lock.",
                    "Beginner-Friendly Explanation: Many threads can read at the same time, but writing requires exclusive access."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Read/write lock acquisition.",
                            code: `ReadWriteLock rwLock =
        new ReentrantReadWriteLock();

rwLock.readLock().lock();

try {
    // Read shared state.
} finally {
    rwLock.readLock().unlock();
}

rwLock.writeLock().lock();

try {
    // Modify shared state.
} finally {
    rwLock.writeLock().unlock();
}`,
                            explanations: [
                                "Multiple readers may coexist according to lock semantics.",
                                "The write lock excludes conflicting readers and writers.",
                                "Each acquired lock is released in finally."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Concurrent read access with exclusive writes.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.locks.ReadWriteLock;
import java.util.concurrent.locks.ReentrantReadWriteLock;

public class Main {
    static class Data {
        private String value = "A";

        private final ReadWriteLock lock =
                new ReentrantReadWriteLock();

        public String read() {
            lock.readLock().lock();

            try {
                return value;
            } finally {
                lock.readLock().unlock();
            }
        }

        public void write(String newValue) {
            lock.writeLock().lock();

            try {
                value = newValue;
            } finally {
                lock.writeLock().unlock();
            }
        }
    }

    public static void main(String[] args) {
        Data data = new Data();

        System.out.println(data.read());

        data.write("B");

        System.out.println(data.read());
    }
}`,
                                explanations: [
                                    "read() acquires the shared read lock.",
                                    "write() acquires the exclusive write lock.",
                                    "The main thread reads A, writes B, then reads B."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A
B`,
                            explanations: [
                                "The initial value is A.",
                                "The write updates it to B."
                            ]
                        },
                        explanations: [
                            "ReadWriteLock is most useful when reads substantially outnumber writes and read operations can safely proceed concurrently."
                        ]
                    }
                ],
                commonCases: [
                    "Read-heavy caches.",
                    "Configuration structures.",
                    "In-memory indexes.",
                    "Shared immutable-like state with occasional updates."
                ]
            },

            {
                title: "Semaphore",
                definitions: [
                    "Core Definition: Semaphore controls access to a limited number of permits.",
                    "Technical Definition: java.util.concurrent.Semaphore maintains a set of permits; acquire operations consume permits and release operations return them.",
                    "Beginner-Friendly Explanation: A semaphore can limit how many threads may use a resource at the same time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Semaphore permit pattern.",
                            code: `Semaphore semaphore = new Semaphore(3);

semaphore.acquire();

try {
    // Use limited resource.
} finally {
    semaphore.release();
}`,
                            explanations: [
                                "Three permits are available initially.",
                                "acquire() obtains one permit.",
                                "release() returns it.",
                                "At most three permit holders can proceed concurrently under this semaphore."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Limiting access to two simulated resources.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.Semaphore;

public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        Semaphore semaphore = new Semaphore(2);

        semaphore.acquire();
        try {
            // At most two threads can own permits.
            System.out.println("Permit acquired");
        } finally {
            semaphore.release();
        }
    }
}`,
                                explanations: [
                                    "The semaphore begins with two permits.",
                                    "The main thread acquires one permit.",
                                    "The permit is released in finally."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Permit acquired`,
                            explanations: [
                                "The permit is available, so acquire() succeeds immediately."
                            ]
                        },
                        explanations: [
                            "Semaphores are especially useful for limiting access to external services or finite resources."
                        ]
                    }
                ],
                commonCases: [
                    "Connection limits.",
                    "Rate/concurrency limiting.",
                    "Resource pools.",
                    "Virtual-thread concurrency limiting."
                ]
            },

            {
                title: "CountDownLatch",
                definitions: [
                    "Core Definition: CountDownLatch allows one or more threads to wait until a count reaches zero.",
                    "Technical Definition: CountDownLatch is a one-shot synchronizer initialized with a count; countDown() decrements it and await() blocks until the count becomes zero.",
                    "Beginner-Friendly Explanation: It is like a checklist: wait until all required events have happened."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Latch syntax.",
                            code: `CountDownLatch latch =
        new CountDownLatch(3);

// Worker completion:
latch.countDown();

// Waiting thread:
latch.await();`,
                            explanations: [
                                "The count begins at three.",
                                "Each completed worker decrements the count.",
                                "await() returns when the count reaches zero."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Waiting for two workers.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.CountDownLatch;

public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        CountDownLatch latch =
                new CountDownLatch(2);

        Thread first = new Thread(() -> {
            // Complete first unit of startup work.
            System.out.println("First ready");

            // Signal completion.
            latch.countDown();
        });

        Thread second = new Thread(() -> {
            // Complete second unit of startup work.
            System.out.println("Second ready");

            // Signal completion.
            latch.countDown();
        });

        first.start();
        second.start();

        // Wait for both workers.
        latch.await();

        System.out.println("Application ready");
    }
}`,
                                explanations: [
                                    "The latch starts at 2.",
                                    "Each worker calls countDown() once.",
                                    "main waits with await().",
                                    "After both workers decrement the count to zero, main continues."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `First ready
Second ready
Application ready`,
                            explanations: [
                                "The exact relative order of the first two worker messages can vary.",
                                "Application ready occurs only after both countDown() calls complete."
                            ]
                        },
                        explanations: [
                            "CountDownLatch is ideal when a thread waits for a fixed set of one-time events."
                        ]
                    }
                ],
                commonCases: [
                    "Startup coordination.",
                    "Parallel task completion.",
                    "Test synchronization."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Forgetting to release a ReentrantLock.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `lock.lock();

doWork();

lock.unlock();`,
                                explanations: [
                                    "If doWork() throws an exception, unlock() may never execute.",
                                    "Another thread may remain blocked."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `lock.lock();

try {
    doWork();
} finally {
    lock.unlock();
}`,
                                explanations: [
                                    "finally ensures the release path is executed after successful lock acquisition."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: every explicit lock acquisition should be inspected for a guaranteed release path."
                        ]
                    },
                    {
                        description: "Under-counting a CountDownLatch.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `CountDownLatch latch =
        new CountDownLatch(2);

latch.countDown();

latch.await();`,
                                explanations: [
                                    "The count remains at one.",
                                    "await() continues waiting."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `CountDownLatch latch =
        new CountDownLatch(2);

latch.countDown();
latch.countDown();

latch.await();`,
                                explanations: [
                                    "Both required completion events are signaled.",
                                    "The count reaches zero."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: map every intended event to exactly one countDown() operation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Lock, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/locks/Lock.html",
                    "ReentrantLock, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html",
                    "ReadWriteLock, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/locks/ReadWriteLock.html",
                    "Semaphore, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/Semaphore.html",
                    "CountDownLatch, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CountDownLatch.html"
                ]
            }
        ]
    },

    {
        title: "9. Concurrent Collections",
        definitions: [
            "Core Definition: Concurrent collections are data structures designed to support safe concurrent access by multiple threads.",
            "Technical Definition: java.util.concurrent provides collection implementations such as ConcurrentHashMap, ConcurrentLinkedQueue, CopyOnWriteArrayList, BlockingQueue implementations, and other concurrent structures with defined thread-safety and memory-consistency properties.",
            "Beginner-Friendly Explanation: These are collections designed for programs where many threads need to read or modify shared data."
        ],
        lists: [
            {
                title: "ConcurrentHashMap",
                definitions: [
                    "Core Definition: ConcurrentHashMap is a thread-safe map designed for highly concurrent access.",
                    "Technical Definition: ConcurrentHashMap supports concurrent reads and updates without requiring a single global exclusion lock for ordinary map operations.",
                    "Beginner-Friendly Explanation: It is a Map designed for multiple threads to use safely at the same time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "ConcurrentHashMap syntax.",
                            code: `ConcurrentHashMap<String, Integer> map =
        new ConcurrentHashMap<>();

map.put("Java", 1);

Integer value = map.get("Java");`,
                            explanations: [
                                "The map is created for concurrent use.",
                                "put() adds a mapping.",
                                "get() retrieves it."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Concurrent counting with compute().",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ConcurrentHashMap;

public class Main {
    public static void main(String[] args) {
        ConcurrentHashMap<String, Integer> counts =
                new ConcurrentHashMap<>();

        // Atomically compute a new value for the key.
        counts.compute(
                "Java",
                (key, oldValue) ->
                        oldValue == null
                                ? 1
                                : oldValue + 1
        );

        System.out.println(counts.get("Java"));
    }
}`,
                                explanations: [
                                    "compute() associates a remapping operation with the key.",
                                    "The remapping function handles an absent key.",
                                    "The resulting count is stored in the map."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1`,
                            explanations: [
                                "The key Java was absent, so the computation produces the initial count 1."
                            ]
                        },
                        explanations: [
                            "Concurrent collection methods often provide atomic compound operations for the collection's own state."
                        ]
                    }
                ],
                commonCases: [
                    "Shared caches.",
                    "Frequency counters.",
                    "Concurrent lookup tables.",
                    "Server-side registries."
                ]
            },

            {
                title: "BlockingQueue",
                definitions: [
                    "Core Definition: BlockingQueue is a concurrent queue whose operations can wait for space or elements to become available.",
                    "Technical Definition: BlockingQueue defines blocking insertion and retrieval operations such as put() and take(), making it suitable for producer-consumer designs.",
                    "Beginner-Friendly Explanation: Producers can put work into the queue and consumers can wait until work is available."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "BlockingQueue syntax.",
                            code: `BlockingQueue<String> queue =
        new ArrayBlockingQueue<>(10);

queue.put("task");

String task = queue.take();`,
                            explanations: [
                                "The queue has a capacity of 10.",
                                "put() may block if the queue is full.",
                                "take() may block if the queue is empty."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Producer-consumer pipeline.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;

public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        BlockingQueue<String> queue =
                new ArrayBlockingQueue<>(10);

        Thread producer = new Thread(() -> {
            try {
                // Add work.
                queue.put("Job");

                // Signal completion using a sentinel.
                queue.put("DONE");
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        Thread consumer = new Thread(() -> {
            try {
                while (true) {
                    // Wait for work.
                    String item = queue.take();

                    // Stop after sentinel.
                    if (item.equals("DONE")) {
                        break;
                    }

                    System.out.println(item);
                }
            } catch (InterruptedException e) {
                Thread.currentThread().interrupt();
            }
        });

        consumer.start();
        producer.start();

        producer.join();
        consumer.join();
    }
}`,
                                explanations: [
                                    "The producer puts Job into the queue.",
                                    "The consumer blocks if the queue is empty.",
                                    "The DONE sentinel tells the consumer to stop.",
                                    "Both threads are joined before main exits."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Job`,
                            explanations: [
                                "The consumer removes and processes Job before receiving the DONE sentinel."
                            ]
                        },
                        explanations: [
                            "BlockingQueue is one of the simplest ways to build a producer-consumer pipeline without manually implementing wait/notify."
                        ]
                    }
                ],
                commonCases: [
                    "Work queues.",
                    "Message passing.",
                    "Producer-consumer architectures.",
                    "Task pipelines."
                ]
            },

            {
                title: "CopyOnWriteArrayList",
                definitions: [
                    "Core Definition: CopyOnWriteArrayList is a thread-safe list optimized for situations where reads greatly outnumber writes.",
                    "Technical Definition: CopyOnWriteArrayList creates a fresh backing array for each mutative operation and provides snapshot-style array traversal semantics.",
                    "Beginner-Friendly Explanation: It is useful when many threads mostly read a list and updates are relatively rare."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "CopyOnWriteArrayList syntax.",
                            code: `CopyOnWriteArrayList<String> list =
        new CopyOnWriteArrayList<>();

list.add("A");

for (String item : list) {
    System.out.println(item);
}`,
                            explanations: [
                                "The list can be safely traversed concurrently.",
                                "Writes copy the backing array.",
                                "The traversal is based on a snapshot-like array view."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Read-heavy shared list.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.CopyOnWriteArrayList;

public class Main {
    public static void main(String[] args) {
        CopyOnWriteArrayList<String> users =
                new CopyOnWriteArrayList<>();

        // Add a small number of updates.
        users.add("Ana");
        users.add("Ben");

        // Many reads can occur safely.
        for (String user : users) {
            System.out.println(user);
        }
    }
}`,
                                explanations: [
                                    "The list stores user names.",
                                    "The list is optimized for scenarios where traversals are frequent and modifications are relatively infrequent."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Ana
Ben`,
                            explanations: [
                                "The iterator traverses the two stored names."
                            ]
                        },
                        explanations: [
                            "The collection's copying behavior makes writes more expensive in exchange for simplified concurrent traversal semantics."
                        ]
                    }
                ],
                commonCases: [
                    "Listener lists.",
                    "Configuration snapshots.",
                    "Read-mostly registries."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using HashMap concurrently without proper synchronization.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Map<String, Integer> map =
        new HashMap<>();

// Multiple threads modify map concurrently.
map.put("A", 1);`,
                                explanations: [
                                    "HashMap is not a general-purpose concurrent map.",
                                    "Unsynchronized concurrent mutation can produce incorrect behavior."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Map<String, Integer> map =
        new ConcurrentHashMap<>();

map.put("A", 1);`,
                                explanations: [
                                    "ConcurrentHashMap is specifically designed for concurrent access."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify every shared collection and verify whether its concurrency guarantees match the access pattern."
                        ]
                    },
                    {
                        description: "Using CopyOnWriteArrayList for frequent writes.",
                        codeExamples: [
                            {
                                description: "Poor fit",
                                code: `CopyOnWriteArrayList<Integer> values =
        new CopyOnWriteArrayList<>();

for (int i = 0; i < 1_000_000; i++) {
    values.add(i);
}`,
                                explanations: [
                                    "Each mutation can copy the underlying array.",
                                    "A write-heavy workload can therefore be inefficient."
                                ]
                            },
                            {
                                description: "Better fit",
                                code: `List<Integer> values =
        new ArrayList<>();

for (int i = 0; i < 1_000_000; i++) {
    values.add(i);
}`,
                                explanations: [
                                    "For a collection that is not concurrently shared, ordinary ArrayList avoids unnecessary copy-on-write overhead."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: match collection choice to read/write frequency, sharing requirements, and workload size."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "java.util.concurrent Package, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html",
                    "ConcurrentHashMap, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html",
                    "BlockingQueue, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/BlockingQueue.html",
                    "CopyOnWriteArrayList, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CopyOnWriteArrayList.html"
                ]
            }
        ]
    },

    {
        title: "10. CompletableFuture and Asynchronous Composition",
        definitions: [
            "Core Definition: CompletableFuture represents an asynchronously completed computation and supports composition of dependent asynchronous stages.",
            "Technical Definition: CompletableFuture implements Future and CompletionStage and provides methods for transforming, combining, handling, and completing asynchronous computations.",
            "Beginner-Friendly Explanation: CompletableFuture lets you build chains of asynchronous work such as 'do A, then use its result for B, then combine B with C.'"
        ],
        lists: [
            {
                title: "supplyAsync() and thenApply()",
                definitions: [
                    "Core Definition: supplyAsync() starts an asynchronous computation that produces a result, while thenApply() transforms that result.",
                    "Technical Definition: CompletableFuture.supplyAsync() creates a CompletableFuture completed by a supplier executed asynchronously, and thenApply() creates a dependent stage applying a function to the prior result.",
                    "Beginner-Friendly Explanation: Start work in the background, then transform its answer when it arrives."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Asynchronous pipeline.",
                            code: `CompletableFuture<String> future =
        CompletableFuture
            .supplyAsync(() -> "java")
            .thenApply(String::toUpperCase);`,
                            explanations: [
                                "supplyAsync() creates asynchronous work.",
                                "The supplier produces java.",
                                "thenApply() transforms the result.",
                                "The returned CompletableFuture represents the transformed result."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Asynchronous transformation.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.CompletableFuture;

public class Main {
    public static void main(String[] args) {
        CompletableFuture<String> future =
                CompletableFuture
                    .supplyAsync(() -> "java")
                    .thenApply(String::toUpperCase);

        // Wait for the final result for demonstration.
        System.out.println(future.join());
    }
}`,
                                explanations: [
                                    "supplyAsync() produces java asynchronously.",
                                    "thenApply() transforms it to uppercase.",
                                    "join() obtains the final result for this example."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `JAVA`,
                            explanations: [
                                "String::toUpperCase converts the supplied string to uppercase."
                            ]
                        },
                        explanations: [
                            "CompletableFuture expresses the relationship between stages instead of requiring the caller to manually create and coordinate each thread."
                        ]
                    }
                ],
                commonCases: [
                    "Asynchronous service pipelines.",
                    "Data transformation chains.",
                    "Non-blocking workflow composition."
                ]
            },

            {
                title: "thenCombine()",
                definitions: [
                    "Core Definition: thenCombine() combines the successful results of two independent CompletionStages.",
                    "Technical Definition: CompletableFuture.thenCombine() creates a new stage whose combining function receives the results of two stages after both complete successfully.",
                    "Beginner-Friendly Explanation: Start two jobs independently and combine their results after both finish."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Combining two futures.",
                            code: `CompletableFuture<Integer> first =
        CompletableFuture.supplyAsync(() -> 10);

CompletableFuture<Integer> second =
        CompletableFuture.supplyAsync(() -> 20);

CompletableFuture<Integer> total =
        first.thenCombine(
            second,
            Integer::sum
        );`,
                            explanations: [
                                "Two independent asynchronous stages are created.",
                                "thenCombine() waits for both.",
                                "Integer::sum combines their values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Parallel calculations followed by combination.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.CompletableFuture;

public class Main {
    public static void main(String[] args) {
        CompletableFuture<Integer> price =
                CompletableFuture.supplyAsync(() -> 100);

        CompletableFuture<Integer> shipping =
                CompletableFuture.supplyAsync(() -> 20);

        CompletableFuture<Integer> total =
                price.thenCombine(
                    shipping,
                    Integer::sum
                );

        System.out.println(total.join());
    }
}`,
                                explanations: [
                                    "One asynchronous stage produces the price.",
                                    "Another produces shipping cost.",
                                    "thenCombine waits for both and adds them.",
                                    "join() retrieves the final value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `120`,
                            explanations: [
                                "100 + 20 equals 120."
                            ]
                        },
                        explanations: [
                            "This pattern is useful when two remote or computational operations can proceed independently."
                        ]
                    }
                ],
                commonCases: [
                    "Aggregating remote service results.",
                    "Parallel data retrieval.",
                    "Concurrent calculations."
                ]
            },

            {
                title: "Exception Handling",
                definitions: [
                    "Core Definition: CompletableFuture provides asynchronous mechanisms for recovering from, inspecting, or transforming exceptional completion.",
                    "Technical Definition: Methods such as exceptionally(), handle(), and whenComplete() allow stages to react to normal and exceptional completion states.",
                    "Beginner-Friendly Explanation: CompletableFuture lets you define what should happen when asynchronous work fails."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Fallback with exceptionally().",
                            code: `CompletableFuture<String> future =
        CompletableFuture
            .supplyAsync(() -> {
                throw new RuntimeException("Failed");
            })
            .exceptionally(ex -> "Fallback");`,
                            explanations: [
                                "The supplier fails.",
                                "The stage completes exceptionally.",
                                "exceptionally() supplies a fallback value.",
                                "The resulting stage becomes normally completed with the fallback."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Recovering with a fallback.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.CompletableFuture;

public class Main {
    public static void main(String[] args) {
        CompletableFuture<String> future =
                CompletableFuture
                    .supplyAsync(() -> {
                        // Simulate failure.
                        throw new RuntimeException("Failure");
                    })
                    .exceptionally(ex -> {
                        // Return fallback data.
                        return "Fallback";
                    });

        System.out.println(future.join());
    }
}`,
                                explanations: [
                                    "The supplier intentionally throws an exception.",
                                    "exceptionally() receives the exceptional completion.",
                                    "The recovery function returns Fallback.",
                                    "join() returns the recovered value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Fallback`,
                            explanations: [
                                "The failure is transformed into the fallback value."
                            ]
                        },
                        explanations: [
                            "Exception handling belongs inside the asynchronous workflow when a failure can be meaningfully recovered there."
                        ]
                    }
                ],
                commonCases: [
                    "Remote-call fallback.",
                    "Asynchronous retry layers.",
                    "Failure logging.",
                    "Default-result workflows."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using join() immediately after supplyAsync() and assuming no concurrency benefit.",
                        codeExamples: [
                            {
                                description: "Potentially inefficient",
                                code: `String first =
        CompletableFuture
            .supplyAsync(() -> "A")
            .join();

String second =
        CompletableFuture
            .supplyAsync(() -> "B")
            .join();`,
                                explanations: [
                                    "The first result is awaited before the second asynchronous stage is even created.",
                                    "The structure removes opportunities for overlap."
                                ]
                            },
                            {
                                description: "Improved",
                                code: `CompletableFuture<String> first =
        CompletableFuture.supplyAsync(() -> "A");

CompletableFuture<String> second =
        CompletableFuture.supplyAsync(() -> "B");

System.out.println(first.join() + second.join());`,
                                explanations: [
                                    "Both asynchronous stages are started before waiting for either result.",
                                    "They can therefore make progress concurrently."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect whether blocking result retrieval occurs before independent asynchronous work has been started."
                        ]
                    },
                    {
                        description: "Ignoring exceptional completion.",
                        codeExamples: [
                            {
                                description: "Problematic",
                                code: `CompletableFuture<String> future =
        CompletableFuture.supplyAsync(() -> {
            throw new RuntimeException("Failed");
        });

System.out.println(future.join());`,
                                explanations: [
                                    "join() propagates exceptional completion as a CompletionException.",
                                    "No explicit recovery or diagnostic strategy is defined."
                                ]
                            },
                            {
                                description: "Improved",
                                code: `CompletableFuture<String> future =
        CompletableFuture
            .supplyAsync(() -> {
                throw new RuntimeException("Failed");
            })
            .exceptionally(ex -> "Fallback");

System.out.println(future.join());`,
                                explanations: [
                                    "The exceptional result is handled explicitly.",
                                    "A fallback value is returned."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: add exceptionally(), handle(), or whenComplete() according to whether the goal is recovery, transformation, or observation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "CompletableFuture, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CompletableFuture.html",
                    "CompletionStage, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/CompletionStage.html",
                    "Java SE 26 Concurrency Package - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html"
                ]
            }
        ]
    },

    {
        title: "11. Virtual Threads",
        definitions: [
            "Core Definition: Virtual threads are lightweight Java threads designed to support very large numbers of concurrent tasks, especially tasks that spend substantial time waiting.",
            "Technical Definition: Java's Thread API supports virtual threads managed by the Java runtime rather than directly corresponding one-for-one with operating-system threads. Virtual threads are typically suitable for high-concurrency workloads dominated by blocking I/O and are not intended as a way to accelerate CPU-intensive computation.",
            "Beginner-Friendly Explanation: Virtual threads let Java applications create very many lightweight concurrent tasks without needing one scarce operating-system thread for every task."
        ],
        lists: [
            {
                title: "Creating Virtual Threads",
                definitions: [
                    "Core Definition: A virtual thread is created and scheduled by the Java runtime using Thread or executor APIs designed for virtual-thread execution.",
                    "Technical Definition: Thread.ofVirtual() produces a Thread.Builder.OfVirtual builder, while Executors.newVirtualThreadPerTaskExecutor() returns an ExecutorService that starts a new virtual thread for each task.",
                    "Beginner-Friendly Explanation: You can create a virtual thread directly or ask an executor to give each submitted task its own virtual thread."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Direct virtual thread creation.",
                            code: `Thread thread = Thread.ofVirtual()
        .name("worker")
        .start(() -> {
            System.out.println("Virtual thread");
        });`,
                            explanations: [
                                "Thread.ofVirtual() selects virtual-thread creation.",
                                "name() assigns a name.",
                                "start() starts the virtual thread with the supplied task."
                            ]
                        },
                        {
                            description: "Virtual-thread-per-task executor.",
                            code: `try (ExecutorService executor =
        Executors.newVirtualThreadPerTaskExecutor()) {

    executor.submit(() -> {
        // Task work.
    });
}`,
                            explanations: [
                                "The executor creates a new virtual thread for each submitted task.",
                                "try-with-resources closes the ExecutorService.",
                                "Virtual threads should generally not be pooled merely to keep the number of virtual threads small."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using a virtual-thread-per-task executor.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args)
            throws Exception {

        try (ExecutorService executor =
                Executors.newVirtualThreadPerTaskExecutor()) {

            executor.submit(() -> {
                // This task runs on its own virtual thread.
                System.out.println(
                        "Virtual: "
                        + Thread.currentThread().isVirtual());
            }).get();
        }
    }
}`,
                                explanations: [
                                    "The executor creates a virtual thread for the submitted task.",
                                    "isVirtual() confirms the executing thread is virtual.",
                                    "get() is used here only to keep the example synchronized for demonstration.",
                                    "try-with-resources closes the executor."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Virtual: true`,
                            explanations: [
                                "Thread.currentThread().isVirtual() returns true for the executing virtual thread."
                            ]
                        },
                        explanations: [
                            "This pattern is particularly attractive for applications using thread-per-request or thread-per-task designs with large numbers of blocking operations."
                        ]
                    }
                ],
                commonCases: [
                    "High-concurrency web services.",
                    "Blocking network calls.",
                    "Database request handling.",
                    "Message-processing tasks with substantial waiting."
                ]
            },

            {
                title: "Virtual Threads versus Platform Threads",
                definitions: [
                    "Core Definition: Platform and virtual threads are both represented by Thread but have different resource and scheduling characteristics.",
                    "Technical Definition: Platform threads generally correspond to operating-system threads, while virtual threads are scheduled by the Java runtime and typically require substantially fewer resources.",
                    "Beginner-Friendly Explanation: Platform threads are relatively heavyweight workers; virtual threads are lightweight task threads suitable for large numbers of concurrent operations."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Comparing thread types.",
                            code: `Thread platform =
        Thread.ofPlatform().unstarted(() -> {});

Thread virtual =
        Thread.ofVirtual().unstarted(() -> {});

System.out.println(platform.isVirtual());
System.out.println(virtual.isVirtual());`,
                            explanations: [
                                "The first thread is explicitly configured as platform.",
                                "The second is explicitly configured as virtual.",
                                "isVirtual() distinguishes them."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Thread-type inspection.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    public static void main(String[] args) {
        Thread platform =
                Thread.ofPlatform().unstarted(() -> {});

        Thread virtual =
                Thread.ofVirtual().unstarted(() -> {});

        System.out.println(
                "Platform virtual? "
                + platform.isVirtual());

        System.out.println(
                "Virtual virtual? "
                + virtual.isVirtual());
    }
}`,
                                explanations: [
                                    "A platform thread is created without starting it.",
                                    "A virtual thread is created without starting it.",
                                    "isVirtual() identifies the execution model."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Platform virtual? false
Virtual virtual? true`,
                            explanations: [
                                "The first Thread is a platform thread.",
                                "The second is a virtual thread."
                            ]
                        },
                        explanations: [
                            "This distinction matters when deciding whether a workload should use traditional platform-thread pools or a virtual-thread-per-task approach."
                        ]
                    }
                ],
                commonCases: [
                    "Thread-per-request servers.",
                    "I/O-heavy services.",
                    "Large fan-out applications."
                ]
            },

            {
                title: "Limiting Concurrency with Semaphore",
                definitions: [
                    "Core Definition: Semaphore is a separate mechanism for limiting access to scarce resources when virtual threads are numerous.",
                    "Technical Definition: Since virtual threads are designed to be lightweight and should not generally be pooled simply as a resource-saving technique, concurrency limits for external services can be enforced using Semaphore.",
                    "Beginner-Friendly Explanation: You can allow thousands of virtual-thread tasks but permit only ten of them to call a fragile external service at once."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Virtual threads plus semaphore.",
                            code: `Semaphore permits = new Semaphore(10);

permits.acquire();

try {
    callLimitedService();
} finally {
    permits.release();
}`,
                            explanations: [
                                "Many virtual threads may exist.",
                                "Only ten permit holders can enter the limited operation concurrently.",
                                "The semaphore is released in finally."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Limiting an external service to two concurrent calls.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Semaphore;

public class Main {
    public static void main(String[] args)
            throws Exception {

        Semaphore permits =
                new Semaphore(2);

        try (ExecutorService executor =
                Executors.newVirtualThreadPerTaskExecutor()) {

            for (int i = 1; i <= 5; i++) {
                final int task = i;

                executor.submit(() -> {
                    permits.acquireUninterruptibly();

                    try {
                        // Only two tasks may enter here at once.
                        System.out.println(
                                "Service call " + task);
                    } finally {
                        permits.release();
                    }
                });
            }
        }
    }
}`,
                                explanations: [
                                    "Five virtual-thread tasks are submitted.",
                                    "The semaphore has only two permits.",
                                    "At most two tasks at a time can enter the simulated service section.",
                                    "Each task releases its permit in finally."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Service call 1
Service call 2
Service call 3
Service call 4
Service call 5`,
                            explanations: [
                                "The exact timing and grouping can vary, but no more than two tasks hold semaphore permits concurrently."
                            ]
                        },
                        explanations: [
                            "This illustrates an important modern concurrency principle: the number of concurrent tasks and the number of accesses allowed to a scarce resource are different constraints."
                        ]
                    }
                ],
                commonCases: [
                    "Database connection limits.",
                    "API rate/concurrency limits.",
                    "Third-party service protection.",
                    "Virtual-thread applications."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Pooling virtual threads simply to limit their count.",
                        codeExamples: [
                            {
                                description: "Poor design",
                                code: `ExecutorService executor =
        Executors.newFixedThreadPool(10);

// Submit every virtual-thread-intended task here.
executor.submit(task);`,
                                explanations: [
                                    "A traditional fixed pool restricts the number of worker threads.",
                                    "This can defeat the thread-per-task model when the goal is scalable virtual-thread concurrency."
                                ]
                            },
                            {
                                description: "Preferred pattern",
                                code: `ExecutorService executor =
        Executors.newVirtualThreadPerTaskExecutor();

// Submit one task per virtual thread.
executor.submit(task);`,
                                explanations: [
                                    "Each task receives a lightweight virtual thread.",
                                    "Resource concurrency can be constrained independently using Semaphore when necessary."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging/design technique: ask whether the limit is actually on thread resources or on a scarce external resource."
                        ]
                    },
                    {
                        description: "Expecting virtual threads to accelerate CPU-bound computation.",
                        codeExamples: [
                            {
                                description: "Incorrect expectation",
                                code: `Executors.newVirtualThreadPerTaskExecutor()
        .submit(() -> {
            // Large CPU-intensive calculation.
        });`,
                                explanations: [
                                    "Virtual threads improve concurrency scalability, especially for waiting tasks.",
                                    "They do not create additional CPU cores."
                                ]
                            },
                            {
                                description: "Correct principle",
                                code: `ExecutorService executor =
        Executors.newWorkStealingPool();`,
                                explanations: [
                                    "CPU-oriented workloads can use parallel execution strategies designed around available processor resources.",
                                    "The exact executor should be selected based on measured workload characteristics."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: distinguish latency caused by waiting from throughput limited by CPU computation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Thread, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Thread.html",
                    "Virtual Threads, Oracle Java SE 26 - https://docs.oracle.com/en/java/javase/26/core/virtual-threads.html",
                    "Executors, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/Executors.html",
                    "Semaphore, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/Semaphore.html"
                ]
            }
        ]
    },

    {
        title: "12. Fork/Join and Parallel Task Decomposition",
        definitions: [
            "Core Definition: The Fork/Join framework supports divide-and-conquer parallelism by recursively splitting tasks and combining their results.",
            "Technical Definition: java.util.concurrent.ForkJoinPool executes ForkJoinTask implementations using a work-stealing scheduler designed for computation-intensive tasks that can be decomposed into smaller subtasks.",
            "Beginner-Friendly Explanation: Break a large job into smaller jobs, let multiple workers process them, and combine the results."
        ],
        lists: [
            {
                title: "RecursiveTask",
                definitions: [
                    "Core Definition: RecursiveTask represents a fork/join computation that returns a result.",
                    "Technical Definition: RecursiveTask<V> extends ForkJoinTask<V> and defines compute() for recursively decomposed computations producing V.",
                    "Beginner-Friendly Explanation: RecursiveTask is useful when a calculation can repeatedly split into smaller calculations."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "RecursiveTask structure.",
                            code: `class SumTask extends RecursiveTask<Integer> {
    @Override
    protected Integer compute() {
        // Split or calculate.
        return 0;
    }
}`,
                            explanations: [
                                "RecursiveTask is parameterized by the result type.",
                                "compute() contains the decomposition logic.",
                                "A task may fork subtasks and join their results."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Parallel sum using RecursiveTask.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ForkJoinPool;
import java.util.concurrent.RecursiveTask;

public class Main {
    static class SumTask
            extends RecursiveTask<Integer> {

        private final int[] values;
        private final int start;
        private final int end;

        SumTask(int[] values, int start, int end) {
            this.values = values;
            this.start = start;
            this.end = end;
        }

        @Override
        protected Integer compute() {
            // Stop splitting when the range is small.
            if (end - start <= 2) {
                int sum = 0;

                // Compute directly.
                for (int i = start; i < end; i++) {
                    sum += values[i];
                }

                return sum;
            }

            // Split the problem.
            int middle = (start + end) / 2;

            SumTask left =
                    new SumTask(values, start, middle);

            SumTask right =
                    new SumTask(values, middle, end);

            // Start one branch asynchronously.
            left.fork();

            // Compute the second branch directly.
            int rightResult = right.compute();

            // Wait for the first branch.
            int leftResult = left.join();

            return leftResult + rightResult;
        }
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 4, 5, 6};

        ForkJoinPool pool =
                ForkJoinPool.commonPool();

        int result = pool.invoke(
                new SumTask(values, 0, values.length)
        );

        System.out.println(result);
    }
}`,
                                explanations: [
                                    "The array is recursively divided.",
                                    "Small ranges are calculated directly.",
                                    "Large ranges are split into two subtasks.",
                                    "One branch is forked and the other is computed directly.",
                                    "join() obtains the forked branch's result.",
                                    "The results are added together."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `21`,
                            explanations: [
                                "The numbers 1 through 6 sum to 21."
                            ]
                        },
                        explanations: [
                            "Fork/join works best when the algorithm naturally decomposes into independent computational subtasks."
                        ]
                    }
                ],
                commonCases: [
                    "Parallel sorting.",
                    "Tree traversal.",
                    "Recursive numerical algorithms.",
                    "Large divide-and-conquer calculations."
                ]
            },

            {
                title: "Work Stealing",
                definitions: [
                    "Core Definition: Work stealing is a scheduling strategy in which worker threads can take available tasks from other workers' queues when they become idle.",
                    "Technical Definition: ForkJoinPool employs work stealing to dynamically balance suitable ForkJoinTask workloads among worker threads.",
                    "Beginner-Friendly Explanation: If one worker finishes early, it can take unfinished work from another worker."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Creating a work-stealing pool.",
                            code: `ExecutorService executor =
        Executors.newWorkStealingPool();`,
                            explanations: [
                                "The executor uses a work-stealing execution strategy.",
                                "It is appropriate for suitable parallel task workloads."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Parallel independent calculations.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        ExecutorService executor =
                Executors.newWorkStealingPool();

        for (int i = 1; i <= 4; i++) {
            final int task = i;

            executor.submit(() -> {
                // Perform independent computation.
                System.out.println(
                        "Task " + task);
            });
        }

        executor.shutdown();

        while (!executor.awaitTermination(
                1,
                java.util.concurrent.TimeUnit.SECONDS)) {
            // Wait for workers to finish.
        }
    }
}`,
                                explanations: [
                                    "Several independent tasks are submitted.",
                                    "The work-stealing executor schedules them across worker threads.",
                                    "The exact task order is nondeterministic.",
                                    "The loop waits for termination."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Task 1
Task 2
Task 3
Task 4`,
                            explanations: [
                                "The task order can vary in an actual concurrent execution.",
                                "All four tasks eventually complete."
                            ]
                        },
                        explanations: [
                            "For deterministic examples, avoid relying on a particular execution order unless synchronization establishes it."
                        ]
                    }
                ],
                commonCases: [
                    "Parallel computation.",
                    "Divide-and-conquer processing.",
                    "CPU-oriented independent tasks."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using Fork/Join for strongly blocking external operations.",
                        codeExamples: [
                            {
                                description: "Poor fit",
                                code: `ForkJoinPool.commonPool().submit(() -> {
    // Long blocking I/O operation.
});`,
                                explanations: [
                                    "Fork/join worker resources are intended primarily for suitable computational tasks.",
                                    "Blocking can reduce effective parallelism."
                                ]
                            },
                            {
                                description: "Better direction",
                                code: `ExecutorService executor =
        Executors.newVirtualThreadPerTaskExecutor();

executor.submit(() -> {
    // Blocking I/O-oriented task.
});`,
                                explanations: [
                                    "Virtual threads are designed for high-concurrency blocking workloads."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify whether a task spends most of its time computing or waiting."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "ForkJoinPool, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/ForkJoinPool.html",
                    "RecursiveTask, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/RecursiveTask.html",
                    "Java SE 26 Concurrency Package - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html"
                ]
            }
        ]
    },

    {
        title: "13. Thread Interruption and Cancellation",
        definitions: [
            "Core Definition: Interruption is Java's cooperative mechanism for requesting that a thread stop waiting or reconsider whether it should continue running.",
            "Technical Definition: Thread.interrupt() sets the interrupt status and may cause certain interruptible blocking methods to throw InterruptedException; cancellation of Future and related tasks is similarly cooperative.",
            "Beginner-Friendly Explanation: Interrupting a thread is a request saying 'please stop or stop waiting now'; it is not a forceful kill operation."
        ],
        lists: [
            {
                title: "interrupt()",
                definitions: [
                    "Core Definition: interrupt() requests interruption of a target thread.",
                    "Technical Definition: Thread.interrupt() sets the target thread's interrupt status and may interact with interruptible blocking methods such as sleep, wait, and join.",
                    "Beginner-Friendly Explanation: interrupt() sends a stop request to another thread."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Interrupt request.",
                            code: `worker.interrupt();`,
                            explanations: [
                                "The interrupt request targets worker.",
                                "The worker must respond appropriately.",
                                "No guarantee exists that arbitrary code will immediately terminate."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Stopping a worker cooperatively.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        Thread worker = new Thread(() -> {
            try {
                while (true) {
                    // Wait for a moment.
                    Thread.sleep(100);
                }
            } catch (InterruptedException e) {
                // Restore interrupt status.
                Thread.currentThread().interrupt();

                // Exit the worker.
                System.out.println("Worker interrupted");
            }
        });

        worker.start();

        // Request cancellation.
        Thread.sleep(200);
        worker.interrupt();

        worker.join();
    }
}`,
                                explanations: [
                                    "The worker blocks in sleep().",
                                    "main calls interrupt().",
                                    "sleep() responds with InterruptedException.",
                                    "The worker restores interrupt status.",
                                    "The worker exits cleanly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Worker interrupted`,
                            explanations: [
                                "The interrupt request wakes the sleeping worker through InterruptedException."
                            ]
                        },
                        explanations: [
                            "Restoring the interrupt status is important when the current method cannot fully consume the interruption semantics."
                        ]
                    }
                ],
                commonCases: [
                    "Graceful shutdown.",
                    "Task cancellation.",
                    "Executor shutdown.",
                    "Stopping blocking operations."
                ]
            },

            {
                title: "isInterrupted() and interrupted()",
                definitions: [
                    "Core Definition: These methods inspect interrupt status but differ in whether they clear the status.",
                    "Technical Definition: isInterrupted() tests the current status of a specified thread without clearing it, while static interrupted() tests the current thread's status and clears it when set.",
                    "Beginner-Friendly Explanation: isInterrupted() checks without resetting; interrupted() checks the current thread and resets the flag."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Polling interrupt status.",
                            code: `while (!Thread.currentThread().isInterrupted()) {
    // Continue work.
}`,
                            explanations: [
                                "The loop continues while the current thread is not interrupted.",
                                "The interrupt status is not cleared by isInterrupted()."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Interrupt-aware computational loop.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        Thread worker = new Thread(() -> {
            long sum = 0;

            for (long i = 0; i < 1_000_000_000L; i++) {
                // Periodically check cancellation.
                if (Thread.currentThread()
                        .isInterrupted()) {
                    System.out.println("Cancelled");
                    return;
                }

                sum += i;
            }

            System.out.println(sum);
        });

        worker.start();

        // Request cancellation.
        Thread.sleep(1);
        worker.interrupt();

        worker.join();
    }
}`,
                                explanations: [
                                    "The worker performs computation.",
                                    "It periodically checks the interrupt status.",
                                    "main sends an interrupt request.",
                                    "The worker exits when the request is observed."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Cancelled`,
                            explanations: [
                                "The worker observes the interrupt request before finishing the very large loop."
                            ]
                        },
                        explanations: [
                            "Cancellation checkpoints should be chosen according to the cost of the work and how quickly shutdown needs to occur."
                        ]
                    }
                ],
                commonCases: [
                    "CPU-bound task cancellation.",
                    "Executor worker cancellation.",
                    "Graceful service shutdown."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Swallowing InterruptedException.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `try {
    Thread.sleep(1000);
} catch (InterruptedException e) {
    // Ignore interruption.
}`,
                                explanations: [
                                    "The interruption request is consumed without restoring status or taking cancellation action.",
                                    "Higher-level code may never learn that interruption occurred."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `try {
    Thread.sleep(1000);
} catch (InterruptedException e) {
    Thread.currentThread().interrupt();
    return;
}`,
                                explanations: [
                                    "The interrupt status is restored.",
                                    "The task exits cooperatively."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: search catch blocks for InterruptedException and verify that interruption is either handled intentionally or the status is restored."
                        ]
                    },
                    {
                        description: "Treating interrupt() as forced termination.",
                        codeExamples: [
                            {
                                description: "Incorrect expectation",
                                code: `worker.interrupt();

// Assume worker has definitely stopped here.`,
                                explanations: [
                                    "interrupt() is a request, not a forced kill operation."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `worker.interrupt();
worker.join();`,
                                explanations: [
                                    "interrupt() requests cancellation.",
                                    "join() can then be used when the caller needs confirmed termination."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: distinguish cancellation request from task termination. Use lifecycle coordination when termination must be confirmed."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Thread.interrupt(), Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Thread.html#interrupt()",
                    "Thread.isInterrupted(), Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Thread.html#isInterrupted()",
                    "Thread.interrupted(), Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Thread.html#interrupted()",
                    "Thread Deprecation Notes, Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/lang/Thread.html"
                ]
            }
        ]
    },

    {
        title: "14. Common Concurrency Problems",
        definitions: [
            "Core Definition: Concurrency problems are incorrect, inefficient, or unstable behaviors caused by poorly coordinated concurrent access or scheduling.",
            "Technical Definition: Common problems include data races, race conditions, deadlock, livelock, starvation, excessive contention, visibility failures, and incorrect cancellation protocols.",
            "Beginner-Friendly Explanation: Multiple threads can interfere with one another if shared data and coordination are not designed carefully."
        ],
        lists: [
            {
                title: "Race Condition and Data Race",
                definitions: [
                    "Core Definition: A race condition occurs when program correctness depends on an uncontrolled timing relationship among concurrent operations; a data race is a specific memory-model situation involving conflicting accesses lacking happens-before ordering.",
                    "Technical Definition: The JLS defines a data race when conflicting accesses are not ordered by happens-before. A broader race condition may also arise from logically incorrect ordering even when individual accesses are synchronized.",
                    "Beginner-Friendly Explanation: A race happens when the result depends on which thread gets there first."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Classic lost-update pattern.",
                            code: `int count = 0;

// Concurrently:
count++;
`,
                            explanations: [
                                "The increment consists of multiple logical steps.",
                                "Two threads can interfere if the operation is not protected.",
                                "Repeated executions can produce different final values."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Avoiding a race with AtomicInteger.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.atomic.AtomicInteger;

public class Main {
    public static void main(String[] args)
            throws InterruptedException {

        AtomicInteger count =
                new AtomicInteger();

        Thread first = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                count.incrementAndGet();
            }
        });

        Thread second = new Thread(() -> {
            for (int i = 0; i < 1000; i++) {
                count.incrementAndGet();
            }
        });

        first.start();
        second.start();

        first.join();
        second.join();

        System.out.println(count.get());
    }
}`,
                                explanations: [
                                    "The shared counter uses AtomicInteger.",
                                    "Each increment is atomic.",
                                    "join() ensures the workers finish before the result is read.",
                                    "The deterministic final result is 2000."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2000`,
                            explanations: [
                                "Two threads each perform 1000 atomic increments."
                            ]
                        },
                        explanations: [
                            "AtomicInteger removes the lost-update problem for this single-variable counter."
                        ]
                    }
                ],
                commonCases: [
                    "Shared counters.",
                    "Concurrent mutable objects.",
                    "Check-then-act logic.",
                    "Shared caches."
                ]
            },

            {
                title: "Deadlock",
                definitions: [
                    "Core Definition: Deadlock occurs when threads are permanently blocked because each requires a resource or lock held by another.",
                    "Technical Definition: A deadlock generally requires conditions such as mutual exclusion, hold-and-wait, no preemption, and circular wait among resources.",
                    "Beginner-Friendly Explanation: Two or more threads can get stuck waiting for each other forever."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Deadlock-prone pattern.",
                            code: `synchronized (lockA) {
    synchronized (lockB) {
        // Work
    }
}

// Another thread:
synchronized (lockB) {
    synchronized (lockA) {
        // Work
    }
}`,
                            explanations: [
                                "One thread can acquire lockA then wait for lockB.",
                                "Another can acquire lockB then wait for lockA.",
                                "Neither can proceed if both retain their first lock."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Consistent lock ordering.",
                        codeExamples: [
                            {
                                description: "Safe conceptual pattern",
                                code: `synchronized (lockA) {
    synchronized (lockB) {
        // All code follows A then B.
    }
}`,
                                explanations: [
                                    "Every cooperating path should follow the same ordering.",
                                    "Consistent acquisition order prevents the circular-order pattern shown by the deadlock-prone example."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No console output.`,
                            explanations: [
                                "This is a locking design pattern rather than an executable demonstration."
                            ]
                        },
                        explanations: [
                            "The key is not that A and B are special; the key is that all code agrees on one global acquisition order."
                        ]
                    }
                ],
                commonCases: [
                    "Bank-account transfers.",
                    "Multiple-resource transactions.",
                    "Nested synchronized services.",
                    "Database/application lock combinations."
                ]
            },

            {
                title: "Starvation",
                definitions: [
                    "Core Definition: Starvation occurs when a thread repeatedly fails to obtain the resources or scheduling opportunity needed to make progress.",
                    "Technical Definition: Starvation can result from unfair scheduling, lock contention, priority interactions, or continuously favored competing tasks.",
                    "Beginner-Friendly Explanation: A thread is technically runnable but rarely gets a chance to do its work."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Fair lock configuration.",
                            code: `ReentrantLock fairLock =
        new ReentrantLock(true);`,
                            explanations: [
                                "The fairness parameter requests a policy intended to favor waiting threads in acquisition order under the lock's fairness semantics."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating an explicit fair lock.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.locks.ReentrantLock;

public class Main {
    public static void main(String[] args) {
        ReentrantLock lock =
                new ReentrantLock(true);

        lock.lock();

        try {
            // Protected work.
            System.out.println("Fair lock acquired");
        } finally {
            lock.unlock();
        }
    }
}`,
                                explanations: [
                                    "The lock is created with fairness requested.",
                                    "The current thread acquires and releases it correctly."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Fair lock acquired`,
                            explanations: [
                                "The protected block executes after the lock is acquired."
                            ]
                        },
                        explanations: [
                            "Fairness should be introduced only when the application's progress requirements justify its cost."
                        ]
                    }
                ],
                commonCases: [
                    "Highly contended locks.",
                    "Long-running services.",
                    "Resource allocation systems."
                ]
            },

            {
                title: "Livelock",
                definitions: [
                    "Core Definition: Livelock occurs when threads remain active and repeatedly react to each other but fail to make useful progress.",
                    "Technical Definition: Unlike deadlock, threads in livelock are not necessarily blocked; they may repeatedly change state in response to one another without completing the intended operation.",
                    "Beginner-Friendly Explanation: The threads are moving, but they keep getting in each other's way."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "General retry with backoff.",
                            code: `for (int attempt = 1; attempt <= 5; attempt++) {
    if (tryOperation()) {
        break;
    }

    Thread.sleep(attempt * 100L);
}`,
                            explanations: [
                                "Retries are bounded.",
                                "Increasing delays reduce immediate repeated collisions.",
                                "The loop stops after a finite number of attempts."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Bounded retry policy.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `public class Main {
    public static void main(String[] args) {
        boolean success = false;

        for (int attempt = 1; attempt <= 3; attempt++) {
            // Simulate an operation succeeding on the third attempt.
            if (attempt == 3) {
                success = true;
                break;
            }

            System.out.println("Retry " + attempt);
        }

        System.out.println(success
                ? "Success"
                : "Failed");
    }
}`,
                                explanations: [
                                    "The operation is attempted at most three times.",
                                    "The simulated operation succeeds on the third attempt.",
                                    "A bounded policy guarantees termination."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Retry 1
Retry 2
Success`,
                            explanations: [
                                "The first two attempts fail in the simulation.",
                                "The third attempt succeeds."
                            ]
                        },
                        explanations: [
                            "In real concurrent systems, retries should be bounded and designed to avoid reinforcing contention."
                        ]
                    }
                ],
                commonCases: [
                    "Retry loops.",
                    "Distributed coordination.",
                    "Lock acquisition protocols.",
                    "Competing state machines."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Acquiring multiple locks in inconsistent order.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `synchronized (a) {
    synchronized (b) {
        work();
    }
}

// Another path
synchronized (b) {
    synchronized (a) {
        work();
    }
}`,
                                explanations: [
                                    "The two paths create opposite lock-order requirements.",
                                    "A circular wait can occur."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `synchronized (a) {
    synchronized (b) {
        work();
    }
}

// Other paths must also acquire a before b.
synchronized (a) {
    synchronized (b) {
        work();
    }
}`,
                                explanations: [
                                    "All paths follow one lock ordering policy."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: build a lock-order graph and look for cycles."
                        ]
                    },
                    {
                        description: "Leaving unbounded retry logic.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `while (!tryOperation()) {
    // Retry forever.
}`,
                                explanations: [
                                    "The loop may never terminate.",
                                    "Repeated retries can consume CPU and increase contention."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `for (int attempt = 0; attempt < 5; attempt++) {
    if (tryOperation()) {
        break;
    }
}`,
                                explanations: [
                                    "The number of attempts is bounded.",
                                    "The program has a defined termination condition."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify every retry loop and verify that it has termination, backoff, or cancellation semantics."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java Language Specification 26, 17.4 Memory Model - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-17.html#jls-17.4",
                    "Java Language Specification 26, Chapter 17 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/jls-17.html",
                    "Java SE 26 Concurrency Package - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html"
                ]
            }
        ]
    },

    {
        title: "15. Concurrency Best Practices and Design Principles",
        definitions: [
            "Core Definition: Concurrent-program design principles are rules for maintaining correctness, performance, readability, and predictable lifecycle behavior when multiple execution paths interact.",
            "Technical Definition: Effective Java concurrency combines appropriate task abstractions, explicit ownership of mutable state, defined synchronization protocols, correct cancellation semantics, suitable execution policies, and documented memory-consistency relationships.",
            "Beginner-Friendly Explanation: Good multithreading is less about creating many threads and more about controlling shared data, coordination, cancellation, and resources correctly."
        ],
        lists: [
            {
                title: "Minimize Shared Mutable State",
                definitions: [
                    "Core Definition: Shared mutable state is data that multiple threads can modify or observe while its value can change.",
                    "Technical Definition: Reducing shared mutable state reduces the number of inter-thread synchronization relationships that must be reasoned about.",
                    "Beginner-Friendly Explanation: The fewer things threads have to share and change together, the fewer concurrency problems you have."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Prefer immutable task data.",
                            code: `final String message = "Hello";

executor.submit(() -> {
    System.out.println(message);
});`,
                            explanations: [
                                "The referenced value is not changed after publication.",
                                "Immutable state reduces synchronization requirements."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Immutable configuration captured by a task.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.Executors;
import java.util.concurrent.ExecutorService;

public class Main {
    public static void main(String[] args) {
        ExecutorService executor =
                Executors.newSingleThreadExecutor();

        final String configuration =
                "production";

        executor.submit(() -> {
            // Read immutable captured data.
            System.out.println(configuration);
        });

        executor.shutdown();
    }
}`,
                                explanations: [
                                    "configuration is final and not mutated.",
                                    "The task only reads it.",
                                    "No concurrent mutation protocol is necessary for this value."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `production`,
                            explanations: [
                                "The worker prints the immutable configuration value."
                            ]
                        },
                        explanations: [
                            "Immutability does not solve every concurrency problem, but it removes a major category of shared-state synchronization concerns."
                        ]
                    }
                ],
                commonCases: [
                    "Configuration.",
                    "Task parameters.",
                    "Value objects.",
                    "Immutable result objects."
                ]
            },

            {
                title: "Choose the Highest Appropriate Abstraction",
                definitions: [
                    "Core Definition: Java concurrency offers abstractions from raw Thread operations to executors, queues, locks, atomics, futures, and structured task patterns.",
                    "Technical Definition: Higher-level concurrency APIs encapsulate common synchronization and execution protocols and reduce the need for custom low-level coordination.",
                    "Beginner-Friendly Explanation: Use the tool that already solves your problem instead of manually rebuilding it with wait/notify."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Prefer BlockingQueue over custom wait/notify when appropriate.",
                            code: `BlockingQueue<String> queue =
        new ArrayBlockingQueue<>(100);`,
                            explanations: [
                                "BlockingQueue directly represents producer-consumer behavior.",
                                "The application does not need to implement the wait/notify protocol manually."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Replacing custom coordination with BlockingQueue.",
                        codeExamples: [
                            {
                                description: "Simplified design",
                                code: `BlockingQueue<String> queue =
        new ArrayBlockingQueue<>(10);

queue.put("work");

String work = queue.take();

System.out.println(work);`,
                                explanations: [
                                    "put() and take() directly represent producer-consumer handoff.",
                                    "Blocking behavior is built into the API."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `work`,
                            explanations: [
                                "The consumer retrieves the item placed by the producer."
                            ]
                        },
                        explanations: [
                            "Using the right abstraction improves both correctness and communicative clarity."
                        ]
                    }
                ],
                commonCases: [
                    "Application-level task queues.",
                    "Asynchronous pipelines.",
                    "Shared-state services."
                ]
            },

            {
                title: "Resource Ownership and Shutdown",
                definitions: [
                    "Core Definition: Resource ownership specifies which component creates, manages, and closes an executor or other concurrency resource.",
                    "Technical Definition: ExecutorService lifecycle must be coordinated explicitly through shutdown and termination mechanisms unless ownership is delegated to an enclosing framework.",
                    "Beginner-Friendly Explanation: The code that creates a worker system should know who is responsible for stopping it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Local executor ownership.",
                            code: `try (ExecutorService executor =
        Executors.newVirtualThreadPerTaskExecutor()) {

    executor.submit(task);
}`,
                            explanations: [
                                "The try-with-resources scope owns the executor.",
                                "Closing the executor is automatic at scope exit."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Scoped executor ownership.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class Main {
    public static void main(String[] args)
            throws Exception {

        try (ExecutorService executor =
                Executors.newVirtualThreadPerTaskExecutor()) {

            executor.submit(() -> {
                // Execute owned task.
                System.out.println("Task");
            }).get();
        }
    }
}`,
                                explanations: [
                                    "The main method owns the executor.",
                                    "try-with-resources closes it after use.",
                                    "The task completes before scope exit because get() is used in this demonstration."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Task`,
                            explanations: [
                                "The submitted task prints its message before the Future result is retrieved."
                            ]
                        },
                        explanations: [
                            "Scoped resource ownership makes executor lifecycle visible in the source code."
                        ]
                    }
                ],
                commonCases: [
                    "Command-line programs.",
                    "Service components.",
                    "Tests.",
                    "Application startup and shutdown."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using concurrency as a solution without identifying shared state.",
                        codeExamples: [
                            {
                                description: "Incorrect design",
                                code: `Thread first = new Thread(() -> {
    sharedValue++;
});

Thread second = new Thread(() -> {
    sharedValue++;
});

first.start();
second.start();`,
                                explanations: [
                                    "The code introduces concurrency without a synchronization strategy for sharedValue.",
                                    "The increment may race."
                                ]
                            },
                            {
                                description: "Correct direction",
                                code: `AtomicInteger sharedValue =
        new AtomicInteger();

Thread first = new Thread(() ->
        sharedValue.incrementAndGet());

Thread second = new Thread(() ->
        sharedValue.incrementAndGet());

first.start();
second.start();`,
                                explanations: [
                                    "The shared operation uses an atomic abstraction appropriate to a single counter."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: before adding threads, identify every shared mutable variable and determine its required atomicity and visibility semantics."
                        ]
                    },
                    {
                        description: "Adding threads to make a CPU-bound calculation faster without measuring.",
                        codeExamples: [
                            {
                                description: "Potentially counterproductive",
                                code: `for (int i = 0; i < 10_000; i++) {
    new Thread(() -> cpuHeavyWork()).start();
}`,
                                explanations: [
                                    "Creating thousands of platform threads can introduce scheduling and memory overhead.",
                                    "The system may perform worse rather than better."
                                ]
                            },
                            {
                                description: "Better direction",
                                code: `ForkJoinPool.commonPool()
        .invoke(task);`,
                                explanations: [
                                    "A suitable parallel computation framework can manage worker execution more efficiently.",
                                    "Actual performance should still be verified with representative benchmarks."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: profile CPU, blocking, allocation, and contention behavior before changing the concurrency architecture."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java SE 26 Concurrency Documentation - https://docs.oracle.com/en/java/javase/26/core/concurrency.html",
                    "Java Language Specification 26 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/index.html",
                    "Java SE 26 Concurrency API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/concurrent/package-summary.html",
                    "Java SE 26 Virtual Threads Guide - https://docs.oracle.com/en/java/javase/26/core/virtual-threads.html"
                ]
            }
        ]
    }
]