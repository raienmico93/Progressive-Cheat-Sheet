import { type Components } from "../../../../components/Documentation"

export const HTMLEntities: Components[] = [
    {
        title: 'What is Entities?',
        definitions: [
            `HTML entities are special codes used to display reserved characters, invisible symbols, or characters unavailable on a standard keyboard.`,
            `They ensure web browsers render these symbols accurately without confusing them with HTML code. `,
            `Entities always start with an ampersand (&) and end with a semicolon (;)`
        ]
    }, {
        title: 'Reserved Entities',
        table: {
            equalWidth: true,
            th: ['', '', '', ''],
            td: [
                ['', '', '', ''],
            ]
        }
    }
]

/*
1. Less-Than Sign (<)Entity Name: &lt;Entity Number: &#60;Explanation: In HTML, the less-than sign is used to open an element tag (e.g., <div>). If you want to literally display text like "The number x < 10" on your webpage, you must use the &lt; entity so the browser doesn't mistakenly try to read the "10" as an HTML tag.2. Greater-Than Sign (>)Entity Name: &gt;Entity Number: &#62;Explanation: The greater-than sign closes an HTML tag. If you don't convert this to an entity, the browser will assume your closing tag logic is broken or will truncate your text. For example, 100 &gt; 50 displays safely as 100 > 50.3. Ampersand (\(\&\))Entity Name: &amp;Entity Number: &#38;Explanation: Because the ampersand is the character that starts all HTML entities, using a standalone & will confuse the browser into looking for a non-existent entity. To type a literal ampersand (e.g., "Mabalacat City & Angeles City"), you must type Mabalacat City &amp; Angeles City.4. Double Quotation Mark (")Entity Name: &quot;Entity Number: &#34;Explanation: Double quotes are typically used in HTML to enclose attribute values (e.g., class="container"). If you need to type a literal quote inside your text, use &quot; to prevent the browser from thinking you are ending an HTML attribute early.5. Single Quotation Mark / Apostrophe (')Entity Name: &apos;Entity Number: &#39;Explanation: Similar to double quotes, single quotes are sometimes used for HTML attributes. The &apos; entity ensures your apostrophes (e.g., in words like doesn&apos;t) render cleanly in all browsers without causing parsing errors.
*/