import './MenuLateral.css'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

function MenuLateral() {
  const navegar = useNavigate()

  async function sair() {
    const { error } = await supabase.auth.signOut()
    if (error) {
      alert('Erro ao sair do sistema!')
      return
    }
    navegar('/')
  }

  return (
    <aside className="menu-lateral">
      <h2>Menu Academia</h2>
      <ul>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); navegar('/dashboard') }}>
            Dashboard
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); navegar('/alunos') }}>
            Alunos & Planos
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); navegar('/treinos') }}>
            Fichas de Treino
          </a>
        </li>
      </ul>

      <button onClick={sair}>Sair</button>
    </aside>
  )
}

export default MenuLateral
