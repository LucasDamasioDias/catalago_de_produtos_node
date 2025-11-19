🛒 Sistema de Gerenciamento de Produtos (CLI)

Este é um sistema simples de gerenciamento de produtos feito em Node.js, utilizando entrada de dados pelo console e armazenamento opcional em arquivo JSON.

O sistema permite:

Adicionar produtos

Listar todos os produtos

Buscar por categoria

Remover por nome

Editar um produto existente

Ordenar produtos por preço

Importar lista de produtos (JSON)

Exportar lista de produtos (JSON)

Tudo isso usando apenas JavaScript puro, prompt-sync e o módulo nativo fs.

🚀 Como executar

1 - Instale as dependências:
npm install prompt-sync
2 - Execute o programa:
node main.js

📂 Estrutura dos Produtos

Cada produto é armazenado como um objeto:
{
  "nome": "Teclado",
  "preco": "99.99",
  "categoria": "Periféricos"
}
Todos os produtos ficam dentro de um array lista_produtos.

🧭 Menu de opções

Ao rodar o programa, o usuário pode escolher:
1 - Adicionar produto
2 - Listar produtos
3 - Buscar por categoria
4 - Remover por nome
5 - Editar produto
6 - Ordenar por preço
7 - Importar lista JSON
8 - Exportar lista JSON
9 - Sair
💾 Importar / Exportar JSON
📤 Exportar

Salva o array lista_produtos no arquivo produtos.json.

📥 Importar

Carrega o arquivo produtos.json e popula o array interno.

🛠 Tecnologias usadas

Node.js

prompt-sync (entrada de dados)

fs (file system nativo do Node)
