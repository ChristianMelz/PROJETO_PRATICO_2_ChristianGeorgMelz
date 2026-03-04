
let currentPageUrl = 'https://swapi.dev/api/people/';
//let currentPageUrl = 'https://rickandmortyapi.com/api/character'

window.onload = async () =>{
    try {
        await loadCharacters(currentPageUrl);
    } catch (error) {
        console.log(error);
        alert('Erro ao carregar cards');
    }

    const nextButton = document.getElementById('next-button')
    const backButton = document.getElementById('back-button')

    nextButton.addEventListener('click', loadNextPage)
    backButton.addEventListener('click', loadPreviousPage)


}



async function loadCharacters(url) {
    const mainContent = document.getElementById('main-contentID');
    mainContent.innerHTML = '';

    try {
        const response = await fetch(url);
        const responseJson = await response.json();

        responseJson.results.forEach((character) => {
            const urlParts = character.url.split('/');
            const characterId = urlParts[urlParts.length - 2];

            const card = document.createElement('div');
            card.className = "cards";

            // Montando a URL da imagem
            //const imageUrl = `https://starwars-visualguide.com/assets/img/characters/${characterId}.jpg`;
            const imageUrl = `https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/characters/${characterId}.jpg`;

            // Aplicando o estilo
            card.style.backgroundImage = `url('${imageUrl}')`;
            card.style.backgroundSize = "cover";
            card.style.backgroundPosition = "center";
            
            // Console log para você debugar (aperte F12 no navegador)
            console.log("Tentando carregar:", imageUrl);

            //chamandio as informações dos personagens (character)
            const characterNameBG = document.createElement('div');
            characterNameBG.className = "character-name-bg";

            const characterName = document.createElement('span');
            characterName.className = "character-name";
            characterName.innerText = character.name;

            characterNameBG.appendChild(characterName);
            card.appendChild(characterNameBG);

            card.onclick = () => {
                const modal = document.getElementById("modalCharacters")
                modal.style.visibility = "visible"
                
                //limpando informações do modal
                const modalContent = document.getElementById("modal-contentCharacters")
                modalContent.innerHTML = ''

                //puxando as informações de cada card
                const characterImage = document.createElement("div") 
                characterImage.style.backgroundImage = `url(https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img/characters/${characterId}.jpg)`
                characterImage.className = "character-image"

                //criando spans para o modal
                //Nome    
                const characterName =  document.createElement("span")
                characterName.className = "character-details"
                characterName.innerText = `Nome: ${character.name}`
                //Altura
                const characterHeight =  document.createElement("span")
                characterHeight.className = "character-details"
                characterHeight.innerText = `Altura: ${convertHeight(character.height)}`
                //peso
                const characterMass =  document.createElement("span")
                characterMass.className = "character-details"
                characterMass.innerText = `Peso: ${convertMass(character.mass)}`           
                //cor dos olhos
                const characterEyeColor =  document.createElement("span")
                characterEyeColor.className = "character-details"
                characterEyeColor.innerText = `Cor dos olhos: ${convertEyeColor(character.eye_color)}`
                //nascimento
                const characterBirthYear =  document.createElement("span")
                characterBirthYear.className = "character-details"
                characterBirthYear.innerText = `Data de Nascimeno: ${convertBirthYear(character.birth_year)}`
               
                modalContent.appendChild(characterImage)
                modalContent.appendChild(characterName)
                modalContent.appendChild(characterHeight)
                modalContent.appendChild(characterMass)
                modalContent.appendChild(characterEyeColor)
                modalContent.appendChild(characterBirthYear)                
            }

            mainContent.appendChild(card);
        });


        const nextButton = document.getElementById('next-button')
        const backButton = document.getElementById('back-button')
        
        //verificando se tem outra pagina para habilitar os botoes
        nextButton.disabled = !responseJson.next
        backButton.disabled = !responseJson.previous
        //se na pagina tem outra pagina ele mantem o next ativo e apartir da 2ª pagina ele ativa o botao voltar
        backButton.style.visibility = responseJson.previous? "visible" : "hidden"
        nextButton.style.visibility = responseJson.next? "visible" : "hidden"

        currentPageUrl = url


    } catch (error) {
        alert('Erro ao carregar os personagens');
        console.log(error);
    }
}

//ativando as funcoes do botao

async function loadNextPage(){
    if (!currentPageUrl) return;
    try {
        const response = await fetch(currentPageUrl)
        const responseJson = await response.json()
        await loadCharacters(responseJson.next)

    } catch (error) {
        console.log(error)
        alert("Erro ao carregar a proxima Página")
    }
}

async function loadPreviousPage(){
    if (!currentPageUrl) return;
    try {
        const response = await fetch(currentPageUrl)
        const responseJson = await response.json()
        await loadCharacters(responseJson.previous)
        
    } catch (error) {
        console.log(error)
        alert("Erro ao carregar a Página Anterior")
    }
}

function hideModal(){
    const modal = document.getElementById("modalCharacters")
    modal.style.visibility = "hidden"
}

// Aula10
//traduzindo para o portugues as informações

function convertHeight(characterHeight){
    if (characterHeight === "unknown"){
        return "Altura Desconhecida!"
    }
    return (characterHeight/100).toFixed(2) + " mts"
};
    

function convertMass(characterMass){
    if (characterMass === "unknown"){
        return "Peso Desconhecido!"

    }
    return `${characterMass} Kg`;
}

function convertEyeColor(characterEyeColor){
    const cores = {
        blue: "Azul",
        brown: "Castannho",
        green: "Verde",
        yellow: "Amarelo",
        black: "Preto",
        pink: "Rosa",
        red: "Vermelho",
        orage: "Laranja",
        hazel: "Avela",
    }

    return cores[characterEyeColor.toLowerCase()] || characterEyeColor;
}


function convertBirthYear(characterBirthYear){
    if (characterBirthYear === "unknown"){
        return "Data Desconhecida!"

    }
    return characterBirthYear;
}

//aula 11 - informação da API

// aula 12 - puxar a extencao responsiiva da  - responsive viewer

//1º desafio
//fazer a mudanca de tamanho de Telas

//2º desafio - 