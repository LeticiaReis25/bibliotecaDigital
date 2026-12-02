# bibliotecaDigital
Biblioteca Digital

Sobre o projeto

A Biblioteca Digital é uma aplicação desenvolvida com React que simula o funcionamento de uma biblioteca. O sistema permite visualizar livros, filtrar por gênero, realizar empréstimos, devolver livros, consultar disponibilidade e fazer reservas por e-mail.

O projeto foi desenvolvido como atividade prática, utilizando conceitos de componentes, hooks, gerenciamento de estado, eventos e responsividade.

Tecnologias utilizadas

* React 18
* Vite
* JavaScript
* Tailwind CSS v4
* shadcn/ui

Como executar o projeto

1. Clone o repositório:

git clone URL_DO_REPOSITORIO

2. Entre na pasta do projeto:

cd biblioteca

3. Instale as dependências:

npm install

4. Inicie o servidor:

npm run dev

5. Para verificar a versão de produção:

npm run build

Funcionalidades

* Catálogo de livros com diferentes gêneros.
* Filtro de livros por gênero.
* Empréstimo e devolução de livros.
* Contador de empréstimos ativos.
* Consulta simulada de disponibilidade.
* Formulário de reserva por e-mail com validação.
* Alternância entre tema claro e escuro.
* Painel de atividades recentes.
* Layout responsivo para celular, tablet e computador.

Decisões técnicas

Organização dos componentes: a aplicação foi dividida em componentes independentes, facilitando a organização e a manutenção do código.

Separação dos dados: o catálogo de livros e os gêneros ficam em src/data/books.js, separados da interface.

Gerenciamento de estado: foi utilizado o hook useState para controlar filtros, empréstimos, formulários e tema.

Event Bus (Observer): foi criado um módulo próprio para permitir a comunicação entre as ações da aplicação e o painel de atividades, sem depender de props.

Responsividade: foi utilizado Tailwind CSS v4 para adaptar a interface a diferentes tamanhos de tela.

Event Loop — RF7

A ordem de execução dos comandos é:

1. console.log('sincrono')
2. console.log('microtask')
3. console.log('macrotask')

Isso acontece porque o JavaScript executa primeiro o código síncrono presente na call stack (pilha de chamadas).

Depois que a call stack fica livre, são executadas as microtasks, como as funções dentro de Promise.then().

Por último, são executadas as macrotasks, como as funções agendadas com setTimeout().

Portanto, a ordem é: síncrono, microtask e macrotask.

Padrão Observer

O padrão Observer permite que diferentes partes da aplicação se comuniquem por meio de eventos.

Neste projeto, o eventBus.js utiliza duas funções principais:

* emit: publica um evento quando uma ação acontece.
* subscribe: permite que um componente receba os eventos.

O ActivityPanel utiliza useEffect para se inscrever nos eventos e retorna uma função de limpeza (unsubscribe) para remover a inscrição quando o componente é desmontado.

Diagrama de funcionamento

Ação do usuário
      |
      v
Componente
      |
      v
   emit()
      |
      v
   Event Bus
      |
      v
 subscribe()
      |
      v
 ActivityPanel
      |
      v
Atualização das atividades

O painel apresenta as cinco atividades mais recentes e começa vazio.

Capturas de tela

Versão desktop

![Biblioteca Desktop](public/imagens/desktop.png)


Versão mobile

![Biblioteca Mobile](public/imagens/mobile.png)


Tema escuro

![Biblioteca Dark Mode](public/imagens/dark-mode.png) 

Commits

Adicionar abaixo a lista dos commits realizados durante o desenvolvimento do projeto, conforme o histórico do Git.


- feat: integrar componentes da biblioteca
- feat: configurar projeto e criar catálogo de livros
- feat: atualizar cards de livros
- feat: aprimorar formulario de reservas
- docs: adicionar imagens e atualizar o README
- docs: finalizar documentaçao do projeto
- Initial commit

Projeto desenvolvido para fins acadêmicos.