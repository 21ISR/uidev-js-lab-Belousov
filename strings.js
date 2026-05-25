// 1
const sentence = "  javascript — это просто!  ";
const prob = sentence.trim();
const viv = prob[0].toUpperCase()+prob.slice(1);
console.log("#1", viv)

// 2
const Familiya = "Иванов";
const Imya = "иван";
const group = "ИСР-21";
const srbal = 4.75;
console.log("#2" ,`студент ${Familiya} ${Imya}, группа ${group}, средний балл: ${srbal}`);

// 3
const Ndata = "2025-03-15";
const Pdata = Ndata.split("-").reverse().join(".");
console.log("#3", Pdata);

// 4
const stroka = "Node.js разработчик";
console.log("#4", stroka.startsWith("Node"))
console.log("#4.1", stroka.endsWith("разработчик"))

// 5
const chisl = 42
console.log("#5", String(chisl).padStart(8, "0"))
