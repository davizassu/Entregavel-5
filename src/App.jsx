import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Listagem from './pages/Listagem'
import Detalhes from './pages/Detalhes'

export default function App() {
  return (
    // O BrowserRouter gerencia a navegação da aplicação usando a URL do navegador
    <BrowserRouter>
      <Routes>
        {/* Rota pai com o Layout padrão e rotas filhas aninhadas dentro dele */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="listagem" element={<Listagem />} />
          <Route path="item/:id" element={<Detalhes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
