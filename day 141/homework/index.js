// 1. რა არის JSON და რისთვის ვიყენებთ მას JavaScript-ში?
// JSON (JavaScript Object Notation) არის მონაცემების ტექსტური ფორმატი.
// მას ვიყენებთ მონაცემების შესანახად და გასაცვლელად, მაგალითად სერვერსა და საიტს შორის.
// მაგალითი:
// { "name": "გაბი", "age": 11, "isStudent": true }

// 2. რა განსხვავებაა JavaScript Object-სა და JSON-ს შორის?
// JavaScript Object არის მონაცემი პროგრამაში, JSON კი ტექსტი (string).
// JSON-ში key და string ტიპის მნიშვნელობა აუცილებლად ორმაგ ბრჭყალებში იწერება.
// JSON-ში არ შეიძლება ფუნქციის, undefined-ის, კომენტარის და ბოლოში ზედმეტი მძიმის ჩაწერა.
// Object-ს JSON-ად გადავიყვანთ JSON.stringify()-ით, JSON-ს Object-ად კი JSON.parse()-ით.

// 3
const people = [
    { name: "გაბი", age: 11, city: "თბილისი" },
    { name: "ნინო", age: 13, city: "ქუთაისი" },
    { name: "ლუკა", age: 12, city: "ბათუმი" }
]

console.log(JSON.stringify(people))

// 4
const text = `[
    { "name": "გიორგი", "age": 20 },
    { "name": "ანა", "age": 18 },
    { "name": "საბა", "age": 25 }
]`

const users = JSON.parse(text)
users.forEach(user => console.log(user.name))

// 5
async function getUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        if (!response.ok) {
            throw new Error("მომხმარებლები ვერ ჩაიტვირთა")
        }
        const data = await response.json()
        data.forEach(user => {
            console.log(`სახელი: ${user.name}, ელფოსტა: ${user.email}, ქალაქი: ${user.address.city}`)
        })
    }
    catch (error) {
        console.error(error.message)
    }
}

getUsers()
