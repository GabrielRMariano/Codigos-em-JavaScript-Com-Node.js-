const pessoa = {
    nome: 'gabriel',
    idade: 18,
    comprimentar(){
        console.log('oieeeeeee eu sou: ' + this.name);
    }
}

const printaNomeIdade = ({ nome, idade }) =>{
    console.log(nome, idade);
}

printaNomeIdade(pessoa);