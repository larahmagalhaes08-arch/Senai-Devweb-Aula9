import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
  const [totalAlunos, setTotalAlunos] = useState(0)
  const [totalTreinos, setTotalTreinos] = useState(0)

  useEffect(() => {
    async function carregarIndicadores() {
      const { count: qtdAlunos } = await supabase
        .from('alunos')
        .select('*', { count: 'exact', head: true })

      const { count: qtdTreinos } = await supabase
        .from('treinos')
        .select('*', { count: 'exact', head: true })

      setTotalAlunos(qtdAlunos || 0)
      setTotalTreinos(qtdTreinos || 0)
    }

    carregarIndicadores()
  }, [])

  return (
    <PaginaLayout>
      <h2>Painel Geral da Academia</h2>
      <p>Bem-vindo ao sistema de controle de alunos matriculados, planos e fichas de treino.</p>

      <div className="indicadores">
        <CartaoIndicador titulo="Alunos Matriculados" valor={totalAlunos} />
        <CartaoIndicador titulo="Fichas de Treino" valor={totalTreinos} />
        <CartaoIndicador titulo="Check-ins Hoje" valor="42" />
      </div>

      <div className="banner-dashboard">
        <img
          src="/imagens/banner-sistema.png"
          alt="Destaque PowerFit Academia"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        <div className="banner-dashboard-texto">
          <h3>Acompanhamento de Performance & Matrículas</h3>
          <p>Gerencie planos ativos, avaliações e treinos personalizados em um só lugar.</p>
        </div>
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
