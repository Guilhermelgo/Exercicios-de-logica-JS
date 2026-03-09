// 7. Procurando um Número

// const numeros=[1 , 2, 3, 4, 5, 6, 7, 8, 9, 10]

// const procurarnumero = Number(prompt("qual numero deseja ver?"))
// console.log(procurarnumero);

//   const numeroachado = numeros.includes(procurarnumero)

//   if (numeroachado === false){
//     console.log(`a lista dos numeros:\n${numeros}`);
//     console.log(`o numero ${procurarnumero} nao existe`)
//   } else{
      
//     console.log(`a lista dos numeros:\n${numeros}`);
//   }
  

  // 5. Média da Turma

//   const n1 = Number(prompt("Digite a sua nota"))
//   const n2 = Number(prompt("Digite a sua nota"))
//   const n3 = Number(prompt("Digite a sua nota"))
//   const n4 = Number(prompt("Digite a sua nota"))
//   const n5 = Number(prompt("Digite a sua nota")) 

//   const notas =[n1,n2,n3,n4,n5]
//   console.log(`a suas notas:\n${notas}`);

//   const media_notas= ((n1+n2+n3+n4+n5)/5)

//   if ((media_notas >=5) && (media_notas <=7)){

//     console.log(`a sua media:\n${media_notas}`);
//     console.log("Vai ficar de recuperacao");

//   }else if (media_notas >= 8){

//     console.log(`a sua media:\n${media_notas}`);
//     console.log("Aprovado");

//   }else{
      
//     console.log(`a sua media:\n${media_notas}`);
//     console.log("Reprovado");

//   }


  // 3. Apenas os Pares

//   const listapares = [];

//   for (index = 0; index < 8; index++) {

//     const numeropares = Number(prompt('digite o numero'));

//     listapares.push(numeropares);

// }

// console.log(listapares);

// const sonumerospares = listapares.filter(elemento => elemento % 2 === 0);

// // const sonumerospares= listapares.filter(function(elemento) {
// //   return elemento % 2 === 0; 
// // });

// console.log(sonumerospares)


  // 10. Alunos Aprovados

//   const estudantes = [
//     { nome: "Joshua", nota: 1 },
//     { nome: "James", nota: 5 },
//     { nome: "Diana", nota: 5 },
//     { nome: "Bob", nota: 6 },
//     { nome: "Eve", nota: 7.5 },
//     { nome: "Alice", nota: 8 },
//     { nome: "Charlie", nota: 9 },
//     { nome: "Mason", nota: 10 },
// ];

// const aprovacao = estudantes.filter(aprovado => aprovado.nota > 7);

// console.log("Alunos Aprovados:");
// aprovacao.forEach(aprovado => {
//     // forEach() chama uma funcao para cada elemento do array.
//   console.log(`${aprovado.nome}: ${aprovado.nota}`);
// });


//  8. Nomes com a Letra 'A'

//   const lista_A = [];

//   for (index = 0; index < 5; index++) {


//     const nomes_A = prompt(`digite o nome ${index + 1}`);
    
//     lista_A.push(nomes_A);
    
// }

// console.log(lista_A);


// const inicio_a = lista_A.filter(nome => nome.charAt(0).toLowerCase() === 'a');

// console.log(inicio_a);


//  9. Vetor Invertido

//   const invercao = [];

//   for (index = 0; index < 6; index++) {


//     const inverter = prompt(`digite qualquer coisa ${index + 1}`);
    
//     invercao.push(inverter);
    
// }

// console.log(invercao.reverse());


  // 6. Contando Ímpares

//   const listaimpares = [];

//   for (index = 0; index < 10; index++) {

//     const numeroimpares = Number(prompt('digite o numero '+[index + 1]));

//     listaimpares.push(numeroimpares);

// }

// console.log(listaimpares);

// const sonumerosimpares = listaimpares.filter(elemento => elemento % 2 !== 0);

// console.log(sonumerosimpares)


  // 4. Encontrando o Maior Valor


//   const numeros = [];
  
//   for (let i = 0; i < 7; i++) {
    
//     //   const seusnumeros = Number(prompt('digite o numero '+[i + 1]));
//     //    numeros.push(seusnumeros);
    
//     numeros[i] = Number(prompt(`Digite um número ${i + 1}:`));
//   }
  
//   let maior = numeros[0];

//   for (let i = 1; i < numeros.length; i++) {

//     if (numeros[i] > maior) maior = numeros[i];
    
// }

// console.log("Maior valor:", maior);

// console.log("Lista de numeros:", numeros);


// 2. Soma dos Elementos

//   const soma = [];

//   for (i = 0; i < 6; i++) {

//      soma[i] = Number(prompt(`Digite um número ${i + 1}:`));
//   }

//   let total = 0;

//   for (let i = 0; i < soma.length; i++) {

//     total = total + soma[i];
    
// }
// console.log("lista de numeros:\n",soma);


// console.log("soma total:", total);


// 1. Preencher e Exibir

//   const inicio = [];

//   for (i = 0; i < 5; i++) {

//      inicio[i] = prompt(`Digite um número ou um texto ${i + 1}:`);
//      console.log("linha "+[i+1]+": "+inicio[i]);
//   }
  










