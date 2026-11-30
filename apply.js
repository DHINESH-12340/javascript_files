const person={
    f_name:'Dhinesh',
    l_name:'Arumugam',
    full_name:function(city,country){
        return `${this.f_name}, ${this.l_name}, ${city}, ${country}`;
    }
};
const person2={
    f_name:'Hariharan',
    l_name:'Suresh'
};

const result=person.full_name.apply(person2,['Puducherry','India']);

const result2=person.full_name.apply(person,['Puducherry','India']);

console.log(result);
console.log(result2);