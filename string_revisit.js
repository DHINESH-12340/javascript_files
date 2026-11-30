let str="Dhinesh Arumugam";
console.log(`The length of the given String: ${str.length}`);
console.log(str.toLowerCase()); //dinesh arumugam
console.log(str.toUpperCase()); //DINESH ARUMUGAM
console.log(str.indexOf("Arumugam"));//8

console.log(str.lastIndexOf("m"))//8;
console.log(str.includes("Arumugam"));//true
console.log(str.startsWith("Arumugam"));//false
console.log(str.endsWith('Dhinesh')); //false

console.log(str.slice(4,13));
console.log(str.replace("Dhinesh","Suresh"));
let str1="           Dhinesh Arumugam Arumugam";

console.log(str1.replaceAll("Arumugam","TVK"));
console.log("       Dhinesh".trimStart());
console.log("Dhinesh Arumugam        ".trimEnd());

console.log("a,b,c".split(",")); // Output: ["a", "b", "c"]

