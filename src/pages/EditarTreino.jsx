import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarTreino() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [codigo, setCodigo] = useState('')
  const [aluno, setAluno] = useState('')
  const [objetivo, setObjetivo] = useState('')
  const [instrutor, setInstrutor] = useState('')
  const [frequencia, setFrequencia] = useState('')

  useEffect(() => {
    async function buscarTreino() {
      const { data, error } = await supabase
        .from('treinos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setCodigo(data.codigo)
        setAluno(data.aluno)
        setObjetivo(data.objetivo)
        setInstrutor(data.instrutor)
        setFrequencia(data.frequencia || '3x na semana')
      }
    }

    buscarTreino()
  }, [id])

  async function atualizarTreino(e) {
    e.preventDefault()

    if (!codigo || !aluno || !objetivo || !instrutor) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('treinos')
      .update({
        codigo: codigo,
        aluno: aluno,
        objetivo: objetivo,
        instrutor: instrutor,
        frequencia: frequencia
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar ficha de treino: ' + error.message)
    } else {
      alert('Ficha de treino atualizada com sucesso!')
      navegar('/treinos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Ficha de Treino</h1>
        <form onSubmit={atualizarTreino}>
          <CampoTexto
            label="Código da Ficha"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
          />
          <CampoTexto
            label="Nome do Aluno"
            value={aluno}
            onChange={(e) => setAluno(e.target.value)}
          />
          <CampoTexto
            label="Objetivo"
            value={objetivo}
            onChange={(e) => setObjetivo(e.target.value)}
          />
          <CampoTexto
            label="Instrutor Responsável"
            value={instrutor}
            onChange={(e) => setInstrutor(e.target.value)}
          />
          <CampoTexto
            label="Frequência Semanal"
            value={frequencia}
            onChange={(e) => setFrequencia(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/treinos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarTreino
