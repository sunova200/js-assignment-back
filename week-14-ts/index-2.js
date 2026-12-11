"use strict";
// /// Interface ////
Object.defineProperty(exports, "__esModule", { value: true });
function filterUsers(users) {
    let ans = [];
    for (let i = 0; i < users.length; i++) {
        if (users[i].age > 18) {
            ans.push(users[i]);
        }
    }
    return ans;
}
const filteredUsers = filterUsers([
    {
        firstname: "balaji",
        lastname: "chn",
        age: 20,
    },
]);
console.log(filteredUsers);
//# sourceMappingURL=index-2.js.map