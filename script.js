var musicas = [
    "PlayList/Musica01.mp3",
    "PlayList/Musica02.mp3",
    "PlayList/Musica03.mp3",
    "PlayList/Musica04.mp3"
];

var nomes = [" Ainda e Cedo - Legia Urbana", " Ameaça - Noscopia", " Master Of Pupperts - Metallica", " Lamour Toujours - Gigi D'Agostino"];

var player = document.getElementById("player");
var indiceAtual = 0;
var modo = "normal";

function tocarMusica(indice) {
    indiceAtual = indice;
    player.src = musicas[indice];
    player.play();
    // atualiza playlist
    var itens = document.querySelectorAll("#lista li");
    itens.forEach(function(item) {
    item.classList.remove("active");})
    itens[indice].classList.add("active");

    // atualizar faixa atual
    document.getElementById("faixaAtual").textContent = "Tocando agora" + nomes[indice];
}

player.addEventListener("ended", function() {
    if (modo === "normal") {
        indiceAtual++;
        if (indiceAtual >= musicas.length) indiceAtual = 0;
    }

    else if (modo === "aleatorio") {
        indiceAtual = Math.floor(Math.random() * musicas.length);
    }

// modo repetir manter a mesma 
    tocarMusica(indiceAtual);
});

function modoAleatorio() {
    modo = "aleatorio";
    alert("Modo Aleatório Ativado");
}

function modoRepetir() {
    modo = "repetir";
    alert("Modo Repetir Ativado")
}

function modoNormal() {
    modo = "normal";
    alert("Modo Normal Ativado")
}
    
function formatarTempo(segundos) {
    var min = Math.floor(segundos / 60);
    var seg = Math.floor(segundos % 60);
    if (seg < 10) seg = "0" + seg;
    if (min < 10) min = "0" + min;
    return min + ":" + seg;
}

player.addEventListener("timeupdate", function() {
    document.getElementById("tempoAtual").textContent = formatarTempo(player.currentTime);

    document.getElementById("tempoTotal").textContent = formatarTempo(player.duration);

    var porcentagem = (player.currentTime / player.duration) * 100;

    document.getElementById("progresso").style.width = porcentagem + "%";
});

document.getElementById("barra").addEventListener("click", function(e) {
    var largura = this.clientWidth;
    var cliqueX = e.offsetX;
    var novaPosicao = (cliqueX / largura) * player.duration;
    player.currentTime = novaPosicao;
});
