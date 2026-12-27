import{j as e,g as t}from"./index-F4iXtE4Y.js";const l=e.jsxs("table",{children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Header 1"}),e.jsx("th",{children:"Header 2"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"Row 1 Col 1"}),e.jsx("td",{children:"Row 1 Col 2"})]})})]}),p=t.table`table {
  border: 1px solid black;
}

th, td {
  border: 1px solid gray;
  padding: 8px;
}`,d=`table, th, tr, td {
  border: 1px solid black;
  border-collapse: collapse;
}`,x=t.table`${d}`,i=`table, th, tr, td {
  border: 1px solid black;
  border-collapse: separate;
}`,h=t.table`${i}`,a=`div {
  background-color: #eee;
  padding: 10px;
  width: 400px;
}

table {
  width: 100%;
}

table, th, tr, td {
  border: 1px solid black;
}`,u=t.table`${a}`,o=e.jsxs("div",{children:[e.jsxs("table",{id:"table1",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Header 1"}),e.jsx("th",{children:"Header 2"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"Row 1 Col 1"}),e.jsx("td",{children:"Row 1 Col 2"})]})})]}),e.jsx("br",{}),e.jsxs("table",{id:"table2",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{children:"Header 1"}),e.jsx("th",{children:"Header 2"})]})}),e.jsx("tbody",{children:e.jsxs("tr",{children:[e.jsx("td",{children:"Row 1 Col 1"}),e.jsx("td",{children:"Row 1 Col 2"})]})})]})]}),r=`div { padding: 10px; }
table {width: 300px;}

#table1 { table-layout: fixed; }
#table2 { table-layout: auto; }

table, th, tr, td {
  border: 1px solid black;
}`,m=t.table`${r}`,n=`table, th, tr, td {
  border: 1px solid black;
  width: 300px;
}
  
#table1 th { text-align: left; }
#table2 th { text-align: right; }

td { text-align: center; }`,C=t.table`${n}`,s=`table, th, tr, td {
  border: 1px solid black;
  width: 300px;
  height: 40px;
}
  
th { vertical-align: middle; }

#table1 td { vertical-align: top; }
#table2 td { vertical-align: bottom; }`,g=t.table`${s}`,c=`table, th, tr, td {
  border: 1px solid black;
  border-collapse: collapse;
}
  
th {
  background-color: #333;
  color: white;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}`,j=t.table`${c}`,b=`table, th, tr, td {
  border: 1px solid black;
  border-collapse: collapse;
}
  
td:hover {
  background-color: #ddd; /* Hover the Cell */
}`,T=t.table`${b}`,w=[{title:"What Are CSS Tables?",nestedDefinitions:[{name:"CSS tables are used to style HTML table elements (<table>, <tr>, <td>, etc.) to control layout, spacing, borders, colors, and alignment."},{name:"Tables are mainly used for:",list:[{name:"Displaying tabular data (e.g., schedules, pricing)"},{name:"Structured layouts (less common today)"}]}]},{title:"Basic HTML Table Structure",example:{codeExample:{description:"HTML",code:`<table>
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
</table>`},nestedExplanations:[{name:"<table> → container"},{name:"<thead> → table head"},{name:"<tbody> → table body"},{name:"<tr> → table row"},{name:"<th> → header cell (bold + centered)"},{name:"<td> → data cell"}]}},{title:"Basic Table Styling",definition:"Adds borders and spacing inside cells.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:`table {
  border: 1px solid black;
}

th, td {
  border: 1px solid gray;
  padding: 8px;
}`},outputExample:{outputHTML:e.jsx(p,{children:l})}}},{title:"Border Control",lists:[{title:"Collapse Borders",definition:"Removes double borders between cells.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:d},outputExample:{outputHTML:e.jsx(x,{children:l})}}},{title:"Separate Borders",definition:"Adds space between cells.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:i},outputExample:{outputHTML:e.jsx(h,{children:l})}}}]},{title:"Table Width and Layout",lists:[{title:"Table Width",definition:"Makes table responsive to container width.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:a},outputExample:{outputHTML:e.jsx(u,{children:e.jsxs("div",{children:["This is Div",l]})})}}},{title:"Table Layout",definition:"Faster rendering, equal column widths.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:r},outputExample:{outputHTML:e.jsx(m,{children:o})}}}]},{title:"Aligning Table Content",definition:"Controls alignment.",lists:[{title:"Horizontal Alignment",definition:"Controls horizontal alignment.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:n},outputExample:{outputHTML:e.jsx(C,{children:o})}}},{title:"Veritcal Alignment",definition:"Controls vertical alignment.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:s},outputExample:{outputHTML:e.jsx(g,{children:o})}}}]},{title:"Padding and Spacing",definition:"Adds space inside cells for readability.",example:{codeExample:{description:"CSS",code:`td {
  padding: 10px;
}`}}},{title:"Background Color",definition:"Add Background Colors in entire cell.",example:{codeExample:{description:"CSS",code:c},outputExample:{outputHTML:e.jsx(j,{children:l})}}},{title:"Hover Effects",definition:"Changes row color when hovered. Improves user interaction.",example:{isTwoCols:!0,codeExample:{description:"CSS",code:b},outputExample:{outputHTML:e.jsx(T,{children:l})}}}];export{w as CSSTables};
