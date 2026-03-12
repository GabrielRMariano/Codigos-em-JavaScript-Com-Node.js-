const fetchData = callback => {
    const promise = new Promise ((resolve, reject)=>{
        setTimeout(() => {
        resolve('Cabo!');
        }, 1500);
    });
    return promise; 
};

setTimeout(() => {
    console.log('Fim de jogo!');
    fetchData()
    .then(text => {
        console.log(text);
        return fetchData();
    })
    .then(text2 => {
        console.log(text2);
    });
}, 2000);

console.log('aaah');