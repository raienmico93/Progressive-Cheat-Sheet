import { type Components } from "../../../../components/Documentation"

export const HTMLTables: Components[] = [
    {
        title: 'What is HTML Table?',
        definitions: [
            `HTML tables are used to organize data into a structured format of rows and columns.`,
            `They are ideal for displaying information such as price lists, schedules, or product details, and can be customized with CSS for styling and better readability.`
        ],
        example: {
            codeExample: {code: `<table>
    <caption>Caption (Optional)</caption>
    <tr>
        <th>Header 1</th>
        <th>Header 2</th>
    </tr>
    <tr>
        <td>Row 1, Cell 1</td>
        <td>Row 1, Cell 2</td>
    </tr>
    <tr>
        <td>Row 2, Cell 1</td>
        <td>Row 2, Cell 2</td>
    </tr>
</table>`},outputExample: {outputHTML: <table>
    <caption>Caption (Optional)</caption>
    <tr><th>Header 1</th><th>Header 2</th></tr>
    <tr><td>Row 1, Cell 1</td><td>Row 1, Cell 2</td></tr>
    <tr><td>Row 2, Cell 1</td><td>Row 2, Cell 2</td></tr>
</table>}
        }, 
        table: {
            equalWidth: true,
            th: ['Element', 'Description'],
            td: [
                ['<table>', "Defines a table"],
                ['<tr>', "Table row"],
                ['<th>', "Table header cell (bold & centered by default)"],
                ['<td>', "Table data/cell"],
                ['<caption>', "Table title (placed above the table)"],
            ]
        }
    }, {
        title: 'Table Borders and Spacing',
        example: {
            codeExample: {code: `<table border=1 cellspacing="5" cellpadding="10">
    <caption>Caption (Optional)</caption>
    <tr>
        <th>Header 1</th>
        <th>Header 2</th>
    </tr>
    <tr>
        <td>Row 1, Cell 1</td>
        <td>Row 1, Cell 2</td>
    </tr>
    <tr>
        <td>Row 2, Cell 1</td>
        <td>Row 2, Cell 2</td>
    </tr>
</table>`},
                        outputExample: {outputHTML: <table border={1} cellSpacing="5" cellPadding="10">
    <caption>Caption (Optional)</caption>
    <tr><th>Header 1</th><th>Header 2</th></tr>
    <tr><td>Row 1, Cell 1</td><td>Row 1, Cell 2</td></tr>
    <tr><td>Row 2, Cell 1</td><td>Row 2, Cell 2</td></tr>
</table>}
        },
        table: {
            equalWidth: true,
            th:['Attribute', 'Description'],
            td: [
                ['border', 'Sets border width (deprecated, use CSS)'],
                ['cellspacing', 'Space between cells'],
                ['cellpadding', 'Space inside cells']
            ]
        }
    }, {
        title: 'Merging Cells',
        example: {
            codeExample: {code: `<table>
  <tr>
    <th colspan="2">Merged Columns</th>
  </tr>
  <tr>
    <td rowspan="2">Merged Rows</td>
    <td>Row 1</td>
  </tr>
  <tr>
    <td>Row 2</td>
  </tr>
</table>`}, outputExample: {outputHTML: <table>
  <tr><th colSpan={2}>Merged Columns</th></tr>
  <tr><td rowSpan={2}>Merged Rows</td><td>Row 1</td></tr>
  <tr><td>Row 2</td></tr>
</table>}
        },
        table: {
            equalWidth: true,
            th:['Attribute', 'Description'],
            td: [
                ['colspan', 'Sets border width (deprecated, use CSS)'],
                ['rowspan', 'Space between cells'],
            ]
        }
    }
]