import { type Components } from "../../../../components/Documentation"

export const ReactRouter: Components[] = [
    {
        title: ''
    }
]
/*
# **React Router Research and Cheat Sheet**

## **1. Definition of React Router**

**React Router** is a routing library for React applications that allows developers to navigate between different pages or views based on the URL without requiring a full browser page reload.

It connects URL paths to React components, allowing an application to display different content depending on the route selected by the user.

For example, a website may have the following pages:

- `/` – Home page
- `/about` – About page
- `/contact` – Contact page
- `/products` – Products page

React Router determines which React component should be displayed when a user visits a particular URL.

### **Other definitions**

1. **Routing:** The process of determining which component or page should be displayed based on the current URL.
2. **Route:** A configuration that associates a URL path with a React component.
3. **Navigation:** The process of moving from one route to another within an application.
4. **Client-side routing:** A navigation approach in which JavaScript updates the displayed content and URL without requesting an entirely new HTML document for every navigation.

**Purpose of React Router:**

- Organizes application pages.
- Enables navigation between components.
- Supports dynamic URLs.
- Supports nested routes and shared layouts.
- Provides browser back and forward navigation.
- Helps build Single Page Applications (SPAs).

React Router currently supports three main modes: Declarative, Data, and Framework. This research focuses primarily on Declarative Mode because it is suitable for understanding basic React routing.


## **2. Installation of React Router**

Before using React Router, it must be installed in a React project.

**Syntax:**

```
npm install react-router
```

For React Router v7, the primary package is `react-router`.

For an existing React Router v6 project, examples commonly use `react-router-dom`.

**Explanation:**

- `npm` is the Node Package Manager.
- `install` installs a package.
- `react-router` is the routing library.

## **3. Basic React Router Syntax**

React Router uses components such as `BrowserRouter`, `Routes`, and `Route` to configure application routing.

**General syntax:**

```
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />
            </Routes>
        </BrowserRouter>
    );
}
```

### **Components and their functions**

| Component       | Definition / Function                                                               |
| --------------- | ----------------------------------------------------------------------------------- |
| `BrowserRouter` | Provides browser-based routing and keeps the application synchronized with the URL. |
| `Routes`        | Groups route definitions and selects the best matching route.                       |
| `Route`         | Defines a URL path and the component to display when that path matches.             |
| `element`       | Specifies the React element to render for a matching route.                         |
| `path`          | Specifies the URL path associated with a route.                                     |

**Explanation:**

1. `BrowserRouter` enables routing functionality.
2. `Routes` contains the route configurations.
3. `Route` defines individual URL paths.
4. `path` specifies the URL to match.
5. `element` specifies the component to display.

For example, when the user visits `/about`, React Router displays the `About` component.

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router



## **4. Main React Router Components**

### **A. `BrowserRouter` – Enable Browser Routing**

**Definition:** `BrowserRouter` is a component that enables routing using the browser's History API. It synchronizes the application's navigation with the browser URL.

**Syntax:**

```
<BrowserRouter>
    {/* Application components /}
</BrowserRouter>
```

**Example:**

```
import { BrowserRouter } from "react-router";

function App() {
    return (
        <BrowserRouter>
            <h1>Welcome to My Website</h1>
        </BrowserRouter>
    );
}

export default App;
```

**Expected browser output:**

Browser preview

# **Welcome to My Website**

**Explanation:**

- `BrowserRouter` wraps the application.
- It allows React Router components to access routing functionality.
- The heading appears inside the browser.

### **B. `Routes` – Group Route Definitions**

**Definition:** `Routes` is a component that contains multiple `Route` components and determines which route best matches the current URL.

**Syntax:**

```
<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
</Routes>
```

**Example:**

```
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router";

function Home() {
    return <h1>Home Page</h1>;
}

function About() {
    return <h1>About Page</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
```

**Expected outputs:**

| URL                    | Browser output |
| ---------------------- | -------------- |
| `localhost:5173/`      | Home Page      |
| `localhost:5173/about` | About Page     |

**Explanation:**

The `Routes` component checks the current URL and renders the corresponding component.

### **C. `Route` – Define an Application Route**

**Definition:** `Route` is a component that associates a URL path with a React component.

**Syntax:**

```
<Route
    path="/url"
    element={<Component />}
/>
```

**Example:**

```
<Route
    path="/contact"
    element={<Contact />}
/>
```

**Expected output:**

When the user visits:

```
localhost:5173/contact
```

The browser displays:

```
Contact Page
```

**Explanation:**

- `path="/contact"` defines the URL.
- `element={<Contact />}` specifies the component to display.
- React Router displays the `Contact` component when the URL matches.

### **D. `Link` – Navigate Between Routes**

**Definition:** `Link` is a component used to navigate from one route to another without performing a traditional full-page browser navigation.

**Syntax:**

```
<Link to="/destination">
    Link Text
</Link>
```

**Example:**

```
import { Link } from "react-router";

function Navigation() {
    return (
        <nav>
            <Link to="/">Home</Link>

            <Link to="/about">About</Link>

            <Link to="/contact">Contact</Link>
        </nav>
    );
}
```

**Expected browser output:**

## **Website Navigation**

Home

About

Contact

These are navigation links, not separate browser buttons.

**Explanation:**

- `Link` creates a clickable navigation link.
- `to` specifies the destination route.
- Clicking About navigates to `/about`.
- React Router updates the displayed component without a full-page reload.

### **E. `NavLink` – Create Navigation Links with Active States**

**Definition:** `NavLink` is similar to `Link`, but it provides additional functionality for identifying the currently active route.

**Syntax:**

```
<NavLink to="/about">
    About
</NavLink>
```

**Example:**

```
import { NavLink } from "react-router";

function Navigation() {
    return (
        <nav>
            <NavLink
                to="/"
                end
            >
                Home
            </NavLink>

            <NavLink to="/about">
                About
            </NavLink>
        </nav>
    );
}
```

**Expected output when the current URL is `/about`**:**

Home

**About**

Active

Illustration of an active navigation link.

**Explanation:**

- `NavLink` creates a navigation link.
- It automatically identifies whether its route is active.
- The active link can receive special CSS styling.
- `end` makes the Home link match the root URL exactly rather than matching all URLs beginning with `/`.

### **F. `Navigate` – Redirect to Another Route**

**Definition:** `Navigate` is a component that changes the current location to another route when rendered.

**Syntax:**

```
<Navigate to="/destination" />
```

**Example:**

```
import {
    Routes,
    Route,
    Navigate
} from "react-router";

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to="/home" replace />}
            />

            <Route
                path="/home"
                element={<h1>Home Page</h1>}
            />
        </Routes>
    );
}
```

**Expected output:**

When the user visits `/`, the application redirects to:

```
localhost:5173/home
```

Browser display:

```
Home Page
```

**Explanation:**

- `Navigate` performs navigation when rendered.
- `to="/home"` specifies the destination.
- `replace` replaces the current history entry instead of adding another entry.

### **G. `Outlet` – Display Nested Routes**

**Definition:** `Outlet` is a component that displays the matching child route inside a parent route.

**Syntax:**

```
<Outlet />
```

**Example:**

```
import {
    Routes,
    Route,
    Outlet
} from "react-router";

function Dashboard() {
    return (
        <div>
            <h1>Dashboard</h1>
            <Outlet />
        </div>
    );
}

function Home() {
    return <h2>Dashboard Home</h2>;
}

function Settings() {
    return <h2>Settings Page</h2>;
}

function App() {
    return (
        <Routes>
            <Route
                path="/dashboard"
                element={<Dashboard />}
            >
                <Route
                    index
                    element={<Home />}
                />

                <Route
                    path="settings"
                    element={<Settings />}
                />
            </Route>
        </Routes>
    );
}
```

**Expected outputs:**

For URL `/dashboard`:

```
Dashboard
Dashboard Home
```

For URL `/dashboard/settings`:

```
Dashboard
Settings Page
```

**Explanation:**

- `Dashboard` is the parent route.
- `Home` and `Settings` are child routes.
- `Outlet` determines where the matching child component appears.
- The parent component remains visible while the child content changes.

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+1

## **5. React Router Hooks**

React Router provides hooks that allow functional components to access routing information and perform navigation.

### **A. `useNavigate()` – Navigate Programmatically**

**Definition:** `useNavigate()` is a hook that returns a function for navigating to another route through JavaScript.

**Syntax:**

```
const navigate = useNavigate();

navigate("/destination");
```

**Example:**

```
import { useNavigate } from "react-router";

function Home() {
    const navigate = useNavigate();

    return (
        <div>
            <h1>Home Page</h1>

            <button
                onClick={() => navigate("/about")}
            >
                Go to About
            </button>
        </div>
    );
}
```

**Expected output:**

**Home Page**

Go to About (illustration)The code example performs navigation in a running React application.

After clicking the actual React button, the browser navigates to `/about`.

**Explanation:**

- `useNavigate()` obtains the navigation function.
- `navigate("/about")` changes the current route.
- The application displays the component associated with `/about`.

### **B. `useParams()` – Retrieve Dynamic URL Parameters**

**Definition:** `useParams()` is a hook that retrieves dynamic parameters from the current URL.

**Syntax:**

```
const params = useParams();
```

**Example:**

```
import {
    Routes,
    Route,
    useParams
} from "react-router";

function User() {
    const { id } = useParams();

    return <h1>User ID: {id}</h1>;
}

function App() {
    return (
        <Routes>
            <Route
                path="/users/:id"
                element={<User />}
            />
        </Routes>
    );
}
```

**Sample URL:**

```
localhost:5173/users/25
```

**Expected output:**

```
User ID: 25
```

**Explanation:**

- `:id` defines a dynamic URL parameter.
- `useParams()` retrieves the parameter.
- `{ id }` extracts the parameter named `id`.
- The value `25` is displayed in the heading.

### **C. `useLocation()` – Retrieve Current Location Information**

**Definition:** `useLocation()` is a hook that provides information about the current URL location.

**Syntax:**

```
const location = useLocation();
```

**Example:**

```
import { useLocation } from "react-router";

function CurrentPage() {
    const location = useLocation();

    return (
        <h1>
            Current Path: {location.pathname}
        </h1>
    );
}
```

**Sample URL:**

```
localhost:5173/about
```

**Expected output:**

```
Current Path: /about
```

**Explanation:**

- `useLocation()` retrieves the current location object.
- `location.pathname` retrieves the URL path.
- The current path is displayed in the heading.

### **D. `useSearchParams()` – Retrieve and Modify Query Parameters**

**Definition:** `useSearchParams()` is a hook that allows developers to access and modify query string parameters in the URL.

**Syntax:**

```
const [searchParams, setSearchParams] =
    useSearchParams();
```

**Example:**

```
import { useSearchParams } from "react-router";

function SearchPage() {
    const [searchParams] = useSearchParams();

    const name = searchParams.get("name");

    return <h1>Welcome, {name}</h1>;
}
```

**Sample URL:**

```
localhost:5173/search?name=John
```

**Expected output:**

```
Welcome, John
```

**Explanation:**

- `useSearchParams()` accesses the URL query parameters.
- `searchParams.get("name")` retrieves the value of `name`.
- The retrieved value is displayed in the heading.

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+2

## **6. Additional React Router Concepts**

### **A. Dynamic Routes**

**Definition:** Dynamic routes allow a URL to contain variable values that can be used to display different information.

**Syntax:**

```
<Route
    path="/products/:id"
    element={<Product />}
/>
```

**Example:**

```
function Product() {
    const { id } = useParams();

    return <h1>Product Number: {id}</h1>;
}
```

**Sample URLs and outputs:**

| URL            | Output             |
| -------------- | ------------------ |
| `/products/1`  | Product Number: 1  |
| `/products/2`  | Product Number: 2  |
| `/products/15` | Product Number: 15 |

**Explanation:**

The `:id` represents a dynamic parameter. React Router retrieves its actual value through `useParams()`.

### **B. Nested Routes**

**Definition:** Nested routes allow developers to place child routes inside parent routes. They are useful for applications with shared layouts.

**Syntax:**

```
<Route path="/parent" element={<Parent />}>
    <Route path="child" element={<Child />} />
</Route>
```

**Example:**

```
function App() {
    return (
        <Routes>
            <Route
                path="/admin"
                element={<Admin />}
            >
                <Route
                    path="users"
                    element={<Users />}
                />

                <Route
                    path="settings"
                    element={<Settings />}
                />
            </Route>
        </Routes>
    );
}

function Admin() {
    return (
        <>
            <h1>Admin Dashboard</h1>
            <Outlet />
        </>
    );
}
```

**Expected outputs:**

| URL               | Output                     |
| ----------------- | -------------------------- |
| `/admin/users`    | Admin Dashboard + Users    |
| `/admin/settings` | Admin Dashboard + Settings |

**Explanation:**

The child routes share the parent component. The `Outlet` component determines where their content is rendered.

### **C. Index Routes**

**Definition:** An index route is a child route that renders by default at the URL of its parent route.

**Syntax:**

```
<Route path="/dashboard" element={<Dashboard />}>
    <Route index element={<Home />} />
</Route>
```

**Example:**

```
function Dashboard() {
    return (
        <>
            <h1>Dashboard</h1>
            <Outlet />
        </>
    );
}

function Home() {
    return <h2>Welcome to Dashboard</h2>;
}
```

**Expected URL:**

```
localhost:5173/dashboard
```

**Output:**

```
Dashboard
Welcome to Dashboard
```

**Explanation:**

The index route automatically displays `Home` when the user visits `/dashboard`, without requiring an additional URL segment.

### **D. Not Found Route (Wildcard Route)**

**Definition:** A wildcard route handles URLs that do not match any of the application's defined routes.

**Syntax:**

```
<Route path="*" element={<NotFound />} />
```

**Example:**

```
function NotFound() {
    return <h1>404 - Page Not Found</h1>;
}

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/about"
                element={<About />}
            />

            <Route
                path="*"
                element={<NotFound />}
            />
        </Routes>
    );
}
```

**Sample URL:**

```
localhost:5173/unknown
```

**Expected output:**

```
404 - Page Not Found
```

**Explanation:**

The wildcard `*` matches URLs that do not match the application's other routes.

[image](https://www.google.com/s2/favicons?domain=https://reactrouter.com\&sz=32)

React Router+1

## **7. Complete React Router Example**

**Scenario:** Create a simple website containing three pages: Home, About, and Contact.

The website will use React Router to navigate between the three pages.

### **Step 1. Install React Router**

```
npm install react-router
```

### **Step 2. Create the components**

File: `src/App.jsx`

```
import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router";

function Home() {
    return <h1>Welcome to Home Page</h1>;
}

function About() {
    return <h1>This is About Page</h1>;
}

function Contact() {
    return <h1>This is Contact Page</h1>;
}

function App() {
    return (
        <BrowserRouter>

            <h2>My React Website</h2>

            <nav>
                <Link to="/">Home</Link> |
                <Link to="/about">About</Link> |
                <Link to="/contact">Contact</Link>
            </nav>

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/contact"
                    element={<Contact />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
```

### **Step 3. Render the application**

File: `src/main.jsx`

```
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(
    document.getElementById("root")
).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);
```

### **Step 4. Expected browser outputs**

## **My React Website**

Home

About

Contact

# **Welcome to Home Page**

Output when visiting localhost:5173/

## **My React Website**

Home

About

Contact

# **This is About Page**

Output when visiting localhost:5173/about

## **My React Website**

Home

About

Contact

# **This is Contact Page**

Output when visiting localhost:5173/contact

### **Explanation of the complete program**

| Code                    | Explanation                                |
| ----------------------- | ------------------------------------------ |
| `BrowserRouter`         | Enables browser routing.                   |
| `Routes`                | Groups the route definitions.              |
| `Route`                 | Defines the individual application routes. |
| `path="/"`              | Defines the Home URL.                      |
| `path="/about"`         | Defines the About URL.                     |
| `path="/contact"`       | Defines the Contact URL.                   |
| `element={<Home />}`    | Displays the Home component.               |
| `element={<About />}`   | Displays the About component.              |
| `element={<Contact />}` | Displays the Contact component.            |
| `Link`                  | Creates navigation links between pages.    |

**Overall result:** The user can navigate between Home, About, and Contact without reloading the entire HTML document.

## **8. React Router Syntax Cheat Sheet**

This is a summarized reference of the commonly used React Router components and hooks.

| Component / Hook    | Syntax                                          | Purpose                                 |
| ------------------- | ----------------------------------------------- | --------------------------------------- |
| `BrowserRouter`     | `<BrowserRouter>`                               | Enables browser routing.                |
| `Routes`            | `<Routes>`                                      | Groups route definitions.               |
| `Route`             | `<Route path="/" element={<Home />} />`         | Defines a route.                        |
| `Link`              | `<Link to="/about">About</Link>`                | Navigates between routes.               |
| `NavLink`           | `<NavLink to="/about">About</NavLink>`          | Navigation with active state.           |
| `Navigate`          | `<Navigate to="/home" />`                       | Redirects to another route.             |
| `Outlet`            | `<Outlet />`                                    | Displays nested route content.          |
| `useNavigate()`     | `const navigate = useNavigate()`                | Programmatic navigation.                |
| `useParams()`       | `const params = useParams()`                    | Retrieves URL parameters.               |
| `useLocation()`     | `const location = useLocation()`                | Retrieves current URL information.      |
| `useSearchParams()` | `const [params, setParams] = useSearchParams()` | Retrieves and updates query parameters. |

## **9. Differences Between Important React Router Components**

| Component                         | Main difference                                                                                               |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `Link` vs. `NavLink`              | Both navigate, but `NavLink` also identifies active routes.                                                   |
| `Routes` vs. `Route`              | `Routes` groups route definitions; `Route` defines an individual route.                                       |
| `Link` vs. `Navigate`             | `Link` provides a clickable navigation element; `Navigate` redirects when rendered.                           |
| `Route` vs. `Outlet`              | `Route` defines a route; `Outlet` displays a matching nested child route.                                     |
| `useNavigate` vs. `Navigate`      | `useNavigate` navigates through a function; `Navigate` is a component that performs navigation when rendered. |
| `useParams` vs. `useSearchParams` | `useParams` retrieves dynamic path parameters; `useSearchParams` retrieves query string parameters.           |

## **10. React Router Workflow**

The following illustrates how React Router handles navigation.

**1. User visits a URL**

Example: /about

**2. BrowserRouter**

Tracks the browser location.

**3. Routes**

Checks the configured routes.

**4. Route matching**

Finds the matching path.

**5. React component renders**

Displays the About component.

**Explanation:** React Router monitors the current URL, matches it with the configured routes, and renders the corresponding React component. When navigation occurs through a Router link, the application updates its displayed content without a full-page reload.

## **11. Key Takeaways**

1. React Router is a library for managing navigation in React applications.
2. Routing connects URL paths to React components.
3. `BrowserRouter` enables browser-based routing.
4. `Routes` groups route definitions.
5. `Route` defines the URL and its corresponding component.
6. `Link` creates navigation links.
7. `NavLink` identifies active navigation links.
8. `Navigate` redirects users to another route.
9. `Outlet` displays nested route components.
10. `useNavigate()` performs programmatic navigation.
11. `useParams()` retrieves dynamic URL parameters.
12. `useLocation()` retrieves current URL information.
13. `useSearchParams()` retrieves and modifies URL query parameters.
14. Wildcard routes handle unmatched URLs.

## **12. References and Further Reading**

The following official documentation provides additional information about React Router:

1. [React Router – Picking a Mode](https://reactrouter.com/start/modes?utm_source=chatgpt.com) — Explains Declarative, Data, and Framework modes.
2. [React Router – Routing](https://reactrouter.com/start/declarative/routing?utm_source=chatgpt.com) — Explains routes, nested routes, dynamic segments, and navigation.
3. [React Router – useNavigate](https://reactrouter.com/api/hooks/useNavigate?utm_source=chatgpt.com) — Explains programmatic navigation.
4. [React Router – Data Routing](https://reactrouter.com/start/data/routing?utm_source=chatgpt.com) — Explains route configuration and data loading.
5. [W3Schools – React Router](https://www.w3schools.com/react/react_router.asp?utm_source=chatgpt.com) — Provides additional introductory examples.

Version note: This research follows React Router v7 import conventions using `react-router`. Older v6 projects generally import these APIs from `react-router-dom`. Always check the documentation corresponding to your installed version.

**Suggested next research topic:** React Router vs. Laravel Routing — their definitions, syntax, components, examples, outputs, and differences. This is a useful comparison because React Router handles frontend navigation, while Laravel routing handles incoming HTTP requests on the backend.
*/