function reverse(name){
    let r = '';
    for(let i = name.length - 1; i >= 0; --i){
        r += name[i];
    }
    return r;
}
console.log(reverse("javascript"));