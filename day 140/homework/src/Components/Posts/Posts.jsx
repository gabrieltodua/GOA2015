import { useEffect, useState } from "react"

export default function Posts() {
    const [posts, setPosts] = useState([])
    const [showAll, setShowAll] = useState(false)

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Error")
                }
                return res.json()
            })
            .then(data => setPosts(data))
            .catch(error => console.error(error))
    }, [])

    const visiblePosts = showAll ? posts : posts.slice(0, 10)

    return (
        <div>
            <h2>პოსტები</h2>
            <button onClick={() => setShowAll(prev => !prev)}>
                {showAll ? "პირველი 10 პოსტი" : "ყველა პოსტი"}
            </button>
            {visiblePosts.map(post => (
                <div key={post.id}>
                    <h3>{post.id}. {post.title}</h3>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    )
}
