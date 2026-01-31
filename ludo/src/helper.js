export function genTicket(n) {
    let arr = [];
    for (let i = 0; i < n; i++) {
        arr.push(Math.floor(Math.random() * 10));
    }
    return arr;
}

export function sum(ar) {
   return ar.reduce((sum,curr)=>sum+curr,0);
}
