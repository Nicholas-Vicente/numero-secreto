alert('Boas vindas ao jogo do número secreto '); 
//Variaveis
let numeroMaximo = 5000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log('Número secreto:', numeroSecreto);

//Número escolhido pelo usuário
let chute;
console.log('Número do usuário escolhido:', chute);
let tentativas = 1;

//Condição de 'Enquanto' o chute for diferente  do número secretoirá dar dicas até acertar 
while(chute != numeroSecreto) {
  chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);

  //Se o chute for igual ao número Secreto
    console.log('Resultado da comparação:', chute == numeroSecreto);
    if (chute == numeroSecreto){
        //Para o While quando acertar na primeira tentativa
        break;
    }   else {
        if (chute > numeroSecreto){ 
            alert(`O número secreto é menor que ${chute}`);
        } else {
            alert(`O número secreto é maior que ${chute}`);
        }
        //tentativas = tentativas + 1;
        tentativas++;
        }
} 
let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
alert(`Iso ai! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}!`);
//if (tentativas > 1) {
//alert(`Iso ai! Você descobriu o número secreto ${numeroSecreto} com ${tentativas} tentativas!`);
//} else {
//    alert(`Parabéns! Você acertou com ${tentativas} tentativa! O número secreto é ${numeroSecreto}`);
//}   
