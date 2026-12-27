import { type Components } from "../../../../components/Documentation"

export const JavaThread: Components[] = [
    {
        title: "Java Threads",
        definitions: [
            "A thread is the smallest unit of execution within a process, allowing a program to perform multiple tasks concurrently by executing code in separate call stacks.",
            "In Java, threads are represented by the java.lang.Thread class and the java.lang.Runnable interface. A thread can be created by extending Thread and overriding run(), or by passing a Runnable to a Thread constructor. The Java Virtual Machine (JVM) schedules threads for execution, and they may run concurrently or in parallel depending on the hardware and OS.",
            "Think of a thread as a separate line of execution inside your program. You can have many threads doing different things at once, like having multiple workers in a factory each doing their own task."
        ],
        lists: [
            {
                title: "Thread Class and Runnable Interface",
                definitions: [
                    "The Thread class and Runnable interface are the two primary ways to create and run threads in Java.",
                    "A thread can be created by extending Thread and overriding its run() method, or by implementing Runnable and passing an instance to a Thread constructor. Runnable is preferred because it allows the class to extend another class and promotes separation of task from thread.",
                    "You can create a thread by either making a class that extends Thread and writing a run() method, or by writing a class that implements Runnable and passing it to a Thread object. The second way is generally better."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a thread by extending Thread class.",
                                    code: `class MyThread extends Thread {\n    @Override\n    public void run() {\n        System.out.println("Thread is running");\n    }\n}\n\n// Usage:\nMyThread t = new MyThread();\nt.start(); // starts the new thread`,
                                    explanations: [
                                        "MyThread extends Thread and overrides run().",
                                        "The start() method initiates a new thread and calls run() in that new thread.",
                                        "Directly calling run() would execute in the current thread, not a new one."
                                    ]
                                },
                                {
                                    description: "Creating a thread by implementing Runnable interface.",
                                    code: `class MyRunnable implements Runnable {\n    @Override\n    public void run() {\n        System.out.println("Runnable is running");\n    }\n}\n\n// Usage:\nThread t = new Thread(new MyRunnable());\nt.start();`,
                                    explanations: [
                                        "MyRunnable implements Runnable and defines run().",
                                        "The Runnable object is passed to a Thread constructor.",
                                        "start() launches the new thread which executes the Runnable's run() method."
                                    ]
                                },
                                {
                                    description: "Using lambda expression for Runnable (Java 8+).",
                                    code: `Thread t = new Thread(() -> System.out.println("Lambda running"));\nt.start();`,
                                    explanations: [
                                        "Runnable is a functional interface, so a lambda can be used.",
                                        "This is the most concise way to create a thread for simple tasks."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Creating and starting a thread using both methods.",
                                codeExamples: [
                                    {
                                        description: "Complete program showing Thread extension and Runnable implementation.",
                                        code: `// Method 1: Extending Thread\nclass MyThread extends Thread {\n    private String name;\n    MyThread(String name) { this.name = name; }\n    @Override\n    public void run() {\n        for (int i = 0; i < 3; i++) {\n            System.out.println(name + ": " + i);\n            try { Thread.sleep(100); } catch (InterruptedException e) {}\n        }\n    }\n}\n\n// Method 2: Implementing Runnable\nclass MyRunnable implements Runnable {\n    private String name;\n    MyRunnable(String name) { this.name = name; }\n    @Override\n    public void run() {\n        for (int i = 0; i < 3; i++) {\n            System.out.println(name + ": " + i);\n            try { Thread.sleep(100); } catch (InterruptedException e) {}\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        // Using Thread class\n        MyThread t1 = new MyThread("Thread-1");\n        t1.start();\n        \n        // Using Runnable\n        Thread t2 = new Thread(new MyRunnable("Runnable-1"));\n        t2.start();\n    }\n}`,
                                        explanations: [
                                            "Both t1 and t2 run concurrently, printing their name and count.",
                                            "The sleep() call causes each to pause, allowing interleaving of output.",
                                            "Output will show lines from both threads interleaved."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Thread-1: 0\nRunnable-1: 0\nThread-1: 1\nRunnable-1: 1\nThread-1: 2\nRunnable-1: 2`,
                                    explanations: [
                                        "The exact order may vary because threads are scheduled by the OS.",
                                        "Each thread prints its name and number, showing concurrent execution."
                                    ]
                                },
                                explanations: [
                                    "This example demonstrates both creation methods and that they can run concurrently.",
                                    "The sleep() method is used to simulate work and allow interleaving."
                                ]
                            },
                            {
                                description: "Using Runnable to allow a class to extend another class.",
                                codeExamples: [
                                    {
                                        description: "A class that needs to extend another class but also be runnable.",
                                        code: `// Base class\nclass Base {\n    void display() { System.out.println("Base display"); }\n}\n\n// Class extending Base and implementing Runnable\nclass Worker extends Base implements Runnable {\n    @Override\n    public void run() {\n        display();\n        System.out.println("Worker thread running");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Worker worker = new Worker();\n        Thread t = new Thread(worker);\n        t.start();\n    }\n}`,
                                        explanations: [
                                            "Worker extends Base, so it cannot extend Thread.",
                                            "By implementing Runnable, it can still be run by a thread.",
                                            "This demonstrates the flexibility of Runnable."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Base display\nWorker thread running`,
                                    explanations: [
                                        "The run() method calls display() from Base and prints its own message.",
                                        "The thread executes the Worker's run() method."
                                    ]
                                },
                                explanations: [
                                    "This is a key advantage of Runnable over extending Thread."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "A server handling each client connection in a separate thread.",
                            "A GUI application performing time-consuming calculations in a background thread to keep the UI responsive.",
                            "Downloading multiple files concurrently using one thread per download.",
                            "Processing independent tasks in parallel to reduce overall time."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling run() instead of start() to launch a thread.",
                                codeExamples: [
                                    {
                                        description: "Incorrect code: calling run() directly.",
                                        code: `Thread t = new Thread(() -> System.out.println("Hello"));\nt.run(); // runs in main thread, not a new thread`,
                                        explanations: [
                                            "run() is a normal method call; it does not create a new thread.",
                                            "The code executes synchronously in the current thread.",
                                            "No concurrency is achieved."
                                        ]
                                    },
                                    {
                                        description: "Corrected code: using start().",
                                        code: `Thread t = new Thread(() -> System.out.println("Hello"));\nt.start(); // creates new thread`,
                                        explanations: [
                                            "start() initiates a new OS thread and calls run() within it."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always use start() to launch a thread."
                                ]
                            },
                            {
                                description: "Starting the same thread twice.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: calling start() on an already started thread.",
                                        code: `Thread t = new Thread(() -> System.out.println("Hi"));\nt.start();\nt.start(); // IllegalThreadStateException`,
                                        explanations: [
                                            "A thread cannot be restarted after it has been started.",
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
                title: "Thread Lifecycle and States",
                definitions: [
                    "The thread lifecycle describes the states a thread goes through from creation to termination, as defined by the Thread.State enum.",
                    "A thread can be in one of six states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, and TERMINATED. Transitions occur due to method calls (start, sleep, wait, join, etc.) and scheduler decisions.",
                    "A thread has a life like a person: it's born (NEW), ready to run (RUNNABLE), sometimes waiting for something (BLOCKED, WAITING, TIMED_WAITING), and finally dies (TERMINATED)."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Checking thread state.",
                                    code: `Thread t = new Thread(() -> {\n    try { Thread.sleep(1000); } catch (InterruptedException e) {}\n});\nSystem.out.println(t.getState()); // NEW before start\nt.start();\nSystem.out.println(t.getState()); // RUNNABLE or TIMED_WAITING depending on timing`,
                                    explanations: [
                                        "getState() returns a Thread.State enum value.",
                                        "Before start, state is NEW.",
                                        "After start, the thread may be RUNNABLE or in a timed waiting state if sleeping."
                                    ]
                                },
                                {
                                    description: "Thread.State enum constants.",
                                    code: `public enum State {\n    NEW,\n    RUNNABLE,\n    BLOCKED,\n    WAITING,\n    TIMED_WAITING,\n    TERMINATED\n}`,
                                    explanations: [
                                        "NEW: Thread created but not started.",
                                        "RUNNABLE: Executing in JVM or ready to run.",
                                        "BLOCKED: Waiting to acquire a monitor lock.",
                                        "WAITING: Waiting indefinitely for another thread (wait, join without timeout).",
                                        "TIMED_WAITING: Waiting with timeout (sleep, wait(timeout), join(timeout)).",
                                        "TERMINATED: Thread has completed execution."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Demonstrating thread states during execution.",
                                codeExamples: [
                                    {
                                        description: "Program that prints thread states at different times.",
                                        code: `public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread t = new Thread(() -> {\n            try {\n                Thread.sleep(2000);\n            } catch (InterruptedException e) {\n                e.printStackTrace();\n            }\n        });\n        System.out.println("State after creation: " + t.getState());\n        t.start();\n        System.out.println("State after start: " + t.getState());\n        Thread.sleep(100); // give thread time to enter sleep\n        System.out.println("State during sleep: " + t.getState());\n        t.join(); // wait for thread to finish\n        System.out.println("State after join: " + t.getState());\n    }\n}`,
                                        explanations: [
                                            "t is NEW before start.",
                                            "After start, it may be RUNNABLE briefly.",
                                            "After a short delay, it should be TIMED_WAITING because of sleep(2000).",
                                            "After join returns, thread is TERMINATED."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `State after creation: NEW\nState after start: RUNNABLE\nState during sleep: TIMED_WAITING\nState after join: TERMINATED`,
                                    explanations: [
                                        "The output shows the typical transition from NEW to RUNNABLE to TIMED_WAITING to TERMINATED.",
                                        "The exact state after start may be RUNNABLE or TIMED_WAITING depending on timing."
                                    ]
                                },
                                explanations: [
                                    "This example illustrates the lifecycle in a simple scenario."
                                ]
                            },
                            {
                                description: "BLOCKED vs WAITING example.",
                                codeExamples: [
                                    {
                                        description: "Two threads: one holds a lock and sleeps, another tries to acquire lock.",
                                        code: `class Shared {\n    synchronized void method() {\n        try { Thread.sleep(2000); } catch (InterruptedException e) {}\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Shared shared = new Shared();\n        Thread t1 = new Thread(() -> shared.method());\n        Thread t2 = new Thread(() -> shared.method());\n        t1.start();\n        Thread.sleep(100); // t1 acquires lock and sleeps\n        t2.start();\n        Thread.sleep(100); // t2 blocked\n        System.out.println("t1 state: " + t1.getState()); // TIMED_WAITING\n        System.out.println("t2 state: " + t2.getState()); // BLOCKED\n        t1.join();\n        t2.join();\n    }\n}`,
                                        explanations: [
                                            "t1 enters synchronized method, acquires lock, then sleeps (TIMED_WAITING).",
                                            "t2 tries to enter synchronized method but cannot acquire lock, so state is BLOCKED.",
                                            "Output shows the difference between waiting and blocked."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `t1 state: TIMED_WAITING\nt2 state: BLOCKED`,
                                    explanations: [
                                        "t1 is sleeping while holding lock, hence TIMED_WAITING.",
                                        "t2 is waiting to acquire lock, hence BLOCKED."
                                    ]
                                },
                                explanations: [
                                    "This example clarifies the distinction between BLOCKED and WAITING/TIMED_WAITING."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Monitoring thread states to detect deadlocks in a running application.",
                            "Using state information to determine if a thread pool is overloaded (many BLOCKED threads).",
                            "Debugging why a thread is not making progress (WAITING or BLOCKED).",
                            "Implementing custom thread management logic based on state."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Assuming getState() reflects instant state and using it for synchronization.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: busy-waiting on thread state.",
                                        code: `while (thread.getState() != Thread.State.TERMINATED) {\n    // wait\n}`,
                                        explanations: [
                                            "This is unreliable and wastes CPU.",
                                            "The state may change between check and use.",
                                            "Better to use join() or other synchronization mechanisms."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use join() to wait for termination.",
                                        code: `thread.join();`,
                                        explanations: [
                                            "join() blocks until the thread terminates."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Thread state should be used for diagnostics, not for synchronization."
                                ]
                            },
                            {
                                description: "Trying to start a terminated thread again.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: restarting a dead thread.",
                                        code: `Thread t = new Thread(() -> System.out.println("Done"));\nt.start();\nt.join();\nt.start(); // IllegalThreadStateException`,
                                        explanations: [
                                            "Once a thread is TERMINATED, it cannot be started again.",
                                            "The second start() throws exception."
                                        ]
                                    },
                                    {
                                        description: "Corrected: create a new thread for each execution.",
                                        code: `Thread t1 = new Thread(() -> System.out.println("Done"));\nt1.start();\nt1.join();\nThread t2 = new Thread(() -> System.out.println("Done"));\nt2.start();`,
                                        explanations: [
                                            "New thread instance is used."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Threads are single-use; create new instances."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Thread.State Enum - https://docs.oracle.com/javase/8/docs/api/java/lang/Thread.State.html",
                            "Java Tutorials: Thread Life Cycle - https://docs.oracle.com/javase/tutorial/essential/concurrency/lifecycle.html"
                        ]
                    }
                ]
            },
            {
                title: "Thread Methods: join, sleep, yield, interrupt",
                definitions: [
                    "Thread provides several methods that control the execution and coordination of threads: join(), sleep(), yield(), and interrupt().",
                    "join() waits for a thread to die. sleep() causes the current thread to pause for a specified time. yield() hints to the scheduler that the current thread is willing to yield its current use of a processor. interrupt() sets the interrupt status of a thread, which can be used to signal a thread to stop.",
                    "These methods are like tools to coordinate threads: join means 'wait for me', sleep means 'pause for a while', yield means 'let others go first', and interrupt means 'please stop what you are doing'."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using join().",
                                    code: `Thread t = new Thread(() -> {\n    // task\n});\nt.start();\nt.join(); // waits for t to finish`,
                                    explanations: [
                                        "join() blocks the calling thread until t terminates.",
                                        "Can also specify a timeout: join(long millis).",
                                        "Throws InterruptedException if the waiting thread is interrupted."
                                    ]
                                },
                                {
                                    description: "Using sleep().",
                                    code: `Thread.sleep(1000); // sleep for 1 second`,
                                    explanations: [
                                        "sleep() is a static method that pauses the current thread.",
                                        "It does not release any locks the thread holds.",
                                        "Throws InterruptedException if another thread interrupts the sleeping thread."
                                    ]
                                },
                                {
                                    description: "Using yield().",
                                    code: `Thread.yield(); // hint to scheduler`,
                                    explanations: [
                                        "yield() is a static method that suggests the current thread give up CPU.",
                                        "The scheduler may ignore the hint.",
                                        "Useful for debugging but rarely needed in production."
                                    ]
                                },
                                {
                                    description: "Using interrupt() and checking isInterrupted().",
                                    code: `Thread t = new Thread(() -> {\n    while (!Thread.currentThread().isInterrupted()) {\n        // do work\n    }\n});\nt.start();\n// later\nt.interrupt(); // set interrupt flag`,
                                    explanations: [
                                        "interrupt() sets the interrupt status flag.",
                                        "isInterrupted() checks the flag without clearing it.",
                                        "Blocking methods like sleep, join, wait throw InterruptedException and clear the flag."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using join to ensure a thread completes before main continues.",
                                codeExamples: [
                                    {
                                        description: "Main thread waits for worker to finish computation.",
                                        code: `public class Main {\n    static int result;\n    public static void main(String[] args) throws InterruptedException {\n        Thread t = new Thread(() -> {\n            result = 42;\n            System.out.println("Worker set result");\n        });\n        t.start();\n        // Without join, main might see result=0\n        t.join();\n        System.out.println("Main sees result: " + result);\n    }\n}`,
                                        explanations: [
                                            "The worker thread sets result to 42.",
                                            "Main thread calls t.join() to wait for completion.",
                                            "After join, main is guaranteed to see the updated result."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Worker set result\nMain sees result: 42`,
                                    explanations: [
                                        "The order is deterministic because main waits for worker."
                                    ]
                                },
                                explanations: [
                                    "join() is essential for coordination and visibility."
                                ]
                            },
                            {
                                description: "Using interrupt to stop a thread gracefully.",
                                codeExamples: [
                                    {
                                        description: "A thread that checks interrupt flag and exits.",
                                        code: `class InterruptibleTask implements Runnable {\n    @Override\n    public void run() {\n        while (!Thread.currentThread().isInterrupted()) {\n            System.out.println("Working...");\n            try {\n                Thread.sleep(500);\n            } catch (InterruptedException e) {\n                System.out.println("Interrupted during sleep, exiting");\n                Thread.currentThread().interrupt(); // re-set flag\n                break;\n            }\n        }\n        System.out.println("Task stopped");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread t = new Thread(new InterruptibleTask());\n        t.start();\n        Thread.sleep(2000);\n        t.interrupt(); // request stop\n        t.join();\n    }\n}`,
                                        explanations: [
                                            "The thread loops while not interrupted.",
                                            "It sleeps for 500ms, so interrupt may happen during sleep, causing InterruptedException.",
                                            "In catch, we print message, re-interrupt to preserve status, and break out of loop.",
                                            "Main thread interrupts after 2 seconds and waits for thread to finish."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Working...\nWorking...\nWorking...\nInterrupted during sleep, exiting\nTask stopped`,
                                    explanations: [
                                        "The thread prints 'Working...' several times, then gets interrupted, prints exit messages."
                                    ]
                                },
                                explanations: [
                                    "This pattern is the recommended way to stop threads cooperatively."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Using join to wait for all threads to finish before aggregating results.",
                            "Using sleep for polling or throttling in background threads.",
                            "Using interrupt to cancel long-running operations when a user cancels a task.",
                            "Using yield in tests or debugging to reproduce race conditions."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Swallowing InterruptedException and continuing, ignoring the interrupt request.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: catch InterruptedException and continue without re-interrupting or exiting.",
                                        code: `try {\n    Thread.sleep(1000);\n} catch (InterruptedException e) {\n    // do nothing\n}\n// continue normally, ignoring interruption`,
                                        explanations: [
                                            "If a thread is interrupted while sleeping, the interrupt flag is cleared.",
                                            "Ignoring it means the thread will not respond to cancellation requests.",
                                            "This can lead to unresponsive threads."
                                        ]
                                    },
                                    {
                                        description: "Corrected: handle interruption by re-interrupting or exiting.",
                                        code: `try {\n    Thread.sleep(1000);\n} catch (InterruptedException e) {\n    Thread.currentThread().interrupt(); // restore flag\n    return; // or throw new RuntimeException(e)\n}`,
                                        explanations: [
                                            "Re-setting the interrupt flag allows the calling code to detect the interruption.",
                                            "Exiting or throwing ensures the thread stops its work."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always handle InterruptedException appropriately."
                                ]
                            },
                            {
                                description: "Using sleep to synchronize threads, which is unreliable.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: using sleep as a replacement for proper synchronization.",
                                        code: `Thread t1 = new Thread(() -> { try { Thread.sleep(1000); } catch (InterruptedException e) {} data = 10; });\nThread t2 = new Thread(() -> { try { Thread.sleep(1000); } catch (InterruptedException e) {} System.out.println(data); });\nt1.start(); t2.start();`,
                                        explanations: [
                                            "Sleep timing is not a guarantee; t2 may execute before t1 or after, but there is no happens-before relationship.",
                                            "Even if t1 runs first, there is no memory visibility guarantee without synchronization.",
                                            "Use join, volatile, or synchronized instead."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use join to ensure ordering and visibility.",
                                        code: `Thread t1 = new Thread(() -> { data = 10; });\nt1.start();\nt1.join();\nSystem.out.println(data); // now safe`,
                                        explanations: [
                                            "join() provides both ordering and visibility."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Never rely on sleep for synchronization; use proper mechanisms."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Thread API - https://docs.oracle.com/javase/8/docs/api/java/lang/Thread.html",
                            "Java Tutorials: Interrupts - https://docs.oracle.com/javase/tutorial/essential/concurrency/interrupt.html"
                        ]
                    }
                ]
            },
            {
                title: "Daemon Threads",
                definitions: [
                    "A daemon thread is a low-priority thread that runs in the background to perform tasks such as garbage collection or other housekeeping. The JVM exits when only daemon threads remain.",
                    "In Java, a thread can be marked as daemon by calling setDaemon(true) before the thread is started. Daemon threads are automatically terminated when all non-daemon threads have finished.",
                    "Daemon threads are like background workers: they don't keep the program alive; when the main work is done, they are stopped automatically."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a daemon thread.",
                                    code: `Thread daemon = new Thread(() -> {\n    while (true) {\n        // background task\n    }\n});\ndaemon.setDaemon(true);\ndaemon.start();`,
                                    explanations: [
                                        "setDaemon(true) must be called before start().",
                                        "The thread will be a daemon and will not prevent JVM exit.",
                                        "When all non-daemon threads finish, JVM exits and daemon threads are terminated abruptly."
                                    ]
                                },
                                {
                                    description: "Checking if a thread is daemon.",
                                    code: `boolean isDaemon = thread.isDaemon();`,
                                    explanations: [
                                        "isDaemon() returns true if the thread is a daemon thread."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Daemon thread running in background while main thread does work.",
                                codeExamples: [
                                    {
                                        description: "Main thread sleeps for 2 seconds, daemon thread prints periodically.",
                                        code: `public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread daemon = new Thread(() -> {\n            while (true) {\n                System.out.println("Daemon working...");\n                try { Thread.sleep(500); } catch (InterruptedException e) {}\n            }\n        });\n        daemon.setDaemon(true);\n        daemon.start();\n        \n        System.out.println("Main thread sleeping");\n        Thread.sleep(2000);\n        System.out.println("Main thread finishing");\n        // When main ends, daemon thread will be terminated automatically\n    }\n}`,
                                        explanations: [
                                            "The daemon thread runs an infinite loop printing a message every 500ms.",
                                            "The main thread sleeps for 2 seconds, then finishes.",
                                            "Since only daemon threads remain, JVM exits and the daemon thread is terminated.",
                                            "No explicit termination needed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Main thread sleeping\nDaemon working...\nDaemon working...\nDaemon working...\nDaemon working...\nMain thread finishing`,
                                    explanations: [
                                        "The daemon prints approximately 4 times during the 2-second sleep.",
                                        "After main thread finishes, program exits; daemon may or may not print one more time depending on timing."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates that daemon threads do not keep the JVM alive."
                                ]
                            },
                            {
                                description: "Trying to set daemon after thread started.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: setDaemon after start.",
                                        code: `Thread t = new Thread(() -> System.out.println("Hello"));\nt.start();\nt.setDaemon(true); // IllegalThreadStateException`,
                                        explanations: [
                                            "setDaemon() must be called before the thread is started.",
                                            "After start, the thread's daemon status is fixed."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Exception in thread "main" java.lang.IllegalThreadStateException`,
                                    explanations: [
                                        "The exception is thrown because the thread is already started."
                                    ]
                                },
                                explanations: [
                                    "Always set daemon status before starting the thread."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Garbage collection threads in the JVM.",
                            "A monitoring thread that periodically checks system health.",
                            "Background task that saves logs or cleans temporary files.",
                            "A thread that handles incoming network connections in a server, but should not prevent shutdown."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Setting daemon after thread started.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: setDaemon after start.",
                                        code: `Thread t = new Thread(() -> System.out.println("Hi"));\nt.start();\nt.setDaemon(true); // exception`,
                                        explanations: [
                                            "IllegalThreadStateException."
                                        ]
                                    },
                                    {
                                        description: "Corrected: set before start.",
                                        code: `Thread t = new Thread(() -> System.out.println("Hi"));\nt.setDaemon(true);\nt.start();`,
                                        explanations: [
                                            "Now it works."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Remember to set daemon status before starting."
                                ]
                            },
                            {
                                description: "Relying on daemon threads for critical data that must be flushed.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: daemon thread writes important data without cleanup.",
                                        code: `Thread daemon = new Thread(() -> {\n    // writing to a file\n    // may be terminated abruptly, losing data\n});\ndaemon.setDaemon(true);\ndaemon.start();`,
                                        explanations: [
                                            "When JVM exits, the daemon thread is stopped without chance to flush buffers.",
                                            "This can lead to data corruption or incomplete writes.",
                                            "Use non-daemon threads or ensure proper shutdown hooks."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use non-daemon thread for critical work or add shutdown hook.",
                                        code: `Thread worker = new Thread(() -> { /* critical work */ });\nworker.start(); // non-daemon, JVM waits`,
                                        explanations: [
                                            "Non-daemon thread ensures the JVM waits for completion, allowing proper cleanup."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Daemon threads are for non-critical background tasks only."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Thread.setDaemon - https://docs.oracle.com/javase/8/docs/api/java/lang/Thread.html#setDaemon-boolean-",
                            "Java Tutorials: Daemon Threads - https://docs.oracle.com/javase/tutorial/essential/concurrency/threads.html"
                        ]
                    }
                ]
            },
            {
                title: "Thread Groups",
                definitions: [
                    "A ThreadGroup is a class that groups threads for management and security purposes, allowing operations to be performed on a set of threads collectively.",
                    "ThreadGroup is part of the java.lang package and provides methods to organize threads hierarchically. It is largely legacy and has limited usefulness in modern Java, but it can be used to interrupt all threads in a group or set maximum priority.",
                    "ThreadGroup is like a folder that can contain threads. You can group related threads and then do things like interrupt all of them at once."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Creating a thread group and adding threads.",
                                    code: `ThreadGroup group = new ThreadGroup("MyGroup");\nThread t1 = new Thread(group, () -> System.out.println("Thread 1"));\nThread t2 = new Thread(group, () -> System.out.println("Thread 2"));\nt1.start();\nt2.start();`,
                                    explanations: [
                                        "A ThreadGroup is created with a name.",
                                        "Threads can be assigned to a group via constructor.",
                                        "The group can be used to manage those threads."
                                    ]
                                },
                                {
                                    description: "Interrupting all threads in a group.",
                                    code: `group.interrupt(); // interrupts all threads in the group`,
                                    explanations: [
                                        "interrupt() calls interrupt() on each thread in the group recursively.",
                                        "This can be used to cancel a set of related tasks."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Using ThreadGroup to interrupt all threads.",
                                codeExamples: [
                                    {
                                        description: "Create a group of worker threads and interrupt them after a delay.",
                                        code: `public class Main {\n    public static void main(String[] args) throws InterruptedException {\n        ThreadGroup group = new ThreadGroup("Workers");\n        for (int i = 0; i < 3; i++) {\n            new Thread(group, () -> {\n                while (!Thread.currentThread().isInterrupted()) {\n                    try { Thread.sleep(1000); } catch (InterruptedException e) {\n                        Thread.currentThread().interrupt();\n                        break;\n                    }\n                }\n                System.out.println(Thread.currentThread().getName() + " stopped");\n            }, "Worker-" + i).start();\n        }\n        Thread.sleep(2000);\n        System.out.println("Interrupting group");\n        group.interrupt();\n    }\n}`,
                                        explanations: [
                                            "Three threads are created in the 'Workers' group.",
                                            "They loop until interrupted.",
                                            "After 2 seconds, main calls group.interrupt(), which interrupts all threads.",
                                            "Each thread catches InterruptedException, re-interrupts, and breaks."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Interrupting group\nWorker-0 stopped\nWorker-1 stopped\nWorker-2 stopped`,
                                    explanations: [
                                        "The main thread interrupts all workers; they stop and print stopped messages."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates one of the few useful uses of ThreadGroup."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Canceling a group of related tasks in a legacy application.",
                            "Applying security policies to a set of threads (with SecurityManager).",
                            "Organizing threads for debugging or monitoring in old code.",
                            "Rarely used in new applications; ExecutorService is preferred."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using deprecated methods like stop() on ThreadGroup.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: calling group.stop() (deprecated).",
                                        code: `group.stop(); // deprecated and unsafe`,
                                        explanations: [
                                            "Thread.stop() and ThreadGroup.stop() are deprecated because they can leave objects in inconsistent state.",
                                            "Use interrupt() for cooperative cancellation."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use interrupt() or ExecutorService.shutdownNow().",
                                        code: `group.interrupt(); // safe cooperative cancellation`,
                                        explanations: [
                                            "interrupt() is the recommended approach."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Avoid deprecated thread control methods."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle ThreadGroup API - https://docs.oracle.com/javase/8/docs/api/java/lang/ThreadGroup.html",
                            "Java Concurrency in Practice - https://www.oreilly.com/library/view/java-concurrency-in/9780132702256/"
                        ]
                    }
                ]
            },
            {
                title: "Callable and Future (Advanced Thread Creation)",
                definitions: [
                    "Callable is a functional interface similar to Runnable but it can return a result and throw checked exceptions. Future represents the result of an asynchronous computation and provides methods to check completion, retrieve result, and cancel the task.",
                    "Callable<V> has a method V call() throws Exception. Future<V> has methods like get(), get(timeout), cancel(), isDone(), isCancelled(). These are part of java.util.concurrent and are often used with ExecutorService.",
                    "If you need a thread to return a result, you can use Callable instead of Runnable. The result is wrapped in a Future object, which you can later use to get the result."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Using Callable with ExecutorService.",
                                    code: `ExecutorService executor = Executors.newSingleThreadExecutor();\nFuture<Integer> future = executor.submit(() -> {\n    Thread.sleep(1000);\n    return 42;\n});\n// later:\nInteger result = future.get(); // blocks if not done\nexecutor.shutdown();`,
                                    explanations: [
                                        "submit() accepts a Callable (lambda) and returns a Future.",
                                        "future.get() blocks until result is available.",
                                        "Callable can throw checked exceptions; they are wrapped in ExecutionException by get()."
                                    ]
                                },
                                {
                                    description: "Canceling a task.",
                                    code: `Future<?> future = executor.submit(() -> {\n    while (!Thread.currentThread().isInterrupted()) {\n        // long work\n    }\n});\nfuture.cancel(true); // interrupt if running`,
                                    explanations: [
                                        "cancel(true) attempts to cancel the task and interrupt the running thread.",
                                        "After cancellation, future.get() throws CancellationException."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Computing sum of numbers in background and retrieving result.",
                                codeExamples: [
                                    {
                                        description: "Using Callable to compute a value and get it.",
                                        code: `import java.util.concurrent.*;\n\npublic class Main {\n    public static void main(String[] args) throws Exception {\n        ExecutorService executor = Executors.newSingleThreadExecutor();\n        Future<Integer> future = executor.submit(() -> {\n            int sum = 0;\n            for (int i = 1; i <= 100; i++) sum += i;\n            return sum;\n        });\n        System.out.println("Task submitted, doing other work...");\n        // simulate other work\n        Thread.sleep(100);\n        Integer result = future.get();\n        System.out.println("Sum: " + result);\n        executor.shutdown();\n    }\n}`,
                                        explanations: [
                                            "The Callable computes sum 1..100 and returns it.",
                                            "Main thread does other work (sleep), then calls get() to retrieve result.",
                                            "Result is printed as 5050."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Task submitted, doing other work...\nSum: 5050`,
                                    explanations: [
                                        "The task runs asynchronously; main thread continues then gets result."
                                    ]
                                },
                                explanations: [
                                    "This demonstrates returning a result from a thread using Callable."
                                ]
                            },
                            {
                                description: "Handling exceptions from Callable.",
                                codeExamples: [
                                    {
                                        description: "Callable throws exception; Future.get() wraps in ExecutionException.",
                                        code: `ExecutorService executor = Executors.newSingleThreadExecutor();\nFuture<Integer> future = executor.submit(() -> {\n    throw new RuntimeException("Something went wrong");\n});\ntry {\n    future.get();\n} catch (ExecutionException e) {\n    System.out.println("Caught exception: " + e.getCause().getMessage());\n} finally {\n    executor.shutdown();\n}`,
                                        explanations: [
                                            "The Callable throws a RuntimeException.",
                                            "future.get() throws ExecutionException, which contains the original exception as cause.",
                                            "We catch ExecutionException and print the cause's message."
                                        ]
                                    }
                                ],
                                outputExample: {
                                    outputCode: `Caught exception: Something went wrong`,
                                    explanations: [
                                        "The exception is propagated through Future.get() and handled."
                                    ]
                                },
                                explanations: [
                                    "Callable allows checked exceptions, unlike Runnable."
                                ]
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "Performing database queries in background and retrieving results.",
                            "Running CPU-intensive computations asynchronously.",
                            "Making parallel API calls and aggregating results.",
                            "Implementing task cancellation for long-running operations."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Calling get() without timeout on a task that may never complete, causing indefinite blocking.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: get() without timeout.",
                                        code: `Future<?> future = executor.submit(() -> {\n    while (true) { /* infinite loop */ }\n});\nfuture.get(); // blocks forever`,
                                        explanations: [
                                            "If the task never finishes, get() blocks indefinitely.",
                                            "Use get(timeout) or ensure task completes."
                                        ]
                                    },
                                    {
                                        description: "Corrected: use timeout.",
                                        code: `try {\n    future.get(5, TimeUnit.SECONDS);\n} catch (TimeoutException e) {\n    System.out.println("Task timed out");\n    future.cancel(true);\n}`,
                                        explanations: [
                                            "Timeout prevents indefinite blocking."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Always consider timeouts for potentially blocking get()."
                                ]
                            },
                            {
                                description: "Ignoring CancellationException after cancel.",
                                codeExamples: [
                                    {
                                        description: "Incorrect: not handling CancellationException.",
                                        code: `future.cancel(true);\ntry {\n    future.get(); // throws CancellationException\n} catch (Exception e) {\n    // ignore\n}`,
                                        explanations: [
                                            "After cancellation, get() throws CancellationException.",
                                            "Ignoring may leave resources in inconsistent state."
                                        ]
                                    },
                                    {
                                        description: "Corrected: check isCancelled() before get or catch specific exception.",
                                        code: `if (!future.isCancelled()) {\n    try {\n        future.get();\n    } catch (CancellationException e) {\n        // handle\n    } catch (ExecutionException e) {\n        // handle\n    }\n}`,
                                        explanations: [
                                            "Properly handle cancellation and execution exceptions."
                                        ]
                                    }
                                ],
                                explanations: [
                                    "Handle all possible exceptions from Future."
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "Oracle Callable API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/Callable.html",
                            "Oracle Future API - https://docs.oracle.com/javase/8/docs/api/java/util/concurrent/Future.html"
                        ]
                    }
                ]
            }
        ]
    }
]/*[
    {
        title: "Thread Creation and Lifecycle",
        definitions: [
            "Core Definition: Creating threads in Java involves defining a task (Runnable or Callable) and executing it via a Thread object or Executor.",
            "Technical Definition: Threads can be created by extending Thread class, implementing Runnable, or implementing Callable with Future. The Thread class manages thread state (NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED). The start() method begins execution.",
            "Beginner-Friendly Explanation: To make a thread, you give it a job (Runnable), then call start(), and the JVM runs that job in a separate path of execution."
        ],
        lists: [
            {
                title: "Creating Threads using Thread Class",
                definitions: [
                    "Core Definition: Extend the Thread class and override the run() method to define the task.",
                    "Technical Definition: The Thread class implements Runnable and provides a run() method. Subclasses override run() and call start() to initiate a new thread. This approach is less preferred due to Java's single inheritance limitation.",
                    "Beginner-Friendly Explanation: You make a new class that is a kind of Thread, put your code in its run() method, then call start() to run it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Extending Thread class",
                            code: `class MyThread extends Thread {
    @Override
    public void run() {
        System.out.println("Thread running: " + Thread.currentThread().getName());
    }
}

public class Main {
    public static void main(String[] args) {
        MyThread t1 = new MyThread();
        t1.start(); // starts new thread
    }
}`,
                            explanations: [
                                "MyThread extends Thread and overrides run().",
                                "start() causes the JVM to create a new thread and invoke run() in that thread.",
                                "The output may appear before or after main thread continues, as scheduling is non-deterministic."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating and starting a thread",
                        codeExamples: [
                            {
                                description: "Thread subclass execution",
                                code: `class Worker extends Thread {
    private String name;\n
    Worker(String name) { 
        this.name = name; 
    }\n
    @Override
    public void run() {
        for (int i = 1; i <= 3; i++) {
            System.out.println(name + ": " + i);
            try { Thread.sleep(100); } catch (InterruptedException e) {}
        }
    }
}

public class ThreadExample {
    public static void main(String[] args) {
        Worker w1 = new Worker("A");
        Worker w2 = new Worker("B");
        w1.start();
        w2.start();
    }
}`,
                                explanations: [
                                    "Two threads run concurrently, each printing numbers 1-3 with a small sleep.",
                                    "Output order is unpredictable because scheduling is managed by the OS.",
                                    "sleep() may throw InterruptedException, which is caught and ignored."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `A: 1\nB: 1\nA: 2\nB: 2\nA: 3\nB: 3`,
                            explanations: [
                                "The exact interleaving varies; this is one possible output.",
                                "Each thread prints its name and current iteration."
                            ]
                        },
                        explanations: ["This demonstrates basic concurrent execution. The sleep ensures some overlap but not strict ordering."]
                    }
                ],
                commonCases: [
                    "Quick prototypes or educational examples.",
                    "When the task is inherently a thread (though still better to use Runnable)."
                ]
            },
            {
                title: "Implementing Runnable Interface",
                definitions: [
                    "Core Definition: Implement the Runnable interface and pass an instance to a Thread constructor.",
                    "Technical Definition: Runnable is a functional interface with a single run() method. This approach separates the task from the thread, allowing the class to extend another class. It also promotes reusability and is compatible with Executor framework.",
                    "Beginner-Friendly Explanation: Instead of making a thread, you make a job (Runnable) and hand it to a Thread object to run."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Implementing Runnable",
                            code: `class Task implements Runnable {
    @Override
    public void run() {
        System.out.println("Running in " + Thread.currentThread().getName());
    }
}

public class Main {
    public static void main(String[] args) {
        Runnable task = new Task();
        Thread t1 = new Thread(task, "Thread-1");
        Thread t2 = new Thread(task, "Thread-2");
        t1.start();
        t2.start();
    }
}`,
                            explanations: [
                                "Task implements Runnable with run().",
                                "A single Task instance is shared by two threads.",
                                "Each Thread gets a name for identification.",
                                "Both threads execute run() concurrently, but may interleave."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using Runnable with lambda",
                        codeExamples: [
                            {
                                description: "Lambda expression for Runnable",
                                code: `public class RunnableLambda {
    public static void main(String[] args) {
        Runnable task = () -> {
            for (int i = 0; i < 3; i++) {
                System.out.println(Thread.currentThread().getName() + " - " + i);
                try { Thread.sleep(50); } catch (InterruptedException e) {}
            }
        };
        Thread t1 = new Thread(task, "T1");
        Thread t2 = new Thread(task, "T2");
        t1.start();
        t2.start();
    }
}`,
                                explanations: [
                                    "Lambda expression implements Runnable's run().",
                                    "Two threads run the same lambda, printing their names and numbers.",
                                    "Sleep introduces small delay for interleaving."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `T1 - 0\nT2 - 0\nT1 - 1\nT2 - 1\nT1 - 2\nT2 - 2`,
                            explanations: [
                                "Again, output may vary but shows both threads executing."
                            ]
                        },
                        explanations: [
                            "Lambda simplifies code and is the preferred way for simple tasks."
                        ]
                    }
                ],
                commonCases: [
                    "Defining tasks for ExecutorService.",
                    "Simple background jobs in GUI applications.",
                    "Reusable task definitions that are thread-safe."
                ]
            },
            {
                title: "Thread Lifecycle and States",
                definitions: [
                    "Core Definition: A thread goes through several states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, and TERMINATED.",
                    "Technical Definition: After creation (NEW), start() transitions to RUNNABLE. The thread may be BLOCKED waiting for a monitor lock, WAITING indefinitely for another thread, TIMED_WAITING for a specified time, and TERMINATED after run() completes.",
                    "Beginner-Friendly Explanation: Think of a thread like a person in a queue: NEW (just arrived), RUNNABLE (ready to work), BLOCKED (waiting for a resource), WAITING (waiting indefinitely), TIMED_WAITING (waiting for some time), and TERMINATED (done)."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Checking thread state",
                            code: `Thread t = new Thread(() -> {
    try { Thread.sleep(2000); } catch (InterruptedException e) {}
});
System.out.println(t.getState()); // NEW
t.start();
System.out.println(t.getState()); // RUNNABLE or TIMED_WAITING
Thread.sleep(500);
System.out.println(t.getState()); // TIMED_WAITING
t.join();
System.out.println(t.getState()); // TERMINATED`,
                            explanations: [
                                "Before start, state is NEW.",
                                "After start, it is RUNNABLE, but may quickly enter TIMED_WAITING due to sleep inside.",
                                "After main sleeps 500ms, the other thread is likely TIMED_WAITING.",
                                "After join, the thread has terminated."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Demonstrating thread states with join",
                        codeExamples: [
                            {
                                description: "Main thread waits for another",
                                code: `public class ThreadStates {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() -> {
            try { Thread.sleep(1000); } catch (InterruptedException e) {}
            System.out.println("Worker done");
        });\n
        System.out.println("Before start: " + worker.getState());
        worker.start();\n
        System.out.println("After start: " + worker.getState());
        Thread.sleep(100);\n
        System.out.println("After 100ms: " + worker.getState()); // likely TIMED_WAITING
        worker.join();\n
        System.out.println("After join: " + worker.getState());
    }
}`,
                                explanations: [
                                    "The worker thread sleeps for 1 second.",
                                    "Main thread checks state at different points.",
                                    "After join, the worker has terminated."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Before start: NEW
After start: RUNNABLE
After 100ms: TIMED_WAITING
Worker done
After join: TERMINATED`,
                            explanations: [
                                "Immediately after start, state is RUNNABLE (or possibly TIMED_WAITING if sleep started early).",
                                "After 100ms, the worker is in TIMED_WAITING due to sleep.",
                                "After join, the worker thread is terminated."
                            ]
                        },
                        explanations: [
                            "This illustrates typical lifecycle transitions."
                        ]
                    }
                ],
                commonCases: [
                    "Debugging multithreaded applications by printing thread states.",
                    "Monitoring thread dumps to detect stuck threads."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling run() instead of start()",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Thread t = new Thread(() -> System.out.println("Running"));
t.run(); // executes in main thread, not new thread`,
                                explanations: [
                                    "run() is called directly, so it runs in the current thread.",
                                    "No new thread is created; start() is required for concurrency."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Thread t = new Thread(() -> System.out.println("Running"));
t.start(); // creates new thread`,
                                explanations: [
                                    "start() initiates a new thread and invokes run() in that thread."
                                ]
                            }
                        ],
                        explanations: [
                            "A common beginner mistake: run() is just a method; start() is the magic."
                        ]
                    },
                    {
                        description: "Starting a thread twice",
                        codeExamples: [
                            {
                                description: "Incorrect code",
                                code: `Thread t = new Thread(() -> System.out.println("Hi"));
t.start();
t.start(); // throws IllegalThreadStateException`,
                                explanations: [
                                    "A Thread object cannot be restarted once it has been started and terminated (or even while running).",
                                    "Second start() throws exception."
                                ]
                            },
                            {
                                description: "Corrected code",
                                code: `Thread t1 = new Thread(() -> System.out.println("Hi"));
t1.start();
Thread t2 = new Thread(() -> System.out.println("Hi"));
t2.start();`,
                                explanations: [
                                    "Create separate Thread objects for each execution."
                                ]
                            }
                        ],
                        explanations: [
                            "Thread objects are single-use; create new ones for repeated tasks."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Oracle Java Thread Class - https://docs.oracle.com/javase/8/docs/api/java/lang/Thread.html",
                    "Oracle Java Runnable Interface - https://docs.oracle.com/javase/8/docs/api/java/lang/Runnable.html",
                    "Java Tutorials: Defining and Starting a Thread - https://docs.oracle.com/javase/tutorial/essential/concurrency/runthread.html"
                ]
            }
        ]
    },
]*/