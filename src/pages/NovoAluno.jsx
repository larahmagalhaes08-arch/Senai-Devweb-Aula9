import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoAluno() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [plano, setPlano] = useState('')
  const [status, setStatus] = useState('Ativo')
  const navegar = useNavigate()

  async function cadastrarAluno(e) {
    e.preventDefault()

    if (!nome || !email || !plano) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('alunos')
      .insert({
        nome: nome,
        email: email,
        telefone: telefone,
        plano: plano,
        status: status || 'Ativo'
      })

    if (error) {
      alert('Erro ao cadastrar aluno: ' + error.message)
    } else {
      alert('Aluno cadastrado com sucesso!')
      navegar('/alunos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Aluno</h1>
        <form onSubmit={cadastrarAluno}>
          <CampoTexto
            label="Nome Completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Gabriel Santos"
          />
          <CampoTexto
            label="E-mail"
            tipo="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="gabriel@email.com"
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(24) 99999-9999"
            required={false}
          />
          <CampoTexto
            label="Plano"
            value={plano}
            onChange={(e) => setPlano(e.target.value)}
            placeholder="Ex: Mensal, Trimestral, Anual VIP"
          />
          <CampoTexto
            label="Situação"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            placeholder="Ex: Ativo, Trancado, Pendente"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/alunos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoAluno
