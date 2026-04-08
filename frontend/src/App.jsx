import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import WithdrawPage from './components/WithdrawPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/withdraw" element={<WithdrawPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
