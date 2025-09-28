const monsterSpriteBasePath = "/ninja/Actor/Monsters/"
const characterSpriteBasePath = "/ninja/Actor/Characters/"

function Monster (name, hp, mp, strength, intelligence, speed) {
	this.spritePath = monsterSpriteBasePath + name
	this.face = this.spritePath + '/Faceset.png'
	this.spritesheet = this.spritePath + '/spritesheet.png'
	this.name = name
	this.hp = hp
	this.mp = mp
	this.strength = strength
	this.intelligence = intelligence
	this.speed = speed
}

function Character (name, hp, mp, strength, intelligence, speed) {
	this.spritePath = characterSpriteBasePath + name
	this.face = this.spritePath + '/Faceset.png'
	this.spritesheet = this.spritePath + '/spritesheet.png'
	this.name = name
	this.hp = hp
	this.mp = mp
	this.strength = strength
	this.intelligence = intelligence
	this.speed = speed
}

const monsters = [
	new Monster ('Axolot', 10, 0, 3, 1, 1),
	new Monster ('AxolotBlue', 10, 5, 3, 1, 1),
	new Monster ('Bamboo', 10, 10, 10, 10, 10),
	new Monster ('BambooYellow', 10, 10, 10, 10, 10),
	new Monster ('Bear', 10, 10, 10, 10, 10),
	new Monster ('Beast', 10, 10, 10, 10, 10),
	new Monster ('Beast2', 10, 10, 10, 10, 10),
	new Monster ('BlueBat', 10, 10, 10, 10, 10),
	new Monster ('Butterfly', 10, 10, 10, 10, 10),
	new Monster ('ButterflyBlue', 10, 10, 10, 10, 10),
	new Monster ('Cyclope', 10, 10, 10, 10, 10),
	new Monster ('Cyclope2', 10, 10, 10, 10, 10),
	new Monster ('Dragon', 10, 10, 10, 10, 10),
	new Monster ('DragonYellow', 10, 10, 10, 10, 10),
	new Monster ('Eye', 10, 10, 10, 10, 10),
	new Monster ('Eye2', 10, 10, 10, 10, 10),
	new Monster ('Fish', 10, 10, 10, 10, 10),
	new Monster ('FishRed', 10, 10, 10, 10, 10),
	new Monster ('Flam', 10, 10, 10, 10, 10),
	new Monster ('Flam2', 10, 10, 10, 10, 10),
	new Monster ('GoldRacoon', 10, 10, 10, 10, 10),
	new Monster ('GreenOctopus', 10, 10, 10, 10, 10),
	new Monster ('GreyTrex', 10, 10, 10, 10, 10),
	new Monster ('HeartGreen', 10, 10, 10, 10, 10),
	new Monster ('KappaGreen', 10, 10, 10, 10, 10),
	new Monster ('KappaRed', 10, 10, 10, 10, 10),
	new Monster ('LanternGreen', 10, 10, 10, 10, 10),
	new Monster ('LanternRed', 10, 10, 10, 10, 10),
	new Monster ('Larva', 10, 10, 10, 10, 10),
	new Monster ('Larva2', 10, 10, 10, 10, 10),
	new Monster ('Lizard', 10, 10, 10, 10, 10),
	new Monster ('Lizard2', 10, 10, 10, 10, 10),
	new Monster ('Mole', 10, 10, 10, 10, 10),
	new Monster ('Mole2', 10, 10, 10, 10, 10),
	new Monster ('Mollusc', 10, 10, 10, 10, 10),
	new Monster ('Mollusc2', 10, 10, 10, 10, 10),
	new Monster ('Mouse', 10, 10, 10, 10, 10),
	new Monster ('MouseBlack', 10, 10, 10, 10, 10),
	new Monster ('Mushroom', 10, 10, 10, 10, 10),
	new Monster ('Mushroom2', 10, 10, 10, 10, 10),
	new Monster ('Octopus', 10, 10, 10, 10, 10),
	new Monster ('Octopus2', 10, 10, 10, 10, 10),
	new Monster ('Owl', 10, 10, 10, 10, 10),
	new Monster ('Owl2', 10, 10, 10, 10, 10),
	new Monster ('Racoon', 10, 10, 10, 10, 10),
	new Monster ('RedOctopus', 10, 10, 10, 10, 10),
	new Monster ('Reptile', 10, 10, 10, 10, 10),
	new Monster ('Reptile2', 10, 10, 10, 10, 10),
	new Monster ('Skull', 10, 10, 10, 10, 10),
	new Monster ('SkullBlue', 10, 10, 10, 10, 10),
	new Monster ('Slime', 10, 10, 10, 10, 10),
	new Monster ('Slime2', 10, 10, 10, 10, 10),
	new Monster ('Slime3', 10, 10, 10, 10, 10),
	new Monster ('Slime4', 10, 10, 10, 10, 10),
	new Monster ('Snake', 10, 10, 10, 10, 10),
	new Monster ('Snake2', 10, 10, 10, 10, 10),
	new Monster ('Snake3', 10, 10, 10, 10, 10),
	new Monster ('Snake4', 10, 10, 10, 10, 10),
	new Monster ('SpiderRed', 10, 10, 10, 10, 10),
	new Monster ('SpiderYellow', 10, 10, 10, 10, 10),
	new Monster ('Spirit', 10, 10, 10, 10, 10),
	new Monster ('Spirit2', 10, 10, 10, 10, 10),
	new Monster ('TRex', 10, 10, 10, 10, 10),
	new Monster ('YellowsBat', 10, 10, 10, 10, 10),
]

const characters = [
	new Character ('Boy', 10, 10, 10, 10, 10),
	new Character ('CamouflageGreen', 10, 10, 10, 10, 10),
	new Character ('CamouflageRed', 10, 10, 10, 10, 10),
	new Character ('Cavegirl', 10, 10, 10, 10, 10),
	new Character ('Cavegirl2', 10, 10, 10, 10, 10),
	new Character ('CaveLion', 10, 10, 10, 10, 10),
	new Character ('CaveLion2', 10, 10, 10, 10, 10),
	new Character ('Caveman', 10, 10, 10, 10, 10),
	new Character ('Caveman2', 10, 10, 10, 10, 10),
	new Character ('Child', 10, 10, 10, 10, 10),
	new Character ('DemonGreen', 10, 10, 10, 10, 10),
	new Character ('DemonRed', 10, 10, 10, 10, 10),
	new Character ('EggBoy', 10, 10, 10, 10, 10),
	new Character ('EggGirl', 10, 10, 10, 10, 10),
	new Character ('Eskimo', 10, 10, 10, 10, 10),
	new Character ('FighterRed', 10, 10, 10, 10, 10),
	new Character ('FighterWhite', 10, 10, 10, 10, 10),
	new Character ('Flam', 10, 10, 10, 10, 10),
	new Character ('GladiatorBlue', 10, 10, 10, 10, 10),
	new Character ('GoldStatue', 10, 10, 10, 10, 10),
	new Character ('GreenPig', 10, 10, 10, 10, 10),
	new Character ('Hunter', 10, 10, 10, 10, 10),
	new Character ('Inspector', 10, 10, 10, 10, 10),
	new Character ('Knight', 10, 10, 10, 10, 10),
	new Character ('KnightGold', 10, 10, 10, 10, 10),
	new Character ('Lion', 10, 10, 10, 10, 10),
	new Character ('LionBoy', 10, 10, 10, 10, 10),
	new Character ('LionOrange', 10, 10, 10, 10, 10),
	new Character ('LionYellow', 10, 10, 10, 10, 10),
	new Character ('ManGreen', 10, 10, 10, 10, 10),
	new Character ('MaskFrog', 10, 10, 10, 10, 10),
	new Character ('MaskGoldRacoon', 10, 10, 10, 10, 10),
	new Character ('MaskRacoon', 10, 10, 10, 10, 10),
	new Character ('Master', 10, 10, 10, 10, 10),
	new Character ('Monk', 10, 10, 10, 10, 10),
	new Character ('Monk2', 10, 10, 10, 10, 10),
	new Character ('Monkey', 10, 10, 10, 10, 10),
	new Character ('MonkeyBoxerBlue', 10, 10, 10, 10, 10),
	new Character ('MonkeyBoxerRed', 10, 10, 10, 10, 10),
	new Character ('NinjaBlue', 10, 10, 10, 10, 10),
	new Character ('NinjaBlue2', 10, 10, 10, 10, 10),
	new Character ('NinjaBomb', 10, 10, 10, 10, 10),
	new Character ('NinjaDark', 10, 10, 10, 10, 10),
	new Character ('NinjaEskimo', 10, 10, 10, 10, 10),
	new Character ('NinjaGray', 10, 10, 10, 10, 10),
	new Character ('NinjaGreen', 10, 10, 10, 10, 10),
	new Character ('NinjaMageBlack', 10, 10, 10, 10, 10),
	new Character ('NinjaMageOrange', 10, 10, 10, 10, 10),
	new Character ('NinjaMasked', 10, 10, 10, 10, 10),
	new Character ('NinjaRed', 10, 10, 10, 10, 10),
	new Character ('NinjaRed2', 10, 10, 10, 10, 10),
	new Character ('NinjaYellow', 10, 10, 10, 10, 10),
	new Character ('Noble', 10, 10, 10, 10, 10),
	new Character ('OldMan', 10, 10, 10, 10, 10),
	new Character ('OldMan2', 10, 10, 10, 10, 10),
	new Character ('OldMan3', 10, 10, 10, 10, 10),
	new Character ('OldWoman', 10, 10, 10, 10, 10),
	new Character ('Pig', 10, 10, 10, 10, 10),
	new Character ('Princess', 10, 10, 10, 10, 10),
	new Character ('RedGladiator', 10, 10, 10, 10, 10),
	new Character ('RedNinja3', 10, 10, 10, 10, 10),
	new Character ('RobotCamouflage', 10, 10, 10, 10, 10),
	new Character ('RobotGreen', 10, 10, 10, 10, 10),
	new Character ('RobotGrey', 10, 10, 10, 10, 10),
	new Character ('Samurai', 10, 10, 10, 10, 10),
	new Character ('SamuraiBlue', 10, 10, 10, 10, 10),
	new Character ('SamuraiRed', 10, 10, 10, 10, 10),
	new Character ('Shaman', 10, 10, 10, 10, 10),
	new Character ('ShamanLion', 10, 10, 10, 10, 10),
	new Character ('Skeleton', 10, 10, 10, 10, 10),
	new Character ('SkeletonDemon', 10, 10, 10, 10, 10),
	new Character ('SorcererBlack', 10, 10, 10, 10, 10),
	new Character ('SorcererOrange', 10, 10, 10, 10, 10),
	new Character ('Spirit', 10, 10, 10, 10, 10),
	new Character ('Statue', 10, 10, 10, 10, 10),
	new Character ('Statue', 10, 10, 10, 10, 10),
	new Character ('Sultan', 10, 10, 10, 10, 10),
	new Character ('Sultan2', 10, 10, 10, 10, 10),
	new Character ('Tengu', 10, 10, 10, 10, 10),
	new Character ('Tengu2', 10, 10, 10, 10, 10),
	new Character ('Vampire', 10, 10, 10, 10, 10),
	new Character ('Villager', 10, 10, 10, 10, 10),
	new Character ('Villager2', 10, 10, 10, 10, 10),
	new Character ('Villager3', 10, 10, 10, 10, 10),
	new Character ('Villager4', 10, 10, 10, 10, 10),
	new Character ('Villager5', 10, 10, 10, 10, 10),
	new Character ('Woman', 10, 10, 10, 10, 10),
]

const facing = {
	down: 0,
	up: 1,
	left: 2,
	right: 3
}

function Action (owner, targets, name, effect) {
	this.owner = owner
	this.targets = targets
	this.name = name
	this.effect = effect // expected to be a function
	this.speed = 0 // set by game master
}

// targets are expected to an array of Fighters

function AttackEffect (owner, targets) {
	function GetDamage (owner, target) {
		let strDiff = owner.strength - (target.strength * .33)
		
		if (strDiff <= 1) { return 1 }
		
		// Get a random range between the owner's strength and their weakened strength
		return Math.ceil((Math.random() * owner.strength - strDiff) + strDiff)
	}
	
	targets.forEach ((target) => {
		let dmg = GetDamage(owner, target);
		
		console.log (owner.name, 'is attacking', target.name, 'for', dmg, 'damage!')
		target.ApplyDamage(dmg)
	})
}

function DefenseEffect(owner, targets) {
	console.log (owner.name, 'is defending')
	owner.hp = owner.maxHp
}

export default function Fighter (data) {

	// Constructor data massaging
	if (!data) {data = {}}

	var config = new Monster("Pig", 1, 1, 1, 1, 1)

	if (data.character)
	{
		var randCharacterIndex = Math.floor(Math.random() * characters.length);
		config = characters [randCharacterIndex]
	}
	else if (data.monster)
	{
		var randMonsterIndex = Math.floor(Math.random() * monsters.length);
		config = monsters [randMonsterIndex]
	}
	
	// Properties
	this.name = config.name
	this.hp = config.hp
	this.hpMax = config.hp
	this.mp = config.mp
	this.mpMax = config.mp
	this.strength = config.strength
	this.intelligence = config.intelligence
	this.speed = config.speed

	this.face = config.face
	this.spritesheet = config.spritesheet
	
	this.selectedAction = {}
	
	this.possibleActions = [
		'attack',
		'defend'
	]
	
	// Methods
	this.GetFace = () => {
		let imgTag = document.createElement('img')
		imgTag.src = this.face
		return imgTag
	}

	this.GetSprite = () => {
		// figure out how I want to do sprites
		console.log ('Getting sprite from spritesheet')
	}
	
	// For now always returns attack
	this.PickRandomAction = (possibleTargets) => {
		this.ChooseAttack(possibleTargets)
	}
	
	this.ApplyDamage = (damage) => {
		this.hp -= damage
		
		if (this.hp < 0) { this.hp = 0 }
		
		if (this.hp == 0) {
			console.log (this.name, ' has fallen')
			
			// exit combat somehow
		}
	}
	
	this.ChooseAttack = (possibleTargets) => {
		
		let randomTargetIndex = Math.floor(Math.random() * possibleTargets.length) 
		let randomTarget = possibleTargets[randomTargetIndex]
		let selectedAction = new Action(this, [randomTarget], "Attack", AttackEffect)
		this.selectedAction = selectedAction
		this.selectedAction.speed = Math.ceil(
				(Math.random() * this.speed - (this.speed * .5) + this.speed * .5)
			)
	}
	
	this.ChooseDefense = () => {
		console.log('choosing defend')
		let selectedAction = new Action(this, [], "Defend", DefenseEffect)
		this.selectedAction = selectedAction
		this.selectedAction.speed = Math.ceil(
				(Math.random() * this.speed - (this.speed * .5) + this.speed * .5)
			)
	}
	
		// Returns an html node structure for controlling this fighter
	this.GetControlUi = (possibleTargets) => {
		let divTag = document.createElement('div')
		
		let attackButton = document.createElement('button')
		attackButton.innerHTML = "Attack"
		attackButton.onclick = () => this.ChooseAttack(possibleTargets)
		
		let defendButton = document.createElement('button')
		defendButton.innerHTML = "Defend"
		defendButton.onclick = () => this.ChooseDefense()
		
		divTag.innerHTML = `
			<div>
				<p>${this.name}</p>
				<p>HP: ${this.hpMax} / ${this.hp}</p>
				<p>MP: ${this.mpMax} / ${this.mp}</p>
			</div>
			<div name="command-area">
			</div>
		`
		
		divTag.querySelector('[name="command-area"]').appendChild(attackButton)
		divTag.querySelector('[name="command-area"]').appendChild(defendButton)
		
		return divTag
	}
}