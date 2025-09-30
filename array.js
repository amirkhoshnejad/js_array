console.log("سلام عشقم");
let names =[1,2,3];
console.log(names);
document.getElementById("AddNumber").addEventListener("click",function() {
    let lastNum = names[names.length-1];
    names.push(lastNum+1);
    console.log(names); 
});
document.getElementById("DelNumber").addEventListener("click", function() {
    if (names.length > 0) {
        names.pop();
        console.log(names);
    }
});