import { type Components } from "../../../../components/Documentation"

export const HTMLCustomElements: Components[] = [
    {
        title: "What is HTML Custom Elements?", definitions: [
            "HTML Custom Elements allow developers to create new, reusable, and encapsulated HTML tags that function just like native browser elements.",
            "They are a core pillar of the Web Components standard, enabling the extension of HTML's vocabulary with custom behavior and styles."
        ]
    }, {
        title: "Key Rules & Naming Standards", definitions: [
            "**Kebab-Case Name Mandatory:** Custom element names **must** contain a hyphen (e.g., `<user-card>`, `<app-header>`). This prevents collisions with standard HTML tags added in future browser specs.",
            "**Registration API:** Elements are registered globally via `customElements.define(tagName, CustomClass, options)`.",
            "**Closing Tag Required:** Custom elements cannot be self-closing (`<user-card />` is invalid; write `<user-card></user-card>`)."
        ]
    }, {
        title: "Autonomous Custom Elements", definition: "An **Autonomous Custom Element** is a completely independent element created from scratch by extending the base `HTMLElement` class.", example: {
            codeExamplesWithButtons: [
                {
                    description: "index.html", code: `<!-- HTML Usage -->\n<user-card username="johndoe"></user-card>`
                }, {
                    description: "script.js", code: `// JavaScript Definition
class UserCard extends HTMLElement {
    constructor() {
        super(); // Always call super() first in the constructor
        this.innerText = 'Loading user...';
    }
  
    connectedCallback() {
        const username = this.getAttribute('username') || 'Guest';
        this.innerHTML = \`
            <div class="card">
                <h3>User: $\{username}</h3>
            </div>
        \`;
    }
}

// Register custom element
customElements.define('user-card', UserCard);`
                }
            ], outputExample: {outputHTML: <h3>User: johndoe</h3>},
            explanations: [
                "**`class UserCard extends HTMLElement`**: Tells the browser that this class defines a generic DOM element with standard node capabilities (events, style properties, hierarchy).",
                "**`super()`**: Calls the `HTMLElement` constructor. It must be executed first before accessing `this` or executing setup logic.",
                "**`connectedCallback()`**: Fires automatically when the browser inserts `<user-card>` into the DOM document tree. It reads the `username` attribute via `this.getAttribute()` and populates the inner markup.",
                "**`customElements.define('user-card', UserCard)`**: Registers `<user-card>` with the browser's custom element registry, associating the tag string with the JavaScript class definition."
            ]
        }
    }, {
        title: "Customized Built-In Elements", definitions: [
            "A **Customized Built-in Element** extends a native HTML element (like `HTMLButtonElement` or `HTMLInputElement`) rather than building from zero.",
            "This automatically preserves standard accessibility characteristics, browser keyboard navigation, and built-in attributes."
        ], example: {
            codeExamplesWithButtons: [
                {
                    description: "index.html", code: `<!-- HTML Usage -->\n<button is="fancy-button">Click Me</button>`
                }, {
                    description: "script.js", code: `// JavaScript Definition
class FancyButton extends HTMLButtonElement {
    constructor() {
        super();
        this.style.backgroundColor = 'purple';
        this.style.color = 'white';
        this.style.borderRadius = '8px';
    }
  
    connectedCallback() {
        this.addEventListener('click', () => {
            console.log('Fancy button clicked!');
        });
    }
}

// Register with explicit extension option
customElements.define('fancy-button', FancyButton, { extends: 'button' });`
                }
            ],
            explanations: [
                "**`extends HTMLButtonElement`**: Inherits specifically from the native HTML button class instead of generic `HTMLElement`.",
                "**`is=\"fancy-button\"` in HTML**: Standard elements are instantiated as native elements, then upgraded via the `is` attribute.",
                "**`{ extends: 'button' }`**: The registration call requires an options object specifying which standard HTML tag name is being extended so the parser handles instantiation correctly.",
            ]
        }
    }, {
        title: "Lifecycle Callbacks", 
        definition: "Custom Elements supply four standard lifecycle hooks that trigger automatically at specific points in an element's lifecycle.", example: {
            codeExamplesWithButtons: [
                {
                    description: "script.js", code: `class SmartTimer extends HTMLElement {
    // 1. Declare which attributes trigger attributeChangedCallback
    static get observedAttributes() {
        return ['seconds'];
    }

    constructor() {
        super();
        this.intervalId = null;
        console.log('Created: Element instantiated');
    }
  
    connectedCallback() {
        console.log('Connected: Added to document');
        this.startTimer();
    }
  
    disconnectedCallback() {
        console.log('Disconnected: Removed from document');
        clearInterval(this.intervalId); // Prevent memory leaks
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
        console.log(\`Attribute $\{name} changed from $\{oldValue} to $\{newValue}\`);
        if (name === 'seconds' && oldValue !== newValue) {
            this.textContent = \`Time remaining: $\{newValue}s\`;
        }
    }
  
    adoptedCallback() {
        console.log('Adopted: Moved to a new document');
    }
  
    startTimer() {
        let count = parseInt(this.getAttribute('seconds') || '10', 10);
        this.intervalId = setInterval(() => {
            if (count > 0) {
                count--;
                this.setAttribute('seconds', String(count));
            } else {
                clearInterval(this.intervalId);
            }
        }, 1000);
    }
}

customElements.define('smart-timer', SmartTimer);`
                }
            ],
            explanations: [
                "**`static get observedAttributes()`**: Tells the browser's element registry to track specific attributes (here, `seconds`).",
                "**`attributeChangedCallback(name, oldValue, newValue)`**: Fires whenever `setAttribute('seconds', ...)` is run, giving you previous and current values to sync UI logic reactively.",
                "**`disconnectedCallback()`**: Runs when `.remove()` or `removeChild()` removes the node from DOM, ensuring interval timers are cleared to avoid memory leaks."
            ]
        }, table: {
            th: ["Lifecycle Callback", "Trigger Moment", "Primary Use Case"], td: [
                ["constructor()", "Instance created or upgraded", "Initialize internal state, attach Shadow DOM"],
                ["connectedCallback()", "Inserted into the document DOM", "Fetch data, render initial UI, bind DOM listeners"],
                ["disconnectedCallback()", "Removed from document DOM", "Clean up timers, unbind global event listeners"],
                ["attributeChangedCallback()", "Observed attribute added/changed/removed", "Reactive UI updates based on attribute shifts"],
                ["adoptedCallback()", "Moved to a new document (`document.adoptNode`)", "Handle iframe transfer or multi-document state"],
            ]
        }
    }, {
        title: "Synchronizing Attributes and JavaScript Properties", definitions: [
            "Attributes live in HTML markup (strings), whereas JS properties live on the element object.",
            "Reflecting properties to attributes creates a predictable interface for developers using both HTML and JS."
        ], example: {
            codeExamplesWithButtons: [
                {
                    description: "script.js", code: `class ToggleSwitch extends HTMLElement {
    static get observedAttributes() {
      return ['active'];
    }
  
    // JS Property Getter
    get active() {
      return this.hasAttribute('active');
    }
  
    // JS Property Setter (reflects to HTML attribute)
    set active(value) {
      if (Boolean(value)) {
        this.setAttribute('active', '');
      } else {
        this.removeAttribute('active');
      }
    }
  
    attributeChangedCallback(name, oldValue, newValue) {
      if (name === 'active') {
        const isEnabled = newValue !== null;
        this.style.backgroundColor = isEnabled ? 'green' : 'gray';
        this.setAttribute('aria-checked', String(isEnabled));
      }
    }
}

customElements.define('toggle-switch', ToggleSwitch);`
                }
            ],
            explanations: [
                "**Getter `get active()**`: Reads the presence of the `active` attribute directly from HTML DOM as a boolean (`hasAttribute`).",
                "**Setter `set active(val)**`: Writing `element.active = true` in JS will invoke `setAttribute('active', '')` in HTML, triggering `attributeChangedCallback`.",
                "**`aria-checked` Binding**: Dynamically synchronizes accessibility state with attribute state for screen readers."
            ]
        }
    }, {
        title: "Shadow DOM & `<template>` Integration", 
        definition: "Shadow DOM provides **encapsulation** for markup and styles, preventing external global CSS rules from accidentally altering internal element styles.", example: {
            codeExamplesWithButtons: [
                {
                    description: "index.html", code: `<!-- HTML Usage with Named Slot -->\n<profile-badge>\n    <span slot="role">Software Architect</span>\n</profile-badge>`
                }, {
                    description: "script.js", code: `class ProfileBadge extends HTMLElement {
    constructor() {
        super();
    
          // 1. Create a Shadow Root
        this.attachShadow({ mode: 'open' });
    
          // 2. Define Template Content & Scoped CSS
        const template = document.createElement('template');
        template.innerHTML = \`
            <style>
                :host {
                    display: inline-block;
                    font-family: sans-serif;
                }
                .badge {
                    padding: 8px 12px;
                    border-radius: 16px;
                    background: #3498db;
                    color: white;
                }
            </style>
            <div class="badge">
                <slot name="role">Default Role</slot>
            </div>
        \`;
    
          // 3. Clone and append template content to shadow root
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
}

customElements.define('profile-badge', ProfileBadge);`
                }
            ], 
            explanations: [
                "**`this.attachShadow({ mode: 'open' })`**: Creates a isolated Shadow DOM tree attached to the custom element. `mode: 'open'` allows JS access via `this.shadowRoot`.",
                "**`:host` Selector**: Targets the outer element container (`<profile-badge>`) from within shadow styles.",
                "**`<slot name=\"role\">`**: Placeholder that receives light DOM children bearing `slot=\"role\"`, rendering external text inside encapsulated markup without breaking style boundaries."
            ]
        }
    }
]

/*
## Quick Reference Summary

```javascript
// Registering an Autonomous Element
customElements.define('my-element', MyElement);

// Registering a Customized Built-in Element
customElements.define('my-button', MyButton, { extends: 'button' });

// Programmatically check if an element is defined
const isReady = customElements.get('my-element'); // Returns class or undefined

// Wait for an element to be defined asynchronously
await customElements.whenDefined('my-element');
*/