
function reverseString(str){
    if(str.length === 1){
        return str;
    }
    return str = str.split('').reverse().join('');  
}
console.log(reverseString(`"hello"`));
console.log(reverseString(`"recursion"`));
console.log(reverseString(`"a"`));
console.log(reverseString(`" "`));
