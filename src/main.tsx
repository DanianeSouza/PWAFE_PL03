import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import PerfilPage from './pages/PerfilPage.tsx'
import DetalhesPage from './pages/DetalhesPage.tsx'
import ContadorPage from './pages/ContadorPage.tsx'


createRoot(document.getElementById('root')!).render(

  <StrictMode>

    <BrowserRouter>

      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/perfil" element={<PerfilPage />} />
        <Route path="/detalhes" element={<DetalhesPage />} />
        <Route path="/contador" element={<ContadorPage />} />
      </Routes>

    </BrowserRouter>

  </StrictMode>,

)
