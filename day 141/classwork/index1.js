// 0
// async function Get() {
//     let data = await fetch("https://fakestoreapi.com/products")
//     let main_data = await data.json()
//     console.log(`ეს არის ${main_data[0].title}, ღირს ${main_data[0].price} და ${main_data[0].description}`);
//     console.log(`ეს არის ${main_data[1].title}, ღირს ${main_data[0].price} და ${main_data[0].description}`);
//     console.log(`ეს არის ${main_data[2].title}, ღირს ${main_data[0].price} და ${main_data[0].description}`);
// }

// Get()


// 1

// async function getProduct(id){
//     try{
//         let temp = await fetch(`https://fakestoreapi.com/products/${id}`)

//         if(!temp.ok){
//             throw new Error("პროდუქტი ვერ მოიძებნა (404)")
//         }
//         let data = await temp.json()
//         return data
//     }
//     catch{
//         return null
//     }
// }
// getProduct(1)
//     .then((y) => console.log(y))
//     .catch((n) => console.error(n))

// getProduct(9999)
//     .then((y) => console.log(y))
//     .catch((n) => console.error(n))

// async function Get() {
//     try{
//         let temp = await fetch("./main.json")
//         if(!temp.ok){
//             throw new Error("Error")
//         }
//         let data = await temp.json()
//         return data
//     }
//     catch{
//         return null

// }

// Get()
//     .then((y) => console.log(y))
//     .catch((n) => console.error(n))