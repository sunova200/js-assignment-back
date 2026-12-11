"use strict";
// function old(age: number) {
//     if (age > 18) {
//         return true;
//     }else {
//         return false
//     }
// }
// console.log(old(55));
Object.defineProperty(exports, "__esModule", { value: true });
function delayed(fn) {
    setTimeout(fn, 1000);
}
delayed(function () {
    console.log("hello");
});
//# sourceMappingURL=index.js.map