import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="bg-white p-8 rounded-lg shadow text-center">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        Bem-vindo ao Catálogo de Cursos!
      </h1>

      <p className="text-gray-600 mb-6 max-w-xl mx-auto">
        Esta é uma aplicação multi-página (SPA) desenvolvida em React para praticar
        a navegação entre rotas, layout compartilhado e rotas dinâmicas usando o
        React Router DOM.
      </p>

      <Link
        to="/listagem"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded font-medium hover:bg-blue-700"
      >
        Ver lista de cursos
      </Link>
    </section>
  )
}
