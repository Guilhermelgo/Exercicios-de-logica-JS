

/* 24. Ordem Crescente */

// const numero1 = Number(prompt("Digite o seu primeiro numero"));
// const numero2 = Number(prompt("Digite o seu segundo numero"));

// if (numero1 > numero2){


//     console.log("O primeiro numero "+numero2+",\ne o segundo numero "+numero1+".");


// }else if(numero1 === numero2){

//     console.log("O primeiro numero "+numero1+",\ne o segundo numero "+numero2+",\nsao iguais.");


// }else{

//     console.log("O primeiro numero "+numero1+",\ne o segundo numero "+numero2+".");

// }


/* 30. Empréstimo Bancário*/


// const valorcasa = parseFloat(prompt("Digite o valor da casa"));
// const salario = parseFloat(prompt("Digite o seu salario"));
// const anos = Number(prompt("Digite quantos anos ficara pagando a casa"));

// const anosmeses = anos * 12;
// console.log(anos+' anos convertidos em meses: '+anosmeses);
// const partesalario = ((30 * salario)/100);
// console.log('30% do seu salario: '+partesalario.toFixed(2));
// const prestacao = (valorcasa / anosmeses);
// console.log('valor da prestacao: '+prestacao.toFixed(2));

// if ( prestacao >= partesalario){
//     console.log('nao da para comprar a casa');
    
// }else{
//     console.log('da para comprar a casa');
// }


/*28. Pedra, Papel e Tesoura*/

// console.log("pedra,papel,tesoura");

// const jogador1 = (prompt("Escolhe pro jogador 1, pedra,papel ou tesoura "));
// const jogador2 = (prompt("Escolhe pro jogador 2, pedra,papel ou tesoura "));

// if (jogador1.toLowerCase() === jogador2.toLowerCase()){

//     console.log(`jogador 1 escolhe: ${jogador1}, jogador 2 escolhe: ${jogador2}. Empate`);
// } else if (jogador1.toLowerCase() == 'pedra'){

//     (jogador2 =='tesoura') ? console.log(`jogador1 = ${jogador1} venceu, jogador2 = ${jogador2} perdeu`):console.log(`jogador1 = ${jogador1} perdeu, jogador2 = ${jogador2} venceu`)

// } else if (jogador1.toLowerCase() == 'papel'){

//     (jogador2 =='pedra') ? console.log(`jogador1 = ${jogador1} venceu, jogador2 = ${jogador2} perdeu`):console.log(`jogador1 = ${jogador1} perdeu, jogador2 = ${jogador2} venceu`)

// }else if (jogador1.toLowerCase() == 'tesoura'){

//     (jogador2 =='papel') ? console.log(`jogador1 = ${jogador1} venceu, jogador2 = ${jogador2} perdeu`):console.log(`jogador1 = ${jogador1} perdeu, jogador2 = ${jogador2} venceu`)

// }


/*22. É um Triângulo?*/

// const lado1 =parseFloat(prompt("Digite o valor do lado 1"));
// const lado2 =parseFloat(prompt("Digite o valor do lado 2"));
// const lado3 =parseFloat(prompt("Digite o valor do lado 3"));

// if ((lado1 + lado2) > lado3){

//     console.log(`lado1: ${lado1} + lado2: ${lado2} = ${lado1+lado2};\n${lado1+lado2} e maior que o lado3: ${lado3};\ntriangulo formavel.`);
    
// } else {

//     console.log(`lado1: ${lado1} + lado2: ${lado2} = ${lado1+lado2};\n${lado1+lado2} e menor que o lado3: ${lado3};\nnao da para fazer um triangulo.`);
    
// }


/*29. Preço da Passagem*/

// const distancia =Number(prompt("digite a quantidade de distancia/km que pretende viajar"))

// let preco = 0;

// if (distancia <= 200){

//     preco = ((distancia * 50)/100);
//     console.log(`preco por kilometro: $0.50`);
//     console.log(`sua viagem de ${distancia}km custara: ${preco}`);
    
// }else if (distancia > 200){

//     preco = ((distancia * 45)/100);
//     console.log(`preco por kilometro: $0.45`);
//     console.log(`sua viagem de ${distancia}km custara: ${preco}`);
// }


/*23. Maior de Três*/

// const num1 =Number(prompt("digite o primeiro numero"))
// const num2 =Number(prompt("digite o segundo numero"))
// const num3 =Number(prompt("digite o terceiro numero"))

// let maiornum = num1;

// if ((num2 > num1) && (num2 > num3)){
//     console.log(`o maior numero e o segundo.`)
//     maiornum = num2
// }else if ((num3 > num2) && (num3 > num1)){
//     console.log(`o maior numero e o terceiro.`)
//     maiornum = num3
// }else if ((num1 > num2) && (num1 > num3)){
//     console.log(`o maior numero e o primeiro.`)
//     maiornum = num1
// }else{
//     console.log(`todos os numeros sao iguais.`)
// }


// console.log(`1°: ${num1},\n2°: ${num2},\n3°: ${num3}.`);
// console.log(`o maior numero e: ${maiornum}.`)


/*27. Média com Status*/

// const nota1 =Number(prompt("digite a primeira nota"))
// const nota2=Number(prompt("digite a segunda nota"))
// const media = ((nota1 + nota2)/2)

// console.log(`sua primeira nota: ${nota1},\nsua segunda nota: ${nota2},\nsua media: ${media}.`)

// if (media < 5){

// console.log(`Reprovado.`)

// }else if ((media >= 5) && (media <= 7)){

// console.log(`Recuperacao.`)

// }else {

// console.log(`Aprovado.`)

// }


/* 25. Ano Bissexto*/

// const anos = Number(prompt("digite o ano"))

// console.log(`Seus anos: ${anos}.`);

// if (((anos % 4 ===0) && (anos % 100 !== 0))){

//     console.log(`Seus anos: ${anos} e bissexto.`);
// } else if (anos % 400 ===0) {

//     console.log(`Seus anos: ${anos} e bissexto.`);

// }else{
//     console.log(`Seus anos: ${anos} nao e bissexto.`);

// }


/* 20. IMC com Classificação*/

// const peso = parseFloat(prompt("digite o seu peso"))
// const altura = parseFloat(prompt("digite a sua altura"))

// const IMC = (peso/ (altura * altura))

// console.log(`seu peso: ${peso}kg;\nsua altura: ${altura};\nseu IMC: ${IMC.toFixed(2)}.`);


// if (IMC <= 18.5){

//    console.log(`abaixo do peso`);
   
// }else if (( IMC > 18.5) && (IMC <= 24.9)){

//     console.log(`peso normal`);

// }else if (( IMC > 24.9) && (IMC <= 29.9)){

//     console.log(`sobrepeso`);

// }else{

//     console.log(`obesidade`);
// }


/* 21. Formas de Pagamento*/

// const preco = parseFloat(prompt(`Digite o preco do produto`));
// const opcao = Number(prompt("escolha uma das opcoes:\n1 - a vista (10% de desconto);\n2 - 2X no cartao(preco normal);\n3 - 3X ou mais (20% de juros)"))

// switch(opcao){

//     case 1 :
//         console.log(`voce escolheu a vista`);
//         const vista = (preco - ((preco * 10)/100))
//         console.log(`preco antigo: ${preco};\npreco atual com 10% de desconto: ${vista.toFixed(2)}`);     
//     break;

//     case 2 :
//         console.log(`voce escolheu 2X no cartao`);
//         console.log(`voce pagara o preco normal: ${preco};`);

//     break;

//     case 3 :
//         console.log(`voce escolheu 3x ou mais (20% de juros)`);
//         const juros = (preco + ((preco * 20)/100))
//         console.log(`preco antigo: ${preco};\npreco atual com 20% de juros: ${juros.toFixed(2)}`);

//     break;

// }


/* 17. Conversor de Temperatura*/


// const celsius = parseFloat(prompt(`Digite a temperatura em celsius`));

// const Fahrenheit = ((celsius * 1.8) + 32).toFixed(2);

// console.log(`graus em celsius: ${celsius}`);
// console.log(`graus em Fahrenheit: ${Fahrenheit}`);


/* 16. Calculadora de Desconto*/

// const dinheiro = parseFloat(prompt(`Digite o seu dinheiro`));
// const desconto20 = (dinheiro - ((dinheiro * 20)/100)).toFixed(2);

// console.log(`o seu dinheiro: ${dinheiro};\no seu dinheiro com desconto de 20%: ${desconto20}`);


/* 26. Alistamento Militar*/

// const anonascimento = Number(prompt(`Digite o ano do seu nascimento`));
// const anoexercito = 2026;
// const suaidade = (anoexercito - anonascimento)
// const diferenca18 = 18;

// if (suaidade >= diferenca18){

//     console.log(`sua idade: ${suaidade} - ${diferenca18} =\n${suaidade-diferenca18} anos de diferenca da idade adulta.`);
    
// }else{

//     console.log(`a idade adulta: ${diferenca18} - sua idade: ${suaidade} =\n${diferenca18 - suaidade} anos para se alistar`);

// }

// console.log(`seu ano de nascimento e: ${anonascimento};\nsua idade e: ${suaidade}.`);


// if (suaidade >=18 ){

// console.log(`voce deve se alistar`);

// }else{

// console.log(`voce e ainda jovem demais para se alistar`);
// console.log(`voce vai fazer 18 anos em: ${anonascimento + 18}`);

// }


/* 19. Situação de Votação*/

// const idadevotante = Number(prompt(`Digite a sua idade`));

// console.log(`voce tem ${idadevotante} anos.`);


// if ((idadevotante >=18) &&(idadevotante <=70 )){

// console.log(`voto obrigatorio`);

// }else if((idadevotante == 16 || idadevotante ==17 )|| (idadevotante >70)){

// console.log(`voto opcional`);

// }else {
// console.log(`nao votante`);

// }


/* 18. Aluguel de Carro*/

// const diasviagem = Number(prompt(`Digite a quantidade de dias de viagem`));
// const precodias = (diasviagem * 60)
// const kilometros = parseFloat(prompt(`Digite a quantidade de kilometros percorrido`));
// const precokilometros = ((kilometros * 15)/100);
// const precototal = (precodias + precokilometros).toFixed(2);

// console.log(`numero de dias viajados: ${diasviagem};\nkilometros percorridos: ${kilometros}.`);
// console.log(`$60.00 por dia, $00,15 por kilometro`);
// console.log(`${diasviagem} dias de viagem X $60.00 = ${diasviagem * 60};`);
// console.log(`${kilometros}km percorridos X $00.15 = ${((kilometros * 15)/100).toFixed(2)}.`);
// console.log(`voce vai precisar pagar: ${precototal}`);



