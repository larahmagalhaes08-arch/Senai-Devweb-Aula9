import './Cabecalho.css'

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-conteudo">
        <img
          src="/imagens/logo.png"
          alt="Logo PowerFit"
          className="cabecalho-logo"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        <h1>PowerFit — Sistema de Gestão de Academia</h1>
      </div>
    </header>
  )
}

export default Cabecalho
