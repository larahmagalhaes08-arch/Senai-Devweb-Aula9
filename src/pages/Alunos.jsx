import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Alunos() {
  const [alunos, setAlunos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarAlunos() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('alunos')
      .select('*')
      .order('nome')

    if (error) {
      alert('Erro ao consultar alunos: ' + error.message)
    } else {
      setAlunos(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarAlunos()
  }, [])

  async function excluirAluno(id) {
    if (!confirm('Deseja realmente excluir este aluno?')) return

    const { error } = await supabase
      .from('alunos')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir aluno: ' + error.message)
    } else {
      buscarAlunos()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Alunos & Planos</h1>
        <Botao onClick={() => navegar('/novoaluno')}>Novo Aluno</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Telefone</th>
            <th>Plano</th>
            <th>Situação</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="6">Carregando alunos...</td>
            </tr>
          ) : alunos.length === 0 ? (
            <tr>
              <td colSpan="6">Nenhum aluno cadastrado.</td>
            </tr>
          ) : (
            alunos.map((aluno) => (
              <tr key={aluno.id}>
                <td>{aluno.nome}</td>
                <td>{aluno.email}</td>
                <td>{aluno.telefone || '-'}</td>
                <td>{aluno.plano}</td>
                <td>{aluno.status || 'Ativo'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editaraluno/${aluno.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirAluno(aluno.id)}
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

export default Alunos
