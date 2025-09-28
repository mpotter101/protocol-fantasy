import './style.css'
import princessFace from '/ninja/Actor/Characters/Princess/Faceset.png'
import viteLogo from '/vite.svg'
import { setupCounter } from './counter.js'

import GameMaster from './GameMaster.js'
import Player from './Player.js'

console.log (GameMaster);

document.querySelector('#app').innerHTML = `
  <div>
    <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
      <img src="${princessFace}" class="logo vanilla" />
    </a>
    <h1>Protocol Fantasy</h1>
    <div>
      <p>Create Your Party</p>
      <div class="card">
        <button id="add-party-member" type="button">Add Party Member</button>
        <p> <span id="current-party-count">0</span> of <span id="max-party-count">0</span> party members </p>
      </div>
      <div id="party-area">
      </div>
    </div>
    <div>
      <p> Combat Arena </p>
      <div class="card">
        <button id="new-combat" type="button">Start New Combat</button>
      </div>
      
      <div>
        <span id="monster-faces"></span> <span> vs </span> <span id="party-faces"></span>
      </div>
      
      <div>
        <div id="monster-side"></div>
      </div>
      
      <div>
        <div id="party-side"></div>
      </div>
      
      <div>
        <p id="round-tracker">Waiting To Begin...</p>
        <div id="fighter-ui-area"></div>
      </div>
    </div>
  </div>
`

window.player = new Player({
  htmlSelectors: {
    addPartyMember: '#add-party-member',
    partyArea: '#party-area',
    currentPartyCount: '#current-party-count',
    maxPartyCount: '#max-party-count',
    fighterUiArea: '#fighter-ui-area'
  }
});

window.gameMaster = new GameMaster({
  player: player,
  htmlSelectors: {
    startNewCombat: '#new-combat',
    arenaPartySide: '#party-side',
    arenaMonsterSide: '#monster-side',  
    monsterFaces: '#monster-faces',
    partyFaces: '#party-faces',
    fighterUiArea: '#fighter-ui-area',
    roundTracker: '#round-tracker'
  }
});

// Allow user to start a new combat
  // Allow user to pick actions for their party members
  // Player and Monster Actions play out
  // new turn