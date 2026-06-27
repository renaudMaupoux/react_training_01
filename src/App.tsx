import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { TodoProvider } from './context/TodoContext'
import Home from './pages/Home'
import Statistics from './pages/Statistics'
import Tags from './pages/Tags'
import NotFound from './pages/NotFound'
import './App.css'

function App() {
  return (
    <TodoProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/tags" element={<Tags />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </TodoProvider>
  )
}

export default App
