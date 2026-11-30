// const person={
//     name:'Dhinesh',
//     greet(){
//         console.log(`Hi! I'm ${this.name}`)
//     }
// };
// person.greet()


const person={
    name:'Dhinesh',
    sayHi:function(){
        console.log(`Hi, I'm ${this.name}`);
    }
};
person.sayHi();