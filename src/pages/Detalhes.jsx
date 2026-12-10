import { Link, useParams } from 'react-router-dom'
import { itens } from '../data/itens'

export default function Detalhes() {
  // O hook useParams captura o parâmetro dinâmico ":id" que veio na URL
  const { id } = useParams()

  // Procura na lista o item que possui o mesmo ID recebido pela URL
  const itemEncontrado = itens.find((item) => item.id === Number(id))

  // Tratamento simples caso o ID digitado na URL não exista na lista
  if (!itemEncontrado) {
    return (
      <section className="bg-white p-6 rounded-lg shadow text-center">
        <p className="text-sm text-gray-500 mb-2">ID do item na URL: {id}</p>
        <h1 className="text-xl font-bold text-red-600 mb-4">
          Item não encontrado!
        </h1>
        <p className="text-gray-600 mb-6">
          Não encontramos nenhum curso cadastrado com esse identificador.
        </p>
        <Link
          to="/listagem"
          className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Voltar para a listagem
        </Link>
      </section>
    )
  }

  return (
    <section className="bg-white p-6 rounded-lg shadow">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded">
          {itemEncontrado.categoria}
        </span>
        <span className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded">
          ID do item na URL: <strong>{id}</strong>
        </span>
      </div>

      <h1 className="text-2xl font-bold text-gray-800 mb-3">
        {itemEncontrado.titulo}
      </h1>

      <p className="text-gray-600 font-medium mb-4">{itemEncontrado.resumo}</p>

      <div className="border-t pt-4 mb-6">
        <h2 className="text-base font-bold text-gray-700 mb-2">
          Descrição completa
        </h2>
        <p className="text-gray-700 leading-relaxed">
          {itemEncontrado.descricaoCompleta}
        </p>
      </div>

      <Link
        to="/listagem"
        className="inline-block bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
      >
        ← Voltar para a listagem
      </Link>
    </section>
  )
}
