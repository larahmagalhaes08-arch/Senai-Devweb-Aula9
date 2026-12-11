import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarAluno() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [plano, setPlano] = useState('')
  const [status, setStatus] = useState('')

  useEffect(() => {
    async function buscarAluno() {
      const { data, error } = await supabase
        .from('alunos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setNome(data.nome)
        setEmail(data.email)
        setTelefone(data.telefone || '')
        setPlano(data.plano)
        setStatus(data.status || 'Ativo')
      }
    }

    buscarAluno()
  }, [id])

  async function atualizarAluno(e) {
    e.preventDefault()

    if (!nome || !email || !plano) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('alunos')
      .update({
        nome: nome,
        email: email,
        telefone: telefone,
        plano: plano,
        status: status
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar aluno: ' + error.message)
    } else {
      alert('Aluno atualizado com sucesso!')
      navegar('/alunos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Aluno</h1>
        <form onSubmit={atualizarAluno}>
          <CampoTexto
            label="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required={false}
          />
          <CampoTexto
            label="Plano"
            value={plano}
            onChange={(e) => setPlano(e.target.value)}
          />
          <CampoTexto
            label="Situação"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/alunos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarAluno
