
function comprar(){
    
    if(isNaN(document.getElementById('qtd').value) || document.getElementById('qtd').value <= 0){
        alert("Insira um número  inteiro e maior que 0!");
        limpaQtd();
        return;
    }
    let tipo = document.getElementById('tipo-ingresso').value;
    let qtd = parseInt(document.getElementById('qtd').value);        
    
    console.log(typeof(qtd), qtd, tipo);       

    if(tipo == 'pista'){
    comprarPista(qtd);
    }
    if(tipo == 'inferior'){
    comprarInferior(qtd);
    }
    if(tipo == 'superior'){
    comprarSuperior(qtd);
    }
    

}
function comprarPista(qtd){
    let qtdPista =  parseInt(document.getElementById('qtd-pista').textContent);
    if(qtd > qtdPista){
        mensagemIndisponivel();
    }else{
        qtdPista = qtdPista - qtd;
        document.getElementById('qtd-pista').textContent = qtdPista;
        mensagemCompra();
    }
    limpaQtd();
}
function comprarInferior(qtd){
    let qtdInferior =  parseInt(document.getElementById('qtd-inferior').textContent);
    if(qtd > qtdInferior){
        mensagemIndisponivel();
    }else{        
        qtdInferior = qtdInferior - qtd;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        mensagemCompra();
    }
    limpaQtd();
}
function comprarSuperior(qtd){
    let qtdSuperior =  parseInt(document.getElementById('qtd-superior').textContent);
    if(qtd > qtdSuperior){
        mensagemIndisponivel();
    }else{
        qtdSuperior = qtdSuperior - qtd;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        mensagemCompra();
    }
    limpaQtd();
}
function limpaQtd(){
    document.getElementById('qtd').value = '';
}
function mensagemCompra(){
    alert("Compra realizada com sucesso !");
}
function mensagemIndisponivel(){ 
    let tipoIndisponivel = document.getElementById('tipo-ingresso').value;   
    alert(`Quantidade indisponível para tipo ${tipoIndisponivel} !`);
}