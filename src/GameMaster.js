import Fighter from './Fighter.js'

export default function GameMaster (data) {

	// Properties
	this.TurnOrder = []
	this.monsterParty = []
	this.playerParty = []
	this.player = data.player
	this.currentRound = 0
	
	this.htmlSelectors = data.htmlSelectors
	this.ui = {
		arenaPartySide: document.querySelector (this.htmlSelectors.arenaPartySide),
		arenaMonsterSide: document.querySelector (this.htmlSelectors.arenaMonsterSide),
		monsterFaces: document.querySelector (this.htmlSelectors.monsterFaces),
		partyFaces: document.querySelector (this.htmlSelectors.partyFaces),
		fighterUiArea: document.querySelector (this.htmlSelectors.fighterUiArea),
		roundTracker: document.querySelector (this.htmlSelectors.roundTracker)
	}

	// Methods
	this.OnActionSubmitted = (action) => {
	
		console.log ("Action Submitted")
		// assign action speed
		// determine speed of action based on owner speed and rng
		// put action into turn order based on speed
		// roll 50/50 in case of tie
		// 
	}

	this.OnTurnStart = () => {
		console.log ("Turn started, picking monster actions")
	}
	
	this.ClearChildren = (domNode) => {
		while (domNode.firstChild)
		{
			domNode.removeChild(domNode.firstChild)
		}
	}
	
	this.ClearArena = () => {
		this.ClearChildren(this.ui.monsterFaces)
		this.ClearChildren(this.ui.partyFaces)
		this.ClearChildren(this.ui.fighterUiArea)
	}

	this.StartNewCombat = () => {
		this.ClearArena()
		
		if (this.player.Party.length == 0)
		{
			console.log ("can't start combat without party")
			return
		}
		
			// Make monsters to fight
		this.monsterParty = []
		let monsterCount = Math.ceil(Math.random() * 9)
		for (let i = 0; i < monsterCount; i++)
		{
			let mon = new Fighter({monster: true})
			this.monsterParty.push(mon);
			this.ui.monsterFaces.appendChild(mon.GetFace())
		}
		
			// Show player's party
		for (let i = 0; i < this.player.Party.length; i++)
		{
			let face = this.player.Party [i].GetFace();
			this.ui.partyFaces.appendChild(face);
		}
		
			// Store player's current party
		this.playerParty = []
		this.player.Party.forEach((fighter) => this.playerParty.push(fighter))
		this.player.CurrentFighterIndex = 0
		
		this.StartCombatTurn();
	}
	
	this.StartCombatTurn = () => {
		this.currentRound++
		
		this.ui.roundTracker.innerHTML = `Round ${this.currentRound}`
		// pick monster actions
		this.TurnOrder = []
		
		this.monsterParty.forEach ((fighter) => {
			fighter.PickRandomAction(this.playerParty)
			
			fighter.selectedAction.speed = Math.ceil(
				(Math.random() * fighter.speed - (fighter.speed * .5) + fighter.speed * .5)
			)
			
			this.TurnOrder.push(fighter);
		})
		
		this.player.CurrentFighterIndex = 0
		this.PickNextFighterMove()
	}
	
	this.PickNextFighterMove = () => {
		if (this.player.CurrentFighterIndex >= this.player.Party.length)
		{
			// execute turn
			this.ClearChildren(this.ui.fighterUiArea)
			this.ResolveCombatTurn();
			return
		}
		
		// Show UI for controlling first party memeber
		let currentFighter = this.player.Party [this.player.CurrentFighterIndex]
		let fighterUi = currentFighter.GetControlUi(this.monsterParty)
		this.ClearChildren(this.ui.fighterUiArea)
		this.ui.fighterUiArea.appendChild(fighterUi)
		this.player.CurrentFighterIndex++; // data management has completely lost the thread, but I just need this working.
		
		fighterUi.querySelectorAll('button')
			.forEach ((element) => {
				element.addEventListener('click', () => {
					this.PickNextFighterMove();
					
					if (!this.TurnOrder.includes(currentFighter))
					{
						this.TurnOrder.push(currentFighter)
					}
				})
		})
	}
	
	this.ResolveCombatTurn = () => {
		// re-order turn order based on action speed
		this.TurnOrder.sort((a, b) => a.selectedAction.speed - b.selectedAction.speed)
		
		this.TurnOrder.forEach ((fighter) => {
			let owner = fighter.selectedAction.owner
			let targets = fighter.selectedAction.targets
			fighter.selectedAction.effect (owner, targets)
		})
		
		this.StartCombatTurn()
	}

	// One-time setup
	document
	  .querySelector (this.htmlSelectors.startNewCombat)
	  .addEventListener('click', this.StartNewCombat) 
}