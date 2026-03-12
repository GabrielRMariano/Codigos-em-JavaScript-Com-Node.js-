const amor = {
    name: 'helo', 
    idade: 21,
    hobby: 'madoka',
    helodizendooi: function(){
        console.log('oi gente eu sou a mulher mais linda e legal do mundo me chamo: '+ amor.name); // vc pode usar this. tb pra acessar a propriedade da proprio objeto
    }
}

console.log(amor);
console.log(amor.helodizendooi());