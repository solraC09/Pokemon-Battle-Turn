const pokemonName1 = document.querySelector(".name1");
const pokemonName2 = document.querySelector(".name2");
const pokemonImg1 = document.querySelector(".img1");
const pokemonImg2 = document.querySelector(".img2");


const fetchPokemon = async (pokemon) => {
    const APIResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
    if (APIResponse.status === 200) {
        return await APIResponse.json();
    }
};

const renderPokemon1 = async (pokemon) => {
    const data = await fetchPokemon(pokemon);
    if (data && pokemonName1 && pokemonImg1) {
        pokemonName1.innerHTML = data.name;
        pokemonImg1.src = data['sprites']['versions']['generation-v']['black-white']['animated']['front_default'];
    }
};

const renderPokemon2 = async (pokemon) => {
    const data = await fetchPokemon(pokemon);
    if (data && pokemonName2 && pokemonImg2) {
        pokemonName2.innerHTML = data.name;
        pokemonImg2.src = data['sprites']['versions']['generation-v']['black-white']['animated']['back_default'];
    }
};


document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
        document.getElementById("tela-fullscreen").style.display = "flex";
        document.getElementById("tela-jogo").style.display = "none";
    }
});


class Character {
    _life = 1;
    maxLife = 1;
    attack = 0;
    defense = 0;

    constructor(name) {
        this.name = name;
    }

    get life() {
        return this._life;
    }

    set life(newLife) {
        this._life = newLife < 0 ? 0 : newLife;
    }
}

class Pokemon extends Character {
    constructor(name) {
        super(name);
        this.life = Math.floor(Math.random() * (150 - 80 + 1)) + 80;
        this.attack = Math.floor(Math.random() * (20 - 15 + 1)) + 15;
        this.defense = Math.floor(Math.random() * (9 - 5 + 1)) + 9;
        this.maxLife = this.life;
    }
}

class PokemonInimigo extends Character {
    constructor(nome) {
        super(nome);
        this.life = Math.floor(Math.random() * (150 - 80 + 1)) + 80;
        this.attack = Math.floor(Math.random() * (20 - 15 + 1)) + 15;
        this.defense = Math.floor(Math.random() * (9 - 5 + 1)) + 9;
        this.maxLife = this.life;
    }
}

class Log {
    list = [];
    constructor(listEl) {
        this.listEl = listEl;
    }

    addMessage(msg) {
        this.list.push(msg);
        this.render();
    }

    render() {
        this.listEl.innerHTML = '';
        let recentList = this.list.slice(-5);
        for (let i in recentList) {
            this.listEl.innerHTML += `<li>${recentList[i]}</li>`;
        }
    }
}


class Stage {
    isProcessing = false;
    currentTurn = 1;

    constructor(fighter1, fighter2, logObject) {
        this.fighter1 = fighter1;
        this.fighter2 = fighter2;

        this.fighter1El = document.querySelector(".lifebar2");
        this.fighter2El = document.querySelector(".lifebar1");
        
        this.log = logObject;
        
        this.attackButton1 = document.querySelector(".attack-button1");
        this.attackButton2 = document.querySelector(".attack-button2");
        
        this.victoryEl = document.querySelector("#victory-message"); 
        this.victoryEl1 = document.querySelector(".victory-message"); 
    }

    start() {
        this.update();
        this.checkTurn();
        
        if (this.attackButton1) {
            this.attackButton1.addEventListener("click", () => {
                if (this.currentTurn === 1 && !this.isProcessing) {
                    this.doAttack(this.fighter1, this.fighter2, pokemonImg2, pokemonImg1);
                }
            });
        }

        if (this.attackButton2) {
            this.attackButton2.addEventListener("click", () => {
                if (this.currentTurn === 2 && !this.isProcessing) {
                    this.doAttack(this.fighter2, this.fighter1, pokemonImg1, pokemonImg2);
                }
            });
        }
        
        if (this.victoryEl1) {
            this.victoryEl1.addEventListener("click", () => {
                this.victoryEl1.style.display = 'none';
                window.location.reload()
            });
        }
    }
    
    applyAnimation(attackingImg, attackedImg) {
        if (attackingImg) attackingImg.classList.add("atacando"); 
        if (attackedImg) attackedImg.classList.add("dano");

        setTimeout(() => {
            if (attackingImg) attackingImg.classList.remove("atacando");
            if (attackedImg) attackedImg.classList.remove("dano");
        }, 350);
    }

    doAttack(attacking, attacked, attackingImg, attackedImg) {
        this.isProcessing = true;
        this.applyAnimation(attackingImg, attackedImg); 

        if(attacking.life <= 0 || attacked.life <= 0) {
            this.update();
            this.isProcessing = false;
            return;
        }

        let attackFactor = (Math.random() * 2);
        let defenseFactor = (Math.random() * 2);
        let actualAttack = attacking.attack * attackFactor;
        let actualDefense = attacked.defense * defenseFactor;

        if (actualAttack > actualDefense) {
            attacked.life -= actualAttack;
            this.log.addMessage(`${attacking.name} causou ${actualAttack.toFixed(2)} de dano em ${attacked.name}.`);
        } else {
            actualAttack = 0;
            
            this.log.addMessage(`${attacked.name} defendeu o ataque de ${attacking.name} totalmente!`);

            if ((attacked.life) < attacked.maxLife) {
                let heal = attacked.maxLife * 0.05;
                let newLife = (attacked.life) + heal;
                
                if (newLife > attacked.maxLife) {
                    heal = attacked.maxLife - (attacked.life);
                    attacked.life = attacked.maxLife;
                } else {
                    attacked.life = newLife;
                }
                
                this.log.addMessage(`${attacked.name} recuperou ${heal.toFixed(2)} de vida ao defender o ataque.`);
            }
        }

        this.update();
        
        if (actualAttack > 10 || actualAttack < actualDefense){
            setTimeout(() => {
                if (attacked.life > 0) {
                    this.currentTurn = this.currentTurn === 1 ? 2 : 1;
                }
                this.checkTurn();
                this.isProcessing = false;
            }, 500);
        } else {
             setTimeout(() => {
                if (attacked.life > 0) {
                    this.currentTurn = this.currentTurn;
                    this.log.addMessage(`${attacking.name} causou pouco dano (${actualAttack.toFixed(2)}) - ${attacking.name} ganhou mais um turno.`);
                }
                this.checkTurn();
                this.isProcessing = false;
            }, 500);
        }
    }

    checkTurn() {
    const f1Dead = this.fighter1.life <= 0;
    const f2Dead = this.fighter2.life <= 0;

    if (this.attackButton1) this.attackButton1.disabled = f1Dead || f2Dead;
    if (this.attackButton2) this.attackButton2.disabled = f1Dead || f2Dead;

    if (f1Dead || f2Dead) return;

    if (this.currentTurn === 1) {
        this.attackButton1.disabled = false;
        this.attackButton2.disabled = true;
    } else {
        this.attackButton1.disabled = true;
        this.attackButton2.disabled = false;
    }
}

    update() {
        
        const nameEl1 = this.fighter1El ? this.fighter1El.querySelector(".name2") : null;
        if (nameEl1) nameEl1.innerHTML = `${this.fighter1.name} - ${this.fighter1.life.toFixed(2)} HP`;
        let f1pct = (this.fighter1.life / this.fighter1.maxLife) * 100;
        if (this.fighter1El) this.fighter1El.querySelector(".bar").style.width = `${f1pct}%`;

        const nameEl2 = this.fighter2El ? this.fighter2El.querySelector(".name1") : null;
        if (nameEl2) nameEl2.innerHTML = `${this.fighter2.name} - ${this.fighter2.life.toFixed(2)} HP`;
        let f2pct = (this.fighter2.life / this.fighter2.maxLife) * 100;
        if (this.fighter2El) this.fighter2El.querySelector(".bar").style.width = `${f2pct}%`;

        if (this.fighter1.life <= 0) {
            this.log.addMessage(`${this.fighter2.name} VENCEU A BATALHA!`);
            this.showVictoryMessage(`${this.fighter2.name.toUpperCase()} VENCEU! 👑`);
            this.checkTurn();
        } else if (this.fighter2.life <= 0) {
            this.log.addMessage(`${this.fighter1.name} VENCEU A BATALHA!`);
            this.showVictoryMessage(`${this.fighter1.name.toUpperCase()} VENCEU! 👑`);
            this.checkTurn();
        }
    }
    
    showVictoryMessage(message) {
        if (this.victoryEl) {
            this.victoryEl.querySelector('h1').innerHTML = message;
            this.victoryEl.style.display = 'flex';
        }
    }
}

let youPokemon = "";
let gameStage;
let poke1;
let poke2;

document.getElementById("go-fullscreen").addEventListener("click", async () => {
    const pokemonEscolhido = document.getElementById("pokeInput").value.toLowerCase();

    if (pokemonEscolhido === "") {
        alert("Digite um Pokémon!");
        return;
    }

    const dataAliado= await fetchPokemon(pokemonEscolhido);
    const alidoNome = dataAliado.name;
    youPokemon = alidoNome; 
    renderPokemon2(youPokemon);  
    
    const pokeInimigoID = Math.floor(Math.random() * 649) + 1;
    const dataInimigo = await fetchPokemon(pokeInimigoID);
    const inimigoNome = dataInimigo.name;
    renderPokemon1(pokeInimigoID);

    const poke1 = new Pokemon(youPokemon);
    const poke2 = new PokemonInimigo(inimigoNome);

    const logElement = document.querySelector("#log");
    const log = new Log(logElement);
    gameStage = new Stage(poke1, poke2, log);

    const elem = document.documentElement;

    if (elem.requestFullscreen) elem.requestFullscreen();
    else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
    else if (elem.msRequestFullscreen) elem.msRequestFullscreen();

    document.getElementById("tela-fullscreen").style.display = "none";
    document.getElementById("tela-jogo").style.display = "block";

    gameStage.start(); 
});


