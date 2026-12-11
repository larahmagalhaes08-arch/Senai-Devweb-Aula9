import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoTreino() {
  const [codigo, setCodigo] = useState('')
  const [aluno, setAluno] = useState('')
  const [objetivo, setObjetivo] = useState('')
  const [instrutor, setInstrutor] = useState('')
  const [frequencia, setFrequencia] = useState('3x na semana')
  const navegar = useNavigate()

  async function cadastrarTreino(e) {
    e.preventDefault()

    if (!codigo || !aluno || !objetivo || !instrutor) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('treinos')
      .insert({
        codigo: codigo,
        aluno: aluno,
        objetivo: objetivo,
        instrutor: instrutor,
        frequencia: frequencia || '3x na semana'
      })

    if (error) {
      alert('Erro ao cadastrar ficha de treino: ' + error.message)
    } else {
      alert('Ficha de treino cadastrada com sucesso!')
      navegar('/treinos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Nova Ficha de Treino</h1>
        <form onSubmit={cadastrarTreino}>
          <CampoTexto
            label="Código da Ficha"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Ex: TRN-001"
          />
          <CampoTexto
            label="Nome do Aluno"
            value={aluno}
            onChange={(e) => setAluno(e.target.value)}
            placeholder="Ex: Gabriel Santos"
          />
          <CampoTexto
            label="Objetivo"
            value={objetivo}
            onChange={(e) => setObjetivo(e.target.value)}
            placeholder="Ex: Hipertrofia, Emagrecimento, Condicionamento"
          />
          <CampoTexto
            label="Instrutor Responsável"
            value={instrutor}
            onChange={(e) => setInstrutor(e.target.value)}
            placeholder="Ex: Prof. Carlos Almeida"
          />
          <CampoTexto
            label="Frequência Semanal"
            value={frequencia}
            onChange={(e) => setFrequencia(e.target.value)}
            placeholder="Ex: 3x na semana, 5x na semana (ABCDE)"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/treinos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoTreino
