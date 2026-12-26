const enemyDetails = {
  "amethy": {
    "name": "Amethy",
    "level": "2",
    "floors": "5\u201314",
    "ability": "Each turn, the area painted by the player's first Paint Card immediately becomes Amethy's. On its turn, Amethy paints five random playable cells that it does not already own.",
    "story": "Amethy never steals an idea. It only steals the first splash of paint.",
    "passive": "Each turn, the area painted by your first Paint Card becomes its territory. The passive is consumed even if that card only removes Defense.",
    "patterns": [
      "Paints five random non-owned cells."
    ],
    "type": "Normal"
  },
  "blobber": {
    "name": "Blobber",
    "level": "1",
    "floors": "6\u201314",
    "ability": "Paints one of the map's three full horizontal channels or three full vertical channels. Blobber prioritizes the channel with the most player-owned cells, then the fewest neutral cells.",
    "story": "Water slimes live by the lake, so clear that animals try to drink them. Flaura are the worst: they mistake them for dew and end up fighting the slimes.\nOh, now I'm cross just telling you! The nerve! I'll go give those Flaura a scolding. Back shortly!",
    "passive": "None",
    "patterns": [
      "Paints the full row or column that reclaims the most player cells."
    ],
    "type": "Normal"
  },
  "chester": {
    "name": "Chester",
    "level": "1",
    "floors": "8\u201314",
    "ability": "Alternates between painting three 2x2 areas and painting one 1x7 line. Chester chooses the combination that produces the largest ownership advantage.",
    "story": "There are some mean chestnut burrs in the forest, you know. They're called Chesters, and all they do is sit quietly on the ground. What makes them mean, you ask? Well, they say Chesters enjoy watching other animals step on them and yelp in pain.\nBut what if the Chesters really were just sitting there and the other animals gave them a nasty reputation for nothing?",
    "passive": "None",
    "patterns": [
      "Paints three 2\u00d72 areas one after another.",
      "Next turn: paints a 1\u00d77 line."
    ],
    "type": "Normal"
  },
  "citrina": {
    "name": "Two Citrinas",
    "level": "2",
    "floors": "10\u201314",
    "ability": "Two Citrinas act separately. Each chooses either a 2x2 area or a 1x6 line. While their combined territory is ahead, they prioritize empty cells; while behind, they prioritize player cells. The battle ends only when both territories are gone.",
    "story": "They agree on every strategy except which one of them thought of it first.",
    "passive": "Only loses when every enemy territory is gone.",
    "patterns": [
      "Paints a 2\u00d72 area.",
      "Paints a 1\u00d76 line."
    ],
    "type": "Normal"
  },
  "flaura": {
    "name": "Flaura",
    "level": "1",
    "floors": "2\u20136",
    "ability": "Paints a 3x3 square. Flaura first targets a completely empty 3x3 area. If none exists, it chooses the area that captures the most player-owned cells. If every complete 3x3 area is already hers, she paints up to nine useful cells elsewhere.",
    "story": "These thriving pink flowers fancy themselves the world's prettiest. Every other species is ugly to them. Even you would be a hideous monster in their eyes, you know.\nIf you want to pass, bring a mirror. They'll be too busy admiring themselves to spare you a glance.",
    "passive": "None",
    "patterns": [
      "Paints a 3\u00d73 area. Prioritizes completely empty areas."
    ],
    "type": "Normal"
  },
  "flaurachester": {
    "name": "Flaura & Chester",
    "level": "1",
    "floors": "11\u201314",
    "ability": "Flaura and Chester act separately. Flaura paints a 3x3 square, while Chester alternates between three 2x2 areas and one 1x7 line. An enemy is defeated when none of its own cells remain.",
    "story": "I wonder how Chester and Flaura ended up on the same team. Neither Chesters nor Flauras are much for making friends with other creatures. Could these two be mutants? From what I hear, they bicker quite a lot. Then again, what are true friends for if you can't have a scrap now and then?",
    "passive": "None",
    "patterns": [
      "Flaura paints a 3\u00d73 area.",
      "Chester paints three 2\u00d72 areas one after another.",
      "Chester alternates with a 1\u00d77 line."
    ],
    "type": "Normal"
  },
  "gemi": {
    "name": "Gemi",
    "level": "2",
    "floors": "2\u20134",
    "ability": "Paints a radius-1 cross in the position that captures the most player-owned cells. Only the center of each initial cross has Spread. Every cell painted by Gemi has Spread.",
    "story": "Gemi insists that it is a polished gemstone, even though nobody has ever seen it sit still long enough to polish.",
    "passive": "Every cell it paints has Spread.",
    "patterns": [
      "Paints a radius-1 cross. Every painted cell has Spread."
    ],
    "type": "Normal"
  },
  "glider": {
    "name": "Glider",
    "level": "2",
    "floors": "7\u201314",
    "ability": "Twice each turn, paints a full row or column across gaps, then sets the Defense of its cells in that line to 1. Its starting cell is Fixed.",
    "story": "Glider travels in straight lines and leaves a guarded trail.",
    "passive": "None",
    "patterns": [
      "Twice, paints a full row or column across gaps and sets its cells' Defense to 1."
    ],
    "type": "Normal"
  },
  "grandmastar": {
    "name": "Grandmastar",
    "level": "2",
    "floors": "10\u201314",
    "ability": "Cycles through three adaptive patterns: paints five 2x2 areas; paints a connected group of eight cells and grants each painted cell 1 Defense; then paints nine individual cells and grants Spread on odd-numbered hits. The nine individual hits always prioritize player cells. For the first two patterns, it prioritizes neutral cells while ahead and player cells otherwise. Its paint ignores player Defense and suppresses player Spread, but cannot capture Fixed cells.",
    "story": "Grandmastar claims every move was calculated nine turns ago, including the moves it changes its mind about.",
    "passive": "Its paint ignores player Defense and suppresses player Spread. Fixed cells remain protected.",
    "patterns": [
      "Paints five 2\u00d72 areas in sequence.",
      "Paints eight connected cells and grants them 1 Defense.",
      "Paints nine individual cells, prioritizing player cells. Hits 1, 3, 5, 7, and 9 grant Spread."
    ],
    "type": "Elite"
  },
  "hyperflaura": {
    "name": "Hyper Flaura",
    "level": "1",
    "floors": "15",
    "ability": "Cycles through three actions: paints three 3x3 squares using Flaura's targeting rules; paints six 2x2 areas that prioritize player cells, switching to isolated single cells when no 2x2 area can gain territory; then paints every cell surrounding its territory. When the player uses the same card type again during a turn, each repeat costs 10 additional Gold.",
    "story": "Hyper Flaura claims its enormous eye can recognize beauty at a glance. Unfortunately, it has been staring at the player for quite a while without reaching a conclusion.",
    "passive": "Repeating a card type costs 10 additional Gold.",
    "patterns": [
      "Paints three 3\u00d73 areas one after another.",
      "Paints six 2\u00d72 areas one after another.",
      "Paints every non-owned cell surrounding its territory."
    ],
    "type": "Boss"
  },
  "jemerald": {
    "name": "Jemerald",
    "level": "2",
    "floors": "5\u201310",
    "ability": "At the start of its turn, every owned cell gains 1 Defense. It then paints every non-owned cell orthogonally adjacent to its territory, and every newly painted cell gains 1 Defense.",
    "story": "Jemerald calls defense a form of good posture and refuses to slouch.",
    "passive": "At the start of its turn, every owned cell gains 1 Defense.",
    "patterns": [
      "Paints every non-owned orthogonal neighbor of its territory; every painted cell gains 1 Defense."
    ],
    "type": "Normal"
  },
  "mayple": {
    "name": "Mayple",
    "level": "1",
    "floors": "2\u20134",
    "ability": "Paints every playable cell orthogonally adjacent to any cell Mayple currently owns. Its territory spreads outward from all existing edges at once.",
    "story": "Mayple are mostly mild, but some paint everything red, insisting it's the finest color.\nTheir researchers wear red and even dye their fur, so I hear.\n\u2026Just don't wear green and say, \"I prefer this color!\" I'd rather not learn what happens next.",
    "passive": "None",
    "patterns": [
      "Expands into every non-owned cell neighboring its territory."
    ],
    "type": "Normal"
  },
  "megachester": {
    "name": "Mega Chester",
    "level": "1",
    "floors": "15",
    "ability": "Cycles through expanding thorn rings. First it paints two 3x3 borders, then one 5x5 border, then one 7x7 border. Each ring chooses the position that captures the most player cells. Whenever one player card captures at least five Mega Chester cells, up to three remaining undefended cells gain 1 Defense.",
    "story": "Unlike an ordinary Chester, Mega Chester does not wait for someone to step on it. It rolls over and arranges the accident itself.",
    "passive": "When one card captures at least 5 of its cells, up to 3 random remaining cells without Defense gain 1 Defense.",
    "patterns": [
      "Paints two 3\u00d73 borders one after another.",
      "Then paints a 5\u00d75 border.",
      "Then paints a 7\u00d77 border."
    ],
    "type": "Boss"
  },
  "megaflaura": {
    "name": "Mega Flaura",
    "level": "1",
    "floors": "7\u201314",
    "ability": "Paints two 3x3 squares on each turn. While Mega Flaura is alive, the player cannot play the same card type more than once during a single turn.",
    "story": "Remember those noisy Flauras? They say some of them eventually evolve into Mega Flauras. They're so taken with their own taste that they think they're elegant and refined. Most folks reckon evolving only made them louder.",
    "passive": "The same card type cannot be played twice in one turn.",
    "patterns": [
      "Paints two 3\u00d73 areas one after another."
    ],
    "type": "Elite"
  },
  "megawendy": {
    "name": "Mega Wendy",
    "level": "1",
    "floors": "15",
    "ability": "Paints seven separate 1x2 areas. After painting, two of those cells become Fixed. Whenever Mega Wendy captures a player-owned cell, it steals 1 Gold and holds it. Defeating Mega Wendy returns all Gold held this way.",
    "story": "Mega Wendy calls the missing Gold a temporary atmospheric storage fee.",
    "passive": "Steals 1 Gold whenever it captures one of your cells. Defeating it returns all Gold held this way.",
    "patterns": [
      "Paints seven separate 1\u00d72 areas, then fixes two of the painted cells."
    ],
    "type": "Boss"
  },
  "moley": {
    "name": "Moley",
    "level": "1",
    "floors": "7\u201314",
    "ability": "Alternates between placing up to 8 burrows and firing from every burrow. New burrows avoid sharing a row or column with another burrow. Each burrow paints a straight line in its best orthogonal direction, skipping gaps in the board, then disappears.",
    "story": "Moley keeps watch over a maze of narrow tunnels.",
    "passive": "Burrows disappear when their cells are captured or neutralized.",
    "patterns": [
      "Installs 8 burrows, prioritizing cells that do not share a row or column with another burrow.",
      "Each burrow paints its most advantageous orthogonal ray to the edge, then disappears. Rays cross gaps."
    ],
    "type": "Elite"
  },
  "mossy": {
    "name": "Mossy",
    "level": "1",
    "floors": "5\u201310",
    "ability": "Paints a connected cluster of seven cells, choosing the cluster that creates the greatest ownership advantage.",
    "story": "Fearsome things ride the wind, you know. Moss favors damp places, but sends tiny spores far afield. Together, even an elephant cannot best them.\nThey usually fly in swarms. Why is this one alone? Lost its way? \u2026Surely the others haven't shunned it?",
    "passive": "None",
    "patterns": [
      "Paints a connected cluster of seven cells."
    ],
    "type": "Normal"
  },
  "mushy": {
    "name": "Mushy",
    "level": "2",
    "floors": "7\u201310",
    "ability": "Twice each turn, paints the full horizontal row or vertical column that best disrupts the player. All cells painted by those two actions then become Fixed. The full middle row begins as Fixed Mushy territory.",
    "story": "Mushy says the spots on its cap are windows. Nobody has been brave enough to ask what is looking through them.",
    "passive": "None",
    "patterns": [
      "Paints a full row or column. After the second paint, cells painted by both actions become Fixed."
    ],
    "type": "Normal"
  },
  "papastar": {
    "name": "Papa Star",
    "level": "1",
    "floors": "7\u201314",
    "ability": "Papa Star does not lose when it has no cells, and claiming an empty cell for the first time grants only 3 Gold instead of 5 during this battle. It cycles through three actions: painting a full row and column plus a separate 4x4 area; granting 1 Defense to every owned cell; then consuming 1 Defense from defended cells to paint their orthogonal neighbors. Defeat it by filling the board while owning more cells than Papa Star.",
    "story": "All sorts of things happen up in the sky, you know. I hear one father got so fed up with his wife's nagging that he ran away from home. Good heavens, he has kids and he's still out there wandering? Get ready to call his wife, would you? That way we can tell her where the old fellow is.",
    "passive": "Does not lose when all its cells are removed. First-claim Gold from empty cells is reduced to 3.",
    "patterns": [
      "Paints a full row and column, then a separate 4\u00d74 area.",
      "Grants 1 Defense to every owned cell.",
      "Consumes Defense to paint neighboring cells."
    ],
    "type": "Elite"
  },
  "ribbit": {
    "name": "Ribbit",
    "level": "2",
    "floors": "15",
    "ability": "Paints a 2x2 area, then takes a random player-owned cell and all player-owned cells connected to it orthogonally, ignoring Defense. The target changes whenever the player plays a card. Fixed cells remain protected.",
    "story": "Ribbit claims connected territory with a single leap.",
    "passive": "Each player turn, the first 3 of its cells you capture each trigger a 2\u00d72 paint.",
    "patterns": [
      "Paints a 2\u00d72 area, then takes a random player cell and all orthogonally connected player cells."
    ],
    "type": "Boss"
  },
  "ruby": {
    "name": "Ruby",
    "level": "2",
    "floors": "3\u20139",
    "ability": "Paints the 2x2 area that best disrupts the player. The four cells in the center begin Fixed: they cannot be captured, neutralized, or removed. After the player completes two cards in a turn, Ruby immediately ends that turn.",
    "story": "Ruby thinks every good plan should be short, rigid, and over before anyone gets a third idea.",
    "passive": "Your turn ends after you play 2 cards.",
    "patterns": [
      "Paints a 2\u00d72 area."
    ],
    "type": "Normal"
  },
  "shapira": {
    "name": "Shapira",
    "level": "2",
    "floors": "5\u201314",
    "ability": "On its turn, Shapira attempts three card uses from the player's Draw Pile. Paint Cards fully resolve, including follow-up effects, then move to the Discard Pile. Each missing Paint Card use Exhausts an Option Card instead. An empty Draw Pile ends the action.",
    "story": "Shapira insists borrowing paint without asking is simply an advanced form of color theory.",
    "passive": "Attempts 3 uses from your Draw Pile. Paint Cards fully resolve and are discarded; missing Paint Cards Exhaust Option Cards.",
    "patterns": [
      "Shapira's pattern depends on the cards in your deck."
    ],
    "type": "Normal"
  },
  "snek": {
    "name": "Snek",
    "level": "1",
    "floors": "4",
    "ability": "Paints a 1x5 line, then paints a 1x3 line. Each line prioritizes the position that captures the most player-owned cells.",
    "story": "Only the long green snakes are absent from our village. Once our neighbors, they were banished after an unhappy affair. Snek seems to be their descendant.\nPerhaps he resents us still. If you meet him, give him a hug. Let's show him our love.",
    "passive": "None",
    "patterns": [
      "Paints a 1\u00d75 line, then a 1\u00d73 line."
    ],
    "type": "Normal"
  },
  "stoner": {
    "name": "Stoner",
    "level": "1",
    "floors": "9\u201314",
    "ability": "Paints an X-shaped pattern extending two cells diagonally from its center. Every Stoner-owned cell hit by the pattern finishes the action with 1 Defense. Its starting cells also begin with 1 Defense.",
    "story": "I hear the forest is full of rocks called Stoners, so lazy they don't even move. What's that? Rocks don't usually move? Hmm... I suppose the world's changed quite a bit. Anyway, Stoners reckon moving is for creatures that haven't found a comfortable spot. So, fancy going out and kicking a few rocks later?",
    "passive": "None",
    "patterns": [
      "Paints an X-shaped pattern. Every painted cell gains 1 Defense."
    ],
    "type": "Normal"
  },
  "ted": {
    "name": "Ted",
    "level": "1",
    "floors": "0",
    "ability": "On his turn, Ted paints three connected cells in a straight line or an L shape. He prioritizes patterns containing player-owned cells. If the player owns no cells, he targets empty cells instead.",
    "story": "Barely grown up, Ted already fancies himself a pillar of the village. Quite the busybody, that lad. He's good at painting battles, but quietly goes easy on the villagers. Well, he thinks nobody notices, at any rate.\nStill, keep your hands off his acorns. The other day I merely tried to dust one off, and goodness me! That was when I first learned how fierce a squirrel's teeth can be.",
    "passive": "None",
    "patterns": [
      "Paints three cells in a line.",
      "Paints three cells in an L shape."
    ],
    "type": "Normal"
  },
  "wendy": {
    "name": "Wendy",
    "level": "1",
    "floors": "10\u201314",
    "ability": "Paints five separate 1x2 areas, choosing each pair to create the greatest ownership advantage.",
    "story": "Wendy becomes offended whenever someone calls it a tornado. It prefers the term 'highly organized air.'",
    "passive": "None",
    "patterns": [
      "Paints five separate 1\u00d72 areas one after another."
    ],
    "type": "Normal"
  },
  "trashmania": {
    "name": "Trashmania",
    "level": "2",
    "floors": "15",
    "ability": "At battle start, adds 10 random Trash cards to your draw pile. While you hold any Trash, your non-Evil cards cost 15 more Gold.",
    "story": "Trashmania never leaves the cave without a bag of treasures.",
    "type": "Boss",
    "patterns": [
      "Paints a full row or column and up to 10 additional player cells.",
      "Adds 3 Crumpled Papers to your draw pile.",
      "Permanently adds 1 Plastic Bag to your deck.",
      "Paints one random 1\u00d73 line per Trash card in your hand, draw pile, and discard pile."
    ],
    "passive": "At battle start, adds 10 random Trash cards to your draw pile. While you hold any Trash, your non-Evil cards cost 15 more Gold."
  },
  "gemquartet": {
    "name": "Gem Quartet",
    "level": "2",
    "floors": "8\u201314",
    "ability": "Gemi, Jemerald, Amethy, and Ruby act in sequence with their individual patterns and passives. Defeat each territory to remove that enemy's action. Ruby ends the player's turn after two cards while alive, and Amethy steals the area painted by the first Paint Card each turn while alive.",
    "story": "The four gems insist this formation is a perfectly balanced setting. Nobody volunteered to test that claim.",
    "type": "Elite",
    "patterns": [
      "Gemi paints a radius-1 cross with Spread.",
      "Jemerald fortifies its territory, then paints and defends every orthogonal neighbor.",
      "Amethy paints five random non-owned cells.",
      "Ruby paints a 2\u00d72 area."
    ],
    "passive": "Each gem acts separately. Removing its territory disables its action and passive."
  },
  "stonertrio": {
    "name": "Three Stoners",
    "level": "2",
    "floors": "5\u201314",
    "ability": "Three Stoners occupy separate territories. Each surviving Stoner paints one X-shaped pattern extending two cells diagonally from its center and grants 1 Defense to its own cells hit by the pattern. Their starting cells have 1 Defense.",
    "story": "They finally found three comfortable places and now refuse to discuss which one is the best.",
    "type": "Elite",
    "patterns": [
      "Each surviving Stoner paints an X. Every painted cell gains 1 Defense."
    ],
    "passive": "Only loses when every enemy territory is gone."
  },
  "bilby": {
    "name": "Bilby",
    "level": "2",
    "floors": "4\u20138",
    "ability": "Steals up to 4 random player cells, makes one stolen cell Fixed until the end of the next player turn, then paints a 2\u00d73 area.",
    "story": "Bilby always remembers where it tucked away a little bit of paint.",
    "type": "Normal",
    "patterns": [
      "Steals up to 4 random player cells. One stolen cell becomes Fixed until the end of the next player turn. Then paints a 2\u00d73 area."
    ],
    "passive": "None"
  },
  "spidey": {
    "name": "Spidey",
    "level": "2",
    "floors": "10\u201314",
    "ability": "After you finish playing a Paint Card, your turn ends. At the start of your turn, discard your hand and draw 4 cards instead of your usual draw.",
    "story": "Spidey keeps spare paint in every corner of its web.",
    "type": "Normal",
    "patterns": [
      "Paints a 3\u00d73 area.",
      "Paints two 2\u00d72 areas in succession.",
      "Paints a line of 7 cells."
    ],
    "passive": "After you finish playing a Paint Card, your turn ends. At the start of your turn, discard your hand and draw 4 cards instead of your usual draw."
  },
  "hallucyshroom": {
    "name": "Hallucyshroom",
    "level": "2",
    "floors": "8\u201312",
    "ability": "Its territory looks like yours on odd-numbered turns, starting on turn 1. It randomly chooses one of its two patterns each turn.",
    "story": "Hallucyshroom never remembers which color it woke up wearing.",
    "type": "Normal",
    "patterns": [
      "Paints 15 random cells.",
      "Paints up to 5 random player cells, then a random 3\u00d73 area."
    ],
    "passive": "Its territory looks like yours on odd-numbered turns, starting on turn 1. It randomly chooses one of its two patterns each turn."
  },
  "shapiracitrinaquartet": {
    "name": "Shapira & Citrina",
    "level": "2",
    "floors": "15",
    "ability": "The surviving Shapiras take turns attempting three uses each from your Draw Pile. Paint Cards fully resolve and are discarded. Each missing Paint Card use Exhausts an Option Card from your Draw Pile if available. Each card Brush Relay would draw becomes an extra use. Each Citrina paints a 2\u00d72 area or a line of six cells while any allied territory remains.",
    "story": "The Citrinas came with a plan. The Shapiras came to borrow yours.",
    "type": "Boss",
    "patterns": [
      "Shapira's pattern depends on the cards in your deck.",
      "Each Citrina can paint a 2\u00d72 area.",
      "Each Citrina can paint a line of six cells."
    ],
    "passive": "As long as the group holds territory, both Citrinas keep acting even if they lose their own cells."
  },
  "sepirot": {
    "name": "Sepirot",
    "level": "1",
    "floors": "12\u201314",
    "ability": "Paints the middle column at the start of both the player's and Sepirot's turns. Chooses its most advantageous pattern.",
    "story": "Sepirot keeps a firm grip on its trunk and reaches for anything touching its branches.",
    "type": "Normal",
    "patterns": [
      "Paints each horizontal branch whose outer junction Sepirot owns.",
      "Paints the outer columns linked through junctions Sepirot owns.",
      "Takes ownership of player cells linked to the middle column through adjacent player cells."
    ],
    "passive": "Paints the middle column at the start of both the player's and Sepirot's turns."
  },
  "vanditfly": {
    "name": "Banditfly",
    "level": "1",
    "floors": "11\u201314",
    "ability": "",
    "story": "Banditfly always looks for the best angle of attack.",
    "type": "Normal",
    "patterns": [
      "Paints three diagonal lines in the / direction.",
      "Paints three diagonal lines in the \\ direction.",
      "Paints a 3\u00d73 area and steals up to 20 Gold from the player."
    ],
    "passive": "None"
  },
  "hopper": {
    "name": "Hopper",
    "level": "1",
    "floors": "7",
    "ability": "",
    "story": "Hopper likes to keep one clearing within jumping distance of the other.",
    "type": "Normal",
    "patterns": [
      "Paints a 4\u00d74 area.",
      "Paints two 4\u00d74 areas. Uses this pattern after two uses of Pattern 1."
    ],
    "passive": "None"
  }
};
