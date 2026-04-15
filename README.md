# to-do-app
📝 TaskMaster Pro - Gestão Inteligente de Tarefas
O TaskMaster Pro é uma aplicação web leve e funcional para gerenciamento de tarefas e organização pessoal. O projeto foi desenvolvido com foco em semântica HTML, organização de estilos via CSS moderno e manipulação dinâmica de dados com JavaScript Vanilla.

🚀 Funcionalidades
Gestão de Tarefas: Criação de tarefas com definição de prazos e níveis de prioridade (Alta, Média, Baixa).

Agenda & Notas: Espaço dedicado para anotações detalhadas vinculadas a datas específicas.

Persistência de Dados: Todos os dados são salvos no localStorage do navegador, garantindo que as informações não sejam perdidas ao fechar ou atualizar a página.

Filtros Dinâmicos: Visualização segmentada por tarefas "Todas", "Pendentes" ou "Concluídas".

Ordenação Inteligente: As tarefas são organizadas automaticamente por ordem cronológica de prazo.

Interface Responsiva: Design adaptável para diferentes tamanhos de tela com suporte nativo ao Dark Mode.

🛠️ Tecnologias Utilizadas
O sistema foi construído utilizando o "Trio de Ferro" do desenvolvimento Front-end:

HTML5: Estrutura semântica focada em acessibilidade (uso de main, section, aria-labels).

CSS3: Estilização utilizando Variáveis CSS para temas e Flexbox/Grid para layout. Aplicação da metodologia BEM (Block Element Modifier) para organização das classes.

JavaScript (ES6+): Lógica de manipulação de DOM, gerenciamento de estados, filtros de array e persistência em cache local.

🧠 Como o sistema funciona? (Arquitetura)
1. Persistência com LocalStorage
Em vez de um banco de dados externo, o sistema utiliza a API do navegador para armazenar objetos JSON.

Salvamento: Ao adicionar uma tarefa, o JavaScript transforma o objeto em uma string JSON e o armazena.

Recuperação: Ao carregar a página, o sistema lê essas strings, transforma-as de volta em objetos e renderiza na tela.

2. O "Checkbox Hack" & Estados
A marcação de tarefas como concluídas utiliza uma lógica de alternância de estado (toggle). Quando o usuário clica em uma tarefa, o JavaScript inverte o booleano completed no banco de dados local e re-renderiza a interface aplicando classes CSS condicionais.

3. Lógica de Filtros e Ordenação
O sistema não apenas exibe os dados; ele os processa antes da renderização:

Sort: O método .sort() organiza as datas para que o que vence primeiro apareça no topo.

Filter: O método .filter() permite alternar a visualização sem deletar os dados do usuário.

📂 Estrutura de Arquivos
Plaintext
├── index.html   # Estrutura e semântica da aplicação
├── style.css    # Design, variáveis de cor e responsividade
├── script.js    # Lógica de negócio, filtros e persistência
└── README.md    # Documentação do projeto
🎨 Design e UI
A interface foi projetada para ser limpa e direta:

Cores de Status: Vermelho (Alta), Amarelo (Média) e Verde (Baixa).

Feedback de Conclusão: Itens concluídos recebem opacity: 0.7 e text-decoration: line-through para reduzir a carga cognitiva sobre tarefas já finalizadas.

⚙️ Como executar o projeto
Faça o clone deste repositório:

Bash
git clone https://github.com/seu-usuario/taskmaster-pro.git
Navegue até a pasta do projeto.

Abra o arquivo index.html em qualquer navegador moderno.
