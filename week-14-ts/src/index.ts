// function old(age: number) {
//     if (age > 18) {
//         return true;
//     }else {
//         return false
//     }
// }
// console.log(old(55));



function delayed(fn: ()=> void){
    setTimeout(fn, 1000);
}

delayed(function() {
    console.log("hello")
})