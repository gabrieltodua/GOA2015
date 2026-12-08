// შექმენით react აპლიკაცია, სადაც გამოიყენებთ ქვემოთ მოცემულ fake store apiს. წამოიღეთ
// ინფორმაცია useState და useEffect hookების გამოყენებით და საიტზე გამოიიტანეთ ყველა პროდუქტის
// ფოტო, სახელი ფასი და მოკლე აღწერა. დაამატეთ add to cart და remove from cart ღილაკებიც
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [items, setItems] = useState([])
  const [cart, setCart] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => {
        if (!res.ok) {
          throw new Error("პროდუქტები ვერ ჩაიტვირთა")
        }
        return res.json()
      })
      .then(data => setItems(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  function addToCart(id) {
    if (cart.includes(id)) return
    setCart(prev => [...prev, id])
  }

  function removeFromCart(id) {
    setCart(prev => prev.filter(i => i !== id))
  }

  const cartItems = items.filter(item => cart.includes(item.id))
  const total = cartItems.reduce((sum, item) => sum + item.price, 0)

  return (
    <div className="app">
      <h1>Fake Store</h1>

      <div className="cart">
        <h2>კალათა ({cartItems.length})</h2>
        {cartItems.map(item => (
          <p key={item.id}>
            {item.title} - ${item.price}
            <button onClick={() => removeFromCart(item.id)}>Remove From Cart</button>
          </p>
        ))}
        <h3>ჯამი: ${total.toFixed(2)}</h3>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}

      <div className="items">
        {items.map(item => (
          <div className="box" key={item.id}>
            <img src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <h4>${item.price}</h4>
            <p>{item.description.slice(0, 100)}...</p>
            <button onClick={() => addToCart(item.id)} disabled={cart.includes(item.id)}>
              Add To Cart
            </button>
            <button onClick={() => removeFromCart(item.id)} disabled={!cart.includes(item.id)}>
              Remove From Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
