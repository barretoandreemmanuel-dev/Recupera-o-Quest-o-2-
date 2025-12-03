async function butoon() {
const id = document.getElementById("valora").value;

const Kvalo = `https://api.disneyapi.dev/character/${id}`;

const cavalo = await fetch(Kvalo); 
const objeteto = await cavalo.json(); 
const skin = objeteto.data; 


document.getElementById("skin").innerHTML = skin && skin.imageUrl ? `<img src="${skin.imageUrl}">` : ""; 
document.getElementById("name").innerHTML = skin && skin.name ?
 skin.name : "Personagem Não Encontrado";  

}
