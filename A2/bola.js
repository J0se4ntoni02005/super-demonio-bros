function Bola(context){
    this.context = context;
    this.x = 0;
    this.y = 0;
    this.VelocidadeX = 0;
    this.VelocidadeY = 0;
    this.cor = 'black';
    this.raio = 10;
}
Bola.prototype = {
    atualizar: function(){
        var ctx = this.context;

        if(this.x < this.raio || this.x > 
            ctx.canvas.width - this.raio) {
            this.VelocidadeX *= -1; }

        if(this.y < this.raio || this.y > 
            ctx.canvas.height - this.raio) {
            this.VelocidadeY *= -1; }

        this.x += this.VelocidadeX;
        this.y += this.VelocidadeY;
    },
    desenhar: function(){
        var ctx = this.context;
        ctx.save();
        ctx.fillStyle = this.cor;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.raio, 0, 2 * Math.PI, false);
        ctx.fill();
        ctx.restore();
    },
    retangulosColisao: function(){
        return [
            {
                x: this.x - this.raio, //centro da bola
                y: this.y - this.raio, 
                largura: this.raio * 2,
                altura: this.raio * 2
            }
        ];
    },
    colidiuCom: function(sprite){
        alert('PÁ!');
    }
}