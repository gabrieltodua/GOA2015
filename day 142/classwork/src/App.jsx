import { useEffect , useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
// 2) შექმენით react აპლიკაცია, სადაც გამოიყენებთ ქვემოთ მოცემულ fake store apiს. წამოიღეთ 
// ინფორმაცია useState და useEffect hookების გამოყენებით და საიტზე გამოიიტანეთ ყველა პროდუქტის 
// ფოტო, სახელი ფასი და მოკლე აღწერა. დაამატეთ add to cart და remove from cart ღილაკებიც
function App() {
  const [Items,SetItem] = useState([])
  const [Cart,SetCart] = useState([])
  function Cart_Adder(id) {
    SetCart(prev => [...prev, id])
  }

  function Delete(id) {
    SetCart(prev => prev.filter(i => i !== id))
  }
  
  useEffect(
    () => {
      fetch("https://fakestoreapi.com/products")
      .then(e => {
        if(!e.ok){
          throw new Error("Error");
        }
        return e.json()
      })
      .then(data => {
        SetItem(data)
      })
      .catch(e => {
        console.error(e)
      })
    }

    , []
  )
  return (
    <>
      <div className='main'>
        <div className='items'>
          {Items.map(i => (
            <div className='box'>
              <h1>{i.title}</h1>
              <img src={i.image} />
              <h3>{i.description}</h3>
              <button onClick={() => Cart_Adder(i.id)}>Add To Cart</button>
              <button onClick={() => Delete(i.id)}>Delete</button>
            </div>
          ))}
        </div>
        <br />
        <br />
        <br />
        <div className='carts'>
          {Cart.map(i => {
            let temp = Items.find(j => j.id === i)
            return <h2 key={i}>{temp.title}</h2>
          })}
        </div>
      </div>
    </>
  )
}

export default App
