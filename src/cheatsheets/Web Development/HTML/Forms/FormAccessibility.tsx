import type { Components } from "../../../../components/Documentation";

export const HTMLFormAccessibility: Components[] = [
    {
        title: 'Explicit Labels: The Foundation', definitions: [
            'Every form input must have a descriptive text label bound to it programmatically.',
            'This ensures screen readers announce the input\'s purpose and increases the clickable area for mouse/touch users.'
        ], example: {
            codeExample: {code: `<label for="email-address">Email Address:</label>\n<input type="email" id="email-address" name="email" autocomplete="email">`}, 
            explanations: [
                'The `for` attribute on the `<label>` must exactly match the `id` attribute on the `<input>`.',
                '`autocomplete="email"` is an added accessibility bonus: it allows the browser to autofill the user\'s information, drastically reducing cognitive load and typing effort.'
            ]
        }
    }, {
        title: 'Grouping Related Controls', 
        definition: 'When multiple inputs belong to a single logical group or question (like radio buttons, checkboxes, or a shipping address), they must be grouped together so screen readers provide the overarching context.', example: {
            codeExample: {
                code: `<fieldset>
    <legend>Choose your preferred contact method:</legend>
    
    <input type="radio" id="contact-email" name="contact" value="email">
    <label for="contact-email">Email</label>
    
    <input type="radio" id="contact-phone" name="contact" value="phone">
    <label for="contact-phone">Phone</label>
</fieldset>`
            }, explanations: [
                '`<fieldset>` wraps the related controls into a group.',
                '`<legend>` acts as the label for the entire group.',
                'When a user tabs to the "Email" radio button, a screen reader will announce something like: *"Choose your preferred contact method, Email, radio button, 1 of 2."* Without the legend, they would only hear "Email," losing the context of what they are choosing.'
            ]
        }
    }, {
        title: 'Linking Instructions & Error Messages', definitions: [
            'Explanatory text (like password requirements or error messages) must be programmatically connected to the input.',
            'Placing text visually near the input is not enough for blind users.'
        ], example: {
            codeExample: {
                code: `<label for="new-password">Password:</label>
<input type="password" id="new-password" aria-describedby="pwd-hint">
<p id="pwd-hint">Must be at least 8 characters long.</p>`
            }, explanations: [
                '`aria-describedby` points to the `id` of the paragraph containing the hint.',
                'When the input receives focus, the screen reader reads the label, announces the input type, and then reads the description: *"Password, password edit, Must be at least 8 characters long."*'
            ]
        }
    }, {
        title: 'Required Fields & Validation States', 
        definition: 'Users must know immediately if a field is mandatory and if they\'ve made an error, without relying solely on visual cues like a red border or an asterisk.', example: {
            codeExample: {
                code: `<label for="username">Username <span aria-hidden="true">*</span></label>
<input type="text" id="username" required aria-invalid="true" aria-describedby="username-error">
<span id="username-error" style="color: red;">Username is already taken.</span>`
            }, explanations: [
                '`required` (HTML5) tells assistive tech the field is mandatory.',
                '`aria-hidden="true"` on the asterisk hides it from screen readers, preventing them from annoyingly reading "star" on every required field.',
                '`aria-invalid="true"` flags that the current input has failed validation.',
                'We reuse `aria-describedby` here to link the specific error message so the user immediately knows *why* the field is invalid.'
            ]
        }
    }, {
        title: 'Visually Hidden Labels', definition: 'If a strict visual design prevents you from displaying a visible text label (e.g., a standalone search bar), you still must provide a label for screen readers.', example: {
            codeExample: {
                code: `<form role="search">
    <input type="search" aria-label="Search the website" placeholder="Search...">
    <button type="submit">Search</button>
</form>`
            }, explanations: [
                '`aria-label` provides an invisible string of text that only screen readers can "see."',
                '**Important:** Never rely solely on the `placeholder` attribute as a label. Placeholders disappear once the user starts typing, they frequently fail contrast ratio tests, and older screen readers often ignore them.'
            ]
        }
    }, {
        title: 'Accessible Buttons', definitions: [
            'Forms must be submitted using native elements designed for interaction.',
            'Never use `<div>` or `<span>` tags with click handlers to submit forms.'
        ], example: {
            codeExample: {
                code: `<button type="submit" aria-disabled="true">\n    Submit Application\n</button>`
            }, explanations: [
                'Using `<button>` ensures the element can receive keyboard focus (`Tab`) and can be activated using the `Enter` or `Space` keys by default.',
                'If a form isn\'t ready to be submitted, prefer using `aria-disabled="true"` (paired with JavaScript to block submission) over the native `disabled` attribute. ',
                'Native `disabled` elements are removed from the tab order, meaning a keyboard user might never discover the button exists or understand why they can\'t click it.'
            ]
        }
    }, 
]
