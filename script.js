async function getPoke() {
    const response= await fetch('https://pokeapi.co/api/v2/pokemon/pikachu');
    const data= await response.json(); 

document.querySelector('#poke-name').textContent= data.name;
document.querySelector('#poke-img').src = data.sprites.front_default;
document.querySelector('#poke-type').textContent= data.types[0].type.name;
document.querySelector('#poke-h').innerHTML= `<p>height: ${data.height}</p>`;
document.querySelector('#poke-w').innerHTML= `<p>weight: ${data.weight}</p><br>`;

const statsDiv= document.querySelector('#poke-stats');
statsDiv.innerHTML= '';

data.stats.forEach(stat =>{
    statsDiv.innerHTML += `<p>${stat.stat.name}: ${stat.base_stat}</p>`
});
}

async function generatePoke() {
    const gen = Math.floor(Math.random() * 1025) + 1;
    const link= await fetch(`https://pokeapi.co/api/v2/pokemon/${gen}`);
    const data= await link.json(); 

document.querySelector('#poke-name').textContent= data.name;
document.querySelector('#poke-img').src = data.sprites.front_default;
document.querySelector('#poke-type').textContent= data.types[0].type.name;
document.querySelector('#poke-h').innerHTML= `<p>height: ${data.height}</p>`;
document.querySelector('#poke-w').innerHTML= `<p>weight: ${data.weight}</p><br>`;

const statsDiv= document.querySelector('#poke-stats');
statsDiv.innerHTML= '';

data.stats.forEach(stat =>{
    statsDiv.innerHTML += `<p>${stat.stat.name}: ${stat.base_stat}</p>`
});
}

const btn= document.querySelector('#generateBtn');
btn.addEventListener('click', generatePoke);

getPoke();



