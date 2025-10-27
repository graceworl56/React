import { Route, Routes } from 'react-router-dom'
import './App.css'
import Car from './Car'
import Color from './Color'
import Display from './Display'
import Home from './Home'
import Form from './Form'
import Counter from './Counter'
import Users from './Users'

function App() {
  const parentData = "DATA FROM PARENT"//props
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home data = {parentData}/>}/>
        <Route path='/class-component' element={<Car/>}/>
        <Route path='/display' element={<Display/>}/>
        <Route path='/bg-color' element={<Color/>}/>
        <Route path='/form' element={<Form/>}/>
        <Route path='/counter' element={<Counter/>}/>
        <Route path='/users' element={<Users/>}/>
      </Routes>
    </div>
  )
}

export default App


