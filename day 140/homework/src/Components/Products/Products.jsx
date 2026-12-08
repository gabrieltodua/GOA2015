import { useEffect, useState } from "react"

export default function Products() {
    const [products, setProducts] = useState([])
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
            .then(data => setProducts(data))
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    return (
        <div>
            <h2>პროდუქტები</h2>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error}</p>}
            <ul>
                {products.map(product => (
                    <li key={product.id}>{product.title} - ${product.price}</li>
                ))}
            </ul>
        </div>
    )
}
