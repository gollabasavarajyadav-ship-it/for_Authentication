const registerUser = require ('./registration')

function addition (a,b)
{
    return a+b;
};
console.log(addition(5,20));
registerUser.CheckForUser()
registerUser.registerUser()