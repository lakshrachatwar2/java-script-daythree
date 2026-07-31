/* let name ="Laxmikant Rachatwar";

console.log(name.toLowerCase());

let name2="laxmikant rahctawar";

console.log(name2.toUpperCase());

console.log(name.length()); */

let text = "java is a coding language";

console.log(text.includes("coding"));

let texttwo ="laksh,rahctawar,qa,testing";

let array = console.log(texttwo.split(","));
console.log(array);

let num = console.log(text.length);
console.log(num);

let a=console.log(text.charAt(0));
console.log(a);


let abc="hello java";
let d = console.log(abc.replace("java","123"));
console.log(d);

let e = console.log(abc.substring(0,2));
console.log(e);


let x = console.log(text.startsWith("java"));
console.log(x);

let y=console.log(text.endsWith("language"));
console.log(y);

let me="Hello 5123123123";

let z = console.log(me.match(/\d+/)[0]);
console.log(z);

let check = console.log(me.match(/[A-Z]+/)?.[0]);
console.log(check);

let laksh = "@#$123 hello there guys!!";

let q = console.log(laksh.match(/.{6}/)?.[0]);
console.log(q);