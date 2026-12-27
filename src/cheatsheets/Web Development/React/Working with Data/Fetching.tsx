import { type Components } from "../../../../components/Documentation";

export const ReactFetchingAPI: Components[] = [
  {
    title: "React Fetching API Data",
    definitions: [
      "Fetching API data in React refers to the practice of retrieving data from external servers or services using HTTP requests and integrating that data into the React component tree, typically with asynchronous JavaScript (Promises, async/await) and lifecycle methods or hooks like useEffect.",
      "Technical definition: React components use the Fetch API, Axios, or specialized libraries (React Query, SWR) to perform asynchronous HTTP requests. The responses are stored in component state (useState) or external cache, with side effects managed via useEffect or dedicated hooks. This involves handling loading, error, and success states, and often includes cleanup (aborting requests) to avoid memory leaks and race conditions.",
      "Beginner-friendly: Imagine your React app needs to show a list of users from a server. You write code inside a useEffect hook that sends a request to the server, waits for the response, then updates the screen with the data. While waiting, you might show a spinner, and if something goes wrong, you show an error message."
    ],
    lists: [
      // ---------------------------------------
      // CORE CONCEPT 1: Fetching Data with useEffect and fetch
      // ---------------------------------------
      {
        title: "Fetching Data with useEffect and fetch",
        definitions: [
          "The standard pattern for fetching data in React using the built-in Fetch API inside a useEffect hook, storing the result in component state.",
          "Technical: `useEffect` runs after render and can contain asynchronous operations. The `fetch` function returns a Promise that resolves to a Response, which is then parsed as JSON (or other formats). The component uses `useState` to hold the data, loading flag, and error. The effect's cleanup function can abort the request via AbortController to prevent state updates on unmounted components.",
          "Beginner: After the component appears on screen, we ask the browser to fetch data from a URL. When the data arrives, we save it in a variable and show it. If the user leaves the page before the data comes back, we cancel the request to avoid errors."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic data fetching with fetch and useEffect",
                  code: `import React, { useState, useEffect } from 'react';

const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;
  
    async function fetchData() {
        try {
            const response = await fetch('https://api.example.com/data', { signal });
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const json = await response.json();
            setData(json);
            setLoading(false);
        } catch (err) {
            if (err.name !== 'AbortError') {
                setError(err.message);
                setLoading(false);
            }
        }
    }
  
    fetchData();
  
    return () => controller.abort();
}, []);`,
                  explanations: [
                    "Initialize state: `data`, `loading` (true initially), `error`.",
                    "The effect runs once because dependency array is empty.",
                    "Create an AbortController to cancel the fetch if unmounted.",
                    "Define an async function `fetchData` that awaits fetch and parses JSON.",
                    "Check `response.ok`; if false, throw an error.",
                    "Set data and loading false on success; set error and loading false on failure.",
                    "Call `fetchData` immediately.",
                    "Return a cleanup function that calls `controller.abort()` to cancel the request."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Fetch a list of users and display them",
                codeExample: {
                  code: `import React, { useState, useEffect } from 'react';

function UserList() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
    
        async function loadUsers() {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users', { signal });
                if (!response.ok) {
                    throw new Error('Failed to fetch users');
                }
                const data = await response.json();
                setUsers(data);
                setLoading(false);
            } catch (err) {
                if (err.name === 'AbortError') {
                    console.log('Fetch aborted');
                } else {
                    setError(err.message);
                    setLoading(false);
                }
            }
        }
    
        loadUsers();
    
        return () => controller.abort();
    }, []);
  
    if (loading) return <div>Loading...</div>;
    if (error)   return <div>Error: {error}</div>;
  
    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}

export default UserList;`,
                  explanations: [
                    "State: `users` array, `loading` boolean, `error` string or null.",
                    "Effect with empty dependency array runs once.",
                    "AbortController is used to cancel the request if component unmounts.",
                    "On success, users are set and loading becomes false.",
                    "On error, error message is set and loading false.",
                    "Conditional rendering: if loading show spinner, if error show error, else show list.",
                    "Cleanup aborts the fetch."
                  ]
                },
                outputExamples: [
                  {description: 'while loading',outputHTML: <div>Loading...</div>,}, 
                  {description: 'if error occurs',outputHTML: <div>Error: Failed to fetch users</div>,}, 
                  {outputHTML: <ul><li>Leanne Graham</li><li>Ervin Howell</li><li>Clementine Bauch</li>...</ul>,}
                ], explanations: [
                    "Initially, loading is true, so 'Loading...' is shown.",
                    "After fetch completes, loading becomes false; if successful, the list renders with user names.",
                    "If an error occurs (e.g., network down), the error message is shown.",
                    "The output demonstrates the three possible UI states."
                ]
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Fetching user profile data on a dashboard.",
              "Loading a list of products in an e-commerce app.",
              "Retrieving configuration settings from an API on app startup.",
              "Fetching comments for a blog post."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Not handling HTTP error statuses",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const response = await fetch(url);
const data = await response.json();
setData(data);`,
                    explanation: "If the server returns 404 or 500, fetch does not throw; it resolves with response.ok=false. The code will parse JSON and set data, but the data may be an error object or empty, and error state is not set."
                  },
                  {
                    description: 'Correct',
                    code: `const response = await fetch(url);
if (!response.ok) {
  throw new Error('Request failed');
}
const data = await response.json();
setData(data);`,
                    explanation: "Check `response.ok` and throw an error to enter the catch block and set error state."
                  }
                ]
              },
              {
                description: "Not aborting fetch on unmount leading to memory leak or state update after unmount",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {
  fetch(url).then(res => res.json()).then(setData);
}, []);`,
                    explanation: "If the component unmounts before the fetch completes, the setData call will still execute on an unmounted component, causing a warning and potential memory leak."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  const controller = new AbortController();
  const signal = controller.signal;
  fetch(url, { signal }).then(res => res.json()).then(setData);
  return () => controller.abort();
}, []);`,
                    explanation: "Pass the signal to fetch and abort in cleanup to cancel the request, preventing state updates after unmount."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React useEffect Documentation - https://react.dev/reference/react/useEffect",
              "Fetch API MDN - https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
              "AbortController MDN - https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 2: Fetching Data with Axios
      // ---------------------------------------
      {
        title: "Fetching Data with Axios",
        definitions: [
          "Using the Axios library instead of the native Fetch API to perform HTTP requests in React components, offering a simpler API, automatic JSON transformation, and built-in error handling.",
          "Technical: Axios is a promise-based HTTP client for the browser and Node.js. It provides methods like `axios.get()`, `axios.post()` that return a response object with `data` already parsed as JSON (based on content-type). Axios also supports request/response interceptors, cancellation via AbortController or CancelToken (deprecated), and automatic throwing of errors for non-2xx status codes.",
          "Beginner: Axios is like fetch but friendlier. You write `axios.get(url)` and it directly gives you the data without needing `.json()`. If the server returns an error, Axios automatically throws an error, so you don't need to check `response.ok`."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic GET request with Axios in useEffect",
                  code: `import axios from 'axios';
import React, { useState, useEffect } from 'react';

useEffect(() => {
  const controller = new AbortController();
  const signal = controller.signal;

  async function fetchData() {
    try {
      const response = await axios.get('https://api.example.com/data', { signal });
      setData(response.data);
      setLoading(false);
    } catch (error) {
      if (error.name !== 'CanceledError') {
        setError(error.message);
        setLoading(false);
      }
    }
  }

  fetchData();

  return () => controller.abort();
}, []);`,
                  explanations: [
                    "Import axios and React hooks.",
                    "Create AbortController for cancellation; pass signal in config object.",
                    "Use `axios.get` with URL and config.",
                    "The response object has `data` property containing parsed data.",
                    "On error, Axios may reject with a `CanceledError` if aborted; check for that.",
                    "Set data or error and loading accordingly.",
                    "Cleanup aborts the request."
                  ]
                },
                {
                  description: "Creating a custom Axios instance with base URL",
                  code: `const api = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 5000,
  headers: { 'X-Custom-Header': 'foobar' }
});

// Usage in component
const response = await api.get('/users');`,
                  explanations: [
                    "`axios.create` returns an instance with default config.",
                    "All requests using this instance will have the base URL and headers.",
                    "You can define interceptors on the instance for global handling."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Fetch data with Axios and display it",
                codeExample: {
                  code: `import React, { useState, useEffect } from 'react';
import axios from 'axios';

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchPosts() {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts', { signal });
        setPosts(response.data);
        setLoading(false);
      } catch (err) {
        if (err.name !== 'CanceledError') {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    fetchPosts();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Posts</h1>
      <ul>
        {posts.map(post => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </div>
  );
}
export default PostList;`,
                  explanations: [
                    "Similar pattern to fetch, but Axios simplifies JSON parsing and error checking.",
                    "`axios.get` returns a promise; on success, `response.data` is an array of posts.",
                    "Error handling: `err.name === 'CanceledError'` indicates the request was aborted; ignore it.",
                    "Conditional rendering: loading, error, then list."
                  ]
                },
                outputExample: {
                  outputHTML: `<p>Loading posts...</p>  <!-- while loading -->
<p>Error: Request failed with status code 404</p>  <!-- if error -->
<div>
  <h1>Posts</h1>
  <ul>
    <li>sunt aut facere repellat provident occaecati excepturi optio reprehenderit</li>
    <li>qui est esse</li>
    ...
  </ul>
</div>`,
                  explanations: [
                    "Initially shows loading message.",
                    "On success, displays list of post titles.",
                    "On error (e.g., 404), shows error message including status code."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "API clients in large React applications needing interceptors for auth tokens.",
              "Fetching data with custom headers and timeouts.",
              "Using Axios in both client and server (Next.js API routes).",
              "Handling file uploads with progress events."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Not handling cancellation error, leading to state update after unmount",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {
  axios.get(url).then(res => setData(res.data)).catch(err => setError(err.message));
}, []);`,
                    explanation: "If the component unmounts, the request continues; .then or .catch may still run and set state on unmounted component. Also, if using AbortController, the catch will receive a CanceledError, which should not be treated as an error."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  const controller = new AbortController();
  axios.get(url, { signal: controller.signal })
    .then(res => setData(res.data))
    .catch(err => {
      if (err.name !== 'CanceledError') setError(err.message);
    });
  return () => controller.abort();
}, []);`,
                    explanation: "Pass signal and handle CanceledError separately."
                  }
                ]
              },
              {
                description: "Using CancelToken (deprecated) instead of AbortController",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `const source = axios.CancelToken.source();
axios.get(url, { cancelToken: source.token });
// cleanup
source.cancel();`,
                    explanation: "CancelToken is deprecated in Axios v0.22.0+; use AbortController instead."
                  },
                  {
                    description: 'Correct',
                    code: `const controller = new AbortController();
axios.get(url, { signal: controller.signal });
// cleanup
controller.abort();`,
                    explanation: "Modern approach using AbortController."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "Axios Documentation - https://axios-http.com/docs/intro",
              "Axios GitHub - https://github.com/axios/axios",
              "AbortController MDN - https://developer.mozilla.org/en-US/docs/Web/API/AbortController"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 3: Custom Hooks for Data Fetching
      // ---------------------------------------
      {
        title: "Custom Hooks for Data Fetching",
        definitions: [
          "Encapsulating data fetching logic into reusable custom hooks (e.g., `useFetch`) that manage state, loading, error, and cancellation, so multiple components can share the same logic without duplication.",
          "Technical: A custom hook is a JavaScript function whose name starts with `use` and that can call other hooks. For data fetching, it typically uses `useState` for data/error/loading, `useEffect` for the request, and optionally `useCallback` for a refetch function. It returns an object containing the state and possibly a refetch function. It abstracts away the boilerplate of AbortController, async logic, and state updates.",
          "Beginner: Instead of writing the same fetch code in every component, you write a special function called `useFetch` once. Then in any component you just call `const { data, loading, error } = useFetch(url)` and it does all the work for you."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Generic useFetch custom hook",
                  code: `import { useState, useEffect } from 'react';

function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchData() {
      try {
        const response = await fetch(url, { ...options, signal });
        if (!response.ok) {
          throw new Error('Request failed');
        }
        const json = await response.json();
        setData(json);
        setLoading(false);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      }
    }

    setLoading(true);
    setError(null);
    fetchData();

    return () => controller.abort();
  }, [url, JSON.stringify(options)]); // careful with options object identity

  return { data, loading, error };
}

export default useFetch;`,
                  explanations: [
                    "Define a custom hook `useFetch` that takes url and options.",
                    "State for data, loading, error.",
                    "useEffect depends on `url` and serialized options to refetch when they change.",
                    "Set loading true and error null at start of effect.",
                    "Fetch with abort signal.",
                    "Cleanup aborts request.",
                    "Return state object."
                  ]
                }
              ],
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Using useFetch hook in a component",
                codeExample: {
                  code: `import React from 'react';
import useFetch from './useFetch';

function UsersPage() {
  const { data: users, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users');

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
export default UsersPage;`,
                  explanations: [
                    "Import and use the custom hook with a URL.",
                    "Destructure `data`, `loading`, `error` from the hook return.",
                    "Conditional rendering based on loading and error.",
                    "Map over data to display users."
                  ]
                },
                outputExample: {
                  outputHTML: `<div>Loading...</div>
<div>Error: Request failed</div>
<div>
  <p>Leanne Graham</p>
  <p>Ervin Howell</p>
  ...
</div>`,
                  explanations: [
                    "The hook manages all fetch states; component just renders accordingly.",
                    "If loading is true, shows Loading...; if error, shows error; otherwise shows list."
                  ]
                }
              },
              {
                description: "Custom hook with refetch capability",
                codeExample: {
                  code: `import { useState, useEffect, useCallback } from 'react';

function useFetchWithRefetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchData() {
      try {
        setLoading(true);
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Request failed');
        const json = await response.json();
        setData(json);
        setLoading(false);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      }
    }
    fetchData();
    return () => controller.abort();
  }, [url, refreshKey]);

  const refetch = useCallback(() => {
    setRefreshKey(prev => prev + 1);
  }, []);

  return { data, loading, error, refetch };
}`,
                  explanations: [
                    "Add a `refreshKey` state to trigger re-fetch when changed.",
                    "Effect depends on `refreshKey`; changing it re-runs the effect.",
                    "`refetch` function increments the key.",
                    "Return refetch along with state."
                  ]
                },
                outputExample: {
                  outputHTML: `<!-- Not applicable as this is a hook definition, but in a component using it -->
<!-- Initial load shows loading, then data. Calling refetch() will show loading again and fetch new data. -->`,
                  explanations: [
                    "This hook provides a manual refetch mechanism for cases like refreshing data on button click."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Reusable data fetching in multiple components across an app.",
              "Creating a `useAxios` hook that wraps Axios for consistent error handling.",
              "Implementing pagination or infinite scroll by adjusting hook parameters.",
              "Building a data layer that can be swapped without touching presentational components."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Hook name does not start with 'use'",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function fetchData(url) {
  const [data, setData] = useState(null);
  // ...
}`,
                    explanation: "React will not treat it as a hook and may throw an error if you call hooks inside it conditionally or in a loop."
                  },
                  {
                    description: 'Correct',
                    code: `function useFetchData(url) {
  const [data, setData] = useState(null);
  // ...
}`,
                    explanation: "Name must start with 'use' to be recognized as a hook."
                  }
                ]
              },
              {
                description: "Infinite re-fetch due to object options in dependency array",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {
  // fetch with options
}, [url, options]); // options is an object, created every render`,
                    explanation: "The effect depends on `options` which is a new object on every render, causing the effect to run every render and fetch repeatedly."
                  },
                  {
                    description: 'Correct',
                    code: `// Use JSON.stringify(options) or memoize options
useEffect(() => {
  // fetch with options
}, [url, JSON.stringify(options)]);`,
                    explanation: "Serialize options to a string to compare by value, or use useMemo to keep options stable."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Custom Hooks - https://react.dev/learn/reusing-logic-with-custom-hooks",
              "useEffect Cleanup - https://react.dev/reference/react/useEffect#connecting-to-an-external-system"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 4: Data Fetching with React Query
      // ---------------------------------------
      {
        title: "Data Fetching with React Query",
        definitions: [
          "React Query (TanStack Query) is a powerful data-fetching and caching library for React that provides hooks like `useQuery` to manage server state, including caching, background updates, retries, and automatic refetching.",
          "Technical: React Query is a server-state management library. It uses a query client to store data by a unique key. The `useQuery` hook takes a key and a fetch function, and returns an object with `data`, `isLoading`, `isError`, `error`, `refetch`, etc. It handles caching, stale-while-revalidate, background refetching, pagination, and more. It also provides mutations for POST/PUT/DELETE.",
          "Beginner: Instead of manually writing fetch, loading, and error code with useState and useEffect, React Query does it all for you. You just tell it what to fetch and it gives you the data and statuses, plus it remembers the data so when you revisit the page, it shows instantly while refreshing in the background."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic useQuery setup",
                  code: `import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Todos />
    </QueryClientProvider>
  );
}

function Todos() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['todos'],
    queryFn: () => fetch('https://api.example.com/todos').then(res => res.json())
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return <ul>{data.map(todo => <li key={todo.id}>{todo.title}</li>)}</ul>;
}`,
                  explanations: [
                    "Create a QueryClient and wrap app with QueryClientProvider.",
                    "Use `useQuery` with a unique `queryKey` and an async `queryFn`.",
                    "The hook returns status flags: `isLoading`, `isError`, `data`, `error`.",
                    "No need for manual AbortController; React Query handles cleanup.",
                    "Data is cached by the key; refetching happens automatically under conditions."
                  ]
                },
                {
                  description: "Using Axios with React Query",
                  code: `const fetchUser = async (id) => {
  const { data } = await axios.get(\`/users/\${id}\`);
  return data;
};

function User({ id }) {
  const { data: user, isLoading, isError } = useQuery({
    queryKey: ['user', id],
    queryFn: () => fetchUser(id),
  });
  // ...
}`,
                  explanations: [
                    "queryFn can return any promise; use Axios for cleaner code.",
                    "queryKey includes `id` to differentiate user queries."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Using useQuery with caching and refetch",
                codeExample: {
                  code: `import React from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';

function Post({ postId }) {
  const queryClient = useQueryClient();
  const { data: post, isLoading, isError, error } = useQuery({
    queryKey: ['post', postId],
    queryFn: () => fetch(\`https://jsonplaceholder.typicode.com/posts/\${postId}\`).then(res => res.json()),
    staleTime: 5000, // data fresh for 5 seconds
  });

  if (isLoading) return <div>Loading post...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h2>{post.title}</h2>
      <p>{post.body}</p>
      <button onClick={() => queryClient.invalidateQueries({ queryKey: ['post', postId] })}>
        Refetch
      </button>
    </div>
  );
}`,
                  explanations: [
                    "`staleTime` sets how long data is considered fresh (no background refetch).",
                    "`queryClient.invalidateQueries` marks the query as stale and triggers a refetch.",
                    "Data is cached; if you navigate away and back within staleTime, it shows cached data instantly.",
                    "The component re-renders when data changes."
                  ]
                },
                outputExample: {
                  outputHTML: `<!-- Initially -->
<div>Loading post...</div>
<!-- After data loads -->
<div>
  <h2>sunt aut facere repellat provident occaecati excepturi optio reprehenderit</h2>
  <p>quia et suscipit...</p>
  <button>Refetch</button>
</div>`,
                  explanations: [
                    "Shows loading spinner initially.",
                    "After fetch, displays post title and body.",
                    "Clicking Refetch triggers a new network request and updates UI if data changed."
                  ]
                }
              },
              {
                description: "Mutations with useMutation",
                codeExample: {
                  code: `import { useMutation, useQueryClient } from '@tanstack/react-query';

function AddTodo() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (newTodo) => axios.post('/todos', newTodo),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });

  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      const formData = new FormData(e.target);
      mutation.mutate({ title: formData.get('title') });
    }}>
      <input name="title" />
      <button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? 'Adding...' : 'Add Todo'}
      </button>
    </form>
  );
}`,
                  explanations: [
                    "`useMutation` handles POST/PUT/DELETE requests.",
                    "`mutationFn` performs the API call.",
                    "On success, invalidates the 'todos' query to refetch the list.",
                    "The form uses mutation.mutate to trigger the call.",
                    "`isPending` indicates loading state."
                  ]
                },
                outputExample: {
                  outputHTML: `<form>
  <input name="title" />
  <button disabled>Adding...</button>  <!-- while mutation pending -->
</form>`,
                  explanations: [
                    "Form submission triggers mutation; button shows disabled and text changes while pending.",
                    "After success, the todos list (if displayed elsewhere) is refetched automatically."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Dashboards with real-time data updates.",
              "E-commerce product listings with pagination.",
              "Social media feeds with infinite scroll.",
              "Admin panels requiring frequent data invalidation after mutations."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Forgetting QueryClientProvider",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `function App() {
  return <Todos />; // useQuery inside Todos
}`,
                    explanation: "React Query will throw an error: 'No QueryClient set, use QueryClientProvider to set one'."
                  },
                  {
                    description: 'Correct',
                    code: `const queryClient = new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Todos />
    </QueryClientProvider>
  );
}`,
                    explanation: "Wrap the component tree with QueryClientProvider."
                  }
                ]
              },
              {
                description: "Using non-unique query keys causing data collisions",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useQuery({ queryKey: ['data'], queryFn: fetchUser });
useQuery({ queryKey: ['data'], queryFn: fetchPosts });`,
                    explanation: "Both queries use the same key 'data', so they will share the same cache entry, leading to overwritten data and incorrect UI."
                  },
                  {
                    description: 'Correct',
                    code: `useQuery({ queryKey: ['user'], queryFn: fetchUser });
useQuery({ queryKey: ['posts'], queryFn: fetchPosts });`,
                    explanation: "Use distinct keys for different data."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "TanStack Query Documentation - https://tanstack.com/query/latest/docs/react/overview",
              "React Query GitHub - https://github.com/TanStack/query"
            ]
          }
        ]
      },

      // ---------------------------------------
      // CORE CONCEPT 5: Error Handling and Loading States
      // ---------------------------------------
      {
        title: "Error Handling and Loading States",
        definitions: [
          "The practice of managing and displaying user feedback during asynchronous data fetching: showing loading indicators while waiting for data, and displaying error messages when requests fail, including retry mechanisms.",
          "Technical: Error handling involves catching errors from fetch/Axios, distinguishing network errors, HTTP errors, and cancellation, and storing error information in state. Loading state is a boolean that indicates whether a request is in progress. Advanced patterns include using error boundaries, global error handlers, and integrating with UI libraries for spinners and error components.",
          "Beginner: When your app is fetching data, you don't want a blank screen. So you show a \"Loading...\" message or spinner. If something goes wrong (like no internet), you show an error message and maybe a \"Try Again\" button. This makes the app feel responsive and informative."
        ],
        sublists: [
          {
            header: 'Syntax',
            syntax: {
              codeExamples: [
                {
                  description: "Basic loading and error handling in a component",
                  code: `import React, { useState, useEffect } from 'react';

function DataDisplay() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const response = await fetch('https://api.example.com/data');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  if (isLoading) return <Spinner />;
  if (error) return <ErrorComponent message={error} onRetry={() => window.location.reload()} />;
  return <div>{/* render data */}</div>;
}`,
                  explanations: [
                    "State for data, isLoading, error.",
                    "Use try/catch/finally to manage loading and error.",
                    "Set isLoading true before fetch, false in finally.",
                    "On error, set error message; on success, clear error.",
                    "Render conditional components: Spinner, ErrorComponent, or data."
                  ]
                }
              ]
            }
          },
          {
            header: 'Examples',
            examples: [
              {
                description: "Complete component with loading, error, and retry",
                codeExample: {
                  code: `import React, { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadUser() {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(\`/api/users/\${userId}\`, { signal: controller.signal });
        if (!response.ok) throw new Error('User not found');
        const data = await response.json();
        setUser(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }
    loadUser();
    return () => controller.abort();
  }, [userId, retryCount]);

  const handleRetry = () => setRetryCount(prev => prev + 1);

  if (loading) return <div className="spinner">Loading user...</div>;
  if (error) return (
    <div className="error">
      <p>Error: {error}</p>
      <button onClick={handleRetry}>Retry</button>
    </div>
  );
  return (
    <div className="profile">
      <h1>{user.name}</h1>
      <p>Email: {user.email}</p>
    </div>
  );
}`,
                  explanations: [
                    "State includes `retryCount` to trigger refetch on retry.",
                    "Effect depends on `userId` and `retryCount`; changing either refetches.",
                    "AbortController cancels on cleanup.",
                    "Loading spinner shown while fetching.",
                    "Error state shows error message and a Retry button that increments retryCount.",
                    "Finally ensures loading false."
                  ]
                },
                outputExample: {
                  outputHTML: `<!-- Loading -->
<div class="spinner">Loading user...</div>
<!-- Error -->
<div class="error">
  <p>Error: User not found</p>
  <button>Retry</button>
</div>
<!-- Success -->
<div class="profile">
  <h1>John Doe</h1>
  <p>Email: john@example.com</p>
</div>`,
                  explanations: [
                    "Three possible UI states.",
                    "Error includes a button to retry, which increments retryCount and triggers a new fetch.",
                    "On success, user data displayed."
                  ]
                }
              }
            ]
          },
          {
            header: 'Real-World Cases',
            definitions: [
              "Showing skeleton loaders for product cards.",
              "Displaying an error toast when network fails and allowing retry.",
              "Using error boundaries to show a full-page error for critical components.",
              "Implementing optimistic UI with React Query mutations to avoid loading states for small updates."
            ]
          },
          {
            header: 'Common Errors',
            examples: [
              {
                description: "Not resetting error state on new request",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {
  // fetch
  // on success setData
  // on error setError
}, [userId]);`,
                    explanation: "If a previous error exists and the user retries or the userId changes, the error state remains until a new error occurs. During loading, you might still show the old error because loading is false initially? Actually loading should be set true, but if not, old error persists."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  setLoading(true);
  setError(null); // clear previous error
  // fetch
}, [userId]);`,
                    explanation: "Always clear error and set loading true at the beginning of a new fetch."
                  }
                ]
              },
              {
                description: "Setting state after unmount due to missing cleanup",
                codeExamples: [
                  {
                    description: 'Incorrect',
                    code: `useEffect(() => {
  fetch(url).then(res => res.json()).then(data => {
    setData(data);
    setLoading(false);
  });
}, []);`,
                    explanation: "If the component unmounts before the promise resolves, setData and setLoading will run on unmounted component, causing a warning."
                  },
                  {
                    description: 'Correct',
                    code: `useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal }).then(res => res.json()).then(data => {
    setData(data);
    setLoading(false);
  }).catch(err => {
    if (err.name !== 'AbortError') setError(err);
  });
  return () => controller.abort();
}, []);`,
                    explanation: "Use AbortController to cancel and avoid state updates after unmount."
                  }
                ]
              }
            ]
          },
          {
            header: 'References',
            references: [
              "React Error Boundaries - https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary",
              "Web.dev Loading and Error Handling - https://web.dev/loading-and-error-handling/"
            ]
          }
        ]
      }
    ]
  }
]