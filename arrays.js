// 1
const num = [4, 5, 3, 5, 2, 4, 5, 3]
const sr = num.reduce((acc, n) => acc + n, 0) / num.length
console.log("#1", sr.toFixed(2))

// 2
const hor = num.filter(g => g > 3).map(g => `оценка: ${g}`)
console.log("#2", hor)

// 3
const fruit = ["банан", "яблоко", "вишня", "абрикос", "груша"]
const sorfruit = fruit.sort()
const rez = sorfruit.join(", ")
console.log("#3", rez)

// 4
const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const filtproducts = products.filter(p => p.price < 10000)
console.log ("#4.1", "Продукты дешевле 10000 рублей", filtproducts)

const prodname = products.map(p => p.name)
console.log ("#4.2", "Название продукта: ", prodname)

const summa = products.reduce((sum, p) => sum + p.price, 0)
console.log ("#4.3","Сумма всех продуктов магазина", summa, "Рублей")

// 5
const chisla = [12, 45, 7, 33, 18]
const bolsorok = chisla.some(n => n > 40)
console.log("#5.1", "Есть ли числа больше 40 : ", bolsorok)

const bolspyati = chisla.every(n => n > 5)
console.log ("#5.2","Все ли числа больше 5 : ", bolspyati)
