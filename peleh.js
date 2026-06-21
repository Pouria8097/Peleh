function solve(n,k){
    const ways = new Array(n+1).fill(0);
    ways[0] =1;

    for(let i = 1 ; i<=n ;i++){
        let total = 0;

        for(let step = 1 ; step<= k ;step++ ){
            if(i-step >= 0){
                total += ways[i-step] ;
            }
        }
        ways[i] = total;

    }
    return ways[n];
}

console.log(solve(5,5));