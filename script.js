function isPrime(n){

    if(n <= 1) return false;

    for(let i = 2; i * i <= n; i++){

        if(n % i === 0) return false;

    }

    return true;

}


function linearPrime(n){

    if(!Number.isInteger(n) || n < 0){
        throw new Error("O valor deve ser um inteiro maior que 0.");

    }

    const primeQueue = [];

    for(let i = 2; i <= n; i++){
        if(isPrime(i)){
            primeQueue.push(i);
        }
    }


    return primeQueue;

}