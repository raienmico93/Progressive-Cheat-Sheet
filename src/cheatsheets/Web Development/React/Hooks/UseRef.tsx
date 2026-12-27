import { type Components } from "../../../../components/Documentation"

/*import { useRef, useState } from 'react';

function FocusInput() {
    const inputRef = useRef<HTMLInputElement>(null);
  
    const handleFocus = () => inputRef.current?.focus();
  
    return (
        <div className="p-2 flex gap-3">
            <input ref={inputRef} type="text" placeholder="Click the button to focus me..." />
            <button onClick={handleFocus}>Focus Input</button>
        </div>
    );
}

function Stopwatch() {
    const [seconds, setSeconds] = useState(0);
    
    const timerId = useRef<number | null>(null);
  
    const startTimer = () => {
        if (timerId.current !== null) return;
    
        timerId.current = setInterval(() => {setSeconds((prev) => prev + 1)}, 1000);
    };
  
    const stopTimer = () => {
        if (timerId.current !== null) {
            clearInterval(timerId.current);
            timerId.current = null;
        }
    };
  
    return (
        <div>
            <h1>Time Elapsed: {seconds}s</h1>
            <button onClick={startTimer}>Start</button>
            <button onClick={stopTimer}>Stop</button>
        </div>
    );
}*/

export const ReactUseRef: Components[] = [
  {
    title: "React useRef",
    definitions: [
      "useRef is a React Hook that returns a mutable ref object whose `.current` property is initialized to the passed argument. It persists across component re-renders and does not trigger a re-render when its `.current` value changes.",
      "useRef is a built-in React Hook that creates a plain JavaScript object with a `current` property. Unlike state, mutating the `current` property does not cause a re-render. It is commonly used to access DOM elements directly or to store any mutable value that needs to persist across renders without affecting the UI.",
      "Imagine you need to remember something between renders, like a timer ID or a reference to a DOM element, but you don't want the component to redraw just because that thing changes. useRef gives you a little box (the ref object) with a label `current` where you can put things and change them freely without React getting upset."
    ],
    lists: [
      // ---------------------------------------
      // CORE CONCEPT 1: Basic useRef Hook
      // ---------------------------------------
      {
        title: "Basic useRef Hook",
        definitions: [
          "The basic usage of useRef involves creating a ref object with an initial value, accessing its `.current` property, and mutating it freely without causing re-renders.",
          "useRef(initialValue) returns a mutable object `{ current: initialValue }`. The object is stable across renders (same reference). Mutating the `current` property does not schedule a re-render. The initial value is used only for the first render; subsequent renders ignore it.",
          "You write `const myRef = useRef(initialValue);`. Now `myRef.current` holds the initial value. You can change `myRef.current` as much as you want, and your component will not redraw because of that change. It's like a secret storage box that React doesn't watch."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic useRef declaration and usage",
                  code: `import React, { useRef } from 'react';

function Component() {
  const myRef = useRef(initialValue);

  // Access and mutate
  console.log(myRef.current); // initialValue
  myRef.current = newValue;

  return <div>...</div>;
}`,
                  explanations: [
                    "Import useRef from React.",
                    "Call useRef with an initial value; it returns a ref object.",
                    "Access the value via `.current`.",
                    "You can assign a new value directly to `.current`.",
                    "No re-render occurs when `.current` changes."
                  ]
                },
                {
                  description: "useRef with null initial value for DOM elements",
                  code: `const inputRef = useRef(null);

// Later, attach to a DOM element
return <input ref={inputRef} />;`,
                  explanations: [
                    "Initialize with null because the DOM element will be assigned later.",
                    "Pass the ref to the `ref` attribute of a DOM element.",
                    "After mount, `inputRef.current` will point to the actual DOM node."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Storing a timer ID with useRef",
                codeExample: {
                  code: `import React, { useRef, useEffect } from 'react';

function Timer() {
  const timerIdRef = useRef(null);

  const startTimer = () => {
    timerIdRef.current = setInterval(() => {
      console.log('Tick');
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerIdRef.current);
  };

  useEffect(() => {
    return () => clearInterval(timerIdRef.current);
  }, []);

  return (
    <div>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}`,
                  explanations: [
                    "useRef initializes with null to hold a timer ID.",
                    "startTimer sets `timerIdRef.current` to the interval ID.",
                    "stopTimer clears the interval using the stored ID.",
                    "useEffect cleanup clears the interval on unmount to prevent leaks.",
                    "Changing `timerIdRef.current` does not re-render the component."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <button>Start</button>
  <button>Stop</button>
</div>`,
                  explanations: [
                    "The component renders two buttons.",
                    "Clicking Start logs 'Tick' every second.",
                    "Clicking Stop stops the interval.",
                    "No visual change occurs because the ref doesn't trigger re-renders."
                  ]
                }
              },
              {
                description: "Storing a mutable counter that doesn't cause re-render",
                codeExample: {
                  code: `import React, { useRef } from 'react';

function ClickCounter() {
  const countRef = useRef(0);
  const [, forceRender] = React.useState();

  return (
    <div>
      <p>Ref count: {countRef.current}</p>
      <button onClick={() => {
        countRef.current += 1;
        forceRender(); // manually trigger re-render to show updated value
      }}>
        Increment Ref
      </button>
    </div>
  );
}`,
                  explanations: [
                    "countRef.current holds a number.",
                    "Clicking increments the ref, but no re-render occurs automatically.",
                    "To see the updated value, we force a re-render using a dummy state setter.",
                    "This demonstrates that refs do not cause re-renders on their own."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Ref count: 0</p>
  <button>Increment Ref</button>
</div>`,
                  explanations: [
                    "Initially shows 0.",
                    "After clicking, forceRender causes a re-render, and the new value is displayed.",
                    "Without forceRender, the displayed value would remain 0 even though ref value changed."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Storing a setInterval or setTimeout ID for later cleanup.",
              "Tracking the previous value of a prop or state (using useEffect).",
              "Holding a reference to a DOM element for focus or measurement.",
              "Storing a mutable variable that should not affect the UI (e.g., a flag indicating whether a fetch is in progress).",
              "Caching a value that is expensive to compute but doesn't need to cause re-renders."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Expecting re-render when ref.current changes",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const countRef = useRef(0);
countRef.current++;
// Expecting UI to update, but it won't because refs don't trigger re-renders.`,
                    explanation: "Mutating ref.current does not schedule a re-render, so any UI depending on it will not update."
                  },
                  {
                    description: 'Correct',
                    code: `// Use useState for values that should trigger re-render, or force re-render after ref update (but that's an anti-pattern).`,
                    explanation: "For UI-updating values, use useState. For non-UI mutable values, useRef is appropriate."
                  }
                ]
              },
              {
                description: "Using useRef inside a loop or condition",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `if (someCondition) {
  const ref = useRef(0); // Hook called conditionally
}`,
                    explanation: "Hooks must be called unconditionally at the top level. Conditional useRef violates the Rules of Hooks and leads to bugs."
                  },
                  {
                    description: 'Correct',
                    code: `const ref = useRef(0);
if (someCondition) {
  // use ref.current
}`,
                    explanation: "Always call useRef at the top level, then conditionally use the ref."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useRef - https://react.dev/reference/react/useRef",
              "React: Referencing Values with Refs - https://react.dev/learn/referencing-values-with-refs",
              "React: Manipulating the DOM with Refs - https://react.dev/learn/manipulating-the-dom-with-refs"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 2: DOM Manipulation with useRef
      // ---------------------------------------
      {
        title: "DOM Manipulation with useRef",
        definitions: [
          "Using useRef to get a reference to a DOM element and perform imperative DOM operations such as focusing, scrolling, measuring, or integrating with third-party libraries.",
          "By attaching a ref object to a JSX element via the `ref` attribute, React sets the ref's `.current` to the actual DOM node after the component mounts. You can then call native DOM methods on that node. The ref remains valid until the element is unmounted.",
          "If you need to focus an input, scroll to a div, or measure its size, you can use useRef to 'grab' the element. It's like putting a tag on a specific HTML element so you can find and manipulate it later."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Attaching a ref to an input and focusing it",
                  code: `import React, { useRef, useEffect } from 'react';

function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus the input after mount
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} type="text" />;
}`,
                  explanations: [
                    "Create a ref with null initial value.",
                    "Attach the ref to the input via `ref={inputRef}`.",
                    "In useEffect, after mount, access `inputRef.current` and call `.focus()`.",
                    "The effect runs only once (empty dependency array)."
                  ]
                },
                {
                  description: "Using ref with a callback to measure element",
                  code: `const divRef = useRef(null);

useEffect(() => {
  if (divRef.current) {
    const rect = divRef.current.getBoundingClientRect();
    console.log(rect.width, rect.height);
  }
}, []);`,
                  explanations: [
                    "Attach divRef to a div.",
                    "After mount, get the bounding rectangle.",
                    "Log dimensions.",
                    "Use conditional check to ensure ref is not null."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Focus input on button click",
                codeExample: {
                  code: `import React, { useRef } from 'react';

function FocusExample() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Click button to focus" />
      <button onClick={handleClick}>Focus Input</button>
    </div>
  );
}`,
                  explanations: [
                    "inputRef attached to input.",
                    "handleClick is called when button clicked.",
                    "It accesses inputRef.current and calls .focus().",
                    "No useEffect needed; event handler triggers after render."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input placeholder="Click button to focus">
  <button>Focus Input</button>
</div>`,
                  explanations: [
                    "Initially input is not focused.",
                    "Clicking the button focuses the input, allowing user to type immediately."
                  ]
                }
              },
              {
                description: "Scrolling to a specific element",
                codeExample: {
                  code: `import React, { useRef } from 'react';

function ScrollExample() {
  const bottomRef = useRef(null);

  const scrollToBottom = () => {
    bottomRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div>
      <div style={{ height: '200vh' }}>Scroll down</div>
      <div ref={bottomRef}>Bottom of page</div>
      <button onClick={scrollToBottom}>Scroll to Bottom</button>
    </div>
  );
}`,
                  explanations: [
                    "bottomRef attached to a div at the bottom.",
                    "scrollToBottom calls scrollIntoView on that element.",
                    "Button placed for easy access.",
                    "Uses smooth scrolling."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <div style="height: 200vh;">Scroll down</div>
  <div>Bottom of page</div>
  <button>Scroll to Bottom</button>
</div>`,
                  explanations: [
                    "Initially the user may be at top.",
                    "Clicking the button smoothly scrolls until the 'Bottom of page' div is visible."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Auto-focusing the first input in a form.",
              "Scrolling to a new message in a chat window.",
              "Measuring an element's size to adjust layout.",
              "Controlling a video or audio player (play, pause, seek).",
              "Integrating with a charting library that requires a canvas or div reference."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Accessing ref.current during render",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function Component() {
  const divRef = useRef(null);
  console.log(divRef.current); // null during first render
  return <div ref={divRef}>Hello</div>;
}`,
                    explanation: "During render, the ref has not been attached yet, so divRef.current is null. Any DOM manipulation here will fail."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  if (divRef.current) {
    console.log(divRef.current.textContent);
  }
}, []);`,
                    explanation: "Use useEffect to access ref after commit."
                  }
                ]
              },
              {
                description: "Forgetting to check if ref.current is null before using DOM methods",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {
  inputRef.current.focus(); // if inputRef.current is null, error
}, []);`,
                    explanation: "If the element is conditionally rendered or the ref is not attached, ref.current is null, and calling .focus() throws a TypeError."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  if (inputRef.current) {
    inputRef.current.focus();
  }
}, []);`,
                    explanation: "Check for null before using DOM methods."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - Manipulating the DOM with Refs - https://react.dev/learn/manipulating-the-dom-with-refs",
              "React: useRef - https://react.dev/reference/react/useRef",
              "MDN: getBoundingClientRect - https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 3: Persisting Values Across Renders (Mutable Value)
      // ---------------------------------------
      {
        title: "Persisting Values Across Renders (Mutable Value)",
        definitions: [
          "Using useRef to store a mutable value that needs to persist between renders but does not require triggering a re-render when it changes. This is useful for flags, caches, previous values, or any data that is not part of the visual UI state.",
          "The ref object returned by useRef is stable across renders. Its `.current` property can be assigned and read at any time, and React does not track changes to it. This allows you to maintain a value that survives re-renders without causing them.",
          "Suppose you want to remember if a user has already seen a popup, but you don't want the popup to disappear just because that flag changes. You can store the flag in a ref. It stays the same across renders, and changing it doesn't make the component redraw."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Storing a mutable counter that doesn't trigger re-render",
                  code: `const renderCount = useRef(0);
renderCount.current += 1;
console.log('Rendered', renderCount.current, 'times');`,
                  explanations: [
                    "On each render, increment the ref.",
                    "Log the render count.",
                    "No re-render occurs because of this increment.",
                    "The ref persists across renders."
                  ]
                },
                {
                  description: "Storing previous state value for comparison",
                  code: `const prevCountRef = useRef();
useEffect(() => {
  prevCountRef.current = count;
}, [count]);
const prevCount = prevCountRef.current;`,
                  explanations: [
                    "Create a ref to hold previous count.",
                    "After each render where count changes, update the ref.",
                    "During render, `prevCountRef.current` still holds the value from the previous render.",
                    "Allows comparing previous and current values."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Tracking render count without causing re-renders",
                codeExample: {
                  code: `import React, { useRef, useState } from 'react';

function RenderCounter() {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const [count, setCount] = useState(0);

  return (
    <div>
      <p>This component has rendered {renderCount.current} times</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`,
                  explanations: [
                    "renderCount ref is incremented on every render.",
                    "No re-render is triggered by this increment.",
                    "The display shows how many times the component rendered.",
                    "Clicking button updates state (count), causing re-render, which increments renderCount again."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>This component has rendered 1 times</p>
  <p>Count: 0</p>
  <button>Increment</button>
</div>`,
                  explanations: [
                    "On first render, renderCount.current becomes 1.",
                    "After clicking, count becomes 1, re-render occurs, renderCount.current becomes 2, and the text updates to '2 times'."
                  ]
                }
              },
              {
                description: "Storing previous prop value",
                codeExample: {
                  code: `import React, { useRef, useEffect } from 'react';

function PreviousValue({ value }) {
  const prevValueRef = useRef();

  useEffect(() => {
    prevValueRef.current = value;
  }, [value]);

  const prevValue = prevValueRef.current;

  return (
    <div>
      <p>Current: {value}</p>
      <p>Previous: {prevValue !== undefined ? prevValue : 'None'}</p>
    </div>
  );
}`,
                  explanations: [
                    "useRef created without initial value (undefined).",
                    "useEffect updates the ref after each render where value changes.",
                    "During render, `prevValueRef.current` still holds the previous value (from before update).",
                    "Displays both current and previous values."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Current: 5</p>
  <p>Previous: 3</p>
</div>`,
                  explanations: [
                    "If value changed from 3 to 5, current shows 5 and previous shows 3.",
                    "On first render, previous shows 'None'."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Tracking the number of times a component has rendered (for debugging).",
              "Storing the previous value of a prop to detect changes.",
              "Caching the result of an expensive calculation that doesn't need reactivity.",
              "Keeping a boolean flag for whether a fetch has been initiated.",
              "Storing a subscription object or timer ID for cleanup.",
              "Avoiding re-creation of a WebSocket connection on every render."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Using ref to store value that should trigger re-render",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const [name, setName] = useRef('John'); // should be useState
// Then rendering {name} won't update when setName('Jane') because setName doesn't exist on ref.`,
                    explanation: "Attempting to use useRef like useState; refs don't have a setter that triggers re-render, and the syntax is wrong."
                  },
                  {
                    description: 'Correct',
                    code: `const [name, setName] = useState('John'); // For reactive state`,
                    explanation: "Use useState for values that should cause re-render."
                  }
                ]
              },
              {
                description: "Trying to change the initial value after first render",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function Component({ initialValue }) {
  const ref = useRef(initialValue);
  // On subsequent renders, changing initialValue won't update ref.current
}`,
                    explanation: "The initial value is only used on the first render. If the prop changes, the ref will not be updated automatically."
                  },
                  {
                    description: 'Correct',
                    code: `const ref = useRef(initialValue);
useEffect(() => {
  ref.current = initialValue;
}, [initialValue]);`,
                    explanation: "If you need the ref to sync with a prop, update it in an effect."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useRef - https://react.dev/reference/react/useRef",
              "React: Referencing Values with Refs - https://react.dev/learn/referencing-values-with-refs",
              "React: Keeping Components Pure - https://react.dev/learn/keeping-components-pure"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 4: Using useRef with useEffect (refs vs state)
      // ---------------------------------------
      {
        title: "Using useRef with useEffect (refs vs state)",
        definitions: [
          "This pattern involves using useRef inside useEffect to store values that are needed in effects or cleanup, such as the latest state/props (to avoid stale closures) or to track resources across effect re-runs.",
          "Because effects capture values from the render they were created in, if you need to access the latest state or props inside a long-lived effect (like an interval), you can store the current value in a ref and update it on each render. The effect can then read the ref's current value without needing to be re-created.",
          "Sometimes you set up an interval and want it to log the latest count. If you include count in the dependency array, the interval resets every time count changes. Instead, you can use a ref to always hold the latest count, and the interval only reads the ref, so it doesn't need to be reset."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Using ref to hold latest state for interval",
                  code: `const [count, setCount] = useState(0);
const countRef = useRef(count);

useEffect(() => {
  countRef.current = count;
}, [count]);

useEffect(() => {
  const interval = setInterval(() => {
    console.log('Current count:', countRef.current);
  }, 1000);
  return () => clearInterval(interval);
}, []);`,
                  explanations: [
                    "Create a ref to mirror the count state.",
                    "First effect updates countRef whenever count changes.",
                    "Second effect sets up an interval once (empty deps) that reads countRef.current.",
                    "The interval always logs the latest count without being reset.",
                    "Cleanup clears the interval on unmount."
                  ]
                },
                {
                  description: "Alternative: update ref during render (less recommended)",
                  code: `const countRef = useRef(count);
countRef.current = count; // mutating during render; may be acceptable for latest-value pattern`,
                  explanations: [
                    "Directly update ref during render.",
                    "This is generally safe if it's just a mirror of state and no side effects.",
                    "Some developers prefer doing it in useEffect to avoid render-phase side effects.",
                    "Both patterns work; choose the one that fits your team's style."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Logging latest count with interval without reset",
                codeExample: {
                  code: `import React, { useState, useRef, useEffect } from 'react';

function LatestValueInterval() {
  const [count, setCount] = useState(0);
  const countRef = useRef(count);

  useEffect(() => {
    countRef.current = count;
  }, [count]);

  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Latest count:', countRef.current);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`,
                  explanations: [
                    "countRef mirrors count.",
                    "First effect updates ref on count change.",
                    "Second effect sets interval once, reading countRef.current.",
                    "Clicking increment updates count and re-renders, but interval is not reset because it doesn't depend on count.",
                    "Console logs the latest count every 2 seconds."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Count: 0</p>
  <button>Increment</button>
</div>`,
                  explanations: [
                    "UI shows current count.",
                    "Even after count changes, the interval continues and logs the new value because it reads from ref."
                  ]
                }
              },
              {
                description: "Storing an unsubscribe function in a ref for cleanup",
                codeExample: {
                  code: `import React, { useEffect, useRef } from 'react';

function SubscriptionComponent({ subscribe }) {
  const unsubscribeRef = useRef(null);

  useEffect(() => {
    unsubscribeRef.current = subscribe();
    return () => {
      if (unsubscribeRef.current) {
        unsubscribeRef.current();
      }
    };
  }, [subscribe]);

  return <div>Subscribed</div>;
}`,
                  explanations: [
                    "unsubscribeRef stores the cleanup function returned by subscribe.",
                    "Effect runs when subscribe changes; it stores the new unsubscribe function.",
                    "Cleanup calls the stored unsubscribe.",
                    "Using ref ensures the cleanup function is accessible even after re-render."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>Subscribed</div>`,
                  explanations: [
                    "The component subscribes on mount and unsubscribes on unmount or when subscribe changes."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Accessing the latest state inside a setInterval without resetting the timer.",
              "Storing the latest callback function to avoid stale closures in effects.",
              "Keeping a reference to an AbortController for fetch cancellation.",
              "Managing WebSocket connections that should not reconnect on every render.",
              "Tracking whether a component is still mounted to avoid setState after unmount."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Including the ref value in dependency array causing effect re-run",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {
  const interval = setInterval(() => {
    console.log(countRef.current);
  }, 1000);
  return () => clearInterval(interval);
}, [countRef.current]); // Wrong: effect re-runs when countRef.current changes`,
                    explanation: "Adding `countRef.current` to dependencies causes the interval to be recreated whenever the ref value changes, defeating the purpose."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  const interval = setInterval(() => {
    console.log(countRef.current);
  }, 1000);
  return () => clearInterval(interval);
}, []); // Effect runs once`,
                    explanation: "Empty dependency array ensures the interval is set up once and reads the ref's current value."
                  }
                ]
              },
              {
                description: "Not updating the ref when value changes",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const countRef = useRef(count);
// Missing effect to update countRef on count change
useEffect(() => {
  const interval = setInterval(() => console.log(countRef.current), 1000);
  return () => clearInterval(interval);
}, []);
// countRef.current stays at initial value.`,
                    explanation: "Without updating the ref, it remains the initial value and the interval logs stale data."
                  },
                  {
                    description: 'Correct',
                    code: `const countRef = useRef(count);
useEffect(() => {
  countRef.current = count;
}, [count]);`,
                    explanation: "Update the ref whenever count changes."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useRef - https://react.dev/reference/react/useRef",
              "React: A Complete Guide to useEffect - https://overreacted.io/a-complete-guide-to-useeffect/",
              "React: Referencing Values with Refs - https://react.dev/learn/referencing-values-with-refs"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 5: Forwarding Refs (useRef with forwardRef)
      // ---------------------------------------
      {
        title: "Forwarding Refs (useRef with forwardRef)",
        definitions: [
          "Forwarding refs is a technique where a parent component passes a ref to a child component, and the child forwards that ref to a DOM element or another component using React.forwardRef. This allows the parent to directly access a DOM node inside the child.",
          "React.forwardRef is a higher-order component that accepts a render function with props and ref as arguments. The render function can attach the ref to a DOM element or pass it further down. This is necessary because refs are not passed through props by default in React.",
          "If you have a custom Input component and you want the parent to be able to focus the input inside it, you can't just pass a ref like a prop; React doesn't allow that. You use forwardRef to 'forward' the ref from the parent to the inner input element. It's like a special tunnel for the ref."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic forwardRef component",
                  code: `import React, { forwardRef, useRef } from 'react';

const FancyInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});

function Parent() {
  const inputRef = useRef(null);
  return (
    <div>
      <FancyInput ref={inputRef} />
      <button onClick={() => inputRef.current.focus()}>Focus</button>
    </div>
  );
}`,
                  explanations: [
                    "Define FancyInput using forwardRef.",
                    "The render function receives props and ref.",
                    "Attach ref to the inner input element.",
                    "Parent creates a ref with useRef and passes it to FancyInput.",
                    "Clicking button focuses the input inside FancyInput."
                  ]
                },
                {
                  description: "forwardRef with useImperativeHandle for custom methods",
                  code: `import React, { forwardRef, useImperativeHandle, useRef } from 'react';

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => inputRef.current.value = ''
  }));
  return <input ref={inputRef} {...props} />;
});`,
                  explanations: [
                    "forwardRef wraps component.",
                    "useImperativeHandle customizes the value exposed to parent via ref.",
                    "Parent can call focus() and clear() on the ref.",
                    "Internal inputRef is used for actual DOM node."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Focusing a custom input from parent",
                codeExample: {
                  code: `import React, { forwardRef, useRef } from 'react';

const TextField = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});

function Form() {
  const inputRef = useRef(null);

  return (
    <div>
      <TextField ref={inputRef} placeholder="Enter name" />
      <button onClick={() => inputRef.current.focus()}>Focus Field</button>
    </div>
  );
}`,
                  explanations: [
                    "TextField is a forwardRef component wrapping an input.",
                    "Parent passes inputRef to TextField.",
                    "Button click focuses the input via the ref.",
                    "Demonstrates ref forwarding."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input placeholder="Enter name">
  <button>Focus Field</button>
</div>`,
                  explanations: [
                    "Initially input not focused.",
                    "Clicking button focuses the input."
                  ]
                }
              },
              {
                description: "Exposing custom methods with useImperativeHandle",
                codeExample: {
                  code: `import React, { forwardRef, useImperativeHandle, useRef } from 'react';

const FancyInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    select: () => inputRef.current.select()
  }));
  return <input ref={inputRef} {...props} />;
});

function App() {
  const fancyRef = useRef(null);
  return (
    <div>
      <FancyInput ref={fancyRef} defaultValue="Hello" />
      <button onClick={() => fancyRef.current.focus()}>Focus</button>
      <button onClick={() => fancyRef.current.select()}>Select All</button>
    </div>
  );
}`,
                  explanations: [
                    "useImperativeHandle exposes custom methods.",
                    "Parent can call focus and select on the ref.",
                    "The internal inputRef is used for actual DOM operations.",
                    "The parent doesn't have direct access to the input element, only the exposed methods."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="Hello">
  <button>Focus</button>
  <button>Select All</button>
</div>`,
                  explanations: [
                    "Focus button focuses the input.",
                    "Select All button selects all text inside the input."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Creating reusable form controls (inputs, selects) that can be focused programmatically.",
              "Exposing methods from a modal (open, close) to parent components.",
              "Integrating with third-party UI libraries that support ref forwarding.",
              "Building custom components that wrap native elements and need to allow direct DOM access.",
              "Implementing a custom scroll container that can be scrolled from parent."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Passing ref to a function component without forwardRef",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function MyInput(props) {
  return <input {...props} />;
}
// Parent: <MyInput ref={myRef} />`,
                    explanation: "React will warn: 'Function components cannot be given refs. Attempts to access this ref will fail.' The ref will be ignored."
                  },
                  {
                    description: 'Correct',
                    code: `const MyInput = forwardRef((props, ref) => {
  return <input ref={ref} {...props} />;
});`,
                    explanation: "Wrap with forwardRef to accept the ref."
                  }
                ]
              },
              {
                description: "Not attaching the forwarded ref to a DOM element",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const MyComponent = forwardRef((props, ref) => {
  return <div>Hello</div>; // ref not used
});`,
                    explanation: "The ref is passed but never attached to any DOM element; ref.current will be null."
                  },
                  {
                    description: 'Correct',
                    code: `const MyComponent = forwardRef((props, ref) => {
  return <div ref={ref}>Hello</div>;
});`,
                    explanation: "Attach the ref to the desired element."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - forwardRef - https://react.dev/reference/react/forwardRef",
              "React: Forwarding Refs - https://react.dev/learn/manipulating-the-dom-with-refs#forwarding-refs-to-dom-components",
              "React: useImperativeHandle - https://react.dev/reference/react/useImperativeHandle"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 6: useRef with Timers and Cleanup
      // ---------------------------------------
      {
        title: "useRef with Timers and Cleanup",
        definitions: [
          "Using useRef to store timer IDs (setTimeout, setInterval) or other resource handles, and cleaning them up properly in useEffect to prevent memory leaks and unintended behavior.",
          "When you create a timer or subscribe to a resource inside useEffect, you should store the handle in a ref (or a local variable) and return a cleanup function that clears the timer or unsubscribes. The ref allows you to access the handle from the cleanup function even if the effect re-runs.",
          "If you set up a timer, you need to remember its ID so you can stop it later. Using useRef to store that ID ensures it's available when you need to clear it, especially when the component unmounts or dependencies change."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Storing interval ID in a ref and cleaning up",
                  code: `import React, { useRef, useEffect } from 'react';

function IntervalComponent() {
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      console.log('Tick');
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  const stopInterval = () => {
    clearInterval(intervalRef.current);
  };

  return <button onClick={stopInterval}>Stop Interval</button>;
}`,
                  explanations: [
                    "intervalRef stores the interval ID.",
                    "Effect sets interval and stores ID in ref.",
                    "Cleanup clears interval on unmount.",
                    "stopInterval also clears the interval when button clicked.",
                    "Ref allows access to the ID outside the effect."
                  ]
                },
                {
                  description: "Timeout with cleanup and dependency",
                  code: `useEffect(() => {
  const timeoutRef = setTimeout(() => {
    console.log('Delayed action');
  }, delay);

  return () => clearTimeout(timeoutRef);
}, [delay]);`,
                  explanations: [
                    "timeoutRef is local to the effect, no need for useRef if only used for cleanup.",
                    "But if you need to access the timeout ID elsewhere, use a ref.",
                    "Cleanup clears the timeout when delay changes or unmount."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Countdown timer with start/stop using useRef",
                codeExample: {
                  code: `import React, { useState, useRef, useEffect } from 'react';

function Countdown() {
  const [seconds, setSeconds] = useState(10);
  const intervalRef = useRef(null);

  const start = () => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setSeconds(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div>
      <p>Seconds: {seconds}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}`,
                  explanations: [
                    "intervalRef stores interval ID.",
                    "start sets interval if not already running.",
                    "When seconds reaches 1, interval clears itself and sets ref to null.",
                    "stop clears interval and resets ref.",
                    "useEffect cleanup clears interval on unmount.",
                    "State updates trigger re-renders; ref does not."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <p>Seconds: 10</p>
  <button>Start</button>
  <button>Stop</button>
</div>`,
                  explanations: [
                    "Initially seconds is 10.",
                    "Clicking Start decreases seconds every second until 0.",
                    "Clicking Stop pauses the countdown.",
                    "No memory leaks because cleanup is handled."
                  ]
                }
              },
              {
                description: "Debouncing with setTimeout and ref",
                codeExample: {
                  code: `import React, { useState, useRef, useEffect } from 'react';

function SearchInput() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const timeoutRef = useRef(null);

  useEffect(() => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500);

    return () => clearTimeout(timeoutRef.current);
  }, [query]);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <p>Debounced: {debouncedQuery}</p>
    </div>
  );
}`,
                  explanations: [
                    "timeoutRef stores the debounce timeout ID.",
                    "On each query change, clear previous timeout and set new one.",
                    "After 500ms of inactivity, update debouncedQuery.",
                    "Cleanup clears timeout on unmount or when query changes again.",
                    "Using ref ensures only one active timeout at a time."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>
  <input value="">
  <p>Debounced: </p>
</div>`,
                  explanations: [
                    "As user types, the debounced query updates after they pause.",
                    "The input reflects immediate typing, but debounced shows delayed value."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Implementing a countdown timer with start/stop functionality.",
              "Debouncing user input to avoid excessive API calls.",
              "Throttling scroll or resize events.",
              "Setting up a polling interval that refreshes data periodically.",
              "Managing animations with requestAnimationFrame IDs."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting to clear timer on unmount",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {\n    const id = setInterval(() => console.log('Tick'), 1000);\n    // No cleanup\n}, []);`,
                    explanation: "The interval continues after component unmounts, causing memory leaks and possible errors if it tries to update state."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {\n    const id = setInterval(() => console.log('Tick'), 1000);\n    return () => clearInterval(id);\n}, []);`,
                    explanation: "Return cleanup to clear interval."
                  }
                ]
              },
              {
                description: "Storing timer ID in a local variable and trying to clear from outside",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {\n    const id = setInterval(...);\n    // id is local, not accessible in stop function outside\n}, []);\n\nconst stop = () => clearInterval(id); // ReferenceError`,
                    explanation: "The timer ID is scoped to the effect; cannot be accessed in an event handler outside."
                  },
                  {
                    description: 'Correct',
                    code: `const timerRef = useRef(null);\n\nuseEffect(() => {\n    timerRef.current = setInterval(...);\n    return () => clearInterval(timerRef.current);\n}, []);\n\nconst stop = () => clearInterval(timerRef.current);`,
                    explanation: "Use a ref to store the ID so it's accessible outside."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Official Documentation - useEffect - https://react.dev/reference/react/useEffect",
              "React: Cleaning Up an Effect - https://react.dev/learn/synchronizing-with-effects#cleaning-up-an-effect",
              "MDN: setTimeout - https://developer.mozilla.org/en-US/docs/Web/API/setTimeout"
            ]
          }
        ]
      }
    ]
  }
]/*[
    {
        title: "What is useRef?",
        definitions: [
            `The useRef hook in React lets you persist values across renders without triggering a re-render when that value changes. `,
            `Think of it as a hidden pocket in your component where you can store data or direct references to DOM elements.`
        ],
        example: {
            codeExamples: [
                {code: `const ref = useRef(initialValue);`},
                {description: `Returns`, code: `ref = {\n    current: initialValue\n}`}
            ], explanation: `useRef persists values across renders without causing re-renders.`
        }
    }, {
        title: "Main Use Cases", lists: [
            {
                title: `1. Primary Use Case: Accessing DOM Elements`,
                definition: 'The most common use of useRef is getting direct access to HTML elements (e.g., focusing an input, measuring element size, or controlling media playback).',
                example: {
                    codeExample: {
                        code: `import { useRef } from 'react';\n\nexport function FocusInput() {
    // 1. Initialize the ref with \`null\`\n    const inputRef = useRef(null);\n
    const handleFocus = () => {\n        // 3. Access the native DOM element via \`.current\`\n        inputRef.current?.focus();\n    };\n
    return (
        <div className="p-2">\n            {/* 2. Attach the ref to the DOM node /}
            <input\n                ref={inputRef}\n                type="text"
                placeholder="Click the button to focus me..."\n            />
            <button onClick={handleFocus}>\n                Focus Input\n            </button>
        </div>\n    );\n}`
                    },
                    outputExample: {outputHTML: <FocusInput/>},
                    explanations: [
                        <><strong>const inputRef = useRef(null);</strong>: <ul>
                            <li>Creates an object: { `{ current: null }` }.</li>
                            <li>Initializing with null is standard practice when referencing DOM nodes.</li>
                        </ul></>, <><strong>ref={`{inputRef}`}</strong>: <ul>
                            <li>React automatically binds the underlying {`<input>`} HTML DOM node to inputRef.current once the component mounts to the page.</li>
                        </ul></>, <><strong>inputRef.current.focus()</strong>: <ul>
                            <li>inputRef.current now holds the exact native {`<input>`} element.</li>
                            <li>You can call standard browser JavaScript DOM methods directly on it.</li>
                        </ul></>
                    ]
                }
            }, {
                title: `2. Storing Mutable Values (Without Re-renders)`,
                definition: 'When you need to keep track of a variable across re-renders—like timer IDs, click counts, or previous fetch requests—but changing that variable shouldn\'t trigger a visual update, use useRef.',
                example: {
                    codeExample: {
                        description: 'Stopwatch Timer',
                        code: `import { useState, useRef } from 'react';\n\nexport function Stopwatch() {\n    const [seconds, setSeconds] = useState(0);\n
    // Store the timer ID across renders without causing extra renders\n    const timerId = useRef(null);\n
    const startTimer = () => {
        // Prevent multiple intervals running at once\n        if (timerId.current !== null) return;\n
        timerId.current = setInterval(() => {\n          setSeconds((prev) => prev + 1);\n        }, 1000);\n    };\n
    const stopTimer = () => {\n        // Clear the active timer using the stored ID\n        clearInterval(timerId.current);\n
        // Reset ref back to null\n        timerId.current = null;\n    };\n
    return (\n        <div>
            <h1>Time Elapsed: {seconds}s</h1>\n            <button onClick={startTimer}>Start</button>
            <button onClick={stopTimer}>Stop</button>\n        </div>\n    );\n}`
                    },
                    outputExample: {outputHTML: <Stopwatch/>},
                    explanations: [
                        <><strong>const timerId = useRef(null);</strong>: <ul>
                            <li>Holds the numeric ID returned by setInterval.</li>
                            <li>If we stored this in useState, updating it would re-render the screen unnecessarily.</li>
                        </ul></>, <><strong>timerId.current = setInterval(...)</strong>: <ul>
                            <li>Mutates .current directly.</li>
                            <li>React doesn't care that timerId.current changed, so no re-render happens here.</li>
                        </ul></>, <><strong>clearInterval(timerId.current)</strong>: <ul>
                            <li>Reads the exact interval ID stored in .current to stop the timer accurately.</li>
                        </ul></>
                    ]
                }
            }
        ]
    }
]


3. Advanced Use Case: Tracking Previous State or Values
Since useEffect runs after a component renders, you can pair useRef with useEffect to store the previous value of a state or prop.

💻 Code Example: Tracking Previous Count
JavaScript
import { useState, useEffect, useRef } from 'react';

export function Counter() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(0);

  useEffect(() => {
    // This runs AFTER the component renders on screen
    prevCountRef.current = count;
  }, [count]);

  return (
    <div>
      <p>Current Count: {count}</p>
      {/* Renders the stored value BEFORE the effect updates it /}
      <p>Previous Count: {prevCountRef.current}</p>
      
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
🔍 Code Breakdown
Execution Order during a render:

React calculates JSX using prevCountRef.current (holds the old value).

Component updates on screen.

useEffect fires after rendering and sets prevCountRef.current = count (preparing it for the next update).

⚠️ Golden Rules & Common Pitfalls
1. Never read or write ref.current during rendering
Reading or mutating ref.current directly in the main body of your component leads to unpredictable behavior in React Concurrent Mode.

JavaScript
// ❌ BAD: Side effect inside render body
function Component() {
  const myRef = useRef(0);
  myRef.current += 1; // DO NOT DO THIS
  return <div>{myRef.current}</div>;
}

// ✅ GOOD: Mutate inside events or effects
function Component() {
  const myRef = useRef(0);
  useEffect(() => {
    myRef.current += 1;
  });
  return <div>Hello</div>;
}
2. Don't use Refs for structural UI rendering
If something appears on screen and depends on state changes to display updated UI, use useState. If you change myRef.current = "new value", React will not re-render to display "new value" automatically.
*/