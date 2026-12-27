import { type Components } from "../../../../components/Documentation"

export const JavaModifiers: Components[] = [
    {
        title: 'What is Modifiers in Java?',
        nestedDefinition: {
            name: `Modifiers are keywords that change the behavior of classes, methods, and variables. There are two categories:`,
            list: [{name: 'Access Modifiers'}, {name: 'Non Access Modifiers'}]
        },
        lists: [
                {
                    title: 'Access Modifiers',
                    definition: `It defines the visibility (scope) of classes, attributes, methods, and constructors.`,
                    table: {
                        equalWidth: true,
                        th: ['Modifier', 'Description', 'Used on'],
                        td: [
                            ['public', 'Accessible everywhere', 'class, method, variable'],
                            ['protected', 'Accessible in package and subclasses.', 'method, variable'],
                            ['private', 'Accessible only in class', 'method, variable'],
                            ['default', 'Accessible in package only', 'class, method, variable']
                        ]
                    }
                }, {
                    title: 'Non-Access Modifiers',
                    definition: `It defines the additional features like static, final, .`,
                    table: {
                        equalWidth: true,
                        th: ['Modifier', 'Description', 'Used on'],
                        td: [
                            ['static', 'Belongs to class, not object', 'variable, method'],
                            ['final', 'Constant / no override / no inheritance', 'variable, method, class'],
                            ['abstract', 'No object / must override', 'class, method'],
                            ['synchronized', 'One thread at a time', 'method, block'],
                            ['transient', 'Skip in serialization', 'variable'],
                            ['volatile', 'Always read from memory', 'variable'],
                            ['native', 'Implemented in other languages', 'method'],
                        ]
                    }
                }
            ]
    }
]

export const JavaAccessModifiers: Components[] = [
    {
        title: 'What is Access Modifiers in Java?',
        definition: `Access modifiers in Java define the visibility (scope) of classes, attributes, methods, and constructors.`,
        lists: [
                {
                    title: 'public',
                    definition: `The class is accessible everywhere.`,
                    examples: [
                        {
                            description: 'Use in Variable and Method',
                            codeExample: {
                                description: 'Info.java',
                                code: `class Info {
  public String fname = "John";
  public String lname = "Doe";
  public String email = "john@doe.com";
  public int age = 24;

  public void display() {
    System.out.println("Name: " + fname + " " + lname);
    System.out.println("Email: " + email);
    System.out.println("Age: " + age);
  }
}`
                            }
                        }, {
                            description: 'Use in Class',
                            codeExample: {
                                description: 'Main.java',
                                code: `public class Main {
  public static void main(String[] args) {
    Info myObj = new Info(); 
    
    myObj.display();
  }
}`
                            }, 
                            outputExample: {outputCode: `Name: John Doe\nEmail: john@doe.com\nAge: 24`}, 
                            explanation: `public class/variable/method → accessible from any package or class.`
                        },
                    ],
                }, {
                    title: 'protected',
                    definition: 'Accessible within same package + by subclasses (even if in another package).',
                    example: {
                        codeExamples: [
                            {
                                description: 'Person.java',
                                code: `class Person {
  protected String fname = "John";
  protected String lname = "Doe";
  protected String email = "john@doe.com";
  protected int age = 24;
}`
                            }, {
                                description: 'Student.java',
                                code: `class Student extends Person {
  private int graduationYear = 2018;\n
  public static void main(String[] args) {
    Student myObj = new Student();
    System.out.println("Name: " + myObj.fname + " " + myObj.lname);
    System.out.println("Email: " + myObj.email);
    System.out.println("Age: " + myObj.age);
    System.out.println("Graduation Year: " + myObj.graduationYear);
  }
}`
                            }
                        ], outputExample: {outputCode: `Name: John Doe\nEmail: john@doe.com\nAge: 24\nGraduation Year: 2018`},
                        explanation: `protected is a middle ground between private and public.`
                    }
                }, {
                    title: 'private',
                    definition: 'Accessible only within the same class. Useful for Encapsulation.',
                    example: {
                        codeExample: {
                            description: 'Main.java',
                            code: `public class Main {
  private String fname = "John";
  private String lname = "Doe";
  
  public static void main(String[] args) {
    Main myObj = new Main();
    System.out.println("Name: " + myObj.fname + " " + myObj.lname);
  }
}`
                        }, outputExample: {outputCode: `Name: John Doe`},
                        explanations: [`Hides data from outside access (encapsulation).`, `Must use getters/setters for access.`]
                    }
                }, {
                    title: 'default',
                    definition: 'If no modifier is specified, the member is accessible only within the same package.',
                    example: {
                        codeExample: {
                            description: 'Main.java',
                            code: `public class Main {
  String fname = "John";
  String lname = "Doe";
  
  public static void main(String[] args) {
    Main myObj = new Main();
    System.out.println("Name: " + myObj.fname + " " + myObj.lname);
  }
}`
                        },
                        explanations: [
                            `No keyword → package-private.`,
                            `Not accessible outside the package.`
                        ]
                    },
                }
            ]
    }, {
                title: 'Access Modifiers Comparison',
                definition: 'Control visibility of fields/methods.',
                table: {
                    equalWidth: true,
                    th: ['Modifier', 'Same Class', 'Same Package', 'Subclass', 'Everywhere'],
                    td: [
                        ['public', '✔', '✔', '✔', '✔'],
                        ['protected', '✔', '✔', '✔', '✘'],
                        ['(default)', '✔', '✔', '✘', '✘'],
                        ['private', '✔', '✘', '✘', '✘'],
                    ]
                }
            }
]

export const JavaNonAccessModifiers: Components[] = [
    {
        title: 'What is Non Access Modifiers in Java?',
        definition: `Non-Access modifiers in Java define the additional features like static, final, abstract.`,
        lists: [
                {
                    title: 'static',
                    definition: 'Belongs to the class, not objects.',
                    examples: [
                        {
                            codeExample: {
                                code: `public class MathUtility {
    static final double PI = 3.14159;

    public static void main(String[] args) {
        System.out.println("Value of PI: " + MathUtility.PI);
    }
}`,                             explanations: [
                                    `PI - A static variable (class variable)`, 
                                    `Accessing the static variable directly via the class name`,
                                ]
                            }, 
                        }, {
                            codeExample: {
                                code: `public class MathUtility {
    static int multiply(int a, int b) {
        return a * b;
    }

    public static void main(String[] args) {
        int product = MathUtility.multiply(5, 10);
        System.out.println("Product: " + product);
    }
}`,                             explanations: [
                                    `multiply() - A static method (class method)`,
                                    `Calling the static method directly via the class name`,
                                ]
                            }, explanation: `An instance of the class is not required to access these members`
                        }
                    ]
                }, {
                    title: 'final',
                    definition: 'Used to declare constants, prevent method overriding or inheritance.',
                    examples: [
                        {
                            description: 'Final Variables (Attributes)',
                            codeExample: {
                                code: `public class Main {
  final int x = 10;
  final double PI = 3.14159;

  public static void main(String[] args) {
    Main myObj = new Main();
    // Attempting to change a final variable causes an error
    // myObj.x = 50; // will generate a compilation error
    System.out.println(myObj.x); 
  }
}`
                            }, explanation: `final variable → constant.`
                        }, {
                            description: 'Final Methods',
                            codeExamples: [
                                {
                                    code: `class Vehicle {
  final void startEngine() {
    System.out.println("Engine started.");
  }
}`
                                }, {
                                    bg: '#fdd',
                                    description: `Attempting to override the final method causes an error`,
                                    code: `class Car extends Vehicle {
  void startEngine() { 
    System.out.println("Car engine started."); 
  }
}`, explanation: `It will generate a compilation error`
                                }
                            ], explanation: `final method → cannot be overridden.`
                        }, {
                            description: 'Final Classes',
                            codeExamples: [
                                {
                                    code: `final class SingletonClass {\n  // class body\n}`
                                }, {
                                    bg: '#fdd',
                                    description: 'Attempting to extend the final class causes an error',
                                    code: `class Sub extends SingletonClass { \n  // class body\n}`,
                                    explanation: `It will generate a compilation error`
                                }
                            ], explanation: `final class → cannot be extended.`
                        },
                    ], 
                }, {
                    title: 'abstract',
                    definition: 'Used with classes and methods.',
                    example: {
                        codeExamples: [
                            {
                                description: 'Animal.java: abstract class (cannot be instantiated with \'new\')',
                                code: `public abstract class Animal {
    public String name = "Max";
    
    public void sleep() {
        System.out.println("Sleeping...");
    }
    
    public abstract void makeSound();
}`,                             explanations: [
                                    `name - Regular variable`, 
                                    `sleep() - Regular (non-abstract) method`,
                                    `makeSound() - Abstract method (no body, must be implemented by subclass)`
                                ]
                            },
                            {
                                description: 'Dog.java: Subclass (inherits from Animal)',
                                code: `class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Woof Woof");
    }
}`, explanation: `The body of the abstract method is provided here`
                            },
                            {
                                description: 'Main.java: Main class to run the example',
                                code: `public class AbstractDemo {
    public static void main(String[] args) {
        // Create an object of the concrete subclass (Dog)
        Dog myDog = new Dog();
        
        System.out.println("Name: " + myDog.name);
        myDog.sleep();      // Call regular method
        myDog.makeSound();  // Call the implemented abstract method
    }
}`
                            }
                        ], explanations: [
                            `abstract class → cannot be instantiated.`,
                            `abstract method → must be implemented by subclass.`
                        ]
                    }
                }, {
                    title: 'synchronized',
                    definition: 'Used in multithreading to allow only one thread at a time to access a method/block.',
                    example: {
                        codeExamples: [
                            {
                                description: 'Counter.java',
                                code: `class Counter {
    private int count = 0;

    // The 'synchronized' modifier ensures only one thread increments at a time
    public synchronized void increment() {
        count++; 
    }

    public int getCount() {
        return count;
    }
}`                          }, {
                                description: 'Main.java',
                                code: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Counter counter = new Counter();

        // Create two threads that both increment the counter 1000 times
        Thread t1 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter.increment();
        });
        Thread t2 = new Thread(() -> {
            for (int i = 0; i < 1000; i++) counter.increment();
        });

        t1.start();
        t2.start();
        t1.join();
        t2.join();

        System.out.println("Final count: " + counter.getCount()); 
        // Output: 2000
    }
}`
}
                        ], explanation: `Ensures thread safety.`
                    }
                }, {
                    title: 'transient',
                    definition: 'Prevents a variable from being serialized.',
                    example: {
                        codeExamples: [
                            {
                                description: `Serializable.java`,
                                code: `import java.io.*;

class User implements Serializable {
    String username;
    transient String password; // Marked as transient, won't be serialized

    public User(String username, String password) {
        this.username = username;
        this.password = password;
    }
}`
                            }, {
                                description: `SerializationExample.java`,
                                code: `public class SerializationExample {
    public static void main(String[] args) {
        User user = new User("JohnDoe", "secretpassword123");

        // Serialization
        try (ObjectOutputStream out = new ObjectOutputStream(new FileOutputStream("user.ser"))) {
            out.writeObject(user);
            System.out.println("User object serialized.");
        } catch (IOException e) {
            e.printStackTrace();
        }

        // Deserialization
        try (ObjectInputStream in = new ObjectInputStream(new FileInputStream("user.ser"))) {
            User deserializedUser = (User) in.readObject();
            System.out.println("User object deserialized:");
            // The password will be null because it was transient
            System.out.println("Username: " + deserializedUser.username);
            System.out.println("Password: " + deserializedUser.password); 
        } catch (IOException | ClassNotFoundException e) {
            e.printStackTrace();
        }
    }
}`
                            }
                        ], explanation: `Useful for sensitive data (like passwords).`
                    }
                }, {
                    title: 'volatile',
                    definition: 'Ensures changes to a variable are always read from main memory, not from a thread’s cache.',
                    example: {
                        codeExample: {
                            code: `public class SharedFlagExample extends Thread {
    // volatile ensures the 'active' flag change is seen by the running thread
    private volatile boolean active = true;

    @Override
    public void run() {
        while (active) {
            // Perform background task
        }
        System.out.println("Thread stopped safely.");
    }

    public void stopThread() {
        active = false; // Change will be immediately visible to the run() loop
    }

    public static void main(String[] args) throws InterruptedException {
        SharedFlagExample thread = new SharedFlagExample();
        thread.start();

        Thread.sleep(1000); // Let it run for a bit
        thread.stopThread(); // Signal the thread to stop
    }
}`
                        }, explanation: `Important for multi-threaded environments.`
                    }
                }, {
                    title: 'native',
                    definition: 'Used to declare methods implemented in native code (C/C++).',
                    example: {
                        codeExample: {
                            code: `public class NativeExample {
    // Declare the native method; it has no body in the Java file
    public native void displayMessage();

    // A static block to load the native library when the class is loaded
    static {
        // The library name would be specific to your implementation (e.g., "nativelib")
        System.loadLibrary("nativelib");
    }

    public static void main(String[] args) {
        NativeExample example = new NativeExample();
        // Call the native method, which is implemented in C/C++
        example.displayMessage();
    }
}`
                        }, explanation: `Works with JNI (Java Native Interface).`
                    }
                }
            ]
    }
]
