const tools = [
 {id:'basic',name:'Basic Calculator',icon:'＋',desc:'Simple, quick arithmetic.',cat:'Everyday'}, {id:'scientific',name:'Scientific Calculator',icon:'π',desc:'Functions, powers & memory.',cat:'Everyday'},
 {id:'age',name:'Age Calculator',icon:'◴',desc:'Find your exact age.',cat:'Health & Life'}, {id:'date-difference',name:'Date Difference',icon:'▣',desc:'Count days between dates.',cat:'Health & Life'},
 {id:'emi',name:'EMI / Loan Calculator',icon:'₹',desc:'Plan payments with confidence.',cat:'Finance'}, {id:'bmi',name:'BMI Calculator',icon:'♡',desc:'Understand your healthy range.',cat:'Health & Life'},
 {id:'percentage',name:'Percentage Calculator',icon:'%',desc:'Solve percentage questions.',cat:'Everyday'}, {id:'gst',name:'GST / Tax Calculator',icon:'◈',desc:'Add or remove tax.',cat:'Finance'},
 {id:'discount',name:'Discount Calculator',icon:'◊',desc:'See your final saving.',cat:'Everyday'}, {id:'currency',name:'Currency Converter',icon:'$',desc:'Convert using your own rates.',cat:'Converters'},
 {id:'unit',name:'Unit Converter',icon:'↔',desc:'Length, weight & temperature.',cat:'Converters'}, {id:'compound-interest',name:'Compound Interest',icon:'↗',desc:'Watch your money grow.',cat:'Finance'},
 {id:'simple-interest',name:'Simple Interest',icon:'∿',desc:'Calculate simple returns.',cat:'Finance'}, {id:'tip',name:'Tip Calculator',icon:'✦',desc:'Tip with ease.',cat:'Everyday'},
 {id:'split-bill',name:'Split Bill',icon:'÷',desc:'Share the tab fairly.',cat:'Everyday'}, {id:'salary',name:'Salary / CTC Calculator',icon:'▤',desc:'Break down your package.',cat:'Finance'}
];
const toolCard=t=>`<a class="tool-card" href="/tools/${t.id}"><span class="icon">${t.icon}</span><h3>${t.name}</h3><p>${t.desc}</p><span class="arrow">→</span></a>`;
