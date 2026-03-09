

/*11. Aprovado ou Reprovado?*/

//  const nota1 = Number(prompt("Digite a sua primeira nota"));
//   const nota2 = Number(prompt("Digite a sua segunda nota"));
//  const media_notas = (nota1 + nota2)/2;

//  console.log(media_notas)

//  if (media_notas >=7){

//  console.log("Sua media e: "+media_notas+", voce foi aprovado");

//  }else {
//      console.log("Sua media e: "+media_notas+", voce foi reprovado");
//  }


/*15. Calculadora de IMC*/

// const peso = parseFloat(prompt("Digite o seu peso"));
// const altura = parseFloat(prompt("Digite a sua altura"));
// const IMC = peso /(altura*altura);

// console.log("O seu IMC e: "+IMC.toFixed(2));

//   if (IMC < 18.5) {

//   console.log("magreza");

//   }
//   else if ((IMC >= 18.5) && (IMC <= 24.9)) {
//       console.log("Normal");
//   }
//     else if ((IMC >= 25) && (IMC <= 29.9)) {
//       console.log("Sobrepeso");
//   }
//     else if ((IMC >= 30) && (IMC <= 39.9)) {
//       console.log("Obesidade");
//   }else{

//     console.log("Obesidade Grave");
//   }


/*12. Positivo, Negativo ou Zero?*/

// const numero = Number(prompt("Digite um numero qualquer"));

// console.log("O seu IMC e: "+numero);

// if ((numero <1 ) && (numero < 0)){

//     console.log("O numero "+numero+" e negativo");
// } else if (numero === 0){

//     console.log("voce escolheu o zero");
// }else{

//     console.log("O numero "+numero+" e positivo");
// }


/*13. Categoria de Nadador*/

// const idade_nadador = Number(prompt("Digite a idade do nadador"));

// console.log("A idade do nadador e: "+idade_nadador);

// if ((idade_nadador >= 5) && (idade_nadador <= 7)){

//     console.log("voce pertence a classe: infantil A");

// }else if((idade_nadador >= 8) && (idade_nadador <= 11)){

//     console.log("voce pertence a classe: infantil B");

// }else if((idade_nadador >= 12) && (idade_nadador <= 13)){

//     console.log("voce pertence a classe: juvenil A");

// }else if((idade_nadador >= 14) && (idade_nadador <= 17)){

//     console.log("voce pertence a classe: juvenil B");

// }else{

//     console.log("voce pertence a classe: adulto");

// }


/*14. Login Simples*/

// const usuario = prompt("digite o seu usuario");
// const usuario_senha = Number(prompt("Digite a sua senha"));

// if((usuario === "admin")&& (usuario_senha === 1234)){
   
//     console.log("Login feito com sucesso.");

// }else{


//     alert("usuario ou senha incorreta");

// }


/*10. Qual é maior?*/

// const numero1 = Number(prompt("Digite o seu primeiro numero"));
// const numero2 = Number(prompt("Digite o seu segundo numero"));

// console.log("Primeiro numero: "+numero1);
// console.log("Segundo numero: "+numero2);

// if (numero1 > numero2){

//     console.log("o primeiro numero "+numero1+" e maior que o segundo numero "+numero2);
// }
// else if(numero1 === numero2){

//     console.log("o primeiro e segundo numero possuem o mesmo numero");

// }else{

//     console.log("o primeiro numero "+numero1+" e menor que o segundo numero "+numero2);
// }


/*8. Par ou Ímpar?*/

// const par_impar_numero = Number(prompt("Digite um numero(par ou impar)"));
// const restos = (par_impar_numero % 2);


// if( restos === 0){

//     console.log("O numero "+par_impar_numero+" e par");

// }else{

//     console.log("O numero "+par_impar_numero+" e impar");

// }


/*7. Conversor de Moedas*/

// const real = parseFloat(prompt("Digite o seu dinheiro (reais)"));
// const dollar = (real * 5.24);


// console.log("o seu dinheiro antes da convercao em dolares: "+real);
// console.log("o seu dinheiro depois da convercao em dolares: "+dollar.toFixed(2));


/*6. Aumento Salarial*/

// const salario = (prompt("Digite o seu salario"));
// const aumento_salario = (salario *1.15);

// console.log("o seu salario atual: "+salario);
// console.log("o seu salario depois do aumento: "+aumento_salario.toFixed(2));


/*9. Maior de Idade*/

// const idade_sujeito = Number(prompt("Digite a sua idade"));

// if (idade_sujeito >= 18){

//     console.log("Sua idade e: "+idade_sujeito+", voce e maior de idade");

// }else{

//     console.log("Sua idade e: "+idade_sujeito+", voce e menor de idade");

// }


/*5. Sucessor e Antecessor*/

// const numero_escolhido =parseFloat(prompt("Escolha um numero"));
// const numero_escolhido_antecessor =( numero_escolhido - 1);
// const numero_escolhido_sucessor =( numero_escolhido + 1);

// console.log("seu numero escolhido: "+numero_escolhido+";\nseu antecessor: "+numero_escolhido_antecessor+";\nseu sucessor: "+numero_escolhido_sucessor+".");


/*4. Calculadora de Média*/

// const sua_nota_1 =parseFloat(prompt("Digite sua primeira nota."));
// const sua_nota_2 =parseFloat(prompt("Digite sua segunda nota."));
// const sua_nota_3 =parseFloat(prompt("Digite sua terceira nota."));
// const sua_nota_media = ((sua_nota_1 + sua_nota_2 + sua_nota_3)/3);

// console.log("Sua Primeira nota: "+sua_nota_1+";\nSua Segunda nota: "+sua_nota_2+";\nSua Terceira nota: "+sua_nota_3+";\nSua media: "+sua_nota_media+".");


/*3. Soma de Dois Números*/

// const seu_numero1 =parseFloat(prompt("Digite o seu primeiro numero."));
// const seu_numero2 =parseFloat(prompt("Digite o seu segundo numero."));
// const soma_seus_numeros = (seu_numero1 + seu_numero2);

// console.log("Seu primeiro numero: "+seu_numero1+";\nSeu segundo numero: "+seu_numero2+";\nA soma deles: "+soma_seus_numeros+".");


/*2. Nome e Sobrenome*/

// const seu_nome =(prompt("Digite o seu nome."));
// const seu_sobrenome =(prompt("Digite o seu sobrenome."));

// console.log("o seu nome completo: "+seu_nome+" "+seu_sobrenome+".");


/*1. Olá, Mundo!*/

// console.log("ola mundo.\n# Fim desses exercicios.");


