import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Alunos from './pages/Alunos'
import NovoAluno from './pages/NovoAluno'
import EditarAluno from './pages/EditarAluno'
import Treinos from './pages/Treinos'
import NovoTreino from './pages/NovoTreino'
import EditarTreino from './pages/EditarTreino'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((_evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p style={{ padding: '20px' }}>Carregando sistema...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/alunos"
          element={
            <RotaProtegida sessao={sessao}>
              <Alunos />
            </RotaProtegida>
          }
        />

        <Route
          path="/novoaluno"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoAluno />
            </RotaProtegida>
          }
        />

        <Route
          path="/editaraluno/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarAluno />
            </RotaProtegida>
          }
        />

        <Route
          path="/treinos"
          element={
            <RotaProtegida sessao={sessao}>
              <Treinos />
            </RotaProtegida>
          }
        />

        <Route
          path="/novotreino"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoTreino />
            </RotaProtegida>
          }
        />

        <Route
          path="/editartreino/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarTreino />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
