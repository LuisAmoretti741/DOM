// trovare un elemento nel DOM

// getElementById
const divOne = document.getElementById('div1');
console.log(divOne);


// getElementsByClassName
const pCollection = document.getElementsByClassName("pippo");
console.log(pCollection);

const divCollection = document.getElementsByClassName("pluto");
console.log(divCollection);

// getElementsByTagName
const tagColletion = document.getElementsByTagName('p');
console.log(tagColletion);

// querySelector
const firstP = document.querySelector('p');
console.log(firstP);

//querySelectorAll
const allPs = document.querySelectorAll('p');
console.log(allPs);

const allPippo = document.querySelectorAll('.pippo');
console.log(allPippo);

const divOnA = document.querySelector('#div1');
console.log(divOnA);


///// LEGGERE IL CONTENUTO

console.log(divOne.innerText);
console.log(divOne.textContent);
console.log(divOne.innerHTML);
console.log(divOne.outerHTML);
console.log(divOne.children);

///// SCRIVERE IL CONTENUTO






