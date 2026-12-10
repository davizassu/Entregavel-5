import { Link } from 'react-router-dom'
import { itens } from '../data/itens'

export default function Listagem() {
  return (
    <section>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Cursos Disponíveis
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {itens.map((item) => (
          <div
            key={item.id}
            className="bg-white p-5 rounded-lg shadow flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded">
                {item.categoria}
              </span>

              <h2 className="text-lg font-bold mt-3 mb-2">{item.titulo}</h2>
              <p className="text-gray-600 text-sm mb-4">{item.resumo}</p>
            </div>

            <Link
              to={`/item/${item.id}`}
              className="inline-block text-center bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700"
            >
              Ver detalhes
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}
