import { type Components } from "../../../../components/Documentation"
import styled from "styled-components";

const table = <table>
  <thead>
    <tr><th>Header 1</th><th>Header 2</th></tr>
  </thead>
  <tbody>
    <tr><td>Row 1 Col 1</td><td>Row 1 Col 2</td></tr>
  </tbody>
</table>

const TBStyle = styled.table`table {
  border: 1px solid black;
}

th, td {
  border: 1px solid gray;
  padding: 8px;
}`

const bc1 = `table, th, tr, td {
  border: 1px solid black;
  border-collapse: collapse;
}`
const BC1 = styled.table`${bc1}`

const bc2 = `table, th, tr, td {
  border: 1px solid black;
  border-collapse: separate;
}`
const BC2 = styled.table`${bc2}`

const bc3 = `div {
  background-color: #eee;
  padding: 10px;
  width: 400px;
}

table {
  width: 100%;
}

table, th, tr, td {
  border: 1px solid black;
}`
const BC3 = styled.table`${bc3}`

const table1 = <div><table id='table1'>
  <thead>
    <tr><th>Header 1</th><th>Header 2</th></tr>
  </thead>
  <tbody>
    <tr><td>Row 1 Col 1</td><td>Row 1 Col 2</td></tr>
  </tbody>
</table><br/>
<table id='table2'>
  <thead>
    <tr><th>Header 1</th><th>Header 2</th></tr>
  </thead>
  <tbody>
    <tr><td>Row 1 Col 1</td><td>Row 1 Col 2</td></tr>
  </tbody>
</table></div>

const bc4 = `div { padding: 10px; }
table {width: 300px;}

#table1 { table-layout: fixed; }
#table2 { table-layout: auto; }

table, th, tr, td {
  border: 1px solid black;
}`
const BC4 = styled.table`${bc4}`

const tb5 = `table, th, tr, td {
  border: 1px solid black;
  width: 300px;
}
  
#table1 th { text-align: left; }
#table2 th { text-align: right; }

td { text-align: center; }`
const TB5 = styled.table`${tb5}`

const tb6 = `table, th, tr, td {
  border: 1px solid black;
  width: 300px;
  height: 40px;
}
  
th { vertical-align: middle; }

#table1 td { vertical-align: top; }
#table2 td { vertical-align: bottom; }`
const TB6 = styled.table`${tb6}`

const tb7 = `table, th, tr, td {
  border: 1px solid black;
  border-collapse: collapse;
}
  
th {
  background-color: #333;
  color: white;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}`
const TB7 = styled.table`${tb7}`

const tb8 = `table, th, tr, td {
  border: 1px solid black;
  border-collapse: collapse;
}
  
td:hover {
  background-color: #ddd; /* Hover the Cell */
}`
const TB8 = styled.table`${tb8}`


export const CSSTables: Components[] = [
    {
        title: "What Are CSS Tables?",
        nestedDefinitions: [
            {name: `CSS tables are used to style HTML table elements (<table>, <tr>, <td>, etc.) to control layout, spacing, borders, colors, and alignment.`},
            {
                name: `Tables are mainly used for:`,
                list: [{name: `Displaying tabular data (e.g., schedules, pricing)`}, {name: `Structured layouts (less common today)`}]
            }
        ],
    }, {
        title: `Basic HTML Table Structure`,
        example: {
            codeExample: {
                description: 'HTML',
                code: `<table>
  <thead>
    <tr>
      <th>Header 1</th>
      <th>Header 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Row 1 Col 1</td>
      <td>Row 1 Col 2</td>
    </tr>
  </tbody>
</table>`
            },
            nestedExplanations: [
                {name: `<table> → container`}, {name: `<thead> → table head`}, {name: `<tbody> → table body`},
                {name: `<tr> → table row`}, {name: `<th> → header cell (bold + centered)`}, {name: `<td> → data cell`}
            ]
        }
    }, {
        title: `Basic Table Styling`,
        definition: `Adds borders and spacing inside cells.`,
        example: {
            isTwoCols: true,
            codeExample: {
                description: `CSS`,
                code: `table {
  border: 1px solid black;
}

th, td {
  border: 1px solid gray;
  padding: 8px;
}`
            },
            outputExample: {outputHTML: <TBStyle>{table}</TBStyle>}
        },
    }, {
        title: `Border Control`,
        lists: [
            {
                title: 'Collapse Borders',
                definition: `Removes double borders between cells.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: bc1},
                    outputExample: {outputHTML: <BC1>{table}</BC1>}
                }
            }, {
                title: `Separate Borders`,
                definition: `Adds space between cells.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: bc2},
                    outputExample: {outputHTML: <BC2>{table}</BC2>}
                }
            }
        ]
    }, {
        title: 'Table Width and Layout',
        lists: [
            {
                title: 'Table Width',
                definition: `Makes table responsive to container width.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: bc3},
                    outputExample: {outputHTML: <BC3><div>This is Div{table}</div></BC3>}
                }
            }, {
                title: 'Table Layout',
                definition: `Faster rendering, equal column widths.`,
                example: {
                    isTwoCols: true,
                    codeExample: {description: 'CSS', code: bc4},
                    outputExample: {outputHTML: <BC4>{table1}</BC4>}
                }
            }
        ]
    }, {
        title: `Aligning Table Content`,
        definition: `Controls alignment.`,
        lists: [
            {
                title: `Horizontal Alignment`, definition: `Controls horizontal alignment.`,
                example: {
                    isTwoCols: true, 
                    codeExample: {description: 'CSS', code: tb5},
                    outputExample: {outputHTML: <TB5>{table1}</TB5>}
                }
            }, {
                title: `Veritcal Alignment`, definition: `Controls vertical alignment.`,
                example: {
                    isTwoCols: true, 
                    codeExample: {description: 'CSS', code: tb6},
                    outputExample: {outputHTML: <TB6>{table1}</TB6>}
                }
            }
        ]
    }, {
        title: 'Padding and Spacing',
        definition: `Adds space inside cells for readability.`,
        example: {
            codeExample: {description: 'CSS', code: `td {\n  padding: 10px;\n}`}
        }
    }, {
        title: 'Background Color',
        definition: `Add Background Colors in entire cell.`,
        example: {
            codeExample: {description: 'CSS', code: tb7},
            outputExample: {outputHTML: <TB7>{table}</TB7>}
        }
    }, {
        title: `Hover Effects`,
        definition: `Changes row color when hovered. Improves user interaction.`,
        example: {
            isTwoCols: true,
            codeExample: {description: 'CSS', code: tb8},
            outputExample: {outputHTML: <TB8>{table}</TB8>}
        }
    }
]