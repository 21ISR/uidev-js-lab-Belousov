// 1
const book = {
  title: "Мастер и Маргарита",
  author: "Булгаков М.А.",
  year: ("1967 г."),
  pages: ("480 стр"),
  itog() {
    return `«${this.title}», ${this.author}, ${this.year}, ${this.pages}.`
  }
}
console.log("#1", book.itog())

// 2
const { title, author, rating = 0 } = book
console.log("#2.1","title:", title)
console.log("#2.2"," author:", author)
console.log("#2.3"," rating:", rating)

// 3
const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]

const sdavshie = students.filter(s => s.passed).map(s => s.name)
console.log("#3.1"," Сдавшие:", sdavshie)

const vishe = students.find(s => s.grade > 4.5)
console.log("#3.2"," выше 4.5:", vishe)

const srocen = students.reduce((acc, s) => acc + s.grade, 0) / students.length
console.log("#3.3"," средний балл:", srocen.toFixed(2))

// 4
function mergeUsers(user1, user2) {
  return { ...user1, ...user2 }
}

const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }
console.log("4", mergeUsers(u1, u2))

// 5
function countByField(arr, field) {
  return arr.reduce((acc, item) => {
    const key = item[field]
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})
}

console.log("5", countByField(students, "passed"))

