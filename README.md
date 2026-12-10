# Catálogo de Cursos — Aplicação Multi-página (SPA) com React Router

Aplicação Multi-página (SPA — *Single Page Application*) desenvolvida em **React** com **React Router DOM** e **Tailwind CSS**, permitindo navegar entre diferentes rotas de forma fluida sem recarregar o navegador e acessar páginas de detalhes dinâmicas através de parâmetros na URL.

---

## Funcionalidades e Rotas Implementadas

- **Layout Compartilhado (`Layout.jsx`):**
  - `NavBar` fixa no topo (`sticky top-0`) e responsiva, utilizando o componente `NavLink` para aplicar destaque visual automático na rota ativa atual.
  - Componente `<Outlet />` na área principal para renderizar o conteúdo das rotas filhas aninhadas sem precisar repetir o cabeçalho e o rodapé em cada página.
  - `Footer` simples exibido em todas as telas.
- **Rota `/` (`Home.jsx`):** Tela inicial de boas-vindas apresentando a aplicação com botão de acesso rápido ao catálogo.
- **Rota `/listagem` (`Listagem.jsx`):** Catálogo de cursos renderizado dinamicamente com `.map()`, onde cada card possui um link apontando para `/item/:id`.
- **Rota `/item/:id` (`Detalhes.jsx`):** Rota dinâmica que utiliza o hook `useParams()` para capturar o parâmetro `id` da URL, exibe o identificador capturado na tela, busca o curso correspondente na lista de dados e mostra suas informações completas (incluindo tratamento amigável caso o ID informado não exista).

---

## Tecnologias Utilizadas

- **React** — Biblioteca JavaScript para construção da interface em componentes.
- **Vite** — Ferramenta de build rápida e servidor de desenvolvimento.
- **React Router DOM** — Gerenciamento de rotas declarativas, rotas aninhadas e parâmetros dinâmicos (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Link`, `Outlet` e `useParams`).
- **Tailwind CSS** — Estilização responsiva por meio de classes utilitárias.

---

## Como Executar o Projeto Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/davizassu/app-multipagina-react-router.git
   cd app-multipagina-react-router
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. Abra o endereço exibido no terminal (geralmente `http://localhost:5173`) no navegador.

---

## Reflexão (Parte 4)

### *Qual a diferença entre o roteamento tradicional do HTML (vários arquivos `.html`) e o roteamento de uma SPA (Single Page Application) com React Router?*

No **roteamento tradicional do HTML** (arquitetura *Multi-Page Application*), o site é dividido em vários arquivos separados (`index.html`, `listagem.html`, `detalhes.html`, etc.). Sempre que o usuário clica em um link `<a href="...">`, o navegador faz uma **nova requisição completa ao servidor**, baixa um novo documento HTML junto com seus estilos e scripts, descarta a página anterior e **recarrega a tela inteira do zero**. Isso causa aquele efeito visual de "piscar" entre páginas, gera maior tráfego de rede (repetindo cabeçalho, rodapé e arquivos comuns) e faz com que todo o estado em memória do JavaScript seja perdido a cada navegação.

Já no **roteamento de uma SPA com React Router**, o navegador carrega apenas **um único arquivo `index.html` inicial**. A partir desse momento, quando o usuário clica em um `<Link>` ou `<NavLink>`, o JavaScript do React Router intercepta a navegação e atualiza o endereço usando a **History API** do próprio navegador, sem fazer uma nova requisição de página ao servidor. Em vez de recarregar o documento inteiro, o React troca **apenas os componentes necessários** na tela (por exemplo, o conteúdo dentro do `<Outlet />`, mantendo a `NavBar` e o `Footer` intactos). O resultado é uma transição instantânea, fluida como a de um aplicativo nativo, que economiza recursos e preserva o estado em memória da aplicação durante toda a navegação.
