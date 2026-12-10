import { NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  // Função simples para destacar o link da página ativa no NavLink
  function estiloDoLink({ isActive }) {
    return isActive
      ? 'font-bold underline text-white'
      : 'text-blue-100 hover:text-white'
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Barra de navegação fixa no topo e responsiva */}
      <header className="sticky top-0 bg-blue-600 text-white shadow">
        <nav className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="text-xl font-bold">Catálogo de Cursos</span>

          {/* O NavLink verifica automaticamente se a rota está ativa para aplicar destaque */}
          <div className="flex gap-6">
            <NavLink to="/" end className={estiloDoLink}>
              Início
            </NavLink>
            <NavLink to="/listagem" className={estiloDoLink}>
              Cursos
            </NavLink>
          </div>
        </nav>
      </header>

      {/* O Outlet renderiza aqui o componente da página atual sem recarregar o cabeçalho e o rodapé */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8">
        <Outlet />
      </main>

      {/* Rodapé simples */}
      <footer className="bg-gray-200 text-gray-600 text-center py-4 text-sm">
        <p>Projeto de estudo com React, Tailwind CSS e React Router DOM - 2026</p>
      </footer>
    </div>
  )
}
