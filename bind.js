const person={
    name:'Dhinesh',
    greet:function(greeting){
        console.log(`${greeting}, my name is ${this.name}`);
    }   
};

const person1={
    name:'Hariharan'
};

person.greet('Hello');

const bound=person.greet.bind(person1);
bound('Hi');


