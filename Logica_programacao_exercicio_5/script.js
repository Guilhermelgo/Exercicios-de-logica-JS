
// 1- Lista de Compras

// const p1 = prompt("Digite um item de compra")
// const p2 = prompt("Digite um item de compra")
// const p3 = prompt("Digite um item de compra")
// const p4 = prompt("Digite um item de compra")
// const p5 = prompt("Digite um item de compra")

// const lista_compra = [p1,p2,p3,p4,p5];

// console.log(`Aqui esta sua lista de compra:\n${lista_compra}`)

// const removerproduto = prompt("Deseja remover um item? sim ou nao")
// console.log(removerproduto);

// if (removerproduto.toLowerCase() === "sim") {
//   const produtopararemover = prompt("Qual item voce quer remover?")
//   console.log(produtopararemover);
  
//   const produtoexiste = lista_compra.includes(produtopararemover)
//   console.log(produtoexiste);
  
    
//     if (produtoexiste === true) {
//       const lista_compraAtualizada = lista_compra.filter(function(produto){
  
//           return produto !==produtopararemover
//       })

//         // const lista_compraAtualizada = lista_compra.filter(produto => produto !==produtopararemover)
 
//       console.log('Sua lista ficou assim com o elemento retirado:\n'+ lista_compraAtualizada)
//     }else if (produtoexiste === false){
//         console.log("o produto nao existe")
        
//     }
//   }
//   else {
//     console.log('Sua lista de compras ficou assim:\n'+lista_compra)
//   }

  
// 10- Carrinho Simples

const lista_compra_frete = [];
let preco_total =0;

for (index = 0; index < 3; index++) {

    const nome_produto = prompt('digite o nome do produto');
    const preco_produto = parseFloat(prompt('digite o preco do produto'));

    const seuproduto= [

        {nome:(nome_produto) , preco:(preco_produto)}
        
    ]
    
    console.log(`produto${index +1}: ${nome_produto}, preco: ${preco_produto}` );
    lista_compra_frete.push(seuproduto);

    preco_total = preco_total + preco_produto;
    
}

console.log(preco_total);

 console.log(lista_compra_frete);


if (preco_total >= 100.00){

    console.log("voce ganhara frete gratis");
} else{
    console.log("voce tera um frete de R$ 10.00.");
}


// const remover_pr_compra = prompt("Deseja remover algum produto? sim ou nao")
// console.log(remover_pr_compra);

// if (remover_pr_compra.toLowerCase() === "sim") {
//   const pr_pararemover_compra = prompt("Qual item voce quer remover?")
//   console.log(pr_pararemover_compra);
  
//   const pr_existe_compra = lista_compra_nomes.includes(pr_pararemover_compra)
//   console.log(pr_existe_compra);
  
    
//     if (pr_existe_compra === true) {
//       const lista_Atualizada_compra = lista_compra_nomes.filter(function(seuproduto){
  
//           return seuproduto !==pr_pararemover_compra
//       })
//     const lista_Atualizada_compra2 = lista_compra_precos.filter(function(seuproduto, index){
  
//           return lista_compra_nomes[index] !==pr_pararemover_compra
                  
//       })

//       console.log(lista_Atualizada_compra,lista_Atualizada_compra2)
      
//     }else if (pr_existe_compra === false){
//         console.log("o produto nao existe")
        
//     }
//   }
//   else {
//     console.log('Sua lista de compras ficou assim:\n')

//   }


