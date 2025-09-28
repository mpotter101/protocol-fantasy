import Fighter from './Fighter.js'

export default function Player (data) {

	// Properties
	this.Party = []
	this.MaxPartySize = 4
	
	this.htmlSelectors = data.htmlSelectors
	this.ui = {
		partyArea: document.querySelector(this.htmlSelectors.partyArea),
		currentPartyCount: document.querySelector(this.htmlSelectors.currentPartyCount),
		maxPartyCount: document.querySelector(this.htmlSelectors.maxPartyCount),
		fighterUiArea: document.querySelector(this.htmlSelectors.fighterUiArea)
	}

		// Determines who's UI to show when picking an action for the turn
	this.CurrentFighterIndex = 0

	// Methods
	this.AddNewFighter = (fighterData) => {
		if (this.Party.length >= this.MaxPartySize)
		{
			console.log ("Party is full.")
			return
		}
		
		var myFighter = new Fighter({character: true});
		this.Party.push(myFighter);
		
		this.ui.currentPartyCount.innerHTML = this.Party.length
		//console.log ('New fighter: ', myFighter.GetFace())
		this.ui.partyArea.appendChild(myFighter.GetFace())
	}

	this.RemoveFighter = (fighterIndex) => {
		console.log ("Player is removing fighter from their party")
	}

	this.ShowFighterUi = () => {
		console.log ("Showing ui for fighter: ", this.CurrentFighterIndex)
		let fighterUi = this.Party [this.CurrentFighterIndex].GetControlUi()
		this.ui.fighterUiArea.appendChild(fighterUi)
	}

	// One-time setup
		// Add event listener to add party member button
	document
	  .querySelector(this.htmlSelectors.addPartyMember)
	  .addEventListener('click', this.AddNewFighter)
	
		// Initialize Party Tracker
	this.ui.currentPartyCount.innerHTML = "0"
	this.ui.maxPartyCount.innerHTML = this.MaxPartySize
}