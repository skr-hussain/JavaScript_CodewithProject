var modvar = 12
function modulefun(){
    console.log("hello from module 1");
}
// export {modulefun, modvar}
module.exports = {modulefun,modvar}