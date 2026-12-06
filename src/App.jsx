import { useEffect, useState } from 'react';

const API_URL = 'https://parseapi.back4app.com/classes/Tarefa';

function cabecalhos() {
  return {
    'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
    'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
    'Content-Type': 'application/json'
  };
}

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  async function carregarTarefas() {
    setErro('');
    setCarregando(true);

    try {
      const resposta = await fetch(`${API_URL}?order=-createdAt`, {
        method: 'GET',
        headers: cabecalhos()
      });

      if (!resposta.ok) {
        throw new Error('Não foi possível carregar as tarefas. Confira a configuração do Back4App.');
      }

      const dados = await resposta.json();
      setTarefas(dados.results || []);
    } catch (e) {
      setErro(e.message || 'Ocorreu um erro ao carregar as tarefas.');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarTarefas();
  }, []);

  async function adicionarTarefa(evento) {
    evento.preventDefault();

    const tituloLimpo = titulo.trim();
    if (!tituloLimpo) {
      setErro('Digite uma tarefa antes de adicionar.');
      return;
    }

    setErro('');
    setSalvando(true);

    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: cabecalhos(),
        body: JSON.stringify({ titulo: tituloLimpo })
      });

      if (!resposta.ok) {
        throw new Error('Não foi possível salvar. Confira se a classe Tarefa possui o campo titulo.');
      }

      setTitulo('');
      await carregarTarefas();
    } catch (e) {
      setErro(e.message || 'Ocorreu um erro ao adicionar a tarefa.');
    } finally {
      setSalvando(false);
    }
  }

  async function excluirTarefa(id) {
    const confirmar = window.confirm('Deseja realmente excluir esta tarefa?');
    if (!confirmar) return;

    setErro('');

    try {
      const resposta = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: cabecalhos()
      });

      if (!resposta.ok) {
        throw new Error('Não foi possível excluir a tarefa.');
      }

      setTarefas((listaAtual) => listaAtual.filter((tarefa) => tarefa.objectId !== id));
    } catch (e) {
      setErro(e.message || 'Ocorreu um erro ao excluir a tarefa.');
    }
  }

  return (
    <main className="pagina">
      <section className="cartao">
        <div className="icone">✓</div>
        <p className="subtitulo">ORGANIZE SEU DIA</p>
        <h1>Minha lista de tarefas</h1>
        <p className="descricao">Anote o que precisa fazer e acompanhe suas atividades.</p>

        <form className="formulario" onSubmit={adicionarTarefa}>
          <input
            type="text"
            value={titulo}
            onChange={(evento) => setTitulo(evento.target.value)}
            placeholder="Digite uma nova tarefa..."
            aria-label="Nova tarefa"
            maxLength={150}
          />
          <button type="submit" disabled={salvando}>
            {salvando ? 'Adicionando...' : 'Adicionar'}
          </button>
        </form>

        {erro && <p className="erro" role="alert">{erro}</p>}

        <div className="cabecalho-lista">
          <h2>Suas tarefas</h2>
          <span>{tarefas.length} {tarefas.length === 1 ? 'tarefa' : 'tarefas'}</span>
        </div>

        {carregando ? (
          <p className="mensagem">Carregando tarefas...</p>
        ) : tarefas.length === 0 ? (
          <p className="mensagem">Nenhuma tarefa cadastrada. Adicione a primeira!</p>
        ) : (
          <ul className="lista">
            {tarefas.map((tarefa) => (
              <li className="item-tarefa" key={tarefa.objectId}>
                <span>{tarefa.titulo}</span>
                <button
                  className="botao-excluir"
                  type="button"
                  onClick={() => excluirTarefa(tarefa.objectId)}
                  aria-label={`Excluir ${tarefa.titulo}`}
                >
                  Excluir
                </button>
              </li>
            ))}
          </ul>
        )}

        <p className="rodape">Suas tarefas ficam salvas no Back4App.</p>
      </section>
    </main>
  );
}
