import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Treinos() {
  const [treinos, setTreinos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarTreinos() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('treinos')
      .select('*')
      .order('codigo')

    if (error) {
      alert('Erro ao consultar fichas de treino: ' + error.message)
    } else {
      setTreinos(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarTreinos()
  }, [])

  async function excluirTreino(id) {
    if (!confirm('Deseja realmente excluir esta ficha de treino?')) return

    const { error } = await supabase
      .from('treinos')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir treino: ' + error.message)
    } else {
      buscarTreinos()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Fichas de Treino</h1>
        <Botao onClick={() => navegar('/novotreino')}>Nova Ficha</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Código</th>
            <th>Aluno</th>
            <th>Objetivo</th>
            <th>Instrutor</th>
            <th>Frequência</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="6">Carregando fichas de treino...</td>
            </tr>
          ) : treinos.length === 0 ? (
            <tr>
              <td colSpan="6">Nenhuma ficha de treino cadastrada.</td>
            </tr>
          ) : (
            treinos.map((treino) => (
              <tr key={treino.id}>
                <td>{treino.codigo}</td>
                <td>{treino.aluno}</td>
                <td>{treino.objetivo}</td>
                <td>{treino.instrutor}</td>
                <td>{treino.frequencia || '3x na semana'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editartreino/${treino.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirTreino(treino.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </PaginaLayout>
  )
}

export default Treinos
