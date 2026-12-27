import { type Components } from "../../../../components/Documentation"

export const JavaDateTime: Components[] = [
    {
        title: "Java Date and Time",
        definitions: [
            "Core Definition: Java Date and Time is the collection of APIs used to represent, calculate, format, parse, compare, and convert dates, times, instants, durations, periods, offsets, and time zones.",
            "Technical Definition: Modern Java date-time functionality is primarily provided by the java.time API introduced in Java SE 8, with supporting packages including java.time.format, java.time.temporal, java.time.zone, and java.time.chrono. The API separates human-oriented local date/time values from machine-oriented timeline instants and from calendar-system and time-zone rules.",
            "Beginner-Friendly Explanation: Java provides different classes for different kinds of time information. LocalDate represents a date, LocalTime represents a time, ZonedDateTime represents a date and time in a time zone, Instant represents a point on the global timeline, Duration represents elapsed time, and Period represents calendar-based amounts such as years, months, and days."
        ],
    },
    {
        title: "1. Modern Java Date-Time API Architecture",
        definitions: [
            "Core Definition: The modern Java date-time API is a family of specialized classes that represent distinct temporal concepts rather than a single universal date class.",
            "Technical Definition: java.time separates machine-oriented timeline concepts such as Instant from human-local concepts such as LocalDate and LocalTime and from zone-aware concepts such as ZonedDateTime. Related packages extend the API for formatting, chronology, temporal fields, and time-zone rules.",
            "Beginner-Friendly Explanation: Java uses different boxes for different kinds of time. Choosing the correct box prevents errors such as treating a birthday as if it were a global moment on Earth."
        ],
        lists: [
            {
                title: "java.time",
                definitions: [
                    "Core Definition: java.time is the primary Java SE package for modern date, time, instant, duration, period, clock, and zone-related operations.",
                    "Technical Definition: java.time contains core ISO-based classes including LocalDate, LocalTime, LocalDateTime, ZonedDateTime, OffsetDateTime, OffsetTime, Instant, Duration, Period, Year, YearMonth, MonthDay, ZoneId, ZoneOffset, and Clock.",
                    "Beginner-Friendly Explanation: java.time is the main package you should learn for modern Java date and time programming."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Importing the primary date-time package.",
                            code: `import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;`,
                            explanations: [
                                "Each import identifies one date-time class.",
                                "Imports allow the classes to be referenced by simple names.",
                                "The classes remain in the java.time package."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Using several java.time types according to their semantic roles.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;
import java.time.LocalTime;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.Instant;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 8, 30);
        LocalTime time = LocalTime.of(14, 30);
        LocalDateTime local = LocalDateTime.of(date, time);

        ZonedDateTime zoned = local.atZone(ZoneId.of("Asia/Manila"));

        Instant instant = zoned.toInstant();

        System.out.println(date);
        System.out.println(time);
        System.out.println(local);
        System.out.println(zoned);
        System.out.println(instant);
    }
}`,
                                explanations: [
                                    "LocalDate stores the calendar date.",
                                    "LocalTime stores the local clock time.",
                                    "LocalDateTime combines the date and time without a zone.",
                                    "atZone attaches the Asia/Manila time-zone rules.",
                                    "toInstant converts the zoned value into a global time-line point."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30
14:30
2026-08-30T14:30
2026-08-30T14:30+08:00[Asia/Manila]
2026-08-30T06:30:00Z`,
                            explanations: [
                                "The LocalDate has date-only representation.",
                                "The LocalTime has time-only representation.",
                                "The LocalDateTime contains no zone or offset.",
                                "The ZonedDateTime includes the +08:00 offset and Asia/Manila region.",
                                "The Instant represents the same moment using UTC notation."
                            ]
                        },
                        explanations: [
                            "This example demonstrates the main architectural transformation: local date/time data becomes an actual global instant only after appropriate offset or time-zone information is supplied."
                        ]
                    }
                ],
                commonCases: [
                    "Choosing the correct Java date-time class for a business requirement.",
                    "Designing APIs that do not confuse local scheduling with global timestamps.",
                    "Converting between human-oriented and machine-oriented temporal values."
                ]
            },
            {
                title: "Immutability and Thread Safety",
                definitions: [
                    "Core Definition: Modern java.time date-time objects are immutable values that are not changed after construction.",
                    "Technical Definition: Core java.time classes are designed as immutable and thread-safe value-based classes; operations such as plus, minus, with, and truncatedTo return new instances rather than modifying the original.",
                    "Beginner-Friendly Explanation: When you change a LocalDate, Java gives you a new LocalDate instead of changing the old one."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Immutable date arithmetic.",
                            code: `LocalDate original = LocalDate.of(2026, 8, 30);
LocalDate nextDay = original.plusDays(1);`,
                            explanations: [
                                "`original` remains unchanged.",
                                "`plusDays(1)` calculates another LocalDate.",
                                "`nextDay` receives the new value."
                            ]
                        }
                    ],
                },
                examples: [
                    {
                        description: "Demonstrating that a LocalDate operation does not change the original.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate original = LocalDate.of(2026, 8, 30);
        LocalDate changed = original.plusDays(1);

        System.out.println(original);
        System.out.println(changed);
    }
}`,
                                explanations: [
                                    "original is initialized to August 30, 2026.",
                                    "plusDays returns August 31, 2026.",
                                    "The original reference still represents August 30.",
                                    "The new reference represents August 31."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30\n2026-08-31`,
                            explanations: [
                                "The two objects represent different immutable values.",
                                "No in-place modification occurred."
                            ]
                        },
                        explanations: [
                            "This behavior is fundamental to the modern API and differs from many older mutable Java date/time classes."
                        ]
                    }
                ],
                commonCases: [
                    "Multithreaded applications.",
                    "Shared configuration and scheduling values.",
                    "Functional-style transformations.",
                    "Predictable date-time calculations."
                ]
            },
            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Ignoring the returned immutable value.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `LocalDate date = LocalDate.of(2026, 8, 30);

date.plusDays(1);

System.out.println(date);`,
                                explanations: [
                                    "plusDays does not mutate date.",
                                    "The returned LocalDate is discarded.",
                                    "The original date is printed."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `LocalDate date = LocalDate.of(2026, 8, 30);

date = date.plusDays(1);

System.out.println(date);`,
                                explanations: [
                                    "The returned value is assigned back to date.",
                                    "date now refers to the new temporal value."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: whenever a java.time operation appears to have no effect, inspect whether the result was assigned or otherwise consumed."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 API Specification - https://docs.oracle.com/en/java/javase/26/docs/api/",
                    "java.time Package Summary - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/package-summary.html",
                    "Java Language Specification 26 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/index.html"
                ]
            }
        ]
    },

    {
        title: "2. LocalDate",
        definitions: [
            "Core Definition: LocalDate represents a date without a time-of-day or time zone.",
            "Technical Definition: LocalDate is an immutable ISO-8601 date-time object representing a year-month-day value and implementing the Temporal, TemporalAdjuster, ChronoLocalDate, and related interfaces.",
            "Beginner-Friendly Explanation: LocalDate is the class to use when you only care about the calendar date, such as 2026-08-30."
        ],
        lists: [
            {
                title: "Creating LocalDate Values",
                definitions: [
                    "Core Definition: A LocalDate value can be created using factory methods such as now() and of().",
                    "Technical Definition: LocalDate provides static factories for obtaining the current date from a clock and for constructing date values from year, month, and day components or other temporal representations.",
                    "Beginner-Friendly Explanation: You can get today's date or build a specific date yourself."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Specific date.",
                            code: `LocalDate date = LocalDate.of(2026, 8, 30);`,
                            explanations: [
                                "The first argument is the year.",
                                "The second argument is the month number from 1 through 12.",
                                "The third argument is the day of month."
                            ]
                        },
                        {
                            description: "Using a Month enum.",
                            code: `LocalDate date =
    LocalDate.of(2026, Month.AUGUST, 30);`,
                            explanations: [
                                "Month.AUGUST avoids using a numeric month value.",
                                "Month enum values are named constants.",
                                "The resulting value is still a LocalDate."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating and inspecting a LocalDate.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 8, 30);

        System.out.println(date);
        System.out.println(date.getYear());
        System.out.println(date.getMonth());
        System.out.println(date.getDayOfMonth());
        System.out.println(date.getDayOfWeek());
    }
}`,
                                explanations: [
                                    "The date is created explicitly.",
                                    "getYear returns 2026.",
                                    "getMonth returns AUGUST.",
                                    "getDayOfMonth returns 30.",
                                    "getDayOfWeek calculates the corresponding ISO weekday."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30
2026
AUGUST
30
SUNDAY`,
                            explanations: [
                                "LocalDate uses ISO year-month-day representation.",
                                "The Month enum is printed as AUGUST.",
                                "August 30, 2026 is a Sunday."
                            ]
                        },
                        explanations: [
                            "The example demonstrates extraction of the principal calendar components from LocalDate."
                        ]
                    },
                    {
                        description: "Leap-year calculation.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2028, 2, 29);

        System.out.println(date.isLeapYear());
        System.out.println(date.lengthOfMonth());
        System.out.println(date.lengthOfYear());
    }
}`,
                                explanations: [
                                    "February 29, 2028 is a valid date.",
                                    "isLeapYear detects leap-year status.",
                                    "lengthOfMonth returns 29 for February.",
                                    "lengthOfYear returns 366 for a leap year."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `true
29
366`,
                            explanations: [
                                "2028 is a leap year under the ISO proleptic Gregorian rules.",
                                "February therefore has 29 days.",
                                "The year has 366 days."
                            ]
                        },
                        explanations: [
                            "LocalDate automatically handles calendar validity and leap-year rules."
                        ]
                    }
                ],
                commonCases: [
                    "Date of birth.",
                    "Invoice due date.",
                    "Membership expiration date.",
                    "Holiday calendar.",
                    "Business reporting dates."
                ]
            },

            {
                title: "LocalDate Arithmetic and Comparison",
                definitions: [
                    "Core Definition: LocalDate arithmetic changes a calendar date by days, weeks, months, or years and produces another LocalDate.",
                    "Technical Definition: LocalDate implements temporal adjustment and arithmetic operations including plusDays, plusWeeks, plusMonths, plusYears, minus variants, and comparison methods.",
                    "Beginner-Friendly Explanation: You can ask Java for tomorrow, next month, three weeks earlier, or whether one date occurs before another."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Date arithmetic.",
                            code: `LocalDate date = LocalDate.of(2026, 8, 30);

LocalDate tomorrow = date.plusDays(1);
LocalDate nextMonth = date.plusMonths(1);
LocalDate previousYear = date.minusYears(1);`,
                            explanations: [
                                "plusDays adds calendar days.",
                                "plusMonths adds calendar months using LocalDate's date adjustment rules.",
                                "minusYears subtracts calendar years.",
                                "Each operation returns a new LocalDate."
                            ]
                        },
                        {
                            description: "Comparison.",
                            code: `date.isBefore(other);
date.isAfter(other);
date.isEqual(other);`,
                            explanations: [
                                "isBefore checks temporal ordering.",
                                "isAfter checks whether the receiver occurs later.",
                                "isEqual checks temporal equality."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Month-end arithmetic.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 1, 31);

        LocalDate result = date.plusMonths(1);

        System.out.println(result);
    }
}`,
                                explanations: [
                                    "The original date is January 31.",
                                    "Adding one month would target February 31, which does not exist.",
                                    "Java adjusts the day to the last valid day of February."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-02-28`,
                            explanations: [
                                "February 31 is invalid, so LocalDate resolves the result to February 28, 2026."
                            ]
                        },
                        explanations: [
                            "Month arithmetic is calendar-based, not a simplistic fixed-number-of-days calculation."
                        ]
                    }
                ],
                commonCases: [
                    "Subscription renewal dates.",
                    "Due dates.",
                    "Monthly billing calculations.",
                    "Date comparisons in business rules."
                ]
            },

            {
                title: "LocalDate with Temporal Queries and Adjusters",
                definitions: [
                    "Core Definition: LocalDate can be queried and adjusted using the Temporal API.",
                    "Technical Definition: LocalDate implements Temporal and TemporalAdjuster, enabling generic temporal field access, adjustment operations, and predefined TemporalAdjuster functionality.",
                    "Beginner-Friendly Explanation: You can ask advanced questions about a date or transform it using reusable rules such as 'next Monday' or 'last day of the month'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Last day of month.",
                            code: `LocalDate lastDay =
    date.with(TemporalAdjusters.lastDayOfMonth());`,
                            explanations: [
                                "TemporalAdjusters.lastDayOfMonth() creates a reusable adjustment.",
                                "with applies the adjustment.",
                                "The original date remains unchanged."
                            ]
                        },
                        {
                            description: "Next occurrence of a day.",
                            code: `LocalDate nextMonday =
    date.with(TemporalAdjusters.next(DayOfWeek.MONDAY));`,
                            explanations: [
                                "The adjuster identifies the next Monday.",
                                "with creates the corresponding LocalDate."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Finding the last day of a month.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;

public class Main {
    public static void main(String[] args) {
        LocalDate date = LocalDate.of(2026, 8, 12);

        LocalDate lastDay =
                date.with(TemporalAdjusters.lastDayOfMonth());

        System.out.println(lastDay);
    }
}`,
                                explanations: [
                                    "The initial date is August 12.",
                                    "lastDayOfMonth creates an adjustment rule.",
                                    "with applies the rule.",
                                    "August 31 is returned."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-31`,
                            explanations: [
                                "August has 31 days in 2026."
                            ]
                        },
                        explanations: [
                            "TemporalAdjusters are preferable to manually calculating the length of every month."
                        ]
                    }
                ],
                commonCases: [
                    "Month-end processing.",
                    "Next business-day calculations.",
                    "Recurring schedules.",
                    "Billing-cycle rules."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Creating an impossible date.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `LocalDate date = LocalDate.of(2026, 2, 30);`,
                                explanations: [
                                    "February 30 does not exist in 2026.",
                                    "The factory validates the date and throws DateTimeException."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `LocalDate date = LocalDate.of(2026, 2, 28);`,
                                explanations: [
                                    "February 28 is a valid date in 2026."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: when a date constructor fails, check month length and leap-year rules instead of treating all months as if they contain the same number of days."
                        ]
                    },
                    {
                        description: "Expecting plusMonths to add exactly 30 days.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `LocalDate start = LocalDate.of(2026, 1, 31);
LocalDate result = start.plusMonths(1);

// Not equivalent to adding 30 days.`,
                                explanations: [
                                    "Month arithmetic is calendar-based.",
                                    "The result is February 28, not a date obtained by blindly adding 30 days."
                                ]
                            },
                            {
                                description: "Correct approach",
                                code: `LocalDate result =
    LocalDate.of(2026, 1, 31).plusMonths(1);`,
                                explanations: [
                                    "Use plusMonths when the business requirement is calendar-month arithmetic."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify whether a requirement means calendar arithmetic or fixed elapsed-time arithmetic."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "LocalDate Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/LocalDate.html",
                    "TemporalAdjusters Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/temporal/TemporalAdjusters.html",
                    "Java Date-Time Tutorial - https://docs.oracle.com/javase/tutorial/datetime/iso/date.html"
                ]
            }
        ]
    },

    {
        title: "3. LocalTime",
        definitions: [
            "Core Definition: LocalTime represents a time-of-day without a date or time zone.",
            "Technical Definition: LocalTime is an immutable ISO-8601 time object capable of representing hour, minute, second, and nanosecond fields without a date or zone.",
            "Beginner-Friendly Explanation: Use LocalTime for values such as 09:30 or 18:45 when you only care about the clock time."
        ],
        lists: [
            {
                title: "Creating LocalTime",
                definitions: [
                    "Core Definition: LocalTime can be constructed from hour, minute, second, and nanosecond values.",
                    "Technical Definition: LocalTime provides of-based factories and now-based factories and supports nanosecond precision.",
                    "Beginner-Friendly Explanation: You can create a time by specifying hours and minutes, with optional seconds and smaller units."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Hour and minute.",
                            code: `LocalTime time = LocalTime.of(14, 30);`,
                            explanations: [
                                "14 represents 2 PM using the 24-hour clock.",
                                "30 represents the minute.",
                                "Seconds and nanoseconds default to zero."
                            ]
                        },
                        {
                            description: "Full precision construction.",
                            code: `LocalTime time =
    LocalTime.of(14, 30, 15, 500_000_000);`,
                            explanations: [
                                "The third argument specifies seconds.",
                                "The fourth specifies nanoseconds.",
                                "500,000,000 nanoseconds correspond to half a second."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating and comparing times.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime opening = LocalTime.of(9, 0);
        LocalTime closing = LocalTime.of(17, 30);

        System.out.println(opening);
        System.out.println(closing);
        System.out.println(opening.isBefore(closing));
    }
}`,
                                explanations: [
                                    "opening represents 09:00.",
                                    "closing represents 17:30.",
                                    "isBefore checks their chronological ordering within the local-day context."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `09:00
17:30
true`,
                            explanations: [
                                "Both values are rendered with hour and minute.",
                                "09:00 occurs before 17:30."
                            ]
                        },
                        explanations: [
                            "LocalTime is appropriate for recurring clock-based schedules where the calendar date is not part of the value."
                        ]
                    },
                    {
                        description: "Time arithmetic.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalTime;

public class Main {
    public static void main(String[] args) {
        LocalTime start = LocalTime.of(23, 30);

        LocalTime result = start.plusHours(2);

        System.out.println(result);
    }
}`,
                                explanations: [
                                    "The initial time is 23:30.",
                                    "Two hours are added.",
                                    "The clock wraps across midnight."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `01:30`,
                            explanations: [
                                "23:30 plus two hours wraps to 01:30."
                            ]
                        },
                        explanations: [
                            "LocalTime arithmetic is time-of-day arithmetic and therefore wraps around the 24-hour clock."
                        ]
                    }
                ],
                commonCases: [
                    "Store opening time.",
                    "Appointment time-of-day.",
                    "Daily reminder time.",
                    "Work-shift start and end times."
                ]
            },

            {
                title: "LocalTime Truncation",
                definitions: [
                    "Core Definition: Truncation removes smaller time components from a LocalTime.",
                    "Technical Definition: truncateTo adjusts a temporal value so units smaller than the specified TemporalUnit are zeroed according to supported divisibility constraints.",
                    "Beginner-Friendly Explanation: Truncation can turn 14:35:42.123 into 14:35:00 when you only care about minutes."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Truncate to minutes.",
                            code: `LocalTime time = LocalTime.of(14, 35, 42);

LocalTime minutes =
    time.truncatedTo(ChronoUnit.MINUTES);`,
                            explanations: [
                                "ChronoUnit.MINUTES establishes minute precision.",
                                "Seconds and smaller fields are removed."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Normalize a time to minute precision.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalTime;
import java.time.temporal.ChronoUnit;

public class Main {
    public static void main(String[] args) {
        LocalTime time = LocalTime.of(14, 35, 42);

        LocalTime result =
                time.truncatedTo(ChronoUnit.MINUTES);

        System.out.println(result);
    }
}`,
                                explanations: [
                                    "The original value contains seconds.",
                                    "truncateTo(MINUTES) removes seconds and nanoseconds.",
                                    "The resulting time represents the same hour and minute."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `14:35`,
                            explanations: [
                                "Seconds are truncated rather than rounded."
                            ]
                        },
                        explanations: [
                            "Truncation is useful when systems store timestamps at a lower precision than the input data."
                        ]
                    }
                ],
                commonCases: [
                    "Minute-based schedules.",
                    "Normalization for comparisons.",
                    "Grouping events into time buckets."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using LocalTime for an event that needs a specific date.",
                        codeExamples: [
                            {
                                description: "Incorrect design",
                                code: `LocalTime appointment = LocalTime.of(9, 0);`,
                                explanations: [
                                    "This only identifies 09:00 as a time-of-day.",
                                    "It does not identify which calendar date the appointment occurs."
                                ]
                            },
                            {
                                description: "Correct design",
                                code: `LocalDateTime appointment =
    LocalDateTime.of(
        LocalDate.of(2026, 8, 30),
        LocalTime.of(9, 0)
    );`,
                                explanations: [
                                    "LocalDateTime contains both the date and time.",
                                    "A zone should be added if the appointment represents a globally synchronized event."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: determine whether the date itself is part of the business meaning before selecting LocalTime."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "LocalTime Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/LocalTime.html",
                    "Java Date-Time Tutorial - https://docs.oracle.com/javase/tutorial/datetime/iso/time.html"
                ]
            }
        ]
    },

    {
        title: "4. LocalDateTime",
        definitions: [
            "Core Definition: LocalDateTime represents a date and time without a time zone or UTC offset.",
            "Technical Definition: LocalDateTime is an immutable ISO-8601 date-time object that combines LocalDate and LocalTime semantics while intentionally storing no time-zone information.",
            "Beginner-Friendly Explanation: LocalDateTime is useful when you need something like 2026-08-30 at 14:30 but do not want to attach a location or time zone yet."
        ],
        lists: [
            {
                title: "Creating LocalDateTime",
                definitions: [
                    "Core Definition: LocalDateTime can be created by specifying date and time components or by combining LocalDate and LocalTime.",
                    "Technical Definition: LocalDateTime exposes factory methods such as of, from, parse, now, and combination operations involving LocalDate and LocalTime.",
                    "Beginner-Friendly Explanation: You can combine a date and a clock time into one object."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Construct from components.",
                            code: `LocalDateTime value =
    LocalDateTime.of(2026, 8, 30, 14, 30);`,
                            explanations: [
                                "The first three arguments identify the date.",
                                "The fourth and fifth identify hour and minute."
                            ]
                        },
                        {
                            description: "Combine LocalDate and LocalTime.",
                            code: `LocalDate date = LocalDate.of(2026, 8, 30);
LocalTime time = LocalTime.of(14, 30);

LocalDateTime value =
    LocalDateTime.of(date, time);`,
                            explanations: [
                                "A LocalDate and LocalTime are combined without adding a time zone.",
                                "The resulting value remains local."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Creating and modifying LocalDateTime.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDateTime meeting =
                LocalDateTime.of(2026, 8, 30, 14, 30);

        LocalDateTime postponed =
                meeting.plusHours(2);

        System.out.println(meeting);
        System.out.println(postponed);
    }
}`,
                                explanations: [
                                    "meeting represents August 30, 2026 at 14:30.",
                                    "plusHours returns a new LocalDateTime.",
                                    "The postponed value becomes 16:30."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T14:30
2026-08-30T16:30`,
                            explanations: [
                                "The T separates date and time in the ISO-8601 textual representation.",
                                "The original value remains unchanged."
                            ]
                        },
                        explanations: [
                            "LocalDateTime is useful when the concept itself is local rather than globally identified."
                        ]
                    }
                ],
                commonCases: [
                    "Local appointments.",
                    "Office schedules.",
                    "Database columns explicitly modeled as local date-time values.",
                    "Report generation times where no zone is intrinsic to the stored value."
                ]
            },

            {
                title: "Converting LocalDateTime to a ZonedDateTime",
                definitions: [
                    "Core Definition: A LocalDateTime can be interpreted within a specific time zone to produce a ZonedDateTime.",
                    "Technical Definition: atZone associates a ZoneId with a LocalDateTime according to the zone's historical and current offset rules, including special handling of daylight-saving gaps and overlaps.",
                    "Beginner-Friendly Explanation: Adding a time zone tells Java where the local date and time actually occurs."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Attach a zone.",
                            code: `LocalDateTime local =
    LocalDateTime.of(2026, 8, 30, 14, 30);

ZonedDateTime zoned =
    local.atZone(ZoneId.of("Asia/Manila"));`,
                            explanations: [
                                "local contains no zone.",
                                "atZone attaches Asia/Manila.",
                                "The resulting object includes both zone and resolved offset."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Attaching Asia/Manila to a local date-time.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDateTime local =
            LocalDateTime.of(2026, 8, 30, 14, 30);

        ZonedDateTime zoned =
            local.atZone(ZoneId.of("Asia/Manila"));

        System.out.println(zoned);
    }
}`,
                                explanations: [
                                    "The local date-time is interpreted using Asia/Manila rules.",
                                    "Asia/Manila currently uses a +08:00 offset.",
                                    "The resulting value contains the region ID and offset."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T14:30+08:00[Asia/Manila]`,
                            explanations: [
                                "The zone is Asia/Manila.",
                                "The resolved offset for the represented date is +08:00."
                            ]
                        },
                        explanations: [
                            "This conversion is useful when an application first receives a local business date-time and must interpret it in a known geographic zone."
                        ]
                    }
                ],
                commonCases: [
                    "Converting scheduled local appointments into precise moments.",
                    "Processing user-entered date-time values with a known user zone.",
                    "Cross-system scheduling."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using LocalDateTime as a global timestamp.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `LocalDateTime timestamp =
    LocalDateTime.of(2026, 8, 30, 14, 30);`,
                                explanations: [
                                    "The value lacks zone or offset information.",
                                    "It cannot by itself determine a unique instant globally."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `ZonedDateTime timestamp =
    LocalDateTime.of(2026, 8, 30, 14, 30)
        .atZone(ZoneId.of("Asia/Manila"));`,
                                explanations: [
                                    "The local date-time is interpreted within a specific region.",
                                    "The resulting ZonedDateTime identifies the corresponding instant."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: ask whether the timestamp must identify exactly one moment worldwide. If yes, use an Instant or an appropriately zone-aware type."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "LocalDateTime Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/LocalDateTime.html",
                    "Java Date-Time Tutorial: LocalDateTime - https://docs.oracle.com/javase/tutorial/datetime/iso/datetime.html"
                ]
            }
        ]
    },

    {
        title: "5. ZonedDateTime, ZoneId, and ZoneOffset",
        definitions: [
            "Core Definition: ZonedDateTime represents a date and time associated with a time zone, while ZoneId identifies time-zone rules and ZoneOffset represents a concrete offset from UTC.",
            "Technical Definition: ZoneId identifies a region-based set of ZoneRules or a fixed offset; ZonedDateTime combines local date-time, zone, and resolved offset; ZoneOffset represents a fixed numerical difference from UTC/Greenwich.",
            "Beginner-Friendly Explanation: ZoneId answers 'which place/rules?', ZoneOffset answers 'how far from UTC?', and ZonedDateTime combines those ideas with a date and clock time."
        ],
        lists: [
            {
                title: "ZoneId",
                definitions: [
                    "Core Definition: ZoneId identifies a time zone such as Europe/Paris or Asia/Manila.",
                    "Technical Definition: ZoneId represents a time-zone ID used to obtain rules for converting between Instant and LocalDateTime, including region-based changes over history and daylight-saving transitions.",
                    "Beginner-Friendly Explanation: ZoneId tells Java which geographic time-zone rules to use."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Creating a region ZoneId.",
                            code: `ZoneId zone = ZoneId.of("Asia/Manila");`,
                            explanations: [
                                "`ZoneId.of` validates and resolves the supplied zone ID.",
                                "The result represents the region's time-zone rules."
                            ]
                        },
                        {
                            description: "Obtaining the system default zone.",
                            code: `ZoneId zone = ZoneId.systemDefault();`,
                            explanations: [
                                "The value is derived from the runtime environment's configured default.",
                                "It is environment-dependent."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Comparing two zones for the same local date-time.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDateTime local =
            LocalDateTime.of(2026, 8, 30, 14, 30);

        ZonedDateTime manila =
            local.atZone(ZoneId.of("Asia/Manila"));

        ZonedDateTime paris =
            local.atZone(ZoneId.of("Europe/Paris"));

        System.out.println(manila);
        System.out.println(paris);
    }
}`,
                                explanations: [
                                    "The same local clock reading is interpreted in two geographic zones.",
                                    "Each zone applies its own rules.",
                                    "The resulting offsets may differ."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T14:30+08:00[Asia/Manila]
2026-08-30T14:30+02:00[Europe/Paris]`,
                            explanations: [
                                "The local clock reading is the same.",
                                "The resolved offsets differ because the zones have different UTC relationships on that date."
                            ]
                        },
                        explanations: [
                            "This illustrates why a local date-time without a zone does not uniquely describe one global instant."
                        ]
                    }
                ],
                commonCases: [
                    "International applications.",
                    "Flight and travel systems.",
                    "Scheduling across offices in different countries.",
                    "User-local event display."
                ]
            },

            {
                title: "ZonedDateTime",
                definitions: [
                    "Core Definition: ZonedDateTime represents a date and time with a ZoneId and the corresponding offset.",
                    "Technical Definition: ZonedDateTime is an immutable date-time object based on ISO chronology that stores local date-time, zone ID, and resolved offset and can represent the corresponding instant on the time line.",
                    "Beginner-Friendly Explanation: ZonedDateTime is the complete date-time value when location/time-zone rules matter."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Creating a zone-aware value.",
                            code: `ZonedDateTime value =
    ZonedDateTime.of(
        2026,
        8,
        30,
        14,
        30,
        0,
        0,
        ZoneId.of("Asia/Manila")
    );`,
                            explanations: [
                                "The first components specify date and time.",
                                "The last argument specifies the zone.",
                                "The zone rules determine the applicable offset."
                            ]
                        },
                        {
                            description: "Converting an instant to a zone.",
                            code: `ZonedDateTime local =
    instant.atZone(ZoneId.of("Asia/Manila"));`,
                            explanations: [
                                "The Instant remains the same global moment.",
                                "The zone controls how that moment is displayed locally."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Convert a global instant into different local zones.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        Instant instant =
            Instant.parse("2026-08-30T06:30:00Z");

        ZonedDateTime manila =
            instant.atZone(ZoneId.of("Asia/Manila"));

        ZonedDateTime paris =
            instant.atZone(ZoneId.of("Europe/Paris"));

        System.out.println(manila);
        System.out.println(paris);
    }
}`,
                                explanations: [
                                    "Instant establishes one exact global moment.",
                                    "atZone renders the same instant in Asia/Manila.",
                                    "The same instant is separately rendered in Europe/Paris.",
                                    "The local clock readings differ while the instant remains identical."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T14:30+08:00[Asia/Manila]
2026-08-30T08:30+02:00[Europe/Paris]`,
                            explanations: [
                                "Both values represent 2026-08-30T06:30:00Z.",
                                "Only their local representations differ."
                            ]
                        },
                        explanations: [
                            "This is a fundamental pattern for international systems: store or communicate an instant and render it in a user-appropriate zone."
                        ]
                    }
                ],
                commonCases: [
                    "Global scheduling.",
                    "Conference meetings across countries.",
                    "Event timestamps displayed in local time.",
                    "Travel and logistics systems."
                ]
            },

            {
                title: "ZoneOffset",
                definitions: [
                    "Core Definition: ZoneOffset represents a fixed offset from UTC/Greenwich.",
                    "Technical Definition: ZoneOffset is a ZoneId subclass representing a fixed number of seconds east or west of UTC, such as +08:00 or -05:00.",
                    "Beginner-Friendly Explanation: ZoneOffset is the exact UTC difference at a particular point, such as UTC+8."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Creating a fixed offset.",
                            code: `ZoneOffset offset = ZoneOffset.of("+08:00");`,
                            explanations: [
                                "The string expresses eight hours ahead of UTC.",
                                "The result is fixed and does not have geographic DST rules."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Offset-based date-time.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.OffsetDateTime;
import java.time.ZoneOffset;

public class Main {
    public static void main(String[] args) {
        OffsetDateTime value =
            OffsetDateTime.of(
                2026,
                8,
                30,
                14,
                30,
                0,
                0,
                ZoneOffset.of("+08:00")
            );

        System.out.println(value);
    }
}`,
                                explanations: [
                                    "The local date-time is combined with a fixed +08:00 offset.",
                                    "No geographic ZoneId is stored in the OffsetDateTime."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T14:30+08:00`,
                            explanations: [
                                "The offset is displayed directly as +08:00."
                            ]
                        },
                        explanations: [
                            "OffsetDateTime is useful when an external protocol provides an explicit offset and geographic zone rules are not required."
                        ]
                    }
                ],
                commonCases: [
                    "ISO-8601 timestamps exchanged through APIs.",
                    "Protocol messages containing explicit UTC offsets.",
                    "Database or message values that retain an offset but not a region zone."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using a fixed offset when a geographic time zone is required.",
                        codeExamples: [
                            {
                                description: "Potentially incorrect",
                                code: `ZoneOffset offset = ZoneOffset.of("+01:00");`,
                                explanations: [
                                    "The value only represents a fixed offset.",
                                    "It does not identify a city's historical or daylight-saving rules."
                                ]
                            },
                            {
                                description: "Correct for geographic rules",
                                code: `ZoneId zone = ZoneId.of("Europe/Paris");`,
                                explanations: [
                                    "A region ID supplies the rule set for that geographic location."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: determine whether the requirement is 'UTC offset' or 'geographic time zone'. They are related but not interchangeable concepts."
                        ]
                    },
                    {
                        description: "Assuming the same local date-time means the same instant in every zone.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `LocalDateTime local =
    LocalDateTime.of(2026, 8, 30, 14, 30);`,
                                explanations: [
                                    "Without a zone or offset, this does not identify a unique instant."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `ZonedDateTime value =
    local.atZone(ZoneId.of("Asia/Manila"));`,
                                explanations: [
                                    "The zone provides the missing geographic temporal context."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: when comparing timestamps from multiple countries, normalize them to Instant before comparing global chronology."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "ZonedDateTime Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/ZonedDateTime.html",
                    "ZoneId Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/ZoneId.html",
                    "ZoneOffset Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/ZoneOffset.html",
                    "Java Date-Time Tutorial: Time Zone and Offset - https://docs.oracle.com/javase/tutorial/datetime/iso/zone.html"
                ]
            }
        ]
    },

    {
        title: "6. Instant",
        definitions: [
            "Core Definition: Instant represents a single point on the global time line.",
            "Technical Definition: Instant is an immutable temporal value measured relative to the Java/ISO epoch of 1970-01-01T00:00:00Z using seconds and nanoseconds and is suitable for machine timestamps.",
            "Beginner-Friendly Explanation: Instant answers 'exactly when did this happen worldwide?' rather than 'what time was it on a particular local clock?'"
        ],
        lists: [
            {
                title: "Creating Instant",
                definitions: [
                    "Core Definition: Instant can be obtained from the current clock, parsed from an ISO-8601 UTC representation, or derived from other date-time types.",
                    "Technical Definition: Instant.now obtains a current time-line point from a Clock, while Instant.parse parses ISO-8601 representations with UTC offsets such as Z.",
                    "Beginner-Friendly Explanation: Instant is useful for timestamps that must be comparable everywhere."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Parse a fixed instant.",
                            code: `Instant instant =
    Instant.parse("2026-08-30T06:30:00Z");`,
                            explanations: [
                                "The Z suffix means UTC.",
                                "The resulting value identifies one exact time-line point."
                            ]
                        },
                        {
                            description: "Create an instant from epoch seconds.",
                            code: `Instant instant =
    Instant.ofEpochSecond(0);`,
                            explanations: [
                                "Epoch second zero corresponds to 1970-01-01T00:00:00Z.",
                                "The value is represented as an Instant."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Comparing two global timestamps.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Instant;

public class Main {
    public static void main(String[] args) {
        Instant first =
            Instant.parse("2026-08-30T06:30:00Z");

        Instant second =
            Instant.parse("2026-08-30T07:00:00Z");

        System.out.println(first);
        System.out.println(second);
        System.out.println(first.isBefore(second));
    }
}`,
                                explanations: [
                                    "Both values are represented directly on the global timeline.",
                                    "The second value is 30 minutes after the first.",
                                    "isBefore compares the actual instants."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T06:30:00Z
2026-08-30T07:00:00Z
true`,
                            explanations: [
                                "The first instant occurs before the second.",
                                "The UTC representation makes the values directly comparable."
                            ]
                        },
                        explanations: [
                            "Instant is commonly appropriate for audit timestamps, event logs, distributed systems, and persistence where an exact moment is required."
                        ]
                    },
                    {
                        description: "Converting an Instant to a user zone.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Instant;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        Instant instant =
            Instant.parse("2026-08-30T06:30:00Z");

        ZonedDateTime local =
            instant.atZone(ZoneId.of("Asia/Manila"));

        System.out.println(local);
    }
}`,
                                explanations: [
                                    "Instant stays fixed as the global moment.",
                                    "atZone converts that moment to local calendar and clock values using the specified zone."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T14:30+08:00[Asia/Manila]`,
                            explanations: [
                                "06:30 UTC corresponds to 14:30 at UTC+8."
                            ]
                        },
                        explanations: [
                            "This pattern is common when a server stores Instants and the UI displays them using each user's time zone."
                        ]
                    }
                ],
                commonCases: [
                    "Audit logs.",
                    "Created-at and updated-at timestamps.",
                    "Distributed-system events.",
                    "Message timestamps.",
                    "Database persistence of global events."
                ]
            },

            {
                title: "Epoch Seconds and Milliseconds",
                definitions: [
                    "Core Definition: Epoch-based representations express an Instant as a numeric offset from the Unix/Java epoch.",
                    "Technical Definition: Instant exposes conversion methods involving epoch seconds and epoch milliseconds, representing elapsed time relative to 1970-01-01T00:00:00Z.",
                    "Beginner-Friendly Explanation: Instead of writing a date, you can store the number of milliseconds or seconds since January 1, 1970."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Epoch milliseconds.",
                            code: `Instant instant =
    Instant.ofEpochMilli(0);

long millis = instant.toEpochMilli();`,
                            explanations: [
                                "Epoch millisecond zero is the Java epoch.",
                                "toEpochMilli converts the Instant back into an epoch millisecond value."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Converting between epoch milliseconds and Instant.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Instant;

public class Main {
    public static void main(String[] args) {
        Instant instant = Instant.ofEpochMilli(0);

        System.out.println(instant);
        System.out.println(instant.toEpochMilli());
    }
}`,
                                explanations: [
                                    "Epoch millisecond zero maps to the Java epoch.",
                                    "toEpochMilli returns zero."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `1970-01-01T00:00:00Z
0`,
                            explanations: [
                                "The epoch is defined as 1970-01-01T00:00:00Z.",
                                "Zero milliseconds from that reference corresponds to the epoch."
                            ]
                        },
                        explanations: [
                            "Epoch conversion is useful at application boundaries, but Instant is generally easier to reason about inside domain logic."
                        ]
                    }
                ],
                commonCases: [
                    "REST APIs using Unix timestamps.",
                    "Legacy data interchange.",
                    "Database or message formats using epoch milliseconds."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Treating epoch seconds as epoch milliseconds.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Instant instant =
    Instant.ofEpochMilli(1_000_000_000);`,
                                explanations: [
                                    "The numeric value is interpreted as milliseconds.",
                                    "If the external system actually supplied seconds, the resulting instant is drastically different."
                                ]
                            },
                            {
                                description: "Correct when input is seconds",
                                code: `Instant instant =
    Instant.ofEpochSecond(1_000_000_000);`,
                                explanations: [
                                    "ofEpochSecond is the correct factory when the external value is in seconds."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: explicitly document the unit at every API boundary: seconds, milliseconds, microseconds, or another unit."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Instant Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/Instant.html",
                    "Java Date-Time Tutorial: Instant - https://docs.oracle.com/javase/tutorial/datetime/iso/instant.html"
                ]
            }
        ]
    },

    {
        title: "7. Duration and Period",
        definitions: [
            "Core Definition: Duration and Period represent amounts of time, but Duration is time-based while Period is date-based.",
            "Technical Definition: Duration models an amount using seconds and nanoseconds, whereas Period models ISO calendar amounts in years, months, and days.",
            "Beginner-Friendly Explanation: Duration is for 'how many hours/minutes/seconds elapsed?' while Period is for 'how many years/months/days on the calendar?'"
        ],
        lists: [
            {
                title: "Duration",
                definitions: [
                    "Core Definition: Duration represents an amount of time based on seconds and nanoseconds.",
                    "Technical Definition: Duration is a time-based amount implementing TemporalAmount and storing seconds and nanoseconds, with one supported notion of a day equal to exactly 24 hours.",
                    "Beginner-Friendly Explanation: Use Duration for elapsed time such as 90 minutes or 24 hours."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Create a Duration from minutes.",
                            code: `Duration duration = Duration.ofMinutes(90);`,
                            explanations: [
                                "The factory expresses an exact time-based amount.",
                                "90 minutes equals 5,400 seconds."
                            ]
                        },
                        {
                            description: "Measure time between instants.",
                            code: `Duration elapsed = Duration.between(start, end);`,
                            explanations: [
                                "The two temporal values must support the required time-based comparison.",
                                "For Instants, the result represents exact elapsed time."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Calculating elapsed time between Instants.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Duration;
import java.time.Instant;

public class Main {
    public static void main(String[] args) {
        Instant start =
            Instant.parse("2026-08-30T06:00:00Z");

        Instant end =
            Instant.parse("2026-08-30T07:30:00Z");

        Duration elapsed =
            Duration.between(start, end);

        System.out.println(elapsed.toMinutes());
        System.out.println(elapsed.toSeconds());
    }
}`,
                                explanations: [
                                    "The first instant occurs at 06:00 UTC.",
                                    "The second occurs at 07:30 UTC.",
                                    "Duration.between calculates the exact elapsed interval.",
                                    "The result is converted to minutes and seconds."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `90
5400`,
                            explanations: [
                                "The elapsed interval is 90 minutes.",
                                "90 minutes equals 5,400 seconds."
                            ]
                        },
                        explanations: [
                            "Duration is ideal when elapsed-time semantics are important."
                        ]
                    }
                ],
                commonCases: [
                    "Timeouts.",
                    "Performance measurements.",
                    "Task execution intervals.",
                    "Event-to-event elapsed time.",
                    "Network and scheduling intervals."
                ]
            },

            {
                title: "Period",
                definitions: [
                    "Core Definition: Period represents a calendar-based amount of years, months, and days.",
                    "Technical Definition: Period is an ISO-8601 date-based amount containing year, month, and day components and is intended for date-based calculations.",
                    "Beginner-Friendly Explanation: Period is appropriate for concepts like '2 years, 3 months, and 5 days'."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Create a Period.",
                            code: `Period period = Period.ofMonths(3);`,
                            explanations: [
                                "The period contains three calendar months.",
                                "It is not interpreted as a fixed number of seconds."
                            ]
                        },
                        {
                            description: "Calculate a Period between dates.",
                            code: `Period period = Period.between(start, end);`,
                            explanations: [
                                "The calculation is date-based.",
                                "The result is expressed in years, months, and days."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Calculate the age-like calendar difference.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;
import java.time.Period;

public class Main {
    public static void main(String[] args) {
        LocalDate start =
            LocalDate.of(2020, 8, 30);

        LocalDate end =
            LocalDate.of(2026, 8, 30);

        Period period =
            Period.between(start, end);

        System.out.println(period.getYears());
        System.out.println(period.getMonths());
        System.out.println(period.getDays());
    }
}`,
                                explanations: [
                                    "The start and end dates are six calendar years apart.",
                                    "Period.between calculates the date-based difference.",
                                    "The resulting year component is 6."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `6
0
0`,
                            explanations: [
                                "The dates have identical month and day values six years apart.",
                                "Therefore the period is six years and zero remaining months or days."
                            ]
                        },
                        explanations: [
                            "Period is appropriate for calendar-based concepts such as ages, contract durations, and anniversary calculations."
                        ]
                    }
                ],
                commonCases: [
                    "Age calculations.",
                    "Contract periods.",
                    "Subscription terms.",
                    "Calendar-based business rules."
                ]
            },

            {
                title: "Duration versus Period around Time-Zone Changes",
                definitions: [
                    "Core Definition: Duration and Period can produce different results when applied to zone-aware date-times around daylight-saving transitions.",
                    "Technical Definition: Duration adds exact seconds, while Period adds calendar-based fields such as days and attempts to maintain the local-time concept when applied to ZonedDateTime.",
                    "Beginner-Friendly Explanation: One 'day' can mean exactly 24 hours or the next calendar day, depending on whether you use Duration or Period."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Conceptual comparison.",
                            code: `ZonedDateTime start =
    ZonedDateTime.of(
        2026,
        3,
        29,
        12,
        0,
        0,
        0,
        ZoneId.of("Europe/Paris")
    );

ZonedDateTime byPeriod =
    start.plus(Period.ofDays(1));

ZonedDateTime byDuration =
    start.plus(Duration.ofDays(1));`,
                            explanations: [
                                "The same starting ZonedDateTime is transformed using two different temporal amounts.",
                                "Period means one calendar day.",
                                "Duration.ofDays(1) means exactly 24 hours."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Why Period and Duration are conceptually different.",
                        codeExamples: [
                            {
                                description: "Comparison",
                                code: `Period.ofDays(1);
Duration.ofDays(1);`,
                                explanations: [
                                    "Period.ofDays(1) expresses one calendar day.",
                                    "Duration.ofDays(1) expresses exactly 24 hours."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Period: P1D
Duration: PT24H`,
                            explanations: [
                                "P1D is the ISO-style textual form for one day as a Period.",
                                "PT24H is the ISO-style textual form for 24 hours as a Duration."
                            ]
                        },
                        explanations: [
                            "The distinction is essential when handling daylight-saving transitions."
                        ]
                    }
                ],
                commonCases: [
                    "International scheduling.",
                    "Travel applications.",
                    "Billing periods.",
                    "SLA calculations.",
                    "Calendar reminders."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using Duration for a calendar-month requirement.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Duration duration = Duration.ofDays(30);`,
                                explanations: [
                                    "Thirty days is a fixed time duration.",
                                    "It is not equivalent to one calendar month."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Period period = Period.ofMonths(1);`,
                                explanations: [
                                    "One calendar month is represented semantically as a Period."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: identify whether the requirement is measured by elapsed seconds or by calendar units."
                        ]
                    },
                    {
                        description: "Expecting Period to provide hours.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Period period = Period.ofDays(2);
// period.toHours();`,
                                explanations: [
                                    "Period is date-based and does not provide a direct time-duration meaning in hours."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Duration duration = Duration.ofHours(48);`,
                                explanations: [
                                    "Duration is the correct class for hour-based elapsed time."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: use the unit semantics of the requirement to select Period or Duration."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Duration Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/Duration.html",
                    "Period Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/Period.html",
                    "Java Date-Time Tutorial: Period and Duration - https://docs.oracle.com/javase/tutorial/datetime/iso/period.html"
                ]
            }
        ]
    },

    {
        title: "8. DateTimeFormatter: Formatting and Parsing",
        definitions: [
            "Core Definition: DateTimeFormatter converts Java date-time objects to text and parses text into date-time objects.",
            "Technical Definition: DateTimeFormatter provides immutable, thread-safe formatters based on predefined ISO/localized formats or explicit formatting patterns and can parse or print temporal values.",
            "Beginner-Friendly Explanation: Formatting turns a date into text, while parsing turns properly formatted text back into a Java date-time object."
        ],
        lists: [
            {
                title: "Predefined Formatters",
                definitions: [
                    "Core Definition: Predefined formatters provide standard representations such as ISO_LOCAL_DATE and ISO_INSTANT.",
                    "Technical Definition: DateTimeFormatter exposes formatter constants for common ISO-8601 and related representations.",
                    "Beginner-Friendly Explanation: Java already supplies many safe standard formats so you do not have to invent your own pattern."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Formatting with ISO_LOCAL_DATE.",
                            code: `LocalDate date =
    LocalDate.of(2026, 8, 30);

String text =
    DateTimeFormatter.ISO_LOCAL_DATE.format(date);`,
                            explanations: [
                                "ISO_LOCAL_DATE formats a LocalDate using ISO-8601 style.",
                                "The result is text rather than another date object."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Format a LocalDate using ISO format.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        LocalDate date =
            LocalDate.of(2026, 8, 30);

        String text =
            date.format(DateTimeFormatter.ISO_LOCAL_DATE);

        System.out.println(text);
    }
}`,
                                explanations: [
                                    "The date is created as a LocalDate.",
                                    "format applies the ISO formatter.",
                                    "The result is a String."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30`,
                            explanations: [
                                "ISO_LOCAL_DATE uses year-month-day notation."
                            ]
                        },
                        explanations: [
                            "Standard formatters are preferable when an established machine-readable format is required."
                        ]
                    }
                ],
                commonCases: [
                    "API payloads.",
                    "Configuration files.",
                    "Log timestamps.",
                    "Database-compatible text representations."
                ]
            },

            {
                title: "Custom Formatting Patterns",
                definitions: [
                    "Core Definition: A custom formatter uses a pattern to control the textual representation of a date or time.",
                    "Technical Definition: DateTimeFormatter.ofPattern creates a formatter from pattern letters whose meanings are defined by the Java date-time formatting specification.",
                    "Beginner-Friendly Explanation: A pattern lets you decide whether a date looks like `30/08/2026`, `August 30, 2026`, or another supported form."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Custom date formatter.",
                            code: `DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("dd/MM/yyyy");

String text =
    LocalDate.of(2026, 8, 30).format(formatter);`,
                            explanations: [
                                "`dd` represents a two-digit day.",
                                "`MM` represents a two-digit month.",
                                "`yyyy` represents the year.",
                                "format creates the matching text."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Formatting a date and time for a report.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        LocalDateTime value =
            LocalDateTime.of(2026, 8, 30, 14, 35);

        DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern(
                "dd/MM/yyyy HH:mm"
            );

        System.out.println(value.format(formatter));
    }
}`,
                                explanations: [
                                    "The date-time is fixed for deterministic output.",
                                    "`dd/MM/yyyy` formats the calendar date.",
                                    "`HH:mm` formats the 24-hour time.",
                                    "format returns a String."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `30/08/2026 14:35`,
                            explanations: [
                                "The date is printed day/month/year.",
                                "The time is printed using a 24-hour clock."
                            ]
                        },
                        explanations: [
                            "Custom formatting is suitable for presentation and for matching a required external representation."
                        ]
                    }
                ],
                commonCases: [
                    "Human-readable reports.",
                    "Forms.",
                    "Legacy integration.",
                    "Localized application displays."
                ]
            },

            {
                title: "Parsing Text into Date-Time Objects",
                definitions: [
                    "Core Definition: Parsing converts compatible text into a typed Java date-time object.",
                    "Technical Definition: DateTimeFormatter and temporal parse methods interpret text according to predefined or custom grammar and produce a temporal object when the input is valid.",
                    "Beginner-Friendly Explanation: Parsing lets Java turn text such as `30/08/2026` into a real LocalDate."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Parse a custom date.",
                            code: `DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("dd/MM/yyyy");

LocalDate date =
    LocalDate.parse("30/08/2026", formatter);`,
                            explanations: [
                                "The formatter defines the expected text structure.",
                                "LocalDate.parse interprets the input.",
                                "The result is a typed LocalDate."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Parse a user-style date.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern("dd/MM/yyyy");

        LocalDate date =
            LocalDate.parse("30/08/2026", formatter);

        System.out.println(date);
    }
}`,
                                explanations: [
                                    "The pattern expects day/month/year.",
                                    "The input matches the pattern.",
                                    "The resulting LocalDate uses Java's internal ISO representation."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30`,
                            explanations: [
                                "The parsed LocalDate prints itself in ISO year-month-day form even though the input used day/month/year."
                            ]
                        },
                        explanations: [
                            "Parsing separates external representation from internal typed representation."
                        ]
                    }
                ],
                commonCases: [
                    "HTML form input.",
                    "CSV data.",
                    "JSON values.",
                    "Legacy file formats.",
                    "Command-line arguments."
                ]
            },

            {
                title: "Locale-Aware Formatting",
                definitions: [
                    "Core Definition: Locale-aware formatting produces textual date-time representations appropriate to a specified language and regional conventions.",
                    "Technical Definition: DateTimeFormatter can be configured with Locale, allowing month names, day names, and localized patterns to reflect cultural conventions.",
                    "Beginner-Friendly Explanation: Locale allows the same date to be displayed differently for users in different languages or regions."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Formatting with Locale.",
                            code: `DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern(
        "dd MMMM yyyy",
        Locale.ENGLISH
    );`,
                            explanations: [
                                "The pattern requests a full month name.",
                                "Locale.ENGLISH determines the language for that textual month."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Localized English month display.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Locale;

public class Main {
    public static void main(String[] args) {
        LocalDate date =
            LocalDate.of(2026, 8, 30);

        DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern(
                "dd MMMM yyyy",
                Locale.ENGLISH
            );

        System.out.println(date.format(formatter));
    }
}`,
                                explanations: [
                                    "MMMM requests the full textual month.",
                                    "Locale.ENGLISH determines that August is printed in English."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `30 August 2026`,
                            explanations: [
                                "The formatter expands AUGUST into the English month name."
                            ]
                        },
                        explanations: [
                            "For user interfaces, locale-sensitive formatting should generally be separated from storage and business logic."
                        ]
                    }
                ],
                commonCases: [
                    "International websites.",
                    "Localized reports.",
                    "Multilingual desktop applications.",
                    "Global e-commerce applications."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Confusing MM with mm.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("dd/mm/yyyy");`,
                                explanations: [
                                    "In pattern syntax, lowercase m represents minutes, not months.",
                                    "The pattern therefore does not mean day/month/year."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `DateTimeFormatter formatter =
    DateTimeFormatter.ofPattern("dd/MM/yyyy");`,
                                explanations: [
                                    "Uppercase M represents month-of-year."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: consult the DateTimeFormatter pattern table whenever a formatted result looks incorrect."
                        ]
                    },
                    {
                        description: "Parsing text with the wrong date-time type.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `LocalDate.parse("2026-08-30T14:30");`,
                                explanations: [
                                    "The input contains both date and time.",
                                    "LocalDate represents only a date."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `LocalDateTime.parse("2026-08-30T14:30");`,
                                explanations: [
                                    "LocalDateTime matches the information present in the text."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: select the target class based on which temporal fields exist in the input."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "DateTimeFormatter Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/format/DateTimeFormatter.html",
                    "Java Date-Time Tutorial: Parsing and Formatting - https://docs.oracle.com/javase/tutorial/datetime/iso/format.html",
                    "Java DateTimeFormatter Pattern Table - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/format/DateTimeFormatter.html"
                ]
            }
        ]
    },

    {
        title: "9. TemporalAdjuster and Temporal Queries",
        definitions: [
            "Core Definition: TemporalAdjuster and TemporalQuery provide reusable abstractions for manipulating and interrogating temporal values.",
            "Technical Definition: TemporalAdjuster represents a rule for modifying a Temporal, while TemporalQuery represents a strategy for extracting information from a TemporalAccessor.",
            "Beginner-Friendly Explanation: An adjuster describes how to change a date, while a query describes how to ask a date or time a particular question."
        ],
        lists: [
            {
                title: "Built-In TemporalAdjusters",
                definitions: [
                    "Core Definition: Built-in TemporalAdjusters provide reusable date rules such as first day of month, last day of month, next Monday, and previous Friday.",
                    "Technical Definition: TemporalAdjusters supplies static factory methods returning TemporalAdjuster implementations compatible with suitable temporal types.",
                    "Beginner-Friendly Explanation: Java provides ready-made date rules so you do not have to write them from scratch."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "First day of month.",
                            code: `LocalDate first =
    date.with(TemporalAdjusters.firstDayOfMonth());`,
                            explanations: [
                                "firstDayOfMonth creates the adjustment rule.",
                                "with applies the rule."
                            ]
                        },
                        {
                            description: "Next Friday.",
                            code: `LocalDate nextFriday =
    date.with(
        TemporalAdjusters.next(DayOfWeek.FRIDAY)
    );`,
                            explanations: [
                                "next creates a rule for the next Friday.",
                                "The resulting LocalDate is the next occurrence after the current date."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find the next Friday.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.temporal.TemporalAdjusters;

public class Main {
    public static void main(String[] args) {
        LocalDate date =
            LocalDate.of(2026, 8, 30);

        LocalDate nextFriday =
            date.with(
                TemporalAdjusters.next(DayOfWeek.FRIDAY)
            );

        System.out.println(nextFriday);
    }
}`,
                                explanations: [
                                    "August 30, 2026 is the starting date.",
                                    "next(FRIDAY) searches forward for the next Friday.",
                                    "A new LocalDate is returned."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-09-04`,
                            explanations: [
                                "September 4, 2026 is the next Friday after August 30, 2026."
                            ]
                        },
                        explanations: [
                            "TemporalAdjusters are especially useful in scheduling and recurring business processes."
                        ]
                    }
                ],
                commonCases: [
                    "Next business day.",
                    "Month-end processing.",
                    "Weekly schedules.",
                    "Recurring reports."
                ]
            },

            {
                title: "Temporal Queries",
                definitions: [
                    "Core Definition: TemporalQuery extracts a specific piece of information from a temporal object.",
                    "Technical Definition: TemporalQuery<R> is a functional interface whose queryFrom method derives application- or library-defined information from a TemporalAccessor.",
                    "Beginner-Friendly Explanation: A query is a reusable question you ask a date or time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Built-in query for zone.",
                            code: `ZoneId zone = value.query(TemporalQueries.zone());`,
                            explanations: [
                                "TemporalQueries.zone() provides a predefined query.",
                                "The result is the zone when the temporal contains one."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Querying the zone of ZonedDateTime.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.temporal.TemporalQueries;

public class Main {
    public static void main(String[] args) {
        ZonedDateTime value =
            ZonedDateTime.of(
                2026,
                8,
                30,
                14,
                30,
                0,
                0,
                ZoneId.of("Asia/Manila")
            );

        ZoneId zone =
            value.query(TemporalQueries.zone());

        System.out.println(zone);
    }
}`,
                                explanations: [
                                    "The ZonedDateTime contains Asia/Manila.",
                                    "The zone query extracts that information.",
                                    "The result is a ZoneId."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Asia/Manila`,
                            explanations: [
                                "The query extracts the region ID from the ZonedDateTime."
                            ]
                        },
                        explanations: [
                            "Queries are more important when building generic temporal libraries than for simple application code."
                        ]
                    }
                ],
                commonCases: [
                    "Generic date-time utility libraries.",
                    "Framework code.",
                    "Reusable temporal abstractions."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Applying an inappropriate adjuster.",
                        codeExamples: [
                            {
                                description: "Potentially incorrect",
                                code: `LocalTime time = LocalTime.of(14, 30);

// An adjuster designed around a calendar date
// may not make semantic sense here.`,
                                explanations: [
                                    "Not every calendar-oriented adjustment is meaningful for LocalTime.",
                                    "Adjusters should match the temporal type and business semantics."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `LocalDate date = LocalDate.of(2026, 8, 30);

LocalDate result =
    date.with(TemporalAdjusters.lastDayOfMonth());`,
                                explanations: [
                                    "The adjuster is appropriate for a date."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: verify both the type and semantic assumptions of a TemporalAdjuster before applying it."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "TemporalAdjuster Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/temporal/TemporalAdjuster.html",
                    "TemporalQuery Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/temporal/TemporalQuery.html",
                    "TemporalAdjusters Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/temporal/TemporalAdjusters.html"
                ]
            }
        ]
    },

    {
        title: "10. Clock and Testable Current Time",
        definitions: [
            "Core Definition: Clock provides an abstraction for obtaining the current instant and associated time-zone interpretation.",
            "Technical Definition: java.time.Clock is an abstract class implementing InstantSource and provides pluggable system, fixed, offset, and other clock implementations for obtaining current temporal values.",
            "Beginner-Friendly Explanation: Clock lets your program ask for the current time without hard-wiring every test to the real wall clock."
        ],
        lists: [
            {
                title: "System Clock",
                definitions: [
                    "Core Definition: A system clock obtains time from the runtime environment's clock.",
                    "Technical Definition: Clock.systemUTC and Clock.system(ZoneId) provide clock instances tied to system time and the specified zone.",
                    "Beginner-Friendly Explanation: This is how production code can use the real current time."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Create a UTC clock.",
                            code: `Clock clock = Clock.systemUTC();`,
                            explanations: [
                                "The clock uses UTC for its zone context.",
                                "It obtains the current instant from the system."
                            ]
                        },
                        {
                            description: "Current date using a clock.",
                            code: `LocalDate date =
    LocalDate.now(clock);`,
                            explanations: [
                                "LocalDate obtains its current value from the supplied Clock.",
                                "Using a Clock makes the source of current time explicit."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Using a fixed clock for deterministic execution.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;

public class Main {
    public static void main(String[] args) {
        Instant fixedInstant =
            Instant.parse("2026-08-30T06:30:00Z");

        Clock clock =
            Clock.fixed(
                fixedInstant,
                ZoneId.of("Asia/Manila")
            );

        LocalDate date =
            LocalDate.now(clock);

        System.out.println(date);
    }
}`,
                                explanations: [
                                    "A fixed instant is chosen for reproducibility.",
                                    "Clock.fixed always supplies that instant.",
                                    "The clock uses Asia/Manila for local interpretation.",
                                    "LocalDate.now(clock) therefore produces a deterministic date."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30`,
                            explanations: [
                                "06:30 UTC corresponds to 14:30 in Asia/Manila on August 30, 2026.",
                                "The fixed clock ensures that the output never changes between runs."
                            ]
                        },
                        explanations: [
                            "Fixed clocks are particularly valuable in unit tests for billing dates, expiration logic, token validity, and scheduled operations."
                        ]
                    }
                ],
                commonCases: [
                    "Unit testing.",
                    "Integration testing.",
                    "Date-dependent business rules.",
                    "Deterministic demonstrations."
                ]
            },

            {
                title: "Fixed Clock",
                definitions: [
                    "Core Definition: A fixed Clock always returns the same instant.",
                    "Technical Definition: Clock.fixed creates a Clock whose currentInstant is permanently fixed to the supplied Instant.",
                    "Beginner-Friendly Explanation: A fixed clock lets you freeze time for testing."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Fixed clock.",
                            code: `Clock clock =
    Clock.fixed(
        Instant.parse("2026-08-30T00:00:00Z"),
        ZoneOffset.UTC
    );`,
                            explanations: [
                                "Instant.parse defines the frozen moment.",
                                "UTC is used as the clock's zone.",
                                "Calls to current-time methods using this clock remain deterministic."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Testing expiration logic with a fixed clock.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;

public class Main {
    public static void main(String[] args) {
        Clock clock =
            Clock.fixed(
                Instant.parse("2026-08-30T00:00:00Z"),
                ZoneOffset.UTC
            );

        Instant now = Instant.now(clock);

        System.out.println(now);
        System.out.println(Instant.now(clock));
    }
}`,
                                explanations: [
                                    "The clock is fixed.",
                                    "Both calls use the same clock.",
                                    "Neither result depends on actual wall-clock time."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T00:00:00Z
2026-08-30T00:00:00Z`,
                            explanations: [
                                "Both calls return the exact same instant because the Clock is fixed."
                            ]
                        },
                        explanations: [
                            "This pattern prevents flaky tests caused by calls to Instant.now() using the actual system clock."
                        ]
                    }
                ],
                commonCases: [
                    "Automated tests.",
                    "Date-sensitive unit tests.",
                    "Reproducing production incidents."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Calling now() directly inside business logic.",
                        codeExamples: [
                            {
                                description: "Problematic",
                                code: `public boolean expired(Instant deadline) {
    return Instant.now().isAfter(deadline);
}`,
                                explanations: [
                                    "The method is tied directly to the system clock.",
                                    "Tests cannot easily control the current time."
                                ]
                            },
                            {
                                description: "Improved",
                                code: `public boolean expired(
    Instant deadline,
    Clock clock
) {
    return Instant.now(clock).isAfter(deadline);
}`,
                                explanations: [
                                    "The clock is supplied by the caller.",
                                    "Production code can pass a system clock.",
                                    "Tests can pass a fixed clock."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inject Clock into time-sensitive domain services to make temporal behavior reproducible."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Clock Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/Clock.html",
                    "Java Date-Time Tutorial: Clock - https://docs.oracle.com/javase/tutorial/datetime/iso/clock.html"
                ]
            }
        ]
    },

    {
        title: "11. Specialized Date-Time Types: Year, YearMonth, and MonthDay",
        definitions: [
            "Core Definition: Specialized date-time classes represent partial calendar information when a full date is unnecessary.",
            "Technical Definition: Year represents a year, YearMonth represents a year and month, and MonthDay represents a month and day within the ISO calendar system.",
            "Beginner-Friendly Explanation: Java provides smaller date types for situations such as 'August every year', 'August 2026', or simply '2026'."
        ],
        lists: [
            {
                title: "Year",
                definitions: [
                    "Core Definition: Year represents a year without a month or day.",
                    "Technical Definition: java.time.Year is an immutable ISO-based temporal value representing a year, including the ISO concept of year zero.",
                    "Beginner-Friendly Explanation: Use Year when the year itself is the information you care about."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Create a Year.",
                            code: `Year year = Year.of(2026);`,
                            explanations: [
                                "The factory creates the year value.",
                                "No month or day is stored."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Checking leap-year behavior with Year.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Year;

public class Main {
    public static void main(String[] args) {
        Year year = Year.of(2028);

        System.out.println(year);
        System.out.println(year.isLeap());
    }
}`,
                                explanations: [
                                    "Year.of constructs the year.",
                                    "isLeap determines whether the year is a leap year under ISO rules."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2028
true`,
                            explanations: [
                                "2028 is a leap year."
                            ]
                        },
                        explanations: [
                            "Year is useful when day-level precision would be unnecessary."
                        ]
                    }
                ],
                commonCases: [
                    "Tax years.",
                    "Historical indexing.",
                    "Year-based reports."
                ]
            },

            {
                title: "YearMonth",
                definitions: [
                    "Core Definition: YearMonth represents a year and month without a day.",
                    "Technical Definition: YearMonth is an immutable ISO temporal object useful for month-based periods and calculations.",
                    "Beginner-Friendly Explanation: Use YearMonth for values like August 2026 when the exact day is not part of the data."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Create a YearMonth.",
                            code: `YearMonth month = YearMonth.of(2026, 8);`,
                            explanations: [
                                "The year is 2026.",
                                "August is month 8.",
                                "No day is stored."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Find the last date of a billing month.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.YearMonth;

public class Main {
    public static void main(String[] args) {
        YearMonth month =
            YearMonth.of(2026, 8);

        System.out.println(month);
        System.out.println(month.atEndOfMonth());
    }
}`,
                                explanations: [
                                    "YearMonth identifies August 2026.",
                                    "atEndOfMonth creates the final LocalDate in that month."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08
2026-08-31`,
                            explanations: [
                                "August 2026 ends on August 31."
                            ]
                        },
                        explanations: [
                            "YearMonth is useful when reporting or billing operates on calendar months rather than individual dates."
                        ]
                    }
                ],
                commonCases: [
                    "Billing periods.",
                    "Monthly reports.",
                    "Credit-card expiration month/year."
                ]
            },

            {
                title: "MonthDay",
                definitions: [
                    "Core Definition: MonthDay represents a month and day without a year.",
                    "Technical Definition: MonthDay is an immutable ISO date-time object representing month and day, suitable for recurring annual events such as birthdays.",
                    "Beginner-Friendly Explanation: MonthDay is ideal for something that happens every year on the same month and day."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Create a MonthDay.",
                            code: `MonthDay birthday =
    MonthDay.of(8, 30);`,
                            explanations: [
                                "The month is August.",
                                "The day is 30.",
                                "No year is stored."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Representing an annual birthday.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.MonthDay;

public class Main {
    public static void main(String[] args) {
        MonthDay birthday =
            MonthDay.of(8, 30);

        System.out.println(birthday);
    }
}`,
                                explanations: [
                                    "The MonthDay contains August 30 only.",
                                    "No birth year is required."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `--08-30`,
                            explanations: [
                                "MonthDay's ISO-style text uses a leading double hyphen followed by month and day."
                            ]
                        },
                        explanations: [
                            "This is often more semantically accurate than storing a fake year for a recurring annual event."
                        ]
                    }
                ],
                commonCases: [
                    "Birthdays.",
                    "Annual anniversaries.",
                    "Recurring holidays represented as month/day values."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using LocalDate with an artificial year for a recurring annual event.",
                        codeExamples: [
                            {
                                description: "Problematic",
                                code: `LocalDate birthday =
    LocalDate.of(2000, 8, 30);`,
                                explanations: [
                                    "A fabricated year can imply information that does not belong to the business concept.",
                                    "The chosen year may be misleading."
                                ]
                            },
                            {
                                description: "Better",
                                code: `MonthDay birthday =
    MonthDay.of(8, 30);`,
                                explanations: [
                                    "MonthDay represents exactly the information required."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging/design technique: avoid storing fictitious temporal fields merely because a larger type requires them."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Year Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/Year.html",
                    "YearMonth Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/YearMonth.html",
                    "MonthDay Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/MonthDay.html"
                ]
            }
        ]
    },

    {
        title: "12. Legacy java.util.Date and Calendar",
        definitions: [
            "Core Definition: java.util.Date and java.util.Calendar are older Java date/time APIs retained primarily for compatibility with existing software.",
            "Technical Definition: java.util.Date is a legacy date/time class whose many constructors and mutating accessors are deprecated, while Calendar is a mutable calendar abstraction predating java.time; modern applications should generally prefer java.time for new development.",
            "Beginner-Friendly Explanation: Date and Calendar are older Java time classes. You will still encounter them in existing applications and libraries, but new code should normally use java.time."
        ],
        lists: [
            {
                title: "java.util.Date",
                definitions: [
                    "Core Definition: Date represents a legacy date/time value centered on an epoch-millisecond model.",
                    "Technical Definition: java.util.Date represents a millisecond-based instant but exposes numerous obsolete calendar-oriented methods and constructors that have been deprecated in favor of Calendar and later java.time APIs.",
                    "Beginner-Friendly Explanation: Date is an old timestamp class that you may need when working with older code."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Legacy Date with current time.",
                            code: `Date date = new Date();`,
                            explanations: [
                                "The no-argument constructor obtains the current time.",
                                "The class uses the legacy Date representation."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Legacy Date to Instant conversion.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Instant;
import java.util.Date;

public class Main {
    public static void main(String[] args) {
        Date legacy =
            new Date(0);

        Instant modern =
            legacy.toInstant();

        System.out.println(legacy);
        System.out.println(modern);
    }
}`,
                                explanations: [
                                    "new Date(0) represents the epoch in the legacy API.",
                                    "toInstant converts it into the modern Instant type.",
                                    "The conversion preserves the represented instant."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Thu Jan 01 00:00:00 UTC 1970
1970-01-01T00:00:00Z`,
                            explanations: [
                                "The exact textual rendering of Date depends on the runtime's default time zone and formatting conventions.",
                                "Instant output is standardized as UTC ISO-style representation."
                            ]
                        },
                        explanations: [
                            "The Date-to-Instant conversion is an important bridge when modernizing legacy code."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy enterprise systems.",
                    "Older third-party libraries.",
                    "Existing persistence or API layers."
                ]
            },

            {
                title: "Calendar",
                definitions: [
                    "Core Definition: Calendar is a legacy mutable abstraction for converting between a time value and calendar fields.",
                    "Technical Definition: java.util.Calendar provides locale-sensitive and time-zone-aware calendar field operations but is mutable and predates java.time.",
                    "Beginner-Friendly Explanation: Calendar was Java's older way to manipulate years, months, days, and time zones before java.time existed."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Legacy Calendar construction.",
                            code: `Calendar calendar =
    Calendar.getInstance();`,
                            explanations: [
                                "Calendar.getInstance creates a calendar using locale and default-zone information.",
                                "The object is mutable."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Legacy Calendar month indexing.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.util.Calendar;

public class Main {
    public static void main(String[] args) {
        Calendar calendar =
            Calendar.getInstance();

        calendar.set(2026, Calendar.AUGUST, 30);

        System.out.println(
            calendar.get(Calendar.MONTH)
        );
    }
}`,
                                explanations: [
                                    "Calendar.AUGUST avoids memorizing the numeric month value.",
                                    "Calendar month fields use zero-based indexing.",
                                    "The stored August value is therefore 7."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `7`,
                            explanations: [
                                "Calendar uses January = 0, making August = 7."
                            ]
                        },
                        explanations: [
                            "This is one of the classic reasons legacy Calendar code is error-prone."
                        ]
                    }
                ],
                commonCases: [
                    "Legacy Java applications.",
                    "Older frameworks.",
                    "Compatibility code."
                ]
            },

            {
                title: "Converting Date and Calendar to java.time",
                definitions: [
                    "Core Definition: Legacy date/time values can be converted into java.time types to modernize code incrementally.",
                    "Technical Definition: Date provides toInstant, while Calendar can be converted through its Instant representation and associated zone information.",
                    "Beginner-Friendly Explanation: You do not have to rewrite an entire old application at once; you can convert legacy values into modern classes at boundaries."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Date to Instant.",
                            code: `Instant instant = legacyDate.toInstant();`,
                            explanations: [
                                "The legacy Date's timeline representation is converted to Instant."
                            ]
                        },
                        {
                            description: "Calendar to ZonedDateTime.",
                            code: `ZonedDateTime zoned =
    calendar.toInstant()
        .atZone(calendar.getTimeZone().toZoneId());`,
                            explanations: [
                                "calendar.toInstant retrieves the underlying global moment.",
                                "getTimeZone obtains the legacy time zone.",
                                "toZoneId converts it to the modern ZoneId.",
                                "atZone creates a modern ZonedDateTime."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Calendar to ZonedDateTime.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.ZonedDateTime;
import java.util.Calendar;

public class Main {
    public static void main(String[] args) {
        Calendar legacy =
            Calendar.getInstance();

        ZonedDateTime modern =
            legacy.toInstant().atZone(
                legacy.getTimeZone().toZoneId()
            );

        System.out.println(modern);
    }
}`,
                                explanations: [
                                    "The legacy Calendar supplies an Instant.",
                                    "Its legacy TimeZone is converted to ZoneId.",
                                    "The modern ZonedDateTime preserves both the moment and the zone context."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `Environment-dependent current ZonedDateTime`,
                            explanations: [
                                "Because Calendar.getInstance uses the runtime environment's current date, time zone, and clock, the exact output is intentionally not fixed."
                            ]
                        },
                        explanations: [
                            "This is a practical migration pattern for integrating old Java APIs with modern application code."
                        ]
                    }
                ],
                commonCases: [
                    "Migration projects.",
                    "Legacy database integrations.",
                    "Third-party API adapters."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using legacy Calendar in new business logic without a compatibility requirement.",
                        codeExamples: [
                            {
                                description: "Legacy-style",
                                code: `Calendar calendar =
    Calendar.getInstance();

calendar.add(Calendar.MONTH, 1);`,
                                explanations: [
                                    "Calendar is mutable.",
                                    "The API is older and more error-prone for new code.",
                                    "Month numbering and mutable state complicate maintenance."
                                ]
                            },
                            {
                                description: "Modern",
                                code: `LocalDate date =
    LocalDate.of(2026, 8, 30);

LocalDate nextMonth =
    date.plusMonths(1);`,
                                explanations: [
                                    "LocalDate is immutable.",
                                    "The operation clearly expresses its calendar semantics."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging/design technique: when new code uses Date or Calendar, identify whether a legacy API requirement actually exists. If not, prefer java.time."
                        ]
                    },
                    {
                        description: "Assuming Calendar month numbers are one-based.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `Calendar calendar = Calendar.getInstance();

calendar.set(
    2026,
    8,
    30
);`,
                                explanations: [
                                    "The numeric month value 8 represents September in Calendar because January is 0."
                                ]
                            },
                            {
                                description: "Correct legacy usage",
                                code: `calendar.set(
    2026,
    Calendar.AUGUST,
    30
);`,
                                explanations: [
                                    "The symbolic Calendar.AUGUST constant avoids the zero-based-number mistake."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: when diagnosing Calendar date errors, inspect all month-field operations for zero-based indexing."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "java.util.Date Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Date.html",
                    "java.util.Calendar Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/Calendar.html",
                    "java.util.GregorianCalendar Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/util/GregorianCalendar.html",
                    "Date-Time Overview - https://docs.oracle.com/javase/tutorial/datetime/overview/index.html"
                ]
            }
        ]
    },

    {
        title: "13. Legacy java.sql Date-Time Interoperability",
        definitions: [
            "Core Definition: java.sql date-time classes support interoperability with JDBC and SQL temporal data.",
            "Technical Definition: java.sql.Date, java.sql.Time, and java.sql.Timestamp are legacy JDBC-oriented temporal types that can interoperate with java.time types through JDBC APIs.",
            "Beginner-Friendly Explanation: Database code sometimes still exposes older SQL-specific date classes, so Java provides conversion paths between those values and java.time."
        ],
        lists: [
            {
                title: "java.sql.Date and LocalDate",
                definitions: [
                    "Core Definition: java.sql.Date is a legacy JDBC date type corresponding primarily to a SQL DATE concept.",
                    "Technical Definition: java.sql.Date extends java.util.Date but is intended to represent SQL DATE values and provides conversion methods such as toLocalDate and valueOf.",
                    "Beginner-Friendly Explanation: When old JDBC code gives you java.sql.Date, you can convert it into LocalDate."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "SQL Date to LocalDate.",
                            code: `java.sql.Date sqlDate =
    java.sql.Date.valueOf("2026-08-30");

LocalDate date =
    sqlDate.toLocalDate();`,
                            explanations: [
                                "valueOf accepts the ISO date representation.",
                                "toLocalDate converts to the modern date-only type."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Convert SQL date to LocalDate.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {
        java.sql.Date sqlDate =
            java.sql.Date.valueOf("2026-08-30");

        LocalDate date =
            sqlDate.toLocalDate();

        System.out.println(date);
    }
}`,
                                explanations: [
                                    "The SQL-oriented type is created using the standard ISO date text.",
                                    "toLocalDate produces the modern Java type.",
                                    "The value remains date-only."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30`,
                            explanations: [
                                "The LocalDate prints in ISO format."
                            ]
                        },
                        explanations: [
                            "Conversion at database boundaries keeps the rest of an application independent of legacy JDBC types."
                        ]
                    }
                ],
                commonCases: [
                    "JDBC integrations.",
                    "Legacy DAO layers.",
                    "Database migration."
                ]
            },

            {
                title: "JDBC and java.time",
                definitions: [
                    "Core Definition: Modern JDBC can map SQL temporal values to java.time types through typed getter and setter methods.",
                    "Technical Definition: JDBC 4.2 and later support the use of java.time types through PreparedStatement.setObject, ResultSet.getObject, and related APIs where the driver provides appropriate support.",
                    "Beginner-Friendly Explanation: Modern JDBC can work directly with LocalDate, LocalDateTime, OffsetDateTime, and similar types instead of forcing applications to use old SQL date classes."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Conceptual JDBC write.",
                            code: `LocalDate date =
    LocalDate.of(2026, 8, 30);

preparedStatement.setObject(1, date);`,
                            explanations: [
                                "LocalDate is supplied directly as the parameter object.",
                                "A compatible JDBC driver performs the SQL mapping."
                            ]
                        },
                        {
                            description: "Conceptual JDBC read.",
                            code: `LocalDate date =
    resultSet.getObject(
        "birth_date",
        LocalDate.class
    );`,
                            explanations: [
                                "The result set requests a LocalDate representation.",
                                "Driver support determines whether the conversion is available."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Java-side JDBC mapping pattern.",
                        codeExamples: [
                            {
                                description: "Java-side example",
                                code: `LocalDate birthDate =
    LocalDate.of(2000, 5, 15);

// Example JDBC mapping:
// statement.setObject(1, birthDate);`,
                                explanations: [
                                    "The domain value is represented with LocalDate.",
                                    "The JDBC layer can map it to a compatible SQL date value.",
                                    "The full JDBC connection code is omitted here so the temporal mapping remains the focus."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `No console output.`,
                            explanations: [
                                "JDBC parameter binding does not itself print output."
                            ]
                        },
                        explanations: [
                            "The main architectural principle is to keep domain code typed with java.time and handle SQL interoperability at the persistence boundary."
                        ]
                    }
                ],
                commonCases: [
                    "JPA and JDBC applications.",
                    "DAO layers.",
                    "Database persistence."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Treating a database timestamp as a zone-aware instant without verifying its database semantics.",
                        codeExamples: [
                            {
                                description: "Incorrect assumption",
                                code: `LocalDateTime value =
    resultSet.getObject(
        "created_at",
        LocalDateTime.class
    );

// Assuming this automatically identifies UTC
// would be unsafe.`,
                                explanations: [
                                    "LocalDateTime contains no zone or offset.",
                                    "The database column's semantics must be understood before deciding whether UTC or another zone applies."
                                ]
                            },
                            {
                                description: "Correct conceptual approach",
                                code: `// Determine the database column semantics first.
// Then map to an appropriate Java type,
// such as Instant or OffsetDateTime.`,
                                explanations: [
                                    "Type selection must follow the actual temporal meaning stored by the database.",
                                    "A globally meaningful timestamp often belongs as an Instant at the application level."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect both the SQL column type and the database/server/session time-zone configuration before deciding how to map timestamp data."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "JDBC Specification, Java SE 26 - https://docs.oracle.com/en/java/javase/26/docs/api/java.sql/java/sql/package-summary.html",
                    "java.sql.Date Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.sql/java/sql/Date.html",
                    "java.sql.Timestamp Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.sql/java/sql/Timestamp.html",
                    "Java Date and Time Tutorial - https://docs.oracle.com/javase/tutorial/datetime/index.html"
                ]
            }
        ]
    },

    {
        title: "14. Non-ISO Chronologies",
        definitions: [
            "Core Definition: Non-ISO chronologies allow Java's date-time framework to represent calendar systems other than the default ISO calendar.",
            "Technical Definition: java.time.chrono defines generic chronology interfaces and alternate chronology implementations that integrate with the Temporal API.",
            "Beginner-Friendly Explanation: Most applications use the standard ISO calendar, but Java also has APIs for other calendar systems when a specific domain requires them."
        ],
        lists: [
            {
                title: "Chronology",
                definitions: [
                    "Core Definition: Chronology represents a calendar system used to interpret temporal fields.",
                    "Technical Definition: Chronology is the framework abstraction responsible for converting between dates and temporal fields under a specific calendar system.",
                    "Beginner-Friendly Explanation: Chronology tells Java which calendar system is being used to interpret dates."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Obtain ISO chronology.",
                            code: `Chronology chronology =
    IsoChronology.INSTANCE;`,
                            explanations: [
                                "IsoChronology represents the standard ISO calendar system.",
                                "It is the chronology used by the principal java.time classes."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Inspect the chronology of a LocalDate.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.LocalDate;
import java.time.chrono.Chronology;

public class Main {
    public static void main(String[] args) {
        LocalDate date =
            LocalDate.of(2026, 8, 30);

        Chronology chronology =
            date.getChronology();

        System.out.println(chronology);
    }
}`,
                                explanations: [
                                    "LocalDate uses ISO chronology.",
                                    "getChronology returns the chronology object."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `ISO`,
                            explanations: [
                                "LocalDate is based on the ISO calendar system."
                            ]
                        },
                        explanations: [
                            "For ordinary business applications, ISO date/time classes remain the standard choice."
                        ]
                    }
                ],
                commonCases: [
                    "Internationalized calendar systems.",
                    "Specialized financial or historical applications.",
                    "Framework and library development."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using alternative chronology APIs without a domain requirement.",
                        codeExamples: [
                            {
                                description: "Unnecessarily complex",
                                code: `// Introducing a non-ISO chronology
// for ordinary application dates.`,
                                explanations: [
                                    "This can make ordinary business logic harder to understand.",
                                    "Most modern applications can use ISO-based java.time classes directly."
                                ]
                            },
                            {
                                description: "Recommended ordinary application design",
                                code: `LocalDate date =
    LocalDate.of(2026, 8, 30);`,
                                explanations: [
                                    "Use the simplest temporal type that correctly expresses the business requirement."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging/design technique: verify that an alternate calendar is an actual domain requirement rather than a technical curiosity."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "java.time.chrono Package - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/chrono/package-summary.html",
                    "Chronology Java SE 26 API - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/chrono/Chronology.html",
                    "Java Date-Time Tutorial: Alternate Calendars - https://docs.oracle.com/javase/tutorial/datetime/iso/summary.html"
                ]
            }
        ]
    },

    {
        title: "15. Common Date-Time Design Patterns",
        definitions: [
            "Core Definition: Java date-time design patterns are recurring strategies for choosing, storing, calculating, and displaying temporal data correctly.",
            "Technical Definition: Good temporal architecture separates domain semantics, time-line representation, zone interpretation, persistence representation, and presentation formatting.",
            "Beginner-Friendly Explanation: The most important date-time skill is not memorizing methods; it is choosing the right type for what your data actually means."
        ],
        lists: [
            {
                title: "Date-Only Pattern",
                definitions: [
                    "Core Definition: Use LocalDate when the date itself is the business value.",
                    "Technical Definition: LocalDate represents a date independent of a time zone and time-of-day.",
                    "Beginner-Friendly Explanation: A birthday is a date, not a moment on a global clock."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Birthday model.",
                            code: `LocalDate birthday =
    LocalDate.of(2000, 5, 15);`,
                            explanations: [
                                "Only the calendar date is stored.",
                                "No arbitrary time such as midnight is invented."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Date-only entity field.",
                        codeExamples: [
                            {
                                description: "Code",
                                code: `LocalDate expirationDate =
    LocalDate.of(2026, 12, 31);

System.out.println(expirationDate);`,
                                explanations: [
                                    "Expiration date is represented directly as a date.",
                                    "No unnecessary time-zone assumption is introduced."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-12-31`,
                            explanations: [
                                "LocalDate prints the expiration date in ISO format."
                            ]
                        },
                        explanations: [
                            "Date-only fields are common in forms, legal documents, birthdays, and due dates."
                        ]
                    }
                ],
                commonCases: [
                    "Birthdays.",
                    "Due dates.",
                    "Effective dates.",
                    "Holidays."
                ]
            },

            {
                title: "Global Timestamp Pattern",
                definitions: [
                    "Core Definition: Use Instant when an event must represent the same point on the global time line regardless of viewer location.",
                    "Technical Definition: Instant provides an unambiguous time-line representation suitable for machine timestamps.",
                    "Beginner-Friendly Explanation: Store the exact moment first, then convert it into a user's local time when displaying it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Store a global event time.",
                            code: `Instant createdAt =
    Instant.parse("2026-08-30T06:30:00Z");`,
                            explanations: [
                                "The UTC marker Z makes the value unambiguous.",
                                "The Instant is independent of display location."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Display one stored instant in Manila.",
                        codeExamples: [
                            {
                                description: "Code",
                                code: `Instant event =
    Instant.parse("2026-08-30T06:30:00Z");

ZonedDateTime display =
    event.atZone(
        ZoneId.of("Asia/Manila")
    );

System.out.println(display);`,
                                explanations: [
                                    "event is stored as an unambiguous global instant.",
                                    "The display zone changes only the representation.",
                                    "The underlying moment remains the same."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T14:30+08:00[Asia/Manila]`,
                            explanations: [
                                "The instant is rendered as 14:30 in Asia/Manila."
                            ]
                        },
                        explanations: [
                            "This is a common architecture for audit logs, distributed systems, and event-driven applications."
                        ]
                    }
                ],
                commonCases: [
                    "Audit timestamps.",
                    "Database createdAt fields.",
                    "Distributed events."
                ]
            },

            {
                title: "Zone-Aware Scheduled Event Pattern",
                definitions: [
                    "Core Definition: Use ZonedDateTime when an event is defined by both local calendar time and a geographic time zone.",
                    "Technical Definition: ZonedDateTime combines LocalDateTime, ZoneId, and a resolved ZoneOffset according to zone rules.",
                    "Beginner-Friendly Explanation: If a meeting is specifically '9 AM in Manila', the zone is part of the business meaning."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Zone-aware appointment.",
                            code: `ZonedDateTime meeting =
    ZonedDateTime.of(
        2026,
        8,
        30,
        9,
        0,
        0,
        0,
        ZoneId.of("Asia/Manila")
    );`,
                            explanations: [
                                "The appointment is explicitly tied to Asia/Manila.",
                                "The zone rules resolve the applicable offset."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Convert scheduled event to global instant.",
                        codeExamples: [
                            {
                                description: "Code",
                                code: `ZonedDateTime meeting =
    ZonedDateTime.of(
        2026,
        8,
        30,
        9,
        0,
        0,
        0,
        ZoneId.of("Asia/Manila")
    );

System.out.println(meeting.toInstant());`,
                                explanations: [
                                    "The meeting is first modeled in its business zone.",
                                    "toInstant produces the corresponding global moment."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30T01:00:00Z`,
                            explanations: [
                                "09:00 at UTC+8 corresponds to 01:00 UTC."
                            ]
                        },
                        explanations: [
                            "This pattern preserves both local scheduling semantics and precise global ordering."
                        ]
                    }
                ],
                commonCases: [
                    "International meetings.",
                    "Flights.",
                    "Reservations.",
                    "Location-dependent business events."
                ]
            },

            {
                title: "Clock Injection Pattern",
                definitions: [
                    "Core Definition: Clock injection separates business logic from the concrete source of current time.",
                    "Technical Definition: A Clock dependency is passed into time-sensitive services so production and testing environments can supply different clock implementations.",
                    "Beginner-Friendly Explanation: Instead of telling every method to read the real clock, give it a Clock so tests can control what 'now' means."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Inject Clock.",
                            code: `class SubscriptionService {
    private final Clock clock;

    SubscriptionService(Clock clock) {
        this.clock = clock;
    }

    boolean active(Instant expiresAt) {
        return Instant.now(clock).isBefore(expiresAt);
    }
}`,
                            explanations: [
                                "The service receives a Clock in its constructor.",
                                "The service no longer directly depends on the real system clock.",
                                "Tests can supply a fixed clock."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Deterministically test an expiration check.",
                        codeExamples: [
                            {
                                description: "Code",
                                code: `import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;

class SubscriptionService {
    private final Clock clock;

    SubscriptionService(Clock clock) {
        this.clock = clock;
    }

    boolean active(Instant expiresAt) {
        return Instant.now(clock).isBefore(expiresAt);
    }

    public static void main(String[] args) {
        Clock clock =
            Clock.fixed(
                Instant.parse("2026-08-30T00:00:00Z"),
                ZoneOffset.UTC
            );

        SubscriptionService service =
            new SubscriptionService(clock);

        Instant expiration =
            Instant.parse("2026-08-31T00:00:00Z");

        System.out.println(
            service.active(expiration)
        );
    }
}`,
                                explanations: [
                                    "The clock is frozen at August 30.",
                                    "The expiration is August 31.",
                                    "The current instant is before expiration.",
                                    "Therefore active returns true."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `true`,
                            explanations: [
                                "The fixed current time is one day before the expiration instant."
                            ]
                        },
                        explanations: [
                            "This pattern provides deterministic temporal behavior without mocking static methods."
                        ]
                    }
                ],
                commonCases: [
                    "Subscriptions.",
                    "Token expiration.",
                    "Promotions.",
                    "Deadlines.",
                    "Time-sensitive workflows."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Using the wrong temporal type for an event.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `LocalDate eventTimestamp =
    LocalDate.of(2026, 8, 30);`,
                                explanations: [
                                    "A date-only type loses the time and instant information if the event requires an exact timestamp."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `Instant eventTimestamp =
    Instant.parse(
        "2026-08-30T06:30:00Z"
    );`,
                                explanations: [
                                    "Instant captures the exact global event time."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: begin with the domain question 'What exactly does this value mean?' before selecting a Java temporal class."
                        ]
                    },
                    {
                        description: "Using machine timestamps directly as user display values.",
                        codeExamples: [
                            {
                                description: "Problematic",
                                code: `Instant timestamp =
    Instant.parse(
        "2026-08-30T06:30:00Z"
    );

System.out.println(timestamp);`,
                                explanations: [
                                    "This is technically correct but may not be the desired user-facing representation."
                                ]
                            },
                            {
                                description: "Correct for local presentation",
                                code: `ZonedDateTime display =
    timestamp.atZone(
        ZoneId.of("Asia/Manila")
    );

System.out.println(display);`,
                                explanations: [
                                    "The same instant is rendered using a human-relevant local zone."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging/design technique: distinguish storage/exchange representation from presentation representation."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 API Specification - https://docs.oracle.com/en/java/javase/26/docs/api/",
                    "java.time Package Summary - https://docs.oracle.com/en/java/javase/26/docs/api/java.base/java/time/package-summary.html",
                    "Java Date-Time Tutorial - https://docs.oracle.com/javase/tutorial/datetime/index.html",
                    "Java Language Specification 26 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/index.html"
                ]
            }
        ]
    },

    {
        title: "16. Date-Time Execution Flow and Practical Workflow",
        definitions: [
            "Core Definition: Java date-time execution flow is the sequence in which temporal data is created or received, represented with the appropriate type, transformed, optionally converted across zones, formatted, persisted, and displayed.",
            "Technical Definition: A robust temporal workflow separates input parsing, semantic representation, temporal calculation, zone/instant conversion, persistence, and output formatting into explicit stages.",
            "Beginner-Friendly Explanation: Read the value, turn it into the correct Java date-time type, perform calculations on the typed value, then convert it to the format needed at the boundary."
        ],
        lists: [
            {
                title: "Step-by-Step Workflow",
                definitions: [
                    "Core Definition: A date-time workflow provides a repeatable process for handling temporal data safely.",
                    "Technical Definition: The workflow starts with identifying the temporal semantics, selecting a Java type, parsing or creating the value, performing typed operations, handling zones and instants when required, and formatting only at boundaries.",
                    "Beginner-Friendly Explanation: Decide what the value means before deciding how to store or display it."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Complete local-to-instant workflow.",
                            code: `import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDateTime input =
            LocalDateTime.of(2026, 8, 30, 14, 30);

        ZoneId zone =
            ZoneId.of("Asia/Manila");

        ZonedDateTime zoned =
            input.atZone(zone);

        Instant instant =
            zoned.toInstant();

        System.out.println(input);
        System.out.println(zoned);
        System.out.println(instant);
    }
}`,
                            explanations: [
                                "Step 1: represent the supplied local date-time.",
                                "Step 2: identify the geographic zone.",
                                "Step 3: interpret the local value using the zone.",
                                "Step 4: convert the resulting event to a global Instant.",
                                "Step 5: output each representation for demonstration."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Complete deterministic scheduling example.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;

public class Main {
    public static void main(String[] args) {
        LocalDateTime meeting =
            LocalDateTime.of(
                2026,
                8,
                30,
                14,
                30
            );

        ZoneId zone =
            ZoneId.of("Asia/Manila");

        ZonedDateTime scheduled =
            meeting.atZone(zone);

        Instant timestamp =
            scheduled.toInstant();

        DateTimeFormatter formatter =
            DateTimeFormatter.ofPattern(
                "dd/MM/yyyy HH:mm XXX"
            );

        System.out.println(
            scheduled.format(formatter)
        );

        System.out.println(timestamp);
    }
}`,
                                explanations: [
                                    "The meeting is defined at a specific local date and time.",
                                    "Asia/Manila provides geographic context.",
                                    "ZonedDateTime preserves the local scheduling semantics.",
                                    "Instant represents the corresponding global event timestamp.",
                                    "DateTimeFormatter creates a presentation string.",
                                    "The program keeps typed temporal values separate from formatted text."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `30/08/2026 14:30 +08:00
2026-08-30T06:30:00Z`,
                            explanations: [
                                "The first line is presentation-oriented output with a fixed numeric offset.",
                                "The second line is the same event as a global Instant."
                            ]
                        },
                        explanations: [
                            "This pattern is suitable for applications where users schedule events locally but the system must preserve a globally unambiguous timestamp."
                        ]
                    }
                ],
                commonCases: [
                    "Web applications.",
                    "REST APIs.",
                    "Database-backed systems.",
                    "Distributed applications.",
                    "Scheduling systems."
                ]
            },
            {
                title: "Program Execution Flow",
                definitions: [
                    "Core Definition: Date-time execution flow describes the runtime sequence from parsing or construction through temporal calculation and final representation.",
                    "Technical Definition: Java executes temporal operations through immutable value transformations, while zone conversion uses ZoneId/ZoneRules and formatting uses DateTimeFormatter.",
                    "Beginner-Friendly Explanation: Java builds one date-time value, creates new values when you change it, applies zone rules when needed, and turns it into text only when asked."
                ],
                syntax: {
                    codeExamples: [
                        {
                            description: "Value transformation flow.",
                            code: `LocalDate date =
    LocalDate.of(2026, 8, 30);

LocalDate adjusted =
    date.plusDays(1);

ZonedDateTime zoned =
    adjusted.atStartOfDay(
        ZoneId.of("Asia/Manila")
    );

Instant instant =
    zoned.toInstant();`,
                            explanations: [
                                "The original date is created.",
                                "The calendar date is adjusted.",
                                "The adjusted date is interpreted at the start of day in a zone.",
                                "The resulting moment is converted to Instant."
                            ]
                        }
                    ]
                },
                examples: [
                    {
                        description: "Date-to-instant flow.",
                        codeExamples: [
                            {
                                description: "Main.java",
                                code: `import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.ZonedDateTime;

public class Main {
    public static void main(String[] args) {
        LocalDate date =
            LocalDate.of(2026, 8, 30);

        LocalDate nextDay =
            date.plusDays(1);

        ZonedDateTime start =
            nextDay.atStartOfDay(
                ZoneId.of("Asia/Manila")
            );

        Instant instant =
            start.toInstant();

        System.out.println(date);
        System.out.println(nextDay);
        System.out.println(start);
        System.out.println(instant);
    }
}`,
                                explanations: [
                                    "A date-only value begins the process.",
                                    "plusDays creates the next date.",
                                    "atStartOfDay associates the next date with a time zone.",
                                    "toInstant converts that zone-aware value to an exact moment."
                                ]
                            }
                        ],
                        outputExample: {
                            outputCode: `2026-08-30
2026-08-31
2026-08-31T00:00+08:00[Asia/Manila]
2026-08-30T16:00:00Z`,
                            explanations: [
                                "Midnight on August 31 at UTC+8 corresponds to 16:00 UTC on August 30."
                            ]
                        },
                        explanations: [
                            "The example demonstrates why local date arithmetic and global timestamp representation are distinct steps."
                        ]
                    }
                ],
                commonCases: [
                    "Scheduled jobs.",
                    "Daily reporting.",
                    "Date-based state transitions.",
                    "Business process deadlines."
                ]
            },

            {
                header: "Common Errors",
                examples: [
                    {
                        description: "Formatting too early and then manipulating strings.",
                        codeExamples: [
                            {
                                description: "Incorrect",
                                code: `String date = "30/08/2026";

// Performing date arithmetic on text
// leads to manual parsing and error-prone logic.`,
                                explanations: [
                                    "A String has no calendar semantics.",
                                    "String manipulation should not replace typed date arithmetic."
                                ]
                            },
                            {
                                description: "Correct",
                                code: `LocalDate date =
    LocalDate.of(2026, 8, 30);

LocalDate next =
    date.plusDays(1);

String output =
    next.format(
        DateTimeFormatter.ofPattern("dd/MM/yyyy")
    );`,
                                explanations: [
                                    "The date is represented using LocalDate.",
                                    "Arithmetic is performed using date-aware methods.",
                                    "Formatting occurs only at the output boundary."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: inspect whether date values unexpectedly become Strings inside business logic."
                        ]
                    },
                    {
                        description: "Using the default time zone implicitly in critical logic.",
                        codeExamples: [
                            {
                                description: "Potentially risky",
                                code: `ZonedDateTime now =
    ZonedDateTime.now();`,
                                explanations: [
                                    "This depends on the runtime's default zone.",
                                    "Behavior may change when deployed to another machine or container."
                                ]
                            },
                            {
                                description: "Explicit",
                                code: `ZonedDateTime now =
    ZonedDateTime.now(
        ZoneId.of("Asia/Manila")
    );`,
                                explanations: [
                                    "The intended zone is explicit.",
                                    "The same program behaves consistently with respect to that zone."
                                ]
                            }
                        ],
                        explanations: [
                            "Debugging technique: search production code for systemDefault and no-argument zone-sensitive now methods when reproducibility matters."
                        ]
                    }
                ]
            },
            {
                header: "References",
                references: [
                    "Java SE 26 API Specification - https://docs.oracle.com/en/java/javase/26/docs/api/",
                    "Java Date-Time Tutorial - https://docs.oracle.com/javase/tutorial/datetime/index.html",
                    "Java Language Specification 26 - https://docs.oracle.com/en/java/javase/26/docs/specs/jls/index.html",
                    "Java SE 26 Specifications - https://docs.oracle.com/en/java/javase/26/docs/specs/index.html"
                ]
            }
        ]
    },
]