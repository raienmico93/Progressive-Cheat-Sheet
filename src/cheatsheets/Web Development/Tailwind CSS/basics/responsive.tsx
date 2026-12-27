import { type Components } from "../../../../components/Documentation"

export const TCSSResponsive: Components[] = [
    {
        title: 'Overview',
        definitions: [
            `Responsive design ensures that your application looks and works well across different screen sizes, from mobile phones to large desktop monitors.`,
            `Tailwind CSS makes responsive development simple by allowing every utility class to be conditionally applied at specific breakpoints.`,
            `Before using responsive utilities, include the viewport meta tag in your document:`
        ],
        example: {codeExample: {code: `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`}}
    }, {
        title: 'Applying Responsive Utilities', definition: 'To make a utility active only at a specific breakpoint, prefix the class with the breakpoint name followed by a colon (`:`).',
        example: {
            codeExample: {
                description: 'Width: 4rem by default, 8rem on medium screens, 12rem on large screens',
                code: `<img class="w-16 md:w-32 lg:w-48" src="..." />`
            },
            explanations: [
                <><code>w-16</code> applies to all screen sizes.</>,
                <><code>md:w-32</code> applies when the viewport is at least 768px wide.</>,
                <><code>lg:w-48</code> applies when the viewport is at least 1024px wide.</>
            ]
        }
    }, {
        title: 'Default Breakpoints', definition: 'Tailwind includes five responsive breakpoints by default:',
        table: {
            equalWidth: true,
            th: ['Prefix', 'Minimum Width', 'CSS Equivalent'],
            td: [
                ['sm', '640px (40rem)', '@media (width >= 40rem)'],
                ['md', '768px (48rem)', '@media (width >= 48rem'],
                ['lg', '1024px (64rem)', '@media (width >= 64rem)'],
                ['xl', '1280px (80rem)', '@media (width >= 80rem)'],
                ['2xl', '1536px (96rem)', '@media (width >= 96rem)'],
            ],
            explanation: 'Responsive variants can be applied to virtually any utility class, including layout, spacing, typography, colors, visibility, and more.'
        }
    }, {
        title: 'Mobile-First Design',
        definitions: [
            `Tailwind follows a mobile-first approach.`,
            <>This means:<ul>
                <li>Unprefixed classes apply to all screen sizes.</li>
                <li>Breakpoint-prefixed classes apply at the specified breakpoint and larger.</li>
            </ul></>
        ],
        example: {
            codeExamples: [
                {
                    code: `<div class="text-center sm:text-left">\n    Responsive text alignment\n</div>`,
                    explanations: [`Mobile: centered text`, `Small screens (640px+) and above: left-aligned text`]
                }, {
                    description: 'Common Mistake', code: `<div class="sm:text-center"></div>`,
                    explanations: [
                        `Many developers assume this targets mobile devices, but it actually applies only at 640px and wider.`,
                        <>A better approach is:<ul>
                            <li>1. Design for mobile first.</li>
                            <li>2. Add enhancements for larger screens using `sm:`, `md:`, `lg:`, and beyond.</li>
                        </ul></>
                    ]
                }
            ]
        },
    }, {
        title: 'Responsive Layout Example',
        example: {
            codeExample: {
                code: `<div class="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md md:max-w-2xl">
    <div class="md:flex">
        <div class="md:shrink-0">
            <img
              class="h-48 w-full object-cover md:h-full md:w-48"
              src="/img/building.jpg"
              alt="Modern building architecture"
            />
        </div>
        
        <div class="p-8">
            <div class="text-sm font-semibold tracking-wide text-indigo-500 uppercase">
              Company retreats
            </div>
            
            <a href="#" class="mt-1 block text-lg leading-tight font-medium text-black hover:underline">
              Incredible accommodation for your team
            </a>
            
            <p class="mt-2 text-gray-500">
              Looking to take your team away on a retreat to enjoy awesome food and sunshine?
            </p>
        </div>
    </div>
</div>`
            },
            explanations: [
                `On mobile, content stacks vertically.`,
                <><code>md:flex</code> changes the layout to a horizontal flex container on medium screens and larger.</>,
                <><code>md:shrink-0</code> prevents the image from shrinking.</>,
                <><code>md:w-48</code> gives the image a fixed width on larger screens.</>,
                <><code>md:h-full</code> ensures the image fills the available height.</>
            ]
        }
    }, {
        title: ''
    }
]

/*
# Targeting Specific Breakpoint Ranges

Responsive classes normally remain active beyond their breakpoint.
Example:
<div class="md:flex">

The element becomes flex at `md` and remains flex at `lg`, `xl`, and `2xl`.

### Limit a Style to a Range
<div class="md:max-xl:flex">

This applies `display: flex` only between:

* `md` (768px)
* `xl` (1280px)

### Available Max Variants

| Variant   | Media Query |
| --------- | ----------- |
| `max-sm`  | `< 640px`   |
| `max-md`  | `< 768px`   |
| `max-lg`  | `< 1024px`  |
| `max-xl`  | `< 1280px`  |
| `max-2xl` | `< 1536px`  |

### Single-Breakpoint Targeting

```html
<div class="md:max-lg:flex">
```

This applies the utility only between `md` and `lg`.

---

# Custom Breakpoints

Tailwind v4 allows breakpoint customization through theme variables.

```css
@import "tailwindcss";

@theme {
  --breakpoint-xs: 30rem;
  --breakpoint-2xl: 100rem;
  --breakpoint-3xl: 120rem;
}
```

Usage:

```html
<div class="grid xs:grid-cols-2 3xl:grid-cols-6">
  ...
</div>
```

### Best Practice

Always use the same unit (`rem`) for all breakpoints to avoid unexpected ordering and override issues.

---

# Arbitrary Breakpoints

For one-off breakpoints that don't belong in your theme:

```html
<div class="max-[600px]:bg-sky-300 min-[320px]:text-center">
  ...
</div>
```

This provides complete control without modifying your configuration.

---

# Container Queries

## Why Container Queries?

Traditional breakpoints respond to the viewport size.

Container queries respond to the size of a component's parent container.

This makes components more reusable and adaptable.

---

## Basic Container Query
<div class="@container">
  <div class="flex flex-col @md:flex-row">
    ...
  </div>
</div>

Behavior:

* Small container: vertical layout
* Medium container and larger: horizontal layout

---

## Max Container Queries

```html
<div class="@container">
  <div class="flex flex-row @max-md:flex-col">
    ...
  </div>
</div>
```

The layout switches to a column when the container width is below the `md` container size.

---

## Container Query Ranges

```html
<div class="@container">
  <div class="@sm:@max-md:flex-col">
    ...
  </div>
</div>
```

Applies styles only within a specific container-size range.

---

## Named Containers

Useful when working with nested layouts:

```html
<div class="@container/main">
  <div class="@sm/main:flex-col">
    ...
  </div>
</div>
```

Children can respond to a specific container rather than the nearest one.

---

## Container Query Units

You can reference container dimensions directly:

```html
<div class="@container">
  <div class="w-[50cqw]">
    ...
  </div>
</div>
```

Here, `50cqw` equals 50% of the container width.

---

# Key Takeaways
✅ Tailwind uses a mobile-first responsive system.
✅ Unprefixed utilities target mobile and all screen sizes.
✅ Breakpoint prefixes (`sm`, `md`, `lg`, `xl`, `2xl`) apply styles at and above their minimum width.
✅ Combine `max-*` variants to target breakpoint ranges.
✅ Create custom breakpoints using theme variables.
✅ Use arbitrary values for one-off breakpoints.
✅ Container queries allow components to respond to their parent container size rather than the viewport.
✅ Build mobile layouts first, then progressively enhance them for larger screens.
*/