//-------------------------------
// 1. Mensagem de Boas-Vindas----
//-------------------------------

// function oimundo() {
//   return "Hello World";
// }

// console.log(oimundo())

//-------------------------------
// 13. Calculadora Simples-------
//-------------------------------

// const numero1 = Number(prompt(`Digite o primeiro número`));
// const numero2 = Number(prompt(`Digite o segundo número`));
// const operacao = Number(prompt(`
//     1 - Somar números
//     2 - Subtrair
//     3 - multiplicar
//     4 - dividir
//   `));

// function calculadora1(numero1,numero2) {

//     switch (operacao){

//     case 1:
//         console.log(`${numero1} + ${numero2} = ${numero1 + numero2}`);   
         
//     break;

//     case 2:
//         console.log(`${numero1} - ${numero2} = ${numero1 - numero2}`);    
//     break;

//     case 3:
//         console.log(`${numero1} X ${numero2} = ${numero1 * numero2}`);    
//     break;

//     case 4:
//         console.log(`${numero1} / ${numero2} = ${numero1 / numero2}`);   
//     break;
//     }
    
// return (`seu primero numero ${numero1},\nseu segundo numero ${numero2}`)

// }

// console.log(calculadora1(numero1,numero2))

//-------------------------------
// 15. Refatorando o Desafio-----
//-------------------------------

// const operacoes = Number(prompt(`
//     1 - Somar números
//     2 - Subtrair
//     3 - multiplicar
//     4 - dividir
//   `));

//       switch (operacoes){

//     case 1:
//       const a = Number(prompt('Digite o primeiro número: '));
//       const b = Number(prompt('Digite o segundo número: '));

//       const somatotal = soma2(a,b)  
//       console.log(somatotal);
         
//     break;

//     case 2:
//       const sub_a = Number(prompt('Digite o primeiro número: '));
//       const sub_b = Number(prompt('Digite o segundo número: '));

//       const diferencatotal = subtracao2(sub_a,sub_b)  
//       console.log(diferencatotal);   
//     break;

//     case 3:
//       const prod_a = Number(prompt('Digite o primeiro número: '));
//       const prod_b = Number(prompt('Digite o segundo número: '));

//       const produtototal = multiplicacao2(prod_a,prod_b)  
//       console.log(produtototal);   
//     break;

//     case 4:
//       const divi_a = Number(prompt('Digite o primeiro número: '));
//       const divi_b = Number(prompt('Digite o segundo número: '));

//       const divisaototal = divisao2(divi_a,divi_b)  
//       console.log(divisaototal);  
//     break;
//     }

//     function soma2(a,b) {
//   return (`numero ${a} + numero ${b} = ${a+b}`);
// }

//     function subtracao2(a,b) {
//   return (`numero ${a} - numero ${b} = ${a-b}`);
// }

// function multiplicacao2(a,b) {
//     return (`numero ${a} X numero ${b} = ${a*b}`);
// }

// function divisao2(a,b) {
// return (`numero ${a} / numero ${b} = ${a/b}`);
// }

//-----------------------------------------
// 8. Contagem Regressiva com Função-------
//-----------------------------------------

// const numerocontagem = Number(prompt(`digite um numero`));


// function contagemregressiva(numerocontagem){

//     console.log("contagem regressiva");
//     // const regresso = []; 

// for (index = numerocontagem; index > 0; index--) {

//      console.log(`numero: ${index}`);
//     // regresso.push(`numero: ${index}`);
       
// }
// // return regresso
// }

// console.log(contagemregressiva(numerocontagem))

//-----------------------------------------
// 7. Tabuada com Função-------------------
//-----------------------------------------

// const numerotabuada = Number(prompt(`digite um numero`));


// function tabuada(numerotabuada){

//     console.log("tabuada do numero "+numerotabuada);
//     // const caixatabuada = []; 

// for (index = 1; index < 11; index++) {

//      console.log(`${numerotabuada} X ${index} = ${numerotabuada * index}.`);
//     // caixatabuada.push(`${numerotabuada} X ${index} = ${numerotabuada * index}.`);
       
// }
// // return caixatabuada
// }

// console.log(tabuada(numerotabuada))

//-----------------------------------------
// 5. Verificador de Par ou Ímpar----------
//-----------------------------------------

//   const lista_impar_par = [];


//   for (index = 0; index < 10; index++) {

//     const numeros = Number(prompt('digite o numero '+[index + 1]));

//     lista_impar_par.push(numeros);

// }

// console.log('sua lista numerica completa\n'+lista_impar_par);
// console.log('sua lista de numeros impar\n'+numerosimpar());
// console.log('sua lista de numeros pares\n'+numerospar());

// function numerosimpar(){
// const sonumerosimpares = lista_impar_par.filter(elemento => elemento % 2 !== 0);

// return sonumerosimpares;
// }


// function numerospar(){
// const sonumerospares = lista_impar_par.filter(elemento2 => elemento2 % 2 === 0);

// return sonumerospares;
// }

//-----------------------------------------
// 9. Somar Elementos de um Vetor----------
//-----------------------------------------

//   const soma = [];

//   for (i = 0; i < 10; i++) {

//      soma[i] = Number(prompt(`Digite um número ${i + 1}:`));
//   }

// function totalidade(){
  
// let total = 0;

//   for (let i = 0; i < soma.length; i++) {

//     total = total + soma[i];
    
// }
// return total

// }

// console.log("lista de numeros:\n",soma);


// console.log("soma total:", totalidade());

//-------------------------------------------------
// 10. Encontrar o Menor Valor em um Vetor---------
//-------------------------------------------------

//   const numeros = [];
  
//   for (let i = 0; i < 10; i++) {
    
//     numeros[i] = Number(prompt(`Digite um número ${i + 1}:`));
//   }
  

//   function maiornumero(){
//   let maior = numeros[0];

//   for (let i = 1; i < numeros.length; i++) {

//     if (numeros[i] > maior) {
//         maior = numeros[i];
//     }
// }
// return maior
// }

// console.log("Maior valor:\n"+maiornumero());

// console.log("Lista de numeros:\n"+numeros);

//-------------------------------------------------
// 6. Maior de Dois Números------------------------
//-------------------------------------------------

// const nu1 = Number(prompt(`Digite o primeiro número`));
// const nu2 = Number(prompt(`Digite o segundo número `));

//   function qualmaiornumero(nu1,nu2){

//     if (nu1 > nu2){

//         return (`O primeiro número ${nu1} e maior que o segundo numero ${nu2}`);
//     } else if (nu1 === nu2){
//         return (`O primeiro número ${nu1} e o segundo numero ${nu2} sao iguais`);
//     }else{
//         return (`O segundo número ${nu2} e maior que o primeiro numero ${nu1}`);
//     }

// }

//  console.log(qualmaiornumero(nu1,nu2));

//-------------------------------------------------
 // 12. Situação do Aluno--------------------------
 //------------------------------------------------

//    const notas = [];

//   for (i = 0; i < 5; i++) {

//      notas[i] = Number(prompt(`digite sua nota ${i + 1}:`));
//   }

// function mediadoaluno(){
  
// let total = 0;

//   for (let i = 0; i < notas.length; i++) {

//     total = total + notas[i];
    
// }

// const media = total/5;

//     if (media >=8){

//         return (`Sua media: ${media}:\nAprovado`);
//     } else if ((media >= 5) && (media <= 7)){
//         return (`Sua media: ${media}:\nRecuperacao`);
//     }else{
//         return (`Sua media: ${media}:\nReprovado`);
//     }

// }


// console.log("lista de numeros:\n",notas);

// console.log(mediadoaluno());

//-------------------------------------------------
// 11. Contar Pares em um Vetor--------------------
//-------------------------------------------------

//    const lista_par = [];


//   for (index = 0; index < 10; index++) {

//     const numerospar = Number(prompt('digite o numero '+[index + 1]));

//     lista_par.push(numerospar);

// }

// console.log('sua lista numerica completa\n'+lista_par);
// console.log('sua lista de numeros pares\n'+numerospar());


// function numerospar(){
// const sonumerosparesaqui = lista_par.filter(elemento2 => elemento2 % 2 === 0);

// return sonumerosparesaqui;
// }

//-------------------------------------------------
// 14. Limpador de Tela----------------------------
//-------------------------------------------------

//     const linhas = []; 

//     function linhasbrancas(){

// for (index = 0; index < 50; index++) {

//     linhas.push(`----------------------`);
       
// }
// return linhas
// }

// console.log(linhasbrancas());

//-------------------------------------------------
// 2. Saudação Personalizada-----------------------
//-------------------------------------------------

// function oiparavoce() {

//   const nome = prompt(`escreve seu nome:`)
//   return `Ola, Tudo de bom para voce: ${nome} ` ;
// }

// console.log(oiparavoce())

//-------------------------------------------------
// 4. Média de Três Números------------------------
//-------------------------------------------------

// const primeironumero = Number(prompt(`escreve o primeiro numero:`));
// const segundonumero = Number(prompt(`escreve o segundo numero:`));
// const terceironumero = Number(prompt(`escreve o terceiro numero:`));

// function mediadostres(primeironumero,segundonumero,terceironumero){

//     const media = ((primeironumero + segundonumero + terceironumero)/3);

//     return media
// }
// console.log(`1°: ${primeironumero},\n2°: ${segundonumero},\n3°: ${terceironumero}`);
// console.log(mediadostres(primeironumero,segundonumero,terceironumero));


//-------------------------------------------------
//3. Dobro de um Número----------------------------
//-------------------------------------------------

// const numeroparadobro = Number(prompt(`escreve o numero que vai virar dobro:`));

// function dobro() {
    
//     const numerodobrado = numeroparadobro * 2;

//     return numerodobrado;

// }

// console.log(`seu numero: ${numeroparadobro},\no dobro dele: ${dobro()}`)



// console.clear();
