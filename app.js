//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.

let amigos = [];

function adicionarAmigo(){
    let inputBox = document.getElementById('amigo');
    let inputBoxText = inputBox.value.trim();
    
    if(inputBoxText === ""){
        alert("Por favor, digite um nome válido!");
        return;
    } else if (amigos.includes(inputBoxText)){
        alert(`${inputBoxText} já foi adicionado na lista!`);
        return;
    }
    
    amigos.push(inputBoxText);
    console.log(`Amigo ${inputBoxText} adicionado na lista`);
    atualizarLista();
    
    inputBox.value = "";
}

function sortearAmigo(){
    if(amigos.length === 0){
        alert("Adicione pelo menos um amigo antes de sortear!");
        return;
    }
    
    let sizeArray = amigos.length;
    let result = Math.floor(Math.random() * sizeArray);
    let amigoSorteado = amigos[result];
    amigos.splice(result, 1);
    
    console.log(`Amigo ${amigoSorteado} sorteado`);
    
    mostrarResultado(amigoSorteado);
    
    atualizarLista();
}

function atualizarLista(){
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    
    amigos.forEach(function(amigo) {
        let li = document.createElement('li');
        li.textContent = amigo;
        lista.appendChild(li);
    });
}

function mostrarResultado(amigoSorteado){
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li> Amigo sorteado <strong>${amigoSorteado}</strong></li>`;
}