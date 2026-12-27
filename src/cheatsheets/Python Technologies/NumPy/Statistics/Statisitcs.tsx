import { type Components } from "../../../../components/Documentation"

export const Statistics: Components[] = [
    {
        title: "NumPy Statistics",
        definitions: [
            "Core Definition: NumPy Statistics is the collection of NumPy functions used to summarize, describe, compare, and analyze numerical data stored in NumPy arrays.",
            "Technical Definition: NumPy Statistics provides vectorized statistical operations for measures of central tendency, dispersion, order statistics, missing-value-aware statistics, covariance, correlation, and frequency distributions over one or more array axes.",
            "Beginner-Friendly Explanation: NumPy Statistics lets Python programmers quickly calculate things such as averages, medians, ranges, variation, percentages, relationships between variables, and data distributions without manually writing loops."
        ],
        lists: [
            {
                title: "Mean and Weighted Average",
                definitions: [
                    "Core Definition: The arithmetic mean is the sum of numerical values divided by their count, while a weighted average assigns different importance to values.",
                    "Technical Definition: numpy.mean computes an arithmetic mean along a specified axis, while numpy.average computes a weighted arithmetic mean when weights are supplied.",
                    "Beginner-Friendly Explanation: Mean tells you the usual average, while weighted average lets some values count more than others."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic arithmetic mean.",
                                    code: `import numpy as np

data = np.array([10, 20, 30, 40])

result = np.mean(data)

print(result)`,
                                    explanations: [
                                        "Line 1 imports NumPy using the conventional np alias.",
                                        "Line 3 creates a one-dimensional numerical array.",
                                        "Line 5 calculates the arithmetic mean.",
                                        "Line 7 displays the result."
                                    ]
                                },
                                {
                                    description: "Mean with axis and keepdims.",
                                    code: `import numpy as np

data = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

column_mean = np.mean(data, axis=0)
row_mean = np.mean(data, axis=1, keepdims=True)

print(column_mean)
print(row_mean)`,
                                    explanations: [
                                        "axis=0 reduces rows and returns one result for each column.",
                                        "axis=1 reduces columns and returns one result for each row.",
                                        "keepdims=True preserves the second result as a 2D column-shaped array."
                                    ]
                                },
                                {
                                    description: "Weighted average.",
                                    code: `import numpy as np

scores = np.array([80, 90, 100])
weights = np.array([1, 2, 3])

result = np.average(scores, weights=weights)

print(result)`,
                                    explanations: [
                                        "scores contains the values being averaged.",
                                        "weights determines how strongly each score contributes.",
                                        "The weighted result is (80*1 + 90*2 + 100*3) / (1+2+3)."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Calculate a simple class average.",
                                codeExample: {
                                    code: `import numpy as np

# Store five examination scores.
scores = np.array([75, 80, 85, 90, 95])

# Calculate the arithmetic mean.
average_score = np.mean(scores)

# Display the result.
print("Average:", average_score)`,
                                    explanations: [
                                        "The scores are stored in a NumPy array.",
                                        "np.mean adds the five values and divides by five.",
                                        "The result is 85.0."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Average: 85.0`,
                                    explanations: [
                                        "The sum is 425 and the count is 5.",
                                        "425 / 5 = 85."
                                    ]
                                }
                            },
                            {
                                description: "Compare ordinary and weighted course averages.",
                                codeExample: {
                                    code: `import numpy as np

# Store assignment, exam, and project scores.
scores = np.array([80, 90, 100])

# Give each component a different importance.
weights = np.array([0.20, 0.30, 0.50])

# Calculate the weighted average.
weighted = np.average(scores, weights=weights)

print("Weighted average:", weighted)`,
                                    explanations: [
                                        "The values represent three assessment scores.",
                                        "The weights represent 20%, 30%, and 50% importance.",
                                        "The weighted calculation gives the project score the largest influence."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Weighted average: 92.0`,
                                    explanations: [
                                        "80*0.20 + 90*0.30 + 100*0.50 = 92."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To calculate the average score of students in a class.",
                            "To calculate average CPU utilization across servers.",
                            "To calculate average product prices in a dataset.",
                            "To calculate a weighted academic grade using assessment percentages.",
                            "To calculate average sales revenue by month."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using an incompatible axis.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([10, 20, 30])

print(np.mean(data, axis=1))`,
                                        explanation: "A one-dimensional array has only axis 0. Requesting axis 1 raises an AxisError."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([10, 20, 30])

print(np.mean(data, axis=0))`,
                                        explanation: "Axis 0 is the only valid axis for this one-dimensional array."
                                    }
                                ]
                            },
                            {
                                description: "Supplying incompatible weights.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

scores = np.array([80, 90, 100])
weights = np.array([1, 2])

print(np.average(scores, weights=weights))`,
                                        explanation: "The weights do not match the data shape for an axis=None weighted average."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

scores = np.array([80, 90, 100])
weights = np.array([1, 2, 3])

print(np.average(scores, weights=weights))`,
                                        explanation: "Every value has a corresponding weight."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy mean Documentation - https://numpy.org/doc/stable/reference/generated/numpy.mean.html",
                            "NumPy average Documentation - https://numpy.org/doc/stable/reference/generated/numpy.average.html",
                            "NumPy Statistics Reference - https://numpy.org/doc/stable/reference/routines.statistics.html"
                        ]
                    }
                ]
            },

            {
                title: "Median and Range",
                definitions: [
                    "Core Definition: The median is the middle value of an ordered dataset, while the range is the difference between the maximum and minimum values.",
                    "Technical Definition: numpy.median computes the median along selected axes, while numpy.ptp computes peak-to-peak range as maximum minus minimum.",
                    "Beginner-Friendly Explanation: Median tells you the middle value, and range tells you how far apart the smallest and largest values are."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Median.",
                                    code: `import numpy as np

data = np.array([5, 2, 9, 1, 7])

print(np.median(data))`,
                                    explanations: [
                                        "np.median sorts conceptually and identifies the middle observation.",
                                        "The ordered values are 1, 2, 5, 7, 9.",
                                        "The middle value is 5."
                                    ]
                                },
                                {
                                    description: "Range using ptp.",
                                    code: `import numpy as np

data = np.array([10, 15, 22, 31])

print(np.ptp(data))`,
                                    explanations: [
                                        "np.ptp computes the maximum minus the minimum.",
                                        "31 - 10 equals 21."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Median of an odd-sized dataset.",
                                codeExample: {
                                    code: `import numpy as np

# Create an unsorted dataset.
data = np.array([90, 70, 80, 100, 60])

# Calculate the median.
result = np.median(data)

print("Median:", result)`,
                                    explanations: [
                                        "The sorted values are 60, 70, 80, 90, 100.",
                                        "The central value is 80."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Median: 80.0`,
                                    explanations: [
                                        "There are five observations, so the third ordered value is the median."
                                    ]
                                }
                            },
                            {
                                description: "Range of measurements.",
                                codeExample: {
                                    code: `import numpy as np

# Store temperature observations.
temperatures = np.array([24, 28, 26, 31, 25])

# Calculate peak-to-peak range.
temperature_range = np.ptp(temperatures)

print("Range:", temperature_range)`,
                                    explanations: [
                                        "The minimum is 24.",
                                        "The maximum is 31.",
                                        "The range is 31 - 24 = 7."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Range: 7`,
                                    explanations: [
                                        "The difference between the highest and lowest observations is seven units."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To report the typical household income when outliers distort the mean.",
                            "To summarize median response times in a web application.",
                            "To measure the spread of examination scores.",
                            "To compare price variability among products.",
                            "To identify the total observed span of sensor values."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect assumption about axis.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([10, 20, 30])

print(np.median(data, axis=1))`,
                                        explanation: "The array has only one dimension, so axis 1 is invalid."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([10, 20, 30])

print(np.median(data, axis=0))`,
                                        explanation: "Axis 0 is valid for a one-dimensional array."
                                    }
                                ]
                            },
                            {
                                description: "Ignoring integer overflow risk with ptp.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([-128, 127], dtype=np.int8)

print(np.ptp(data))`,
                                        explanation: "Because ptp preserves int8, the mathematical range 255 cannot be represented by int8 and can wrap."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([-128, 127], dtype=np.int8)

safe_range = np.ptp(data.astype(np.int16))

print(safe_range)`,
                                        explanation: "Casting to a larger signed integer type provides enough range to represent 255."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy median Documentation - https://numpy.org/doc/stable/reference/generated/numpy.median.html",
                            "NumPy Statistics Reference - https://numpy.org/doc/stable/reference/routines.statistics.html",
                            "NumPy ptp Documentation - https://numpy.org/doc/stable/reference/generated/numpy.ptp.html"
                        ]
                    }
                ]
            },

            {
                title: "Variance and Standard Deviation",
                definitions: [
                    "Core Definition: Variance measures the average squared deviation from the mean, while standard deviation is the square root of variance.",
                    "Technical Definition: numpy.var computes variance along specified axes, and numpy.std computes the square root of variance; both support degrees-of-freedom adjustment through ddof and, in modern NumPy, correction.",
                    "Beginner-Friendly Explanation: Variance and standard deviation tell you how spread out the values are around the average."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Population-style standard deviation.",
                                    code: `import numpy as np

data = np.array([2, 4, 4, 4, 5, 5, 7, 9])

print(np.var(data))
print(np.std(data))`,
                                    explanations: [
                                        "np.var calculates average squared deviation.",
                                        "np.std takes the square root of the variance."
                                    ]
                                },
                                {
                                    description: "Sample estimate using ddof=1.",
                                    code: `import numpy as np

sample = np.array([10, 12, 14, 16, 18])

variance = np.var(sample, ddof=1)
std_dev = np.std(sample, ddof=1)

print(variance)
print(std_dev)`,
                                    explanations: [
                                        "ddof=1 changes the denominator from N to N-1.",
                                        "This is the common sample-statistics setting for estimating population variance from a sample."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Measure score variability.",
                                codeExample: {
                                    code: `import numpy as np

# Store examination scores.
scores = np.array([70, 75, 80, 85, 90])

# Calculate population-style variance.
variance = np.var(scores)

# Calculate population-style standard deviation.
std_dev = np.std(scores)

print("Variance:", variance)
print("Standard deviation:", std_dev)`,
                                    explanations: [
                                        "The mean is 80.",
                                        "Variance measures squared distance around 80.",
                                        "Standard deviation converts the squared dispersion back to the original unit."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Variance: 50.0
Standard deviation: 7.0710678118654755`,
                                    explanations: [
                                        "The variance is 50.",
                                        "sqrt(50) is approximately 7.0710678118654755."
                                    ]
                                }
                            },
                            {
                                description: "Compare population and sample estimates.",
                                codeExample: {
                                    code: `import numpy as np

# Treat these values as a sample.
data = np.array([2, 4, 6, 8])

# Population-style variance.
population_variance = np.var(data)

# Sample variance.
sample_variance = np.var(data, ddof=1)

print("Population variance:", population_variance)
print("Sample variance:", sample_variance)`,
                                    explanations: [
                                        "The default ddof=0 divides by N.",
                                        "ddof=1 divides by N-1.",
                                        "The two results differ because they represent different statistical interpretations."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Population variance: 5.0
Sample variance: 6.666666666666667`,
                                    explanations: [
                                        "There are four values.",
                                        "The population divisor is 4.",
                                        "The sample divisor is 3."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To measure variation in examination scores.",
                            "To evaluate consistency of manufacturing measurements.",
                            "To quantify daily financial return volatility.",
                            "To compare server response-time variability.",
                            "To standardize machine-learning features."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Confusing variance and standard deviation.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([2, 4, 6, 8])

spread = np.var(data)

print("Standard deviation:", spread)`,
                                        explanation: "np.var returns variance, not standard deviation."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([2, 4, 6, 8])

spread = np.std(data)

print("Standard deviation:", spread)`,
                                        explanation: "np.std directly calculates standard deviation."
                                    }
                                ]
                            },
                            {
                                description: "Using both ddof and correction.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([1, 2, 3])

print(np.var(data, ddof=1, correction=1))`,
                                        explanation: "NumPy specifies ddof and correction as alternative names for the same adjustment and does not permit both simultaneously."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([1, 2, 3])

print(np.var(data, ddof=1))`,
                                        explanation: "Only one degrees-of-freedom parameter is provided."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy var Documentation - https://numpy.org/doc/stable/reference/generated/numpy.var.html",
                            "NumPy std Documentation - https://numpy.org/doc/stable/reference/generated/numpy.std.html",
                            "NumPy nanstd Documentation - https://numpy.org/doc/stable/reference/generated/numpy.nanstd.html"
                        ]
                    }
                ]
            },

            {
                title: "Percentiles and Quantiles",
                definitions: [
                    "Core Definition: A percentile indicates the value below which a specified percentage of observations fall, while a quantile expresses the same idea using a fractional position between 0 and 1.",
                    "Technical Definition: numpy.percentile computes q-th percentile values with q ranging from 0 to 100, while numpy.quantile performs equivalent calculations using q in the interval [0, 1].",
                    "Beginner-Friendly Explanation: Percentiles and quantiles tell you where a value sits within an ordered dataset."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Percentiles.",
                                    code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

print(np.percentile(data, 25))
print(np.percentile(data, 50))
print(np.percentile(data, 75))`,
                                    explanations: [
                                        "25 identifies the first quartile.",
                                        "50 identifies the median.",
                                        "75 identifies the third quartile."
                                    ]
                                },
                                {
                                    description: "Quantiles using fractions.",
                                    code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

print(np.quantile(data, 0.25))
print(np.quantile(data, 0.50))
print(np.quantile(data, 0.75))`,
                                    explanations: [
                                        "Quantile 0.25 is equivalent to percentile 25.",
                                        "Quantile 0.50 is equivalent to percentile 50.",
                                        "Quantile 0.75 is equivalent to percentile 75."
                                    ]
                                },
                                {
                                    description: "Specify a quantile method.",
                                    code: `import numpy as np

data = np.array([1, 2, 3, 4])

result = np.quantile(data, 0.5, method="linear")

print(result)`,
                                    explanations: [
                                        "method selects the quantile estimation convention.",
                                        "linear is the default NumPy method."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Calculate quartiles.",
                                codeExample: {
                                    code: `import numpy as np

# Create ordered numerical observations.
data = np.array([10, 20, 30, 40, 50, 60, 70])

# Calculate the first quartile.
q1 = np.percentile(data, 25)

# Calculate the median.
q2 = np.percentile(data, 50)

# Calculate the third quartile.
q3 = np.percentile(data, 75)

print("Q1:", q1)
print("Q2:", q2)
print("Q3:", q3)`,
                                    explanations: [
                                        "Q1 represents the 25th percentile.",
                                        "Q2 represents the 50th percentile or median.",
                                        "Q3 represents the 75th percentile."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Q1: 25.0
Q2: 40.0
Q3: 55.0`,
                                    explanations: [
                                        "NumPy applies its default linear percentile interpolation to determine positions between observations."
                                    ]
                                }
                            },
                            {
                                description: "Analyze student ranking thresholds.",
                                codeExample: {
                                    code: `import numpy as np

# Store student scores.
scores = np.array([55, 60, 62, 70, 72, 75, 80, 85, 90, 95])

# Calculate the 90th percentile.
threshold = np.percentile(scores, 90)

print("90th percentile:", threshold)`,
                                    explanations: [
                                        "The 90th percentile is a high-position threshold in the score distribution.",
                                        "It can be useful for identifying the upper end of performance."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `90th percentile: 90.5`,
                                    explanations: [
                                        "The value is estimated according to NumPy's default percentile interpolation method."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To determine a standardized admission-test percentile.",
                            "To calculate salary quartiles in workforce analysis.",
                            "To identify the 95th percentile of web latency.",
                            "To establish data-cleaning thresholds.",
                            "To summarize skewed distributions more effectively than mean alone."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Confusing percentile and quantile scales.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

print(np.quantile(data, 50))`,
                                        explanation: "np.quantile expects q in the interval [0, 1], not 0 to 100."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

print(np.quantile(data, 0.50))`,
                                        explanation: "0.50 represents the 50th percentile."
                                    }
                                ]
                            },
                            {
                                description: "Using percentile with fractional q incorrectly.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

print(np.percentile(data, 0.50))`,
                                        explanation: "This requests the 0.5th percentile rather than the 50th percentile."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

print(np.percentile(data, 50))`,
                                        explanation: "Percentile notation uses 0 through 100."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy percentile Documentation - https://numpy.org/doc/stable/reference/generated/numpy.percentile.html",
                            "NumPy quantile Documentation - https://numpy.org/doc/stable/reference/generated/numpy.quantile.html",
                            "Hyndman and Fan, Sample Quantiles in Statistical Packages - https://doi.org/10.1080/00031305.1996.10473566"
                        ]
                    }
                ]
            },

            {
                title: "NaN-Aware Statistics",
                definitions: [
                    "Core Definition: NaN-aware statistics calculate statistical measures while ignoring NaN values where the specific function supports that behavior.",
                    "Technical Definition: NumPy provides NaN-aware alternatives such as nanmean, nanmedian, nanvar, nanstd, nanpercentile, and nanquantile that omit NaN observations from their calculations.",
                    "Beginner-Friendly Explanation: These functions are useful when your data contains missing numerical values represented by NaN."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "NaN-aware mean.",
                                    code: `import numpy as np

data = np.array([10, np.nan, 30])

print(np.nanmean(data))`,
                                    explanations: [
                                        "np.nan represents a missing floating-point value.",
                                        "np.nanmean ignores the NaN and averages 10 and 30."
                                    ]
                                },
                                {
                                    description: "NaN-aware standard deviation.",
                                    code: `import numpy as np

data = np.array([10, np.nan, 30, 40])

print(np.nanstd(data))`,
                                    explanations: [
                                        "The NaN observation is excluded.",
                                        "The remaining values are used for standard deviation."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Compare mean and nanmean.",
                                codeExample: {
                                    code: `import numpy as np

# Create data containing a missing value.
data = np.array([10.0, np.nan, 30.0])

# Ordinary mean propagates NaN.
normal_mean = np.mean(data)

# NaN-aware mean ignores NaN.
safe_mean = np.nanmean(data)

print("Mean:", normal_mean)
print("NaN-aware mean:", safe_mean)`,
                                    explanations: [
                                        "np.mean encounters NaN and produces NaN.",
                                        "np.nanmean ignores NaN and calculates (10 + 30) / 2."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Mean: nan
NaN-aware mean: 20.0`,
                                    explanations: [
                                        "The ordinary mean is undefined for the array because it includes NaN.",
                                        "The NaN-aware mean is 20.0."
                                    ]
                                }
                            },
                            {
                                description: "Calculate row-wise NaN-aware statistics.",
                                codeExample: {
                                    code: `import numpy as np

# Create measurements with missing values.
data = np.array([
    [10.0, 20.0, np.nan],
    [30.0, np.nan, 50.0]
])

# Calculate row-wise NaN-aware means.
row_means = np.nanmean(data, axis=1)

print(row_means)`,
                                    explanations: [
                                        "The first row uses 10 and 20.",
                                        "The second row uses 30 and 50.",
                                        "NaN is excluded in each row."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[15. 40.]`,
                                    explanations: [
                                        "First row: (10+20)/2 = 15.",
                                        "Second row: (30+50)/2 = 40."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To analyze sensor datasets with unavailable readings.",
                            "To calculate average transaction values with missing fields.",
                            "To summarize incomplete survey datasets.",
                            "To calculate latency statistics when some measurements are absent.",
                            "To preprocess incomplete numerical arrays before machine learning."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using ordinary statistics on NaN-containing data.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([10.0, np.nan, 30.0])

print(np.mean(data))`,
                                        explanation: "The ordinary mean propagates NaN."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([10.0, np.nan, 30.0])

print(np.nanmean(data))`,
                                        explanation: "nanmean ignores the missing observation."
                                    }
                                ]
                            },
                            {
                                description: "Assuming an all-NaN slice has a numeric mean.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([np.nan, np.nan])

result = np.nanmean(data)

print(result + 10)`,
                                        explanation: "nanmean returns NaN for an all-NaN slice, so arithmetic with the result remains NaN."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([np.nan, np.nan])

result = np.nanmean(data)

if np.isnan(result):
    print("No valid observations")
else:
    print(result + 10)`,
                                        explanation: "The result is checked before further numerical processing."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy nanmean Documentation - https://numpy.org/doc/stable/reference/generated/numpy.nanmean.html",
                            "NumPy Statistics Reference - https://numpy.org/doc/stable/reference/routines.statistics.html",
                            "NumPy nanstd Documentation - https://numpy.org/doc/stable/reference/generated/numpy.nanstd.html"
                        ]
                    }
                ]
            },

            {
                title: "Covariance and Correlation",
                definitions: [
                    "Core Definition: Covariance measures how two variables vary together, while correlation standardizes linear association into a normalized coefficient.",
                    "Technical Definition: numpy.cov estimates covariance matrices and numpy.corrcoef returns Pearson product-moment correlation coefficients.",
                    "Beginner-Friendly Explanation: Covariance tells you whether two variables tend to move together, while correlation tells you how strongly and in what direction they are linearly related."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Covariance matrix.",
                                    code: `import numpy as np

x = np.array([1, 2, 3, 4, 5])
y = np.array([2, 4, 6, 8, 10])

matrix = np.cov(x, y)

print(matrix)`,
                                    explanations: [
                                        "x and y are treated as variables.",
                                        "np.cov calculates their variances and cross-covariances.",
                                        "The result is a 2x2 covariance matrix."
                                    ]
                                },
                                {
                                    description: "Correlation coefficient matrix.",
                                    code: `import numpy as np

x = np.array([1, 2, 3, 4, 5])
y = np.array([2, 4, 6, 8, 10])

matrix = np.corrcoef(x, y)

print(matrix)`,
                                    explanations: [
                                        "np.corrcoef standardizes covariance by variable standard deviations.",
                                        "Because y is exactly 2*x, the positive linear correlation is 1."
                                    ]
                                },
                                {
                                    description: "Column-oriented observations.",
                                    code: `import numpy as np

data = np.array([
    [1, 2],
    [2, 4],
    [3, 6],
    [4, 8]
])

matrix = np.cov(data, rowvar=False)

print(matrix)`,
                                    explanations: [
                                        "rowvar=False means each column is treated as a variable.",
                                        "Each row represents one observation."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Positive linear relationship.",
                                codeExample: {
                                    code: `import numpy as np

# Create two perfectly increasing variables.
hours = np.array([1, 2, 3, 4, 5])
score = np.array([10, 20, 30, 40, 50])

# Calculate the covariance matrix.
covariance = np.cov(hours, score)

# Calculate the correlation matrix.
correlation = np.corrcoef(hours, score)

print("Covariance:")
print(covariance)

print("Correlation:")
print(correlation)`,
                                    explanations: [
                                        "Both variables increase together.",
                                        "Covariance is positive.",
                                        "Correlation is exactly 1 because the relationship is perfectly linear."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Covariance:
[[ 2.5 25. ]
 [25.  250. ]]

Correlation:
[[1. 1.]
 [1. 1.]]`,
                                    explanations: [
                                        "The diagonal values of covariance are the individual variances.",
                                        "The off-diagonal values are cross-covariances.",
                                        "Both variables have perfect positive correlation."
                                    ]
                                }
                            },
                            {
                                description: "Negative relationship.",
                                codeExample: {
                                    code: `import numpy as np

# Create inversely moving variables.
temperature = np.array([10, 20, 30, 40, 50])
energy_use = np.array([50, 40, 30, 20, 10])

# Calculate Pearson correlation.
correlation = np.corrcoef(temperature, energy_use)

print(correlation)`,
                                    explanations: [
                                        "As temperature increases, energy use decreases.",
                                        "The relationship is perfectly linear and negative."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `[[ 1. -1.]
 [-1.  1.]]`,
                                    explanations: [
                                        "The off-diagonal entries are -1, indicating perfect negative linear correlation."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To examine the relationship between study time and examination performance.",
                            "To assess the association between advertising expenditure and sales.",
                            "To analyze temperature and electricity demand.",
                            "To identify redundant features in machine-learning datasets.",
                            "To analyze relationships among financial indicators."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Incorrect row/column interpretation.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([
    [1, 2],
    [2, 4],
    [3, 6]
])

print(np.cov(data))`,
                                        explanation: "With rowvar=True by default, each row is treated as a variable, which may not match the intended data model if rows are observations."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([
    [1, 2],
    [2, 4],
    [3, 6]
])

print(np.cov(data, rowvar=False))`,
                                        explanation: "rowvar=False treats columns as variables and rows as observations."
                                    }
                                ]
                            },
                            {
                                description: "Interpreting correlation as causation.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

x = np.array([1, 2, 3, 4])
y = np.array([10, 20, 30, 40])

r = np.corrcoef(x, y)[0, 1]

print("x causes y because r =", r)`,
                                        explanation: "A strong correlation measures linear association, not causal direction."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

x = np.array([1, 2, 3, 4])
y = np.array([10, 20, 30, 40])

r = np.corrcoef(x, y)[0, 1]

print("Pearson correlation:", r)`,
                                        explanation: "The result is correctly described as a correlation coefficient without making an unsupported causal claim."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy cov Documentation - https://numpy.org/doc/stable/reference/generated/numpy.cov.html",
                            "NumPy corrcoef Documentation - https://numpy.org/doc/stable/reference/generated/numpy.corrcoef.html",
                            "NumPy Statistics Reference - https://numpy.org/doc/stable/reference/routines.statistics.html"
                        ]
                    }
                ]
            },

            {
                title: "Histograms and Frequency Distributions",
                definitions: [
                    "Core Definition: A histogram summarizes how frequently numerical observations occur within intervals called bins.",
                    "Technical Definition: numpy.histogram computes frequency counts or density values over bins, while numpy.histogram_bin_edges computes the bin boundaries independently.",
                    "Beginner-Friendly Explanation: A histogram groups numbers into ranges and counts how many values fall into each range."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Basic histogram.",
                                    code: `import numpy as np

data = np.array([1, 1, 2, 2, 2, 3, 4, 4])

counts, edges = np.histogram(data, bins=4)

print(counts)
print(edges)`,
                                    explanations: [
                                        "counts stores the number of observations in each bin.",
                                        "edges stores the boundaries of the bins.",
                                        "bins=4 requests four equal-width bins over the default data range."
                                    ]
                                },
                                {
                                    description: "Explicit bin edges.",
                                    code: `import numpy as np

data = np.array([5, 15, 25, 35, 45])

bins = [0, 10, 20, 30, 40, 50]

counts, edges = np.histogram(data, bins=bins)

print(counts)
print(edges)`,
                                    explanations: [
                                        "The bin boundaries are supplied directly.",
                                        "This is useful when different datasets must use the same intervals."
                                    ]
                                },
                                {
                                    description: "Automatic bin estimation.",
                                    code: `import numpy as np

data = np.arange(1, 101)

edges = np.histogram_bin_edges(data, bins="auto")

print(edges)`,
                                    explanations: [
                                        "The auto estimator chooses a suitable bin width from the data.",
                                        "The resulting edges can be reused across multiple histograms."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Count exam scores by intervals.",
                                codeExample: {
                                    code: `import numpy as np

# Store student scores.
scores = np.array([52, 55, 61, 65, 68, 72, 75, 81, 88, 95])

# Define score intervals.
bins = [50, 60, 70, 80, 90, 100]

# Count observations in each interval.
counts, edges = np.histogram(scores, bins=bins)

print("Counts:", counts)
print("Edges:", edges)`,
                                    explanations: [
                                        "Five score intervals are explicitly defined.",
                                        "NumPy counts how many scores fall into each interval."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Counts: [2 3 2 1 2]
Edges: [ 50  60  70  80  90 100]`,
                                    explanations: [
                                        "The count array has one value for each bin.",
                                        "The edge array contains one more value than the number of bins."
                                    ]
                                }
                            },
                            {
                                description: "Create reusable automatic bins.",
                                codeExample: {
                                    code: `import numpy as np

# Dataset for group A.
group_a = np.array([1, 2, 2, 3, 4, 5])

# Dataset for group B.
group_b = np.array([2, 3, 3, 4, 5, 6])

# Compute shared edges.
edges = np.histogram_bin_edges(
    np.concatenate([group_a, group_b]),
    bins="auto"
)

# Compute both histograms using identical edges.
hist_a, _ = np.histogram(group_a, bins=edges)
hist_b, _ = np.histogram(group_b, bins=edges)

print("Edges:", edges)
print("A:", hist_a)
print("B:", hist_b)`,
                                    explanations: [
                                        "The shared edge calculation ensures both groups use comparable intervals.",
                                        "This is useful when comparing frequency distributions."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Edges: [1. 2. 3. 4. 5. 6.]
A: [1 2 1 1 1]
B: [0 1 2 1 1]`,
                                    explanations: [
                                        "Both groups are evaluated using the exact same bin boundaries."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To summarize examination-score distributions.",
                            "To analyze customer purchase amounts.",
                            "To inspect server response-time distributions.",
                            "To detect unusual clusters in sensor values.",
                            "To compare distributions between experimental groups."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Providing unsorted bin edges.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([1, 2, 3, 4])

bins = [0, 10, 5]

print(np.histogram(data, bins=bins))`,
                                        explanation: "Histogram bin edges must be monotonically increasing."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([1, 2, 3, 4])

bins = [0, 5, 10]

print(np.histogram(data, bins=bins))`,
                                        explanation: "The supplied bin edges are ordered from smallest to largest."
                                    }
                                ]
                            },
                            {
                                description: "Misinterpreting density as counts.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([1, 2, 2, 3, 3, 3])

density, edges = np.histogram(data, bins=3, density=True)

print("Number of observations:", density.sum())`,
                                        explanation: "density=True returns probability density values, not raw observation counts, so summing the returned values is not equivalent to counting observations."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([1, 2, 2, 3, 3, 3])

counts, edges = np.histogram(data, bins=3, density=False)

print("Number of observations:", counts.sum())`,
                                        explanation: "When density=False, the returned values are bin counts and their sum corresponds to the number of included observations."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy histogram Documentation - https://numpy.org/doc/stable/reference/generated/numpy.histogram.html",
                            "NumPy histogram_bin_edges Documentation - https://numpy.org/doc/stable/reference/generated/numpy.histogram_bin_edges.html",
                            "NumPy Statistics Reference - https://numpy.org/doc/stable/reference/routines.statistics.html"
                        ]
                    }
                ]
            },

            {
                title: "Axis, Shape, Dtype, and Reduction Control in Statistics",
                definitions: [
                    "Core Definition: Statistical reduction control determines which dimensions are summarized, what numerical type is used during calculation, and what shape the result retains.",
                    "Technical Definition: NumPy statistical functions commonly expose axis, dtype, out, keepdims, and where parameters to control dimensional reduction, numerical precision, output storage, shape preservation, and conditional inclusion of elements.",
                    "Beginner-Friendly Explanation: These options tell NumPy which part of your array to calculate on, what number type to use, and what shape the answer should have."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Column and row means.",
                                    code: `import numpy as np

data = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

print(np.mean(data, axis=0))
print(np.mean(data, axis=1))`,
                                    explanations: [
                                        "axis=0 computes one value per column.",
                                        "axis=1 computes one value per row."
                                    ]
                                },
                                {
                                    description: "Preserve reduced dimensions.",
                                    code: `import numpy as np

data = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

result = np.mean(data, axis=1, keepdims=True)

print(result)
print(result.shape)`,
                                    explanations: [
                                        "keepdims=True keeps the row-reduction dimension.",
                                        "The result therefore has shape (2, 1) rather than (2,)."
                                    ]
                                },
                                {
                                    description: "Conditional statistics with where.",
                                    code: `import numpy as np

data = np.array([10, 20, 30, 40])
mask = data >= 20

result = np.mean(data, where=mask)

print(result)`,
                                    explanations: [
                                        "The mask selects 20, 30, and 40.",
                                        "Only selected elements participate in the mean."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Multidimensional statistical reduction.",
                                codeExample: {
                                    code: `import numpy as np

# Create a 2D dataset.
data = np.array([
    [10, 20, 30],
    [40, 50, 60]
])

# Calculate one mean for each column.
column_means = np.mean(data, axis=0)

# Calculate one mean for each row.
row_means = np.mean(data, axis=1)

print("Column means:", column_means)
print("Row means:", row_means)`,
                                    explanations: [
                                        "Column means summarize down the rows.",
                                        "Row means summarize across columns."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Column means: [25. 35. 45.]
Row means: [20. 50.]`,
                                    explanations: [
                                        "Column 1 averages 10 and 40 to obtain 25.",
                                        "The remaining columns follow the same process.",
                                        "The first row averages to 20 and the second row averages to 50."
                                    ]
                                }
                            },
                            {
                                description: "Broadcast-compatible statistics.",
                                codeExample: {
                                    code: `import numpy as np

# Store measurements for three features across two observations.
data = np.array([
    [10.0, 20.0, 30.0],
    [20.0, 30.0, 40.0]
])

# Compute feature means while retaining dimensions.
means = np.mean(data, axis=0, keepdims=True)

# Center every observation around the feature mean.
centered = data - means

print("Means:")
print(means)

print("Centered:")
print(centered)`,
                                    explanations: [
                                        "keepdims=True gives means shape (1, 3).",
                                        "That shape broadcasts naturally against the original (2, 3) array.",
                                        "Each feature is centered around its mean."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Means:
[[15. 25. 35.]]
Centered:
[[-5. -5. -5.]
 [ 5.  5.  5.]]`,
                                    explanations: [
                                        "Each feature has means 15, 25, and 35.",
                                        "Subtracting the corresponding feature mean creates centered values."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To calculate average measurements for each sensor.",
                            "To calculate feature-wise statistics in machine-learning datasets.",
                            "To preserve dimensions for normalization formulas.",
                            "To select only valid observations during conditional statistical aggregation.",
                            "To control numerical precision in scientific calculations."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using the wrong axis.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([
    [10, 20],
    [30, 40]
])

print(np.mean(data, axis=0,))`,
                                        explanation: "Although syntactically valid, axis=0 may be logically incorrect if the intended statistic is row-wise. This is a semantic error rather than a Python syntax error."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([
    [10, 20],
    [30, 40]
])

print(np.mean(data, axis=1))`,
                                        explanation: "axis=1 computes one mean for each row, matching a row-wise requirement."
                                    }
                                ]
                            },
                            {
                                description: "Using a mask with the wrong shape.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([10, 20, 30, 40])
mask = np.array([True, False])

print(np.mean(data, where=mask))`,
                                        explanation: "The Boolean condition is not broadcast-compatible with the one-dimensional data array."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([10, 20, 30, 40])
mask = data >= 20

print(np.mean(data, where=mask))`,
                                        explanation: "The mask has the same shape as the data and correctly selects 20, 30, and 40."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy mean Documentation - https://numpy.org/doc/stable/reference/generated/numpy.mean.html",
                            "NumPy Statistics Reference - https://numpy.org/doc/stable/reference/routines.statistics.html",
                            "NumPy Array API and ndarray Documentation - https://numpy.org/doc/stable/reference/arrays.html"
                        ]
                    }
                ]
            },

            {
                title: "Minimum, Maximum, and Descriptive Summary",
                definitions: [
                    "Core Definition: Minimum and maximum identify the smallest and largest observations, and together with sum, mean, median, range, and dispersion measures they form a basic descriptive summary.",
                    "Technical Definition: NumPy reduction functions such as np.min and np.max calculate extrema over arrays or selected axes and can be combined with other statistics to construct numerical summaries.",
                    "Beginner-Friendly Explanation: These functions help you quickly understand the smallest, largest, total, and typical values in your data."
                ],
                sublists: [
                    {
                        header: "Syntax",
                        syntax: {
                            codeExamples: [
                                {
                                    description: "Minimum and maximum.",
                                    code: `import numpy as np

data = np.array([12, 8, 19, 5, 14])

print(np.min(data))
print(np.max(data))`,
                                    explanations: [
                                        "np.min finds the smallest observation.",
                                        "np.max finds the largest observation."
                                    ]
                                },
                                {
                                    description: "Create a summary.",
                                    code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

summary = {
    "count": data.size,
    "sum": np.sum(data),
    "mean": np.mean(data),
    "median": np.median(data),
    "min": np.min(data),
    "max": np.max(data),
    "std": np.std(data)
}

print(summary)`,
                                    explanations: [
                                        "The dictionary combines common descriptive statistics.",
                                        "This pattern is useful for simple exploratory analysis."
                                    ]
                                }
                            ]
                        }
                    },
                    {
                        header: "Examples",
                        examples: [
                            {
                                description: "Inspect temperature boundaries.",
                                codeExample: {
                                    code: `import numpy as np

# Store temperature readings.
temperatures = np.array([24.5, 26.0, 25.2, 29.1, 27.5])

# Find the lowest and highest readings.
lowest = np.min(temperatures)
highest = np.max(temperatures)

print("Minimum:", lowest)
print("Maximum:", highest)`,
                                    explanations: [
                                        "The lowest observation is 24.5.",
                                        "The highest observation is 29.1."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Minimum: 24.5
Maximum: 29.1`,
                                    explanations: [
                                        "The functions directly return the extrema of the array."
                                    ]
                                }
                            },
                            {
                                description: "Construct a descriptive profile.",
                                codeExample: {
                                    code: `import numpy as np

data = np.array([10, 20, 30, 40, 50])

# Build a simple statistical summary.
count = data.size
total = np.sum(data)
mean = np.mean(data)
median = np.median(data)
minimum = np.min(data)
maximum = np.max(data)
std = np.std(data)

print("Count:", count)
print("Sum:", total)
print("Mean:", mean)
print("Median:", median)
print("Min:", minimum)
print("Max:", maximum)
print("Std:", std)`,
                                    explanations: [
                                        "The example demonstrates how basic NumPy reductions can be combined.",
                                        "Each statistic answers a different descriptive question."
                                    ]
                                },
                                outputExample: {
                                    outputCode: `Count: 5
Sum: 150
Mean: 30.0
Median: 30.0
Min: 10
Max: 50
Std: 14.142135623730951`,
                                    explanations: [
                                        "The total is 150 and the average is 30.",
                                        "The median is also 30 because the middle ordered value is 30.",
                                        "The extrema are 10 and 50.",
                                        "The standard deviation is approximately 14.1421."
                                    ]
                                }
                            }
                        ]
                    },
                    {
                        header: "Real-World Cases",
                        definitions: [
                            "To identify the lowest and highest sensor readings.",
                            "To validate database numeric ranges after importing data.",
                            "To generate quick exploratory reports.",
                            "To profile financial transaction values.",
                            "To detect values outside expected operational boundaries."
                        ]
                    },
                    {
                        header: "Common Errors",
                        examples: [
                            {
                                description: "Using Python built-ins without understanding array behavior.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([
    [10, 20],
    [30, 40]
])

print(min(data))`,
                                        explanation: "Python's min on a multidimensional NumPy array does not provide the same axis-oriented reduction semantics as np.min and can be confusing."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([
    [10, 20],
    [30, 40]
])

print(np.min(data, axis=0))`,
                                        explanation: "np.min explicitly defines the statistical reduction and axis behavior."
                                    }
                                ]
                            },
                            {
                                description: "Allowing NaN to invalidate extrema.",
                                codeExamples: [
                                    {
                                        description: "Incorrect",
                                        code: `import numpy as np

data = np.array([10.0, np.nan, 30.0])

print(np.min(data))`,
                                        explanation: "Ordinary reduction functions can propagate NaN."
                                    },
                                    {
                                        description: "Correct",
                                        code: `import numpy as np

data = np.array([10.0, np.nan, 30.0])

print(np.nanmin(data))`,
                                        explanation: "nanmin ignores the NaN and returns the minimum valid value."
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        header: "References",
                        references: [
                            "NumPy Statistics Reference - https://numpy.org/doc/stable/reference/routines.statistics.html",
                            "NumPy Array Reductions Documentation - https://numpy.org/doc/stable/reference/generated/numpy.min.html",
                            "NumPy max Documentation - https://numpy.org/doc/stable/reference/generated/numpy.max.html"
                        ]
                    }
                ]
            }
        ]
    }
]