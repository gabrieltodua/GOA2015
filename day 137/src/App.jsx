import { useState } from 'react'
import './App.css'

function Fruits() {
  const [fruits, setFruits] = useState(["ვაშლი", "მსხალი", "ბანანი"])

  return (
    <div>
      <h2>ხილის სია</h2>
      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  )
}

function TodoList() {
  const [tasks, setTasks] = useState(["დავალება 1", "დავალება 2"])

  function addTask() {
    setTasks(prev => [...prev, "ახალი დავალება"])
  }

  return (
    <div>
      <h2>დავალებების სია</h2>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
      <button onClick={addTask}>Add Task</button>
    </div>
  )
}

function StudentList() {
  const [students, setStudents] = useState(["გიორგი", "ნინო", "ლუკა"])

  function deleteStudent(index) {
    setStudents(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2>სტუდენტების სია</h2>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student}
            <button onClick={() => deleteStudent(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ShoppingList() {
  const [products, setProducts] = useState(["პური", "რძე"])
  const [cur, setCur] = useState("")

  function handleChange(e) {
    setCur(e.target.value)
  }

  function addProduct() {
    if (cur.trim() === "") return
    setProducts(prev => [...prev, cur])
    setCur("")
  }

  return (
    <div>
      <h2>საყიდლების სია</h2>
      <ul>
        {products.map((product, index) => (
          <li key={index}>{product}</li>
        ))}
      </ul>
      <input type="text" value={cur} onChange={handleChange} />
      <button onClick={addProduct}>Add</button>
    </div>
  )
}

function CounterList() {
  const [numbers, setNumbers] = useState([1, 2, 3])

  function addNumber() {
    setNumbers(prev => [...prev, prev.length > 0 ? prev[prev.length - 1] + 1 : 1])
  }

  function removeLast() {
    setNumbers(prev => prev.slice(0, prev.length - 1))
  }

  return (
    <div>
      <h2>რიცხვების სია</h2>
      <ul>
        {numbers.map((number, index) => (
          <li key={index}>{number}</li>
        ))}
      </ul>
      <button onClick={addNumber}>Add Number</button>
      <button onClick={removeLast}>Remove Last</button>
    </div>
  )
}

function App() {
  return (
    <>
      <Fruits />
      <TodoList />
      <StudentList />
      <ShoppingList />
      <CounterList />
    </>
  )
}

export default App
