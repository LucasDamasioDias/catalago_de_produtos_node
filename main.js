let lista_produtos = [];
const prompt = require('prompt-sync')();
const fs = require('fs');
rodando = true;

function adicionar_produtos() {
    let nome = prompt('Digite o nome do produto: ');
    let preco = prompt('Digite o preço do produto: ');
    let categoria = prompt('Digite a categoria do produto: ');  
    let produto = { nome, preco, categoria };
    lista_produtos.push(produto)
    console.log(nome + " adicionado com sucesso!");
};

function listar_produtos(){
    lista_produtos.forEach(function(produto, i){
        console.log((i +1) + ". " + produto.nome + " - R$" + produto.preco + " - " + produto.categoria);
    })
};

function busca_categoria(categoria){
    lista_produtos.forEach(function(produto, i){
        if(categoria == produto.categoria){
            console.log((i +1) + ". " + produto.nome + " - R$" + produto.preco + " - " + produto.categoria);
        }
    })
};

function remover_pelo_nome(nome){
    var indice = lista_produtos.findIndex(p => p.nome === nome);
        
    if (indice === -1) {
        console.log("Produto não encontrado.");
        return;
    }

    lista_produtos.splice(indice, 1);
    console.log("Produto removido com sucesso!");
}

function editar_produto(nome){
    let produto = lista_produtos.find(p => p.nome === nome);

    if (!produto) {
        console.log("Produto não encontrado!");
        return;
    }

    produto.nome = prompt('Digite o novo nome do produto: ');
    produto.preco = prompt('Digite o novo preço do produto: ');
    produto.categoria = prompt('Digite a nova categoria do produto: ');
    console.log("Produto atualizado com sucesso!");
}


function ordenar_por_preco(){
    lista_produtos.sort((a, b) => Number(a.preco) - Number(b.preco));
    listar_produtos();
}

function importar_lista() {
    try {
        const data = fs.readFileSync('produtos.json', 'utf8');
        const listaImportada = JSON.parse(data);

        lista_produtos.length = 0;
        listaImportada.forEach(p => lista_produtos.push(p));

        console.log("Lista importada com sucesso!");
    } catch (error) {
        console.log("Erro ao importar:", error.message);
    }
};

function exportar_lista() {
    try {
        fs.writeFileSync('produtos.json', JSON.stringify(lista_produtos, null, 2));
        console.log("Lista exportada com sucesso!");
    } catch (error) {
        console.log("Erro ao exportar:", error.message);
    }
}


function menu(){
    console.log("Escolha uma das opções a seguir: ");
    console.log("1 - Para adicionar um produto.");
    console.log("2 - Para listar os produtos.");
    console.log("3 - Para buscar por categora.");
    console.log("4 - Para remover por nome.");
    console.log("5 - Para atualizar um produto por nome.");
    console.log("6 - Para ordenar produtos por preço.");
    console.log("7 - Para importar uma lista JSON.");
    console.log("8 - Para exportar uma lista JSON.");
    console.log("9 - Para sair");
    let opcao = Number(prompt());
    return opcao;
}

while(rodando){
    try{              
        switch(menu()){
            case 1:
                adicionar_produtos();
                break;
            case 2:  
                listar_produtos();
                break;
            case 3:
                let categoria = prompt('Digite a categoria do produto que procura: ');       
                busca_categoria(categoria);
                break;
            case 4:
                let nome = prompt('Digite o nome do produto a ser removido: ');
                remover_pelo_nome(nome);
                break;
            case 5:
                 let alterar = prompt('Digite o nome do produto a ser alterado: ');
                 editar_produto(alterar);
                 break;
            case 6:
                ordenar_por_preco();
                break;  
            case 7:
                importar_lista();
                break;
            case 8:
                exportar_lista();
                break;           
            case 9:
                rodando = false; 
                console.log("Encerrando...");
                break;       
            default:
                console.log("Opção inválida!");     
        }
    }
    catch(e){
        console.log("Digite uma opção válida!")
    };
};


