
// Variables globales del juego
const game = {
    ctx: null,
    canvas: null,
    radio: 10,
    bolax: 300,
    bolay: 200,
    colorBola: "red",
    dx:4,
    dy:-4,
    limiteDerecho:0,
    limiteIzquierda:0,
    limiteArriba:0,
    limiteAbajo:0
}

// Inicialización del juego
window.onload = function () {
    game.canvas = document.getElementById("canvas");
    game.ctx = game.canvas.getContext("2d");
    inicio()
    mueve();
    setInterval(mueve, 60);
}

// Funciones del juego
const inicio=()=>{
    game.ctx.lineWidth = game.radio
    game.ctx.fillStyle = game.colorBola
    game.limiteDerecho=game.canvas.width-game.radio
    game.limiteIzquierda=game.radio
    game.limiteAbajo=game.canvas.height-game.radio
    game.limiteArriba=game.radio

}

// Movimiento de la bola
const mueve = () => {
    verificar()
    game.bolax += game.dx;
    game.bolay += game.dy;
    game.ctx.clearRect(0, 0, game.canvas.width, game.canvas.height); // limpia
    game.ctx.beginPath();
    game.ctx.arc(game.bolax, game.bolay, game.radio, 0, 2 * Math.PI, true);
    game.ctx.fill();
}

// Verificación de colisiones con los límites
const verificar=()=>{
    let nbolax=game.bolax + game.dx
    let nbolay=game.bolay + game.dy

    if(nbolax> game.limiteDerecho){
        game.dx *= -1
        nbolax= game.limiteDerecho
    }

     if(nbolax < game.limiteIzquierda){
        game.dx *= -1
        nbolax= game.limiteIzquierda
    }

     if(nbolay > game.limiteAbajo){
        game.dy *= -1
        nbolay= game.limiteAbajo
    }

     if(nbolay < game.limiteArriba){
        game.dy *= -1
        nbolay= game.limiteArriba
     }

    game.bolax=nbolax
    game.bolay=nbolay
   
}
