import type { Components } from "../../../../components/Documentation";

export const Setup: Components[] = [
    {
        title: 'Swing Environment Setup', definitions: [
            'Before developing Java Swing applications, you must install the Java Development Kit (JDK) and configure your development environment properly.',
            'This section explains how to download, install, and configure Java on modern operating systems.'
        ]
    }, {
        title: 'Prerequisites', definitions: [
            'Java Swing is included in the Java Standard Edition (Java SE) platform, so no additional Swing installation is required.',
            'Simply install a Java Development Kit (JDK), and you will be ready to develop Swing applications.',
            'You can download the latest JDK from Oracle OpenJDK, Eclipse Temurin, Microsoft Build of OpenJDK, or other OpenJDK distributions.'
        ]
    }
]

/*


## Installing Java JDK

### Step 1: Download the JDK

Download and install the latest Long-Term Support (LTS) version of the JDK appropriate for your operating system.

Popular JDK distributions include:

* Oracle JDK
* Eclipse Temurin (Adoptium)
* Microsoft Build of OpenJDK
* Amazon Corretto

### Step 2: Verify Installation

After installation, open a terminal or command prompt and execute:

java -version
javac -version

If Java is installed correctly, the installed JDK version will be displayed.

---

## Configuring Java Environment Variables

### Windows 10 / Windows 11

After installing the JDK:

#### Step 1: Open Environment Variables

1. Open **Start Menu**.
2. Search for **Environment Variables**.
3. Select **Edit the system environment variables**.
4. Click **Environment Variables**.

#### Step 2: Create JAVA_HOME

Under **System Variables**:

* Click **New**
* Variable Name:

```text
JAVA_HOME
```

* Variable Value (example):

```text
C:\Program Files\Java\jdk-25
```

#### Step 3: Update PATH Variable

Edit the **Path** variable and add:

```text
%JAVA_HOME%\bin
```

#### Step 4: Verify Configuration

Open a new Command Prompt and execute:

```cmd
echo %JAVA_HOME%
java -version
javac -version
```

The commands should display the configured JDK path and version information.

---

### Linux (Ubuntu, Debian, Fedora, CentOS, etc.)

#### Temporary Configuration

```bash
export JAVA_HOME=/usr/lib/jvm/jdk-25
export PATH=$JAVA_HOME/bin:$PATH
```

#### Permanent Configuration

Add the following lines to your shell configuration file:

```bash
~/.bashrc
```

or

```bash
~/.zshrc
```

```bash
export JAVA_HOME=/usr/lib/jvm/jdk-25
export PATH=$JAVA_HOME/bin:$PATH
```

Apply changes:

```bash
source ~/.bashrc
```

Verify installation:

```bash
java -version
javac -version
echo $JAVA_HOME
```

---

### macOS

Modern macOS systems automatically detect installed JDKs.

Add the following to your shell profile:

```bash
export JAVA_HOME=$(/usr/libexec/java_home)
export PATH=$JAVA_HOME/bin:$PATH
```

Verify installation:

```bash
java -version
javac -version
```

---

## Recommended Java IDEs (2026)

While a simple text editor can be used for Java development, modern IDEs provide advanced features such as code completion, debugging, project management, and GUI design support.

### IntelliJ IDEA

* Most popular Java IDE
* Excellent code analysis and refactoring tools
* Community Edition available for free
* Strong support for Swing and modern Java development

### Eclipse IDE

* Open-source and highly extensible
* Widely used in enterprise development
* Supports Java Swing, Maven, Gradle, and plugin-based development

### Apache NetBeans

* Free and open-source
* Built-in GUI designer for Swing applications
* Easy project management and deployment

### Visual Studio Code

* Lightweight and fast
* Java Extension Pack support
* Suitable for beginners and professional developers

---

## Testing Your Java Setup

Create a file named:

```text
HelloSwing.java
```

Add the following code:

```java
import javax.swing.*;

public class HelloSwing {
    public static void main(String[] args) {
        JFrame frame = new JFrame("My First Swing Application");
        frame.setSize(400, 200);
        frame.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);

        JLabel label = new JLabel("Welcome to Java Swing!", SwingConstants.CENTER);
        frame.add(label);

        frame.setVisible(true);
    }
}
```

Compile the program:

```bash
javac HelloSwing.java
```

Run the program:

```bash
java HelloSwing
```

A Swing window displaying **"Welcome to Java Swing!"** should appear.

---

## Conclusion

Setting up the Swing development environment requires installing a Java Development Kit (JDK), configuring the JAVA_HOME and PATH environment variables, and choosing an appropriate IDE. Once Java is correctly configured, Swing applications can be developed and executed on Windows, Linux, and macOS without additional software installation. Swing remains a reliable and widely supported framework for Java desktop application development in 2026.

*/