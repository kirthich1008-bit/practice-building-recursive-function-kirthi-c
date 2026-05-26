
function reverseString(str){
    if(str.length === 1){
        return str;
    }
    let n1 = str.slice(-1);
    let n2 = str.slice(0, -1);
   return str = n1 + reverseString(n2); 
}
console.log(reverseString(`"hello"`));
console.log(reverseString(`"recursion"`));
console.log(reverseString(`"a"`));
console.log(reverseString(`""`));
