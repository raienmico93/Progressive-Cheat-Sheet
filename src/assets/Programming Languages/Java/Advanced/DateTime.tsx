import { type Components } from "../../../../components/Documentation"
import { TD } from "../../../../components/Reusable"

export const JavaDateTime: Components[] = [TD('', [
    '',
    ''
])]
/*
# **Java Date and Time – Research and Comprehensive Cheat Sheet**

## **1. Definition of Java Date and Time**

**Java Date and Time** refers to the classes and methods in Java used to represent, retrieve, manipulate, format, and calculate dates and times.

Java provides a dedicated package called `java.time` for handling date and time operations.

It allows programmers to:

- Get the current date and time.
- Create specific dates and times.
- Retrieve individual date and time components.
- Add or subtract days, months, years, hours, and minutes.
- Compare two dates or times.
- Calculate the difference between dates and times.
- Format dates and times into readable strings.
- Handle different time zones.

**Example:**

```java
LocalDate date = LocalDate.now();
System.out.println(date);
```

**Possible output:**

```plaintext
2026-12-27
```

**Explanation:** The `LocalDate.now()` method retrieves the current date from the system clock.

The modern Java Date and Time API is based on the `java.time` package, introduced in Java 8 through JSR 310. Its date and time classes are generally immutable and thread-safe. 

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

Oracle Docs+2



## **2. Java Date and Time Package**

The primary package used for modern date and time operations is:

```java
import java.time.*;
import java.time.format.*;
import java.time.temporal.*;
```

**Components:**

| Package              | Description                                                  |
| -------------------- | ------------------------------------------------------------ |
| `java.time`          | Contains the main date and time classes.                     |
| `java.time.format`   | Provides classes for formatting and parsing dates and times. |
| `java.time.temporal` | Provides additional date and time fields and operations.     |
| `java.time.zone`     | Provides time-zone rules and information.                    |

The most commonly used classes are:

| Class               | Definition                                          |
| ------------------- | --------------------------------------------------- |
| `LocalDate`         | Represents a date without a time.                   |
| `LocalTime`         | Represents a time without a date.                   |
| `LocalDateTime`     | Represents a date and time without a time zone.     |
| `ZonedDateTime`     | Represents a date and time with a time zone.        |
| `Instant`           | Represents a specific point on the global timeline. |
| `Period`            | Represents a date-based amount of time.             |
| `Duration`          | Represents a time-based amount of time.             |
| `DateTimeFormatter` | Formats and parses dates and times.                 |

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

Oracle Docs+1

## **3. Java Date and Time Syntax and Methods**

### **A. LocalDate – Get the Current Date**

**Definition:** `LocalDate` is a class that represents a date consisting of a year, month, and day, without storing a time or time zone.

**Syntax:**

```java
LocalDate variableName = LocalDate.now();
```

**Example:**

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate today = LocalDate.now();

        System.out.println(today);
    }
}
```

**Output (example):**

```plaintext
2026-12-27
```

**Explanation:**

- `LocalDate` – Declares a date variable.
- `today` – Variable name.
- `LocalDate.now()` – Retrieves the current date.
- `System.out.println()` – Displays the date.

The output follows the ISO date format: `YYYY-MM-DD`.

### **B. LocalDate.of() – Create a Specific Date**

**Definition:** Creates a date using a specified year, month, and day.

**Syntax:**

```java
LocalDate variableName = LocalDate.of(year, month, day);
```

**Example:**

```java
LocalDate birthday = LocalDate.of(2005, 5, 15);

System.out.println(birthday);
```

**Output:**

```plaintext
2005-05-15
```

**Explanation:**

- `2005` – Year.
- `5` – Month (May).
- `15` – Day of the month.
- `of()` – Creates a LocalDate object using the supplied values.

The method rejects invalid calendar dates, such as February 30.

### **C. LocalTime – Get the Current Time**

**Definition:** `LocalTime` represents a time consisting of hours, minutes, seconds, and optionally nanoseconds, without a date or time zone.

**Syntax:**

```java
LocalTime variableName = LocalTime.now();
```

**Example:**

```java
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime time = LocalTime.now();

        System.out.println(time);
    }
}
```

**Possible output:**

```plaintext
20:49:35.123456
```

**Explanation:**

- `LocalTime` – Declares a time variable.
- `time` – Variable name.
- `LocalTime.now()` – Retrieves the current local time from the system clock.
- The output uses a 24-hour clock.

The exact output depends on when the program runs.

### **D. LocalTime.of() – Create a Specific Time**

**Definition:** Creates a time using specified hours, minutes, and optionally seconds and nanoseconds.

**Syntax:**

```java
LocalTime variableName = LocalTime.of(hour, minute, second);
```

**Example:**

```java
LocalTime meeting = LocalTime.of(14, 30, 45);

System.out.println(meeting);
```

**Output:**

```plaintext
14:30:45
```

**Explanation:**

- `14` – Hour (2 PM).
- `30` – Minutes.
- `45` – Seconds.
- `of()` – Creates a LocalTime object.

### **E. LocalDateTime – Get the Current Date and Time**

**Definition:** `LocalDateTime` represents both a date and a time in one object. It does not contain a time zone.

**Syntax:**

```java
LocalDateTime variableName = LocalDateTime.now();
```

**Example:**

```java
import java.time.LocalDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDateTime current = LocalDateTime.now();

        System.out.println(current);
    }
}
```

**Possible output:**

```plaintext
2026-12-27T20:49:35.123456
```

**Explanation:**

- `LocalDateTime` – Declares a date-and-time variable.
- `current` – Variable name.
- `LocalDateTime.now()` – Retrieves the current date and time.
- `T` – Separates the date from the time in ISO-8601 notation.

### **F. LocalDateTime.of() – Create a Specific Date and Time**

**Definition:** Creates a date and time using specified year, month, day, hour, minute, and second values.

**Syntax:**

```java
LocalDateTime variableName =
    LocalDateTime.of(year, month, day, hour, minute, second);
```

**Example:**

```java
LocalDateTime event =
    LocalDateTime.of(2026, 12, 25, 10, 30, 0);

System.out.println(event);
```

**Output:**

```plaintext
2026-12-25T10:30
```

**Explanation:**

- `2026` – Year.
- `12` – Month.
- `25` – Day.
- `10` – Hour.
- `30` – Minute.
- `0` – Second.

The method combines the specified date and time into one object.

### **G. getYear(), getMonthValue(), and getDayOfMonth() – Retrieve Date Components**

**Definition:** These methods retrieve individual components of a `LocalDate` object.

**Syntax:**

```java
date.getYear();
date.getMonthValue();
date.getDayOfMonth();
```

**Example:**

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 12, 27);

        System.out.println("Year: " + date.getYear());
        System.out.println("Month: " + date.getMonthValue());
        System.out.println("Day: " + date.getDayOfMonth());
    }
}
```

**Output:**

```plaintext
Year: 2026
Month: 12
Day: 27
```

**Explanation:**

| Method            | Purpose                          | Result |
| ----------------- | -------------------------------- | ------ |
| `getYear()`       | Retrieves the year.              | 2026   |
| `getMonthValue()` | Retrieves the month as a number. | 12     |
| `getDayOfMonth()` | Retrieves the day of the month.  | 27     |

Other useful methods include:

```java
date.getMonth();       // DECEMBER
date.getDayOfWeek();   // SUNDAY
date.getDayOfYear();   // 361
```

### **H. getHour(), getMinute(), and getSecond() – Retrieve Time Components**

**Definition:** These methods retrieve individual components of a `LocalTime` object.

**Syntax:**

```java
time.getHour();
time.getMinute();
time.getSecond();
```

**Example:**

```java
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime time = LocalTime.of(14, 30, 45);

        System.out.println("Hour: " + time.getHour());
        System.out.println("Minute: " + time.getMinute());
        System.out.println("Second: " + time.getSecond());
    }
}
```

**Output:**

```plaintext
Hour: 14
Minute: 30
Second: 45
```

**Explanation:**

- `getHour()` retrieves the hour.
- `getMinute()` retrieves the minute.
- `getSecond()` retrieves the second.

Additional method:

```java
time.getNano();
```

This retrieves the nanosecond component.

### **I. plusDays(), plusMonths(), and plusYears() – Add to a Date**

**Definition:** These methods add a specified number of days, months, or years to an existing date.

**Syntax:**

```java
date.plusDays(number);
date.plusMonths(number);
date.plusYears(number);
```

**Example:**

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 12, 27);

        System.out.println(date.plusDays(5));
        System.out.println(date.plusMonths(2));
        System.out.println(date.plusYears(1));
    }
}
```

**Output:**

```plaintext
2027-01-01
2027-02-27
2027-12-27
```

**Explanation:**

- `plusDays(5)` adds five days.
- `plusMonths(2)` adds two months.
- `plusYears(1)` adds one year.

These methods return new date objects instead of modifying the original date.

### **J. minusDays(), minusMonths(), and minusYears() – Subtract from a Date**

**Definition:** These methods subtract a specified number of days, months, or years from an existing date.

**Syntax:**

```java
date.minusDays(number);
date.minusMonths(number);
date.minusYears(number);
```

**Example:**

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 12, 27);

        System.out.println(date.minusDays(5));
        System.out.println(date.minusMonths(2));
        System.out.println(date.minusYears(1));
    }
}
```

**Output:**

```plaintext
2026-12-22
2026-10-27
2025-12-27
```

**Explanation:**

- `minusDays(5)` subtracts five days.
- `minusMonths(2)` subtracts two months.
- `minusYears(1)` subtracts one year.

### **K. plusHours(), plusMinutes(), and plusSeconds() – Add to a Time**

**Definition:** These methods add a specified amount of time to an existing `LocalTime` object.

**Syntax:**

```java
time.plusHours(number);
time.plusMinutes(number);
time.plusSeconds(number);
```

**Example:**

```java
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime time = LocalTime.of(10, 30, 0);

        System.out.println(time.plusHours(2));
        System.out.println(time.plusMinutes(15));
        System.out.println(time.plusSeconds(30));
    }
}
```

**Output:**

```plaintext
12:30
10:45
10:30:30
```

**Explanation:**

- `plusHours(2)` adds two hours.
- `plusMinutes(15)` adds fifteen minutes.
- `plusSeconds(30)` adds thirty seconds.

### **L. minusHours(), minusMinutes(), and minusSeconds() – Subtract from a Time**

**Definition:** These methods subtract a specified amount of time from an existing `LocalTime` object.

**Syntax:**

```java
time.minusHours(number);
time.minusMinutes(number);
time.minusSeconds(number);
```

**Example:**

```java
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime time = LocalTime.of(14, 30, 0);

        System.out.println(time.minusHours(2));
        System.out.println(time.minusMinutes(15));
        System.out.println(time.minusSeconds(30));
    }
}
```

**Output:**

```plaintext
12:30
14:15
14:29:30
```

**Explanation:**

Each method subtracts the specified amount from the original time.

### **M. isBefore() and isAfter() – Compare Dates and Times**

**Definition:** These methods determine whether one date or time occurs before or after another.

**Syntax:**

```java
date1.isBefore(date2);
date1.isAfter(date2);
```

**Example:**

```java
import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date1 = LocalDate.of(2026, 5, 10);
        LocalDate date2 = LocalDate.of(2026, 12, 27);

        System.out.println(date1.isBefore(date2));
        System.out.println(date1.isAfter(date2));
    }
}
```

**Output:**

```plaintext
true
false
```

**Explanation:**

- `isBefore()` returns `true` because May 10 comes before December 27.
- `isAfter()` returns `false` because May 10 does not come after December 27.

You can also use:

```java
date1.isEqual(date2);
```

This checks whether two dates represent the same date.

### **N. DateTimeFormatter – Format a Date and Time**

**Definition:** `DateTimeFormatter` is a Java class used to format date and time objects into a specified text representation.

**Syntax:**

```java
DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("pattern");

String result = date.format(formatter);
```

**Example:**

```java
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 12, 27);

        DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern("MMMM dd, yyyy");

        System.out.println(date.format(formatter));
    }
}
```

**Output:**

```plaintext
December 27, 2026
```

**Explanation:**

- `DateTimeFormatter` – Class used for formatting.
- `ofPattern()` – Defines the desired format.
- `MMMM` – Full month name.
- `dd` – Two-digit day.
- `yyyy` – Four-digit year.
- `date.format(formatter)` – Converts the date into the specified format.

**Common Date and Time Formatting Patterns:**

| Pattern | Meaning                  | Example  |
| ------- | ------------------------ | -------- |
| `yyyy`  | Four-digit year          | 2026     |
| `yy`    | Two-digit year           | 26       |
| `MM`    | Two-digit month          | 12       |
| `MMM`   | Abbreviated month        | Dec      |
| `MMMM`  | Full month name          | December |
| `dd`    | Two-digit day            | 27       |
| `d`     | Day without leading zero | 7        |
| `HH`    | Hour (24-hour format)    | 14       |
| `hh`    | Hour (12-hour format)    | 02       |
| `mm`    | Minutes                  | 30       |
| `ss`    | Seconds                  | 45       |
| `a`     | AM/PM indicator          | PM       |
| `EEEE`  | Full weekday name        | Sunday   |

**Additional example:**

```java
LocalDateTime dateTime =
    LocalDateTime.of(2026, 12, 27, 14, 30);

DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("MM/dd/yyyy hh:mm a");

System.out.println(dateTime.format(formatter));
```

**Output:**

```plaintext
12/27/2026 02:30 PM
```

Important: Uppercase `MM` represents month, while lowercase `mm` represents minute. Uppercase `HH` uses a 24-hour clock, while lowercase `hh` uses a 12-hour clock.

### **O. parse() – Convert a String into a Date or Time**

**Definition:** The `parse()` method converts a string containing a valid date or time into a Java date or time object.

**Syntax:**

```java
LocalDate date = LocalDate.parse("yyyy-MM-dd");

LocalTime time = LocalTime.parse("HH:mm:ss");
```

**Example:**

```java
import java.time.LocalDate;
import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.parse("2026-12-27");

        LocalTime time = LocalTime.parse("14:30:45");

        System.out.println(date);
        System.out.println(time);
    }
}
```

**Output:**

```plaintext
2026-12-27
14:30:45
```

**Explanation:**

- `LocalDate.parse()` converts the date string into a LocalDate object.
- `LocalTime.parse()` converts the time string into a LocalTime object.
- The default parsing formats follow ISO-8601 conventions.

For custom formats, provide a `DateTimeFormatter`:

```java
DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("MM/dd/yyyy");

LocalDate date =
    LocalDate.parse("12/27/2026", formatter);

System.out.println(date);
```

**Output:**

```plaintext
2026-12-27
```

### **P. Period – Calculate the Difference Between Dates**

**Definition:** `Period` represents a date-based amount of time expressed in years, months, and days.

**Syntax:**

```java
Period period = Period.between(startDate, endDate);
```

**Example:**

```java
import java.time.LocalDate;
import java.time.Period;

public class Main {
    public static void main(String[] args) {
        LocalDate start =
            LocalDate.of(2020, 1, 1);

        LocalDate end =
            LocalDate.of(2026, 12, 27);

        Period period = Period.between(start, end);

        System.out.println(period.getYears());
        System.out.println(period.getMonths());
        System.out.println(period.getDays());
    }
}
```

**Output:**

```plaintext
6
11
26
```

**Explanation:**

The difference between January 1, 2020 and December 27, 2026 is:

- 6 years
- 11 months
- 26 days

The `Period` class is useful for calculating calendar-based differences, such as the time between two birthdays or project dates.

### **Q. Duration – Calculate the Difference Between Times**

**Definition:** `Duration` represents a time-based amount of time measured in seconds and nanoseconds.

**Syntax:**

```java
Duration duration = Duration.between(startTime, endTime);
```

**Example:**

```java
import java.time.LocalTime;
import java.time.Duration;

public class Main {
    public static void main(String[] args) {
        LocalTime start = LocalTime.of(9, 0);
        LocalTime end = LocalTime.of(11, 30);

        Duration duration =
            Duration.between(start, end);

        System.out.println(duration.toHours());
        System.out.println(duration.toMinutes());
    }
}
```

**Output:**

```plaintext
2
150
```

**Explanation:**

- `Duration.between()` calculates the time difference.
- `toHours()` returns the total hours.
- `toMinutes()` returns the total minutes.

The difference between 9:00 AM and 11:30 AM is 2 hours and 150 minutes.

### **R. ZonedDateTime – Get Date and Time with a Time Zone**

**Definition:** `ZonedDateTime` represents a date and time together with a specific time zone.

It is useful when developing applications that operate across different countries or time zones.

**Syntax:**

```java
ZonedDateTime variableName = ZonedDateTime.now();
```

**Example:**

```java
import java.time.ZonedDateTime;
import java.time.ZoneId;

public class Main {
    public static void main(String[] args) {
        ZonedDateTime current =
            ZonedDateTime.now(ZoneId.of("Asia/Manila"));

        System.out.println(current);
    }
}
```

**Possible output:**

```plaintext
2026-12-27T20:49:00+08:00[Asia/Manila]
```

**Explanation:**

- `ZonedDateTime` – Represents a date and time with a time zone.
- `ZoneId.of()` – Specifies the time zone.
- `"Asia/Manila"` – Identifies the Philippine time zone.
- `ZonedDateTime.now()` – Retrieves the current date and time in the specified zone.
- `+08:00` – Represents the UTC offset.

### **S. Instant – Get the Current Timestamp**

**Definition:** `Instant` represents a specific point on the global timeline, measured relative to the Unix epoch (January 1, 1970, UTC).

**Syntax:**

```java
Instant variableName = Instant.now();
```

**Example:**

```java
import java.time.Instant;

public class Main {
    public static void main(String[] args) {
        Instant timestamp = Instant.now();

        System.out.println(timestamp);
    }
}
```

**Possible output:**

```plaintext
2026-12-27T12:49:00Z
```

**Explanation:**

- `Instant` – Represents a timestamp.
- `Instant.now()` – Retrieves the current instant.
- `Z` – Indicates UTC time.

Unlike `LocalDateTime`, an `Instant` represents a point on the global timeline and is not tied to a local time zone.

[image](https://www.google.com/s2/favicons?domain=https://docs.oracle.com\&sz=32)

Oracle Docs+1

## **4. Java Date and Time Syntax Cheat Sheet**

This table summarizes the most important classes and methods.

| Class / Method        | Syntax                                   | Purpose                         |
| --------------------- | ---------------------------------------- | ------------------------------- |
| `LocalDate`           | `LocalDate.now()`                        | Get current date                |
| `LocalDate.of()`      | `LocalDate.of(2026, 12, 27)`             | Create a specific date          |
| `LocalTime`           | `LocalTime.now()`                        | Get current time                |
| `LocalTime.of()`      | `LocalTime.of(14, 30, 0)`                | Create a specific time          |
| `LocalDateTime`       | `LocalDateTime.now()`                    | Get current date and time       |
| `LocalDateTime.of()`  | `LocalDateTime.of(2026, 12, 27, 14, 30)` | Create a specific date and time |
| `getYear()`           | `date.getYear()`                         | Get year                        |
| `getMonthValue()`     | `date.getMonthValue()`                   | Get month number                |
| `getDayOfMonth()`     | `date.getDayOfMonth()`                   | Get day                         |
| `getHour()`           | `time.getHour()`                         | Get hour                        |
| `getMinute()`         | `time.getMinute()`                       | Get minute                      |
| `getSecond()`         | `time.getSecond()`                       | Get second                      |
| `plusDays()`          | `date.plusDays(5)`                       | Add days                        |
| `minusDays()`         | `date.minusDays(5)`                      | Subtract days                   |
| `plusMonths()`        | `date.plusMonths(2)`                     | Add months                      |
| `minusMonths()`       | `date.minusMonths(2)`                    | Subtract months                 |
| `plusYears()`         | `date.plusYears(1)`                      | Add years                       |
| `minusYears()`        | `date.minusYears(1)`                     | Subtract years                  |
| `plusHours()`         | `time.plusHours(2)`                      | Add hours                       |
| `minusHours()`        | `time.minusHours(2)`                     | Subtract hours                  |
| `plusMinutes()`       | `time.plusMinutes(15)`                   | Add minutes                     |
| `minusMinutes()`      | `time.minusMinutes(15)`                  | Subtract minutes                |
| `isBefore()`          | `date1.isBefore(date2)`                  | Compare dates                   |
| `isAfter()`           | `date1.isAfter(date2)`                   | Compare dates                   |
| `format()`            | `date.format(formatter)`                 | Format date                     |
| `parse()`             | `LocalDate.parse("2026-12-27")`          | Convert string into date        |
| `Period.between()`    | `Period.between(date1, date2)`           | Calculate date difference       |
| `Duration.between()`  | `Duration.between(time1, time2)`         | Calculate time difference       |
| `ZonedDateTime.now()` | `ZonedDateTime.now()`                    | Get zoned date and time         |
| `Instant.now()`       | `Instant.now()`                          | Get current timestamp           |

## **5. Difference Between Java Date and Time Classes**

Understanding the differences between the classes is important because each class serves a different purpose.

| Class           | Stores                    | Example                               |
| --------------- | ------------------------- | ------------------------------------- |
| `LocalDate`     | Date only                 | `2026-12-27`                          |
| `LocalTime`     | Time only                 | `14:30:00`                            |
| `LocalDateTime` | Date and time             | `2026-12-27T14:30`                    |
| `ZonedDateTime` | Date, time, and time zone | `2026-12-27T14:30+08:00[Asia/Manila]` |
| `Instant`       | Global timestamp          | `2026-12-27T06:30:00Z`                |
| `Period`        | Years, months, days       | `P2Y3M5D`                             |
| `Duration`      | Hours, minutes, seconds   | `PT2H30M`                             |

**Important distinction:**

- Use `LocalDate` for birthdays, due dates, and holidays.
- Use `LocalTime` for opening hours and schedules.
- Use `LocalDateTime` for local appointments where a time zone is not needed.
- Use `ZonedDateTime` for appointments involving specific time zones.
- Use `Instant` for timestamps, logging, and recording events.
- Use `Period` for calendar-based date differences.
- Use `Duration` for elapsed time.

## **6. Complete Java Date and Time Program**

The following program combines several methods discussed in this research.

**Program:**

```java
import java.time.*;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {

        // 1. Get current date
        LocalDate today = LocalDate.now();

        // 2. Get current time
        LocalTime currentTime = LocalTime.now();

        // 3. Create a specific date
        LocalDate birthday =
            LocalDate.of(2005, 5, 15);

        // 4. Create a specific time
        LocalTime meeting =
            LocalTime.of(14, 30, 0);

        // 5. Add five days
        LocalDate futureDate =
            today.plusDays(5);

        // 6. Subtract two months
        LocalDate pastDate =
            today.minusMonths(2);

        // 7. Format the date
        DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern("MMMM dd, yyyy");

        String formattedDate =
            today.format(formatter);

        // Display results
        System.out.println("Today: " + today);
        System.out.println("Current Time: " + currentTime);
        System.out.println("Birthday: " + birthday);
        System.out.println("Meeting: " + meeting);
        System.out.println("Five Days Later: " + futureDate);
        System.out.println("Two Months Earlier: " + pastDate);
        System.out.println("Formatted Date: " + formattedDate);
    }
}
```

**Possible output:**

```plaintext
Today: 2026-12-27
Current Time: 20:49:35.123456
Birthday: 2005-05-15
Meeting: 14:30
Five Days Later: 2027-01-01
Two Months Earlier: 2026-10-27
Formatted Date: December 27, 2026
```

**Explanation of the program:**

1. `LocalDate.now()` retrieves the current date.
2. `LocalTime.now()` retrieves the current time.
3. `LocalDate.of()` creates a specific birthday.
4. `LocalTime.of()` creates a specific meeting time.
5. `plusDays()` calculates a future date.
6. `minusMonths()` calculates a previous date.
7. `DateTimeFormatter.ofPattern()` creates a custom date format.
8. `format()` converts the date into a readable string.
9. `System.out.println()` displays the results.

The output values for the current date and time depend on the actual system clock when the program runs.

## **7. Important Concepts to Remember**

**A. Java Date and Time objects are immutable.**

Immutable means that an existing date or time object cannot be modified directly. Methods such as `plusDays()` and `minusMonths()` return new objects.

Example:

```java
LocalDate date = LocalDate.of(2026, 12, 27);

date.plusDays(5);

System.out.println(date);
```

Output:

```plaintext
2026-12-27
```

The original date remains unchanged because the returned object was not assigned.

Correct approach:

```java
date = date.plusDays(5);

System.out.println(date);
```

Output:

```plaintext
2027-01-01
```

**B. Java uses a 24-hour format by default for LocalTime.**

For example:

```java
LocalTime time = LocalTime.of(15, 30);

System.out.println(time);
```

Output:

```plaintext
15:30
```

To display it in a 12-hour format:

```java
DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("hh:mm a");

System.out.println(time.format(formatter));
```

Output:

```plaintext
03:30 PM
```

**C. Java Date and Time classes have different purposes.**

Do not confuse `LocalDate`, `LocalTime`, `LocalDateTime`, and `ZonedDateTime`. Choose the class based on the information your program needs to store.

**D. Invalid dates and times are rejected.**

For example:

```java
LocalDate date = LocalDate.of(2026, 2, 30);
```

This causes a `DateTimeException` because February 30 is not a valid calendar date.

## **8. References and Further Reading**

These official Oracle resources provide additional explanations and technical documentation.

1. [Java SE 26 – java.time Package](https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/package-summary.html?utm_source=chatgpt.com) – Main classes and concepts of the Date and Time API.
2. [Oracle – Date and Time API Summary](https://docs.oracle.com/javase/tutorial/datetime/iso/summary.html?utm_source=chatgpt.com) – Overview of the main date and time classes.
3. [Java LocalDateTime API](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/time/LocalDateTime.html?utm_source=chatgpt.com) – Detailed methods and properties of LocalDateTime.
4. [Java Date and Time Package Usage](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/time/package-use.html?utm_source=chatgpt.com) – Related Java packages and classes.

Note: This research uses the modern Java Date and Time API, introduced in Java 8. Older classes such as `java.util.Date` and `java.util.Calendar` also exist, but `java.time` is generally preferred for new applications.
**Recommended next topic:** Java `java.util.Date` and `Calendar` classes, including their differences from the modern `java.time` API.
*/