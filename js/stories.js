/**
 * Emoko Story Data — 4 Emotion Categories
 * Each story: opening, 3 decision points, bridges, 8 endings
 */

const STORIES = {
  angry: {
    id: "A-01",
    category: "Angry",
    title: "The Broken Tower",
    character: "Finn the Fox",
    characterDesc: "a small, fluffy red fox with big ears and an even bigger imagination",
    setting: "The cozy playroom of Burrow School, during free-play time on a sunny afternoon",
    emoji: "🦊",
    sceneImages: {
      opening: "assets/angry/opening.jpg",
      dp1: "assets/angry/dp1.jpg",
      dp2: "assets/angry/dp2.jpg",
      dp3: "assets/angry/dp3.jpg",
      endingPositive: "assets/angry/ending_positive.jpg",
      endingNeutral: "assets/angry/ending_neutral.jpg",
      endingNegative: "assets/angry/ending_negative.jpg"
    },
    sceneEmojis: {
      opening: "🏗️",
      dp1: "😤",
      dp2: "🚩",
      dp3: "🧱",
      endingPositive: "🌟",
      endingNeutral: "🧡",
      endingNegative: "🦊"
    },
    opening: [
      "Finn the fox had been building his tower all morning.",
      "Block by block, he had stacked it tall — taller than his ears, taller than his nose, almost taller than his whole head. It was the best tower he had ever made. He'd even put a little yellow flag on top.",
      '"This is the greatest tower in the whole school," Finn whispered to himself, stepping back to admire it.',
      "Just then, Benny the bunny came bounding across the playroom — hop, hop, hop — and bumped straight into the table.",
      "CRASH.",
      "The tower fell. Every single block tumbled to the floor.",
      'Benny froze. "Oh no," he said in a tiny voice. "Finn... I didn\'t mean to."',
      "But Finn wasn't listening. His ears went flat. His tail went stiff. His whole chest felt hot and tight, like a kettle about to whistle.",
      "He stared at the pile of blocks on the floor. His tower — his perfect, beautiful tower — was gone."
    ],
    decisionPoints: [
      {
        scene: "Finn's chest feels really hot and his paws want to do something.",
        question: "Finn's chest feels really hot and his paws want to do something. What should Finn do?",
        sceneDesc: "Finn standing over his crashed tower, face hot, fists clenched",
        options: {
          A: 'Finn takes a big breath and says, "Benny, that was my tower. I worked really hard on it and now I feel really upset."',
          B: 'Finn grabs the blocks and throws them across the room, shouting "You ALWAYS ruin everything, Benny!"'
        }
      },
      {
        scene: "Finn can see his yellow flag stuck under the shelf.",
        question: "Finn can see his yellow flag stuck under the shelf. What should Finn do?",
        sceneDesc: "The yellow flag trapped under a heavy bookshelf, Benny looking worried nearby",
        options: {
          A: 'Finn says, "Could someone help me get my flag? I can\'t reach it by myself."',
          B: 'Finn crosses his arms and says, "Forget it. I don\'t even want it anymore," and walks away to sit by himself.'
        }
      },
      {
        scene: "Finn is still feeling a little wobbly inside.",
        question: "Finn is still feeling a little wobbly inside. What should Finn do?",
        sceneDesc: "New shiny blocks on the table, Benny and friends gathering, Benny looking over at Finn",
        options: {
          A: 'Finn walks over and says, "Can I build with you?"',
          B: "Finn stays where he is and watches from far away, without saying anything."
        }
      }
    ],
    bridges: {
      "A": [
        'Finn squeezed his paws into fists. He breathed in slowly — he could smell the wood of the blocks and the dusty warm air of the playroom.',
        '"Benny," he said, his voice wobbling a little, "that was my tower. I worked really hard on it and now I feel really upset."',
        'Benny\'s ears drooped all the way down. "I\'m really, really sorry, Finn. I wasn\'t looking where I was going."',
        "Finn still felt that hot feeling in his chest. But saying the words out loud had helped — just a little bit, like opening a window.",
        "The other animals in the room had seen what happened. Pip the hedgehog scooted over quietly, picked up a block, and set it on the table without saying anything."
      ],
      "B": [
        "The blocks went flying. One skittered under the bookshelf. One bonked into the paint pot. The yellow flag spun across the floor.",
        '"You ALWAYS ruin everything, Benny!" Finn shouted.',
        "Benny flinched. His eyes went wide and watery. He picked up his backpack from the floor and moved to the other side of the room without a word.",
        "Two other animals — Pip the hedgehog and Lola the duck — had been watching from the corner. They looked at each other. Then they quietly turned back to their own game and didn't invite Finn to join.",
        "Finn stood alone in the middle of the playroom, surrounded by scattered blocks. The hot feeling hadn't gone away. If anything, it felt bigger now."
      ],
      "AA": [
        '"Could someone help me get my flag?" Finn asked. "I can\'t reach it by myself."',
        'Benny looked up quickly. "I\'ll help! It\'s my fault it went under there." He pressed his long ears flat against his head and slid one arm as far under the shelf as it could go. His paw just barely grazed the flag.',
        '"A little more to the left," said Pip, lying on her tummy to look.',
        "Benny stretched — and out came the yellow flag.",
        'Finn took it and held it in both paws. His chest still felt a little tight. But Benny had helped. And Pip had helped too.',
        '"Thanks," Finn said quietly.'
      ],
      "AB": [
        '"Forget it," Finn said, crossing his arms. "I don\'t even want it anymore."',
        "He went to sit by the window by himself.",
        "Benny looked at the shelf, then at Finn's back. He set down the block he was holding and followed Finn to the window.",
        '"I really am sorry," Benny said softly.',
        "Finn didn't answer. He could feel his jaw getting tight. The flag was still stuck under there, and it didn't feel better to pretend he didn't care — it just felt heavy."
      ],
      "BA": [
        "Finn looked at the shelf. He looked at Benny. Then he took a breath.",
        '"Could someone help me get my flag? I can\'t reach it."',
        'Benny\'s ears lifted. "I\'ll try," he said — a little nervous, a little hopeful.',
        "Together, they got down on the floor. Benny reached, Finn guided him left and right, and finally the flag slid free.",
        "Finn held it and didn't say anything for a moment.",
        '"I\'m sorry I shouted before," he said, not quite looking at Benny.',
        'Benny gave a small nod. "It\'s okay. I\'m sorry about your tower."'
      ],
      "BB": [
        '"Forget it," Finn said. "I don\'t want it."',
        "He sat down in the corner with his back to the room.",
        "Pip and Lola finished tidying up. Benny stayed quiet. No one came over to where Finn was sitting.",
        "The playroom felt very big and very quiet all of a sudden."
      ]
    },
    endings: {
      "AAA": {
        tone: "Full warmth",
        text: 'Finn walked over to the table. "Can I build with you?"\nBenny slid over right away to make room. "Yes! You\'re the best builder."\nPip handed Finn the first block. Lola started humming a building song she\'d made up.\nThey built something together — not a tower this time, but a bridge, stretching across the whole table.\nFinn put the yellow flag right in the middle.\nWhen Ms. Owl called them for snack time, Finn\'s chest felt light and warm. The kind of feeling that stays with you, even after the blocks come down.'
      },
      "AAB": {
        tone: "Small stumble",
        text: "Finn stayed in his corner and watched the others build.\nThe bridge they were making looked a little crooked. Part of him wanted to help. Part of him didn't feel ready yet.\nBenny kept glancing over at him — not in a mean way, just checking.\nWhen snack time came, Finn walked to the table and sat down next to Benny.\nNeither of them said anything about the tower. But Benny passed Finn the crackers first.\nIt wasn't all the way fixed. But something small had shifted, and Finn could feel it."
      },
      "ABA": {
        tone: "Recovery",
        text: 'Finn walked over. "Can I build with you?"\nBenny looked up, a little surprised — but then smiled. "Yeah. Come on."\nLola handed Finn a big wide block. "You can be in charge of the base," she said.\nFinn set it down carefully in the centre of the table. Then he placed the yellow flag beside it, ready to go on top when they were done.\nIt had been a wobbly afternoon. But here, with the warm smell of wood blocks and his friends next to him, it was starting to feel all right again.'
      },
      "ABB": {
        tone: "Slide arc",
        text: "Finn stayed where he was.\nHe watched Benny, Pip, and Lola laugh about something. He watched them stack a block too high and it wobble and they all grabbed for it at once.\nHe thought about walking over. He thought about it for most of the ten minutes.\nBy the time Ms. Owl called everyone for snack, the blocks were already being put away.\nFinn picked up his yellow flag from where it had been left on the floor. He tucked it into his pocket.\nTomorrow, he thought. Tomorrow he'd build again. Maybe it would be okay to ask someone to build with him."
      },
      "BAA": {
        tone: "Strong recovery",
        text: "Finn got up and walked to the table.\nBenny saw him first. He didn't say \"finally\" or make a face. He just shifted over and made room.\n\"You can put the flag on top when we're done,\" Benny said, \"since it's yours.\"\nFinn sat down and picked up a block. His paws still remembered how to build.\nThe tower they made together was different from his solo one — bigger, slightly lopsided, and completely theirs.\nHe put the yellow flag on top.\nIt felt, Finn decided, even better than building alone."
      },
      "BAB": {
        tone: "Mixed signals",
        text: "Finn stayed in his corner.\nAcross the room, he could see Benny laughing with Pip. It didn't look like a mean laugh. It looked like a regular one.\nFinn felt something complicated — not quite angry anymore, but not quite okay either. Like a knot in his tummy that wasn't sure if it wanted to stay or go.\nWhen Ms. Owl called snack time, Finn stood up slowly. He walked to the table and found a seat — not right next to Benny, but not at the far end either.\nSomewhere in the middle.\nHe ate his snack and listened to the others talk. He didn't say much. But he didn't leave, either."
      },
      "BBA": {
        tone: "Bittersweet",
        text: "Finn walked over slowly. \"Can I... can I build with you?\"\nPip and Lola looked at Benny. Benny looked at Finn.\n\"Okay,\" Benny said. He didn't sound upset. Just quiet.\nFinn picked up a block. He placed it carefully on the structure they'd started.\nNo one talked much. But no one left either.\nWhen snack time came, they all walked to the table together — not arm in arm, not laughing, but together.\nSome things take more than one afternoon to sort out. Finn knew that now."
      },
      "BBB": {
        tone: "Natural fallout",
        text: "Finn stayed in the corner until Ms. Owl called everyone for snack.\nHe got up and found a seat at the end of the table. Benny was at the other end. They didn't look at each other.\nFinn ate his crackers. They tasted fine. But the playroom felt different than it had that morning, when he'd been building his tower and everything had felt just right.\nHis yellow flag was in his pocket. He ran his thumb over it.\nHe thought about his tower. About the flag on top. About how good it had felt before it fell.\nTomorrow was another day. He could build again tomorrow.\nMaybe things would be different then."
      }
    }
  },

  fear: {
    id: "F-01",
    category: "Fear",
    title: "The Dark Side of the Den",
    character: "Rosie the Hedgehog",
    characterDesc: "a small, round hedgehog with soft grey spines and a warm brown nose",
    setting: "A nature camp called Mossy Hollow, during an overnight camping trip",
    emoji: "🦔",
    sceneImages: {
      opening: "assets/fear/opening.jpg",
      dp1: "assets/fear/dp1.jpg",
      dp2: "assets/fear/dp2.jpg",
      dp3: "assets/fear/dp3.jpg",
      endingPositive: "assets/fear/ending_positive.jpg",
      endingNeutral: "assets/fear/ending_neutral.jpg",
      endingNegative: "assets/fear/ending_negative.jpg"
    },
    sceneEmojis: {
      opening: "🏕️",
      dp1: "😨",
      dp2: "💓",
      dp3: "📖",
      endingPositive: "⭐",
      endingNeutral: "🌙",
      endingNegative: "🦔"
    },
    opening: [
      "Rosie had been excited about Mossy Hollow Camp for weeks.",
      "She had packed her favourite striped blanket. She had packed her torch with the star-shaped beam. She had even packed a small photograph of home — just in case.",
      "But now it was nighttime.",
      "The lanterns in the big tent had been turned low. Around her, the other animals were already wriggling into their sleeping bags. Outside, the trees made soft rustling sounds, and somewhere far away, an owl called out — hoooo — into the dark.",
      "Rosie pulled her blanket up to her chin.",
      'The camp leader, a tall badger named Mr. Stripe, had shown everyone where the night-light was, and where to find him if anyone needed anything. "The woods are very friendly at night," he had said with a smile.',
      "But Rosie's tummy didn't feel like the woods were friendly.",
      "Her tummy felt like the dark was very big. And the tent felt very small. And home felt very, very far away.",
      "She squeezed her eyes shut. Then she opened them again. The dark was still there."
    ],
    decisionPoints: [
      {
        scene: "Rosie's tummy is full of fluttery, scared feelings.",
        question: "Rosie's tummy is full of fluttery, scared feelings. What should Rosie do?",
        sceneDesc: "Rosie in her sleeping bag, eyes wide, tent dimly lit, stars from her torch on the ceiling",
        options: {
          A: 'Rosie takes out her star torch, turns it on softly, and whispers to the hedgehog in the sleeping bag next to her: "Hey... are you still awake? I\'m feeling a bit scared."',
          B: "Rosie pulls her blanket all the way over her head and squeezes herself into a tight little ball, trying not to make a sound."
        }
      },
      {
        scene: "Rosie's heart is beating fast and she's thinking about home.",
        question: "Rosie's heart is beating fast and she's thinking about home. What should Rosie do?",
        sceneDesc: "The tent fabric rippling, a shadow moving across it, Rosie's heart pounding",
        options: {
          A: 'Rosie takes three slow breaths — in through her nose, out through her mouth — like Mr. Stripe had taught them. Then she whispers, "I really miss home right now."',
          B: "Rosie scrambles out of her sleeping bag and goes to find Mr. Stripe to say she wants to call home and leave tonight."
        }
      },
      {
        scene: "Rosie has a choice about how to spend this moment.",
        question: "Rosie has a choice about how to spend this moment. What should Rosie do?",
        sceneDesc: "Mr. Stripe about to tell the story of the Night Fox, the tent warm and close",
        options: {
          A: 'Rosie wriggles back into her sleeping bag, pulls her blanket up, and says, "I want to hear it too."',
          B: "Rosie says nothing and turns her face toward the wall of the tent, away from everyone."
        }
      }
    ],
    bridges: {
      "A": [
        "Rosie clicked her star torch on. Little star shapes danced across the roof of the tent.",
        '"Hey," she whispered. "Are you still awake? I\'m feeling a bit scared."',
        "There was a pause. Then the sleeping bag next to her rustled.",
        '"Me too, actually," whispered a voice.',
        "It was Clem — a small, round dormouse with enormous eyes. Clem was looking at the star shapes on the tent ceiling.",
        '"Those are nice," Clem said quietly.',
        '"It\'s my torch," said Rosie.',
        "They lay there together in the soft star-light, not saying much. But the fluttery feeling in Rosie's tummy had gone down — just a little. Like turning a tap from full to a trickle."
      ],
      "B": [
        "Rosie pulled her blanket over her head.",
        "Under the blanket it was warmer, but also darker, and her own breathing sounded very loud. Every small sound from outside seemed bigger under there — a branch creak, the wind, the distant owl again.",
        "She curled tighter.",
        "She didn't want to bother anyone. She didn't want anyone to know she was scared. So she stayed very, very still, and tried very hard to feel better.",
        "But the scared feeling didn't go away. It just sat there with her, under the blanket, in the dark."
      ],
      "AA": [
        "In... out. In... out. In... out.",
        "The hammering in Rosie's chest slowed down — not all the way, but enough.",
        '"I really miss home right now," she whispered.',
        '"Me too," said Clem, very quietly.',
        "Outside, the trees rustled again. But this time Rosie noticed something: the rustling had a kind of rhythm to it, like the trees were breathing too.",
        '"Do you think the trees get scared of the dark?" Rosie asked.',
        'Clem thought about this. "Maybe. Or maybe they like it."',
        "Rosie pulled her blanket a little looser. The star shapes were still moving slowly on the ceiling."
      ],
      "AB": [
        "Rosie scrambled out of her sleeping bag. Her striped blanket tangled around her feet. She pushed her way to the tent door, unzipped it just a little, and stuck her nose out into the cool night air.",
        '"Mr. Stripe?" she called, her voice coming out wobbly.',
        'The big badger came over right away, his lantern casting a warm yellow glow. "What\'s the matter, Rosie?"',
        '"I want to go home," she said. "I want to call home tonight."',
        'Mr. Stripe sat down on the log nearby, unhurried. "That\'s okay," he said gently. "Tell me how you\'re feeling."'
      ],
      "BA": [
        "Under the blanket, Rosie tried the breathing.",
        "In... out. In... out.",
        "It felt a little silly at first — she could still hear her heart — but she kept going.",
        "After a moment, something shifted. Not everything, just a small part.",
        "She lowered the blanket from her face, just enough to see the rest of the tent. Clem was lying still, eyes wide, staring at the ceiling. Rosie didn't say anything. But she quietly turned on her star torch — just a little glow.",
        "Clem glanced over. Gave a small, grateful nod."
      ],
      "BB": [
        "Rosie scrambled out of her sleeping bag, still under her blanket, and half-crawled to the tent door.",
        '"Mr. Stripe! Mr. Stripe!"',
        'He appeared with his lantern. "I\'m right here. What is it?"',
        '"I want to go home," Rosie said. "Right now. Tonight."',
        "Her voice was shaking. Her spines were prickling all over. She felt small and embarrassed and scared all at once.",
        'Mr. Stripe didn\'t look cross. He sat down by the tent door and set his lantern between them.',
        '"Okay," he said. "Let\'s just sit here for a moment together."'
      ]
    },
    endings: {
      "AAA": {
        tone: "Full warmth",
        text: "Mr. Stripe's voice was low and slow and warm, like hot cocoa.\nThe Night Fox, he said, had once been afraid of the dark too. So she ran and ran across the sky until her paws left sparks — and that was how the stars got there. Every spark was a place she'd been brave.\nRosie listened to every word.\nWhen the story ended, the tent was very quiet. Clem had fallen asleep. Rosie's star torch was still making its slow shapes on the ceiling.\nOutside, the owl called again — hoooo — but this time it sounded different. Like it was part of something.\nRosie tucked the photograph of home under her pillow, and closed her eyes.\nShe was still at camp. And somehow, that was okay."
      },
      "AAB": {
        tone: "Small stumble",
        text: "Rosie kept her face turned to the tent wall.\nShe could hear Mr. Stripe's voice — low and wandering — and the small sounds of the other animals getting cosy. She could hear Clem make a delighted little noise at something in the story.\nRosie pulled her blanket tighter.\nShe wasn't sure why she didn't turn around. It just felt too hard right now.\nBut she listened. She caught the part about the Night Fox leaving sparks. She heard the ending.\nWhen the tent went quiet, Clem whispered over: \"Did you hear the bit about the sparks?\"\n\"Yeah,\" Rosie whispered back.\nIt wasn't the same as turning around. But it wasn't nothing, either."
      },
      "ABA": {
        tone: "Recovery",
        text: "\"I want to hear it too,\" Rosie said, and wriggled back under her blanket.\nMr. Stripe started the story. His voice filled the tent like a warm light.\nRosie thought about the pine cone hitting the tent, and how scared she'd felt, and how she'd gone to get Mr. Stripe, and how that had been embarrassing and also okay.\nShe thought about the Night Fox leaving sparks across the sky.\n\"Every spark was a place she'd been brave,\" Mr. Stripe said.\nRosie ran her finger along the edge of her striped blanket. She thought: maybe coming out of the tent tonight was a spark.\nShe didn't say that out loud. But she kept it."
      },
      "ABB": {
        tone: "Slide arc",
        text: "Rosie stayed quiet with her face toward the wall.\nMr. Stripe told the story anyway — the Night Fox, the sparks, the sky full of stars.\nAround her, animals drifted off to sleep one by one. The tent filled with soft breathing.\nRosie lay awake for a while longer. She wasn't sure what she felt — not as scared as before, but not comfortable either. Just... in between.\nShe took out the photograph of home and held it for a moment, then tucked it back under her pillow.\nWhen sleep finally came, it came quietly. And when morning arrived — birdsong first, then sunlight on the tent — Rosie blinked and thought: oh. I did it. I stayed."
      },
      "BAA": {
        tone: "Strong recovery",
        text: "\"I want to hear it too,\" Rosie said, and shuffled back to her spot.\nClem smiled at her in the low light.\nMr. Stripe's story wound through the tent like smoke from a campfire. The Night Fox had been scared, just like Rosie. And she had run anyway, and made sparks, and the sparks had become stars.\nRosie looked up at the star shapes moving slowly across the ceiling from her torch.\nShe had almost stayed under the blanket all night. She had almost missed all of this.\nWhen the story ended and Mr. Stripe said goodnight, Rosie clicked off her torch.\nThe dark didn't feel quite so big anymore."
      },
      "BAB": {
        tone: "Mixed signals",
        text: "Rosie turned away.\nShe could hear the story — something about a fox, something about sparks — but the words didn't quite reach her. She was still too full of her own thoughts.\nShe heard Clem say \"whoa\" at something. She heard a small ripple of quiet laughter.\nShe pressed her nose into her blanket.\nAfter a while, the tent got still. Everyone slept.\nRosie lay awake and thought about home: the smell of her own pillow, the sound of familiar sounds.\nBut she also thought about Clem. About the star shapes on the ceiling. About how she'd breathed — in, out — and it had helped, just a little.\nTwo things could be true, she decided. She could be scared and still be okay.\nShe held onto that thought as she fell asleep."
      },
      "BBA": {
        tone: "Bittersweet",
        text: "\"I want to hear it too,\" Rosie said, quietly.\nMr. Stripe glanced over and nodded, no fuss.\nRosie didn't look at anyone. She just lay there and listened.\nThe story was about a fox who was scared of the dark and ran across the sky leaving sparks. It was a good story. The kind that felt true in a way that was hard to explain.\nWhen it ended, Rosie didn't feel fixed. Not all the way.\nBut she had got through the scary part. She had stayed. And now she was here, in the tent, with the stars on the ceiling and the sound of sleeping animals all around her.\nNot fixed. But here.\nShe decided that counted for something."
      },
      "BBB": {
        tone: "Natural fallout",
        text: "Rosie kept her face to the tent wall.\nMr. Stripe's story came and went. The tent filled with the sounds of sleep.\nRosie lay still, her blanket clutched tight, her photograph of home under her pillow.\nShe wasn't crying. She wasn't making any sound at all. She was just... waiting. Waiting for morning the way you wait for something to be over.\nAt some point, without really noticing, she fell asleep.\nWhen sunlight hit the tent and the birds started going, Rosie opened her eyes.\nEverything looked different in the daytime. The tent was small and a bit rumpled. Clem was already sitting up, hair messy, looking cheerful.\n\"Breakfast is acorn porridge,\" Clem announced.\nRosie sat up slowly. Her blanket was still around her shoulders.\nShe had not liked last night. But last night was over now. And somewhere outside, she could smell something warm and good.\nShe got up."
      }
    }
  },

  sadness: {
    id: "S-01",
    category: "Sadness",
    title: "The Empty Spot",
    character: "Wren the Bluebird",
    characterDesc: "a small bluebird with a soft grey chest and a yellow beak",
    setting: "Meadowbank School, on an ordinary Tuesday morning that turns out to be not so ordinary at all",
    emoji: "🐦",
    sceneImages: {
      opening: "assets/sadness/opening.jpg",
      dp1: "assets/sadness/dp1.jpg",
      dp2: "assets/sadness/dp2.jpg",
      dp3: "assets/sadness/dp3.jpg",
      endingPositive: "assets/sadness/ending_positive.jpg",
      endingNeutral: "assets/sadness/ending_neutral.jpg",
      endingNegative: "assets/sadness/ending_negative.jpg"
    },
    sceneEmojis: {
      opening: "🪑",
      dp1: "😢",
      dp2: "📝",
      dp3: "🖼️",
      endingPositive: "🌅",
      endingNeutral: "💙",
      endingNegative: "🐦"
    },
    opening: [
      "Every morning at Meadowbank School, Wren sat at the same table, in the same chair, next to the same friend.",
      "Her best friend's name was Otto — a big, slow-moving tortoise who always brought the same lunch and always laughed at the same jokes and always, always saved Wren's seat.",
      "But this Tuesday morning, when Wren came through the school doors and looked across the room —",
      "Otto's chair was empty.",
      "Wren stood very still.",
      'Their teacher, Ms. Finch, came over and crouched down to Wren\'s level. "Good morning, Wren. Just so you know — Otto has moved to a new school. His family has gone to live somewhere far away."',
      "Wren looked at the empty chair.",
      "She knew Otto had talked about moving. She had known it might happen. But knowing something might happen and having it actually happen are two very different things.",
      "The classroom was filling up with noise — chairs scraping, bags dropping, everyone talking at once. But around Wren, it felt very quiet.",
      "She sat down. In her usual chair. Next to the empty one.",
      "Her chest felt heavy, like something had been taken out of it and nothing had been put back yet."
    ],
    decisionPoints: [
      {
        scene: "Wren's chest feels heavy and her eyes are prickly.",
        question: "Wren's chest feels heavy and her eyes are prickly. What should Wren do?",
        sceneDesc: "Wren sitting at her desk, empty chair beside her, eyes glistening",
        options: {
          A: 'Wren lets the tears come — just quietly — and when her classmate Pip scoots over and asks "Are you okay?", Wren says: "I really miss Otto already."',
          B: 'Wren blinks the tears back as hard as she can, pushes Otto\'s empty chair away so she doesn\'t have to look at it, and says "I\'m fine" when Pip asks.'
        }
      },
      {
        scene: "Wren is holding Otto's drawing and her heart feels very full.",
        question: "Wren is holding Otto's drawing and her heart feels very full. What should Wren do?",
        sceneDesc: "Wren on a low branch, holding a small folded drawing of a bird and tortoise together",
        options: {
          A: 'Wren takes the drawing and goes to find Pip. She shows it to her and says, "Look what Otto left me."',
          B: "Wren folds the drawing back up, tucks it deep into her bag, and eats her lunch alone without telling anyone."
        }
      },
      {
        scene: "Wren is thinking about Otto's drawing.",
        question: "Wren is thinking about Otto's drawing. What should Wren do?",
        sceneDesc: "The Memory Wall covered in drawings and words, Wren looking at her bag",
        options: {
          A: "Wren takes out Otto's drawing and asks Ms. Finch if she can put it on the Memory Wall — somewhere everyone can see it.",
          B: "Wren doesn't put anything on the wall. She keeps the drawing in her bag and watches the others from her seat."
        }
      }
    ],
    bridges: {
      "A": [
        "The tears ran down Wren's beak and dripped onto the table.",
        "She didn't make a big sound. They just came — warm and quiet.",
        '"I really miss Otto already," she said.',
        "Pip, a small striped chipmunk, didn't say anything clever. She just pulled her own chair a little closer to Wren's and sat there.",
        'After a moment she said, "Otto always laughed too loud at everything."',
        '"He did," said Wren. And somehow — even though nothing was fixed — that tiny memory made the heaviness in her chest feel slightly less like a stone and slightly more like something she could carry.'
      ],
      "B": [
        "Wren blinked hard. One, two, three times.",
        "She reached out and pushed Otto's empty chair away — just a little, so it wasn't right next to her anymore.",
        '"I\'m fine," she said, when Pip asked.',
        "Pip looked at her for a moment. Then nodded and turned back to her own things.",
        "Wren sat very straight and stared at the front of the classroom.",
        "Her chest still felt heavy. But now she was using a lot of energy keeping it locked up, and there wasn't much left over for anything else. When Ms. Finch said good morning to the class, Wren didn't hear it properly. When someone laughed at something, the sound reached her from very far away."
      ],
      "AA": [
        'Wren found Pip sitting on the steps, unwrapping her sandwich.',
        '"Look what Otto left me," Wren said, and held out the drawing.',
        "Pip's eyes went wide. She took it very carefully, like it was something important — because it was.",
        '"That\'s you," Pip said, pointing to the blue bird. "He got the beak right."',
        '"He really didn\'t," said Wren.',
        "They both looked at the drawing for a moment. Then Pip handed it back, just as carefully.",
        '"Do you want to sit here?" Pip asked, moving over on the step.',
        "Wren sat down. Her chest was still heavy. But it was a different kind of heavy now — the kind that comes from something meaning a lot, not from something being lost."
      ],
      "AB": [
        "Wren folded the drawing carefully and tucked it back into her bag.",
        "She sat on the branch alone and ate her lunch.",
        "She wasn't sure why she didn't show anyone. It felt private — like showing it would make it smaller somehow, or change it into something it wasn't.",
        "Across the yard, she could see Pip sitting on the steps. Pip glanced over once and gave a small wave.",
        "Wren waved back.",
        "They didn't go and sit together. But the wave was something."
      ],
      "BA": [
        "Wren sat holding the drawing for a long time.",
        "Then she got up from the branch, crossed the yard, and went to find Pip.",
        '"Look what Otto left me," she said.',
        "Her voice came out a bit rough — she hadn't used it much all morning.",
        'Pip looked at the drawing. Then she looked at Wren. "Are you actually okay?"',
        'Wren thought about it. "Not really," she said. "But I think I will be."',
        'Pip scooted over. "Come and sit with me then."'
      ],
      "BB": [
        "Wren looked at the drawing for a long time.",
        "Then she folded it up and put it back in her bag.",
        "She ate her lunch alone on the branch. The yard was full of noise and running and laughing. She watched it all from a little distance, like watching something through glass.",
        "When the bell rang to go back inside, she picked up her lunchbox slowly.",
        "The drawing was still in her bag. She hadn't shown anyone. She wasn't sure she wanted to.",
        "Not yet."
      ]
    },
    endings: {
      "AAA": {
        tone: "Full warmth",
        text: "Ms. Finch smiled and said, \"That would be a wonderful thing to put up, Wren.\"\nWren walked to the wall and found a spot right near the middle.\nShe pinned Otto's drawing — the wobbly blue bird and the round tortoise, standing together.\nShe stepped back and looked at it.\nOther animals came to look too. Pip said \"Oh, is that you?\" Lola the duck said the tortoise looked friendly.\n\"He was,\" said Wren. \"He is.\"\nThat evening, on the way home, the sky was very pink and gold. Wren looked up at it.\nShe still missed Otto. She knew she probably would for a long time.\nBut missing someone wasn't the same as losing them forever. His drawing was on the wall. His laugh was still in her memory. And tomorrow, she knew exactly which seat was hers."
      },
      "AAB": {
        tone: "Small stumble",
        text: "Wren looked at the Memory Wall. She looked at her bag.\nThen she took out the drawing — and held it.\nShe didn't pin it up. She wasn't sure why. It felt too important to share with the whole room. Like pinning it up would spread it too thin.\nShe sat back down with it in her hands.\nPip leaned over. \"Aren't you going to put something up?\"\n\"Not today,\" said Wren.\nPip nodded like that was a reasonable answer. Which, Wren supposed, it was.\nShe folded the drawing gently and tucked it into her front pocket — closer now than the bottom of her bag.\nNot on the wall. But not hidden away either. Just with her."
      },
      "ABA": {
        tone: "Recovery",
        text: "Wren walked to the Memory Wall.\nShe had kept the drawing to herself all lunch. But looking at the wall — at all the little pieces of things that mattered — something changed her mind.\nShe pinned Otto's drawing near the edge of the board.\nShe didn't make a speech. She just sat back down.\nBut she noticed that Pip came over and looked at it. And that Pip stayed looking at it for a moment longer than the other things.\nThat felt right, somehow.\nWhen the school day ended, Wren walked home feeling like she had put something down that she'd been carrying since morning — not Otto himself, but the weight of carrying him alone."
      },
      "ABB": {
        tone: "Slide arc",
        text: "Wren watched the other animals go up and pin their things to the wall.\nShe held her bag in her lap.\nThe drawing was in there. She thought about it.\nBut the moment passed, and she didn't go up.\nWhen everyone came back to their seats, the Memory Wall was full of bright little things — drawings and words and pressed flowers. Wren looked at it from across the room.\nShe could see the gap where something of hers might have gone.\nOn the way home, she took out the drawing and looked at it in the late afternoon light.\nThe wobbly bird. The round tortoise.\nShe folded it back up and held it in her wing the rest of the way home. Tomorrow, she thought. Maybe tomorrow."
      },
      "BAA": {
        tone: "Strong recovery",
        text: "Wren walked up to Ms. Finch. \"Can I put this up?\"\nMs. Finch looked at the drawing and said, very gently, \"Of course.\"\nWren pinned it in the middle of the wall.\nShe stood there for a moment. The room was warm and busy around her. Pip caught her eye from across the room and gave her a thumbs up.\nWren thought about the morning — the empty chair, pushing it away, saying I'm fine when she hadn't been fine at all.\nShe hadn't been fine. That was true. But she was here now. And Otto's drawing was on the wall where people could see it.\nShe went back to her seat and looked at it from there.\nIt looked exactly right."
      },
      "BAB": {
        tone: "Mixed signals",
        text: "Wren sat and watched the others go up.\nThe drawing stayed in her bag.\nShe wasn't ready. She didn't know how to explain that, so she just didn't go up.\nWhen the lesson ended, Pip came back to her seat and said, \"You okay?\"\n\"Getting there,\" said Wren.\nThat wasn't nothing. Getting there was a real thing. It wasn't the same as being there, but it was movement — something pointing in a direction.\nOn the way home, she took out the drawing again. She looked at Otto's wobbly handwriting: So you don't forget.\nShe wasn't going to forget. She was sure of that now."
      },
      "BBA": {
        tone: "Bittersweet",
        text: "Wren walked up to the Memory Wall.\nShe had kept everything locked up all day — the tears, the drawing, the words she hadn't said. But something about the Memory Wall, with all its small important things, made her reach into her bag.\nShe pinned Otto's drawing near the corner, quietly, without saying anything.\nShe went back to her seat.\nMs. Finch caught her eye and gave a small nod.\nWren looked at the drawing from across the room. The wobbly bird. The round tortoise.\nShe had held it in all day and it had been exhausting. She hadn't known that keeping something to yourself could make it heavier instead of lighter.\nShe knew now."
      },
      "BBB": {
        tone: "Natural fallout",
        text: "Wren didn't go up to the Memory Wall.\nShe sat in her seat while everyone else pinned up their things, and she held her bag in her lap.\nWhen the day ended, she walked home alone.\nShe took a different route than usual — not the one she and Otto used to walk, where they talked about everything and nothing. She took the longer way, through the field.\nIt was very quiet there. Just wind, and grass, and a distant bird she didn't recognise.\nShe took Otto's drawing out of her bag and looked at it.\nSo you don't forget.\nShe wasn't going to forget. That was the thing. Whether she showed people or didn't show people, whether she cried or didn't cry — she wasn't going to forget.\nShe folded the drawing and put it carefully in her front pocket.\nTomorrow was another day at school. The chair next to hers would still be empty. But she would sit next to it again, because it was her chair too.\nShe kept walking through the field, and the wind was cool, and somewhere above her, a real bluebird — not like her, but still — was flying home."
      }
    }
  },

  excitement: {
    id: "E-01",
    category: "Excitement",
    title: "The Big Day",
    character: "Ziggy the Zebra",
    characterDesc: "a young zebra with lopsided stripes and boundless energy",
    setting: "Pebble Creek School, on the morning of the annual Makers' Fair",
    emoji: "🦓",
    sceneImages: {
      opening: "assets/excitement/opening.jpg",
      dp1: "assets/excitement/dp1.jpg",
      dp2: "assets/excitement/dp2.jpg",
      dp3: "assets/excitement/dp3.jpg",
      endingPositive: "assets/excitement/ending_positive.jpg",
      endingNeutral: "assets/excitement/ending_neutral.jpg",
      endingNegative: "assets/excitement/ending_negative.jpg"
    },
    sceneEmojis: {
      opening: "🎪",
      dp1: "🤩",
      dp2: "⛵",
      dp3: "🎤",
      endingPositive: "🌟",
      endingNeutral: "🌈",
      endingNegative: "🦓"
    },
    opening: [
      "Ziggy had been waiting for Makers' Fair day for three whole weeks.",
      "Three weeks of working on the project. Three weeks of gluing and painting and starting over and gluing again. Three weeks of going to sleep thinking about it and waking up thinking about it.",
      "And now — finally, finally, finally — the day was here.",
      "Ziggy came through the school gates at a full gallop, project tucked under one arm: a working windmill made from lolly sticks and a recycled bottle cap, with four painted sails that actually spun when you blew on them.",
      "It was, Ziggy was fairly certain, the best thing anyone had ever made.",
      "The hall was already buzzing. Tables were being set up. Animals were arriving with their projects — paintings, model volcanoes, a woven basket, something that looked like a small rocket. The noise and colour and movement was like a wave, and it hit Ziggy right in the chest.",
      "Ziggy's hooves were doing a little bouncing thing without being told to.",
      "Across the hall, Ziggy spotted best friend Noa — a quiet, careful mole who had been working on a star map made of tiny silver dots pressed into black card. Noa was walking slowly and holding it in both hands like it was made of glass.",
      '"NOA!" Ziggy shouted across the entire hall, charging over. "TODAY IS THE BEST DAY!"',
      "Noa flinched. The star map wobbled."
    ],
    decisionPoints: [
      {
        scene: "Ziggy is SO excited it feels like fizzing all over.",
        question: "Ziggy is SO excited it feels like fizzing all over. What should Ziggy do?",
        sceneDesc: "Ziggy bouncing with excitement, Noa flinching, star map wobbling",
        options: {
          A: 'Ziggy sees Noa flinch and slows down, saying: "Sorry — I got carried away. Your star map looks amazing. Can I see it properly?"',
          B: 'Ziggy keeps bouncing and grabs Noa\'s arm to pull her toward the display tables, saying: "Come on, come on, let\'s go get our spots!"'
        }
      },
      {
        scene: "Ziggy sees Bram sitting alone at his table and feels a little pull inside.",
        question: "Ziggy sees Bram sitting alone at his table and feels a little pull inside. What should Ziggy do?",
        sceneDesc: "Bram the rabbit alone at his table with a paper boat, other animals passing by",
        options: {
          A: 'Ziggy goes over to Bram\'s table, picks up the paper boat with both hands and says: "Did you make this? How does it float? Will it actually float?"',
          B: "Ziggy stays at the windmill table — there are still animals waiting to blow on the sails — and thinks: someone else will go over."
        }
      },
      {
        scene: "Ziggy really wants to share — there's so much to say.",
        question: "Ziggy really wants to share — there's so much to say. What should Ziggy do?",
        sceneDesc: "Ziggy's hoof up first, bursting with things to say about everyone's projects",
        options: {
          A: "Ziggy picks just one thing — Bram's boat — and says it carefully and fully, so Bram can hear every word.",
          B: "Ziggy starts talking about everything all at once — the volcano, the basket, the star map, the boat — going faster and faster until Mr. Heron gently has to move on."
        }
      }
    ],
    bridges: {
      "A": [
        "Ziggy stopped.",
        '"Sorry — I got carried away. Your star map looks amazing. Can I see it properly?"',
        "Noa relaxed, just a little. She held the star map out carefully.",
        "It really was amazing — hundreds of tiny silver dots, each one in exactly the right place, constellations Ziggy didn't even know the names of.",
        '"How long did this take?" Ziggy asked.',
        '"A long time," said Noa. "I kept having to redo the dots when they smudged."',
        "Ziggy looked at the windmill under one arm, then at Noa's star map. They were completely different kinds of things. Both brilliant.",
        '"We should put them next to each other," Ziggy said. "Wind and stars."',
        "Noa smiled — the slow, small kind that meant she actually meant it."
      ],
      "B": [
        "Ziggy grabbed Noa's arm and pulled.",
        "The star map tilted. Two silver dots smudged on the edge where Noa's thumb pressed too hard trying to hold on.",
        '"Ziggy—" Noa started.',
        "But Ziggy was already at the table, setting down the windmill, not noticing.",
        "Noa arrived at the table and looked at the smudged corner of her star map. She pressed her lips together and didn't say anything. She set it down carefully, facing away from Ziggy.",
        "Ziggy, still buzzing, didn't notice that either."
      ],
      "AA": [
        "Ziggy crossed the room to Bram's table.",
        '"Did you make this?" Ziggy picked up the paper boat carefully. "How does it float? Will it actually float?"',
        'Bram blinked. "I — yes. I mean, I think so. I tested it in the bath."',
        '"IN THE BATH," Ziggy repeated, delighted. "That\'s brilliant. Mine has never been in water. What if my windmill went in water? Would it still spin?"',
        'Bram\'s ears came up slightly. "Maybe if you put it in a current?"',
        '"A CURRENT," said Ziggy, as if this was the greatest idea anyone had ever had.',
        "By the time Mr. Heron did the final walkround, Ziggy and Bram were deep in a conversation about rivers, boats, and what would happen if you put a very small windmill at the top of a waterfall."
      ],
      "AB": [
        "Ziggy glanced at Bram. Glanced back at the windmill.",
        "There were still three animals waiting to see the sails spin.",
        "Someone else will go over, Ziggy thought, and turned back to the demonstration.",
        "When Ziggy looked up again a few minutes later, Bram was still alone. Mr. Heron had come to stand near his table — not saying anything, just being nearby.",
        "Ziggy felt a small uncomfortable thing, like a pebble in a hoof. Not enormous. Just there."
      ],
      "BA": [
        "Ziggy looked at Bram and thought: that was me, a minute ago, not noticing things.",
        "Ziggy went over.",
        '"Did you make this? It\'s a boat. Did you test it? Does it actually float?"',
        'Bram looked startled — then carefully pleased. "Yes. In the bath."',
        '"Amazing," said Ziggy, and meant it completely.'
      ],
      "BB": [
        "Ziggy stayed at the windmill table.",
        "Bram sat alone. After a while, Mr. Heron crouched down beside him and said something quiet. Bram nodded.",
        "Ziggy noticed — and then a new animal arrived to see the sails, and the moment passed.",
        "The pebble-in-a-hoof feeling stayed."
      ]
    },
    endings: {
      "AAA": {
        tone: "Full warmth",
        text: "\"Bram's boat,\" said Ziggy. \"Because Bram tested it in the bath, and it actually floated, and now I keep thinking about what would happen if you put a tiny windmill at the top of a waterfall.\"\nThe class laughed — the good kind of laugh, the kind that includes everyone.\nBram's ears went bright pink. But he was smiling.\nAfter the Fair was packed away, Bram came and found Ziggy by the coat hooks.\n\"I looked it up,\" he said, holding out a small scrunched piece of paper with a drawing on it. \"A waterfall windmill. It's called a water wheel.\"\n\"A WATER WHEEL,\" said Ziggy.\nNoa, overhearing from the next hook, rolled her eyes in the fond way.\nAll three of them walked out of school together, talking about water wheels, and the afternoon felt wide open and full of possibility — the best kind of excited, the kind that doesn't fizzle out."
      },
      "AAB": {
        tone: "Small stumble",
        text: "Ziggy started with Bram's boat — but then the volcano came to mind, and then the basket, and then Noa's star map, and the words came out in a rush, tumbling over each other.\nMr. Heron let it run for a moment and then said, \"Thank you, Ziggy — lots of good observations,\" and moved on.\nZiggy sat back down, a little deflated. There had been so much to say, and somehow saying all of it had made each piece smaller.\nBram was looking at his paper boat. He might not have caught the part about the boat among all the other words.\nZiggy leaned over and said quietly, just to Bram: \"The boat was my favourite.\"\nBram looked up. \"Really?\"\n\"Really.\"\nThat part landed exactly right."
      },
      "ABA": {
        tone: "Recovery",
        text: "\"Bram's boat,\" said Ziggy. \"He tested it in the bath and it actually floated.\"\nIt came out clear and whole and just right.\nBram looked up from the table like he hadn't expected his name to be said out loud.\nAfter the Fair, as they were packing up, Noa came to stand next to Ziggy.\n\"I saw you go over to Bram,\" she said. \"Before. When no one else did.\"\nZiggy hadn't thought anyone had noticed that.\n\"I nearly didn't,\" Ziggy said.\nNoa shrugged like that didn't make it less true.\nOn the walk home, the three of them were together — Noa quiet, Bram careful, Ziggy bouncing — and it felt like the right combination, somehow. Like different kinds of things that work together. Wind and stars and boats."
      },
      "ABB": {
        tone: "Slide arc",
        text: "Ziggy started talking — and kept going — the volcano, the basket, the star map, Bram's boat all in one long tumbling sentence — and Mr. Heron's \"thank you, Ziggy\" came before Ziggy had quite finished.\nZiggy sat back down with a buzzy, unsettled feeling.\nNot bad exactly. Just — unfinished. Like a sentence that runs out of air before the full stop.\nNoa caught Ziggy's eye and did a small, not-unkind smile that meant you did the thing again.\nZiggy knew. The excitement had got ahead of everything, the way it sometimes did.\nOn the way home, Ziggy walked next to Noa and said, \"I was going to say your star map was my favourite but I ran out of space.\"\n\"I know,\" said Noa. \"I could tell.\""
      },
      "BAA": {
        tone: "Strong recovery",
        text: "\"Bram's boat,\" said Ziggy. Just that. Clear and full and landed.\nBram went very still for a second, then looked up.\nZiggy thought about the start of the day — shouting across the hall, grabbing Noa's arm, the star map wobbling, the smudged dots.\nAnd then going over to Bram. And choosing one thing to say, and saying it properly.\nIt hadn't been a perfect day. But it had got better as it went.\nAfter the Fair, Ziggy found Noa at the coat hooks.\n\"I'm sorry about this morning,\" Ziggy said. \"The grabbing. I was too excited.\"\nNoa looked at her star map — the smudge was in the corner, barely visible.\n\"It's okay,\" she said. \"Just — next time, slow down a bit.\"\n\"I'm going to try,\" said Ziggy.\nThat was the most honest thing Ziggy had said all day."
      },
      "BAB": {
        tone: "Mixed signals",
        text: "The words came out in a jumble — the volcano, the basket, the boat, the star map — all of it at once.\nMr. Heron moved on.\nZiggy sat back and felt the familiar deflation.\nBut Bram was still at the next table over. Ziggy leaned across and said, quietly, just to him: \"Yours was brilliant. The bath-testing bit.\"\nBram's ears lifted.\nIt wasn't the same as saying it in front of everyone. But Bram had heard it, and Bram's ears had lifted, and that meant something.\nOne step back, one step forward.\nThe day ended in a muddle. But not a bad muddle — more like a drawer that needs sorting, but everything important is still in there somewhere."
      },
      "BBA": {
        tone: "Bittersweet",
        text: "\"Bram's boat,\" Ziggy said. \"Because he tested it in the bath.\"\nIt came out smaller than expected — quieter. Like a word said after a long silence.\nBut Bram heard it. Bram looked over and gave a very small nod.\nThe rest of the day had not been Ziggy's best. The star map had smudged. The pebble-in-a-hoof feeling had stayed most of the afternoon. The moment with Bram earlier had come too late.\nBut this — one clear sentence, one heard thing — was something.\nOn the way home, Ziggy walked slowly for once.\nThe excitement was still there — it was always there — but today it had also cost something. That was a new thought. Ziggy turned it over, the way you turn something over to look at the other side.\nTomorrow was another day. And Ziggy already had ideas."
      },
      "BBB": {
        tone: "Natural fallout",
        text: "The words came out in a rush — the volcano, the basket, the star map, Bram's boat, the waterfall idea, what if you combined the windmill with the boat — faster and faster until Mr. Heron said, kindly but firmly, \"Thank you, Ziggy,\" and turned to the next animal.\nZiggy sat back.\nThe hall was bright and noisy. The windmill was still on the table with its painted sails. It had been a brilliant day, in a lot of ways.\nBut Noa's star map had smudged dots in the corner. And Bram had spent most of the Fair alone. And Ziggy's turn at the end had disappeared into a jumble before anything could properly land.\nThe excitement had been real — it was always real. But somewhere between the feeling and the doing, something had got lost.\nZiggy picked up the windmill on the way out and blew on the sails.\nThey spun perfectly.\nNext time, Ziggy thought. I'll try to slow it down a bit. Just a bit.\nThat thought was small. But it was new. And it belonged entirely to Ziggy."
      }
    }
  }
};

// Category metadata for the home screen
const CATEGORIES = [
  {
    key: "angry",
    name: "Angry",
    emoji: "🦊",
    character: "Finn the Fox",
    cssClass: "angry"
  },
  {
    key: "fear",
    name: "Fear",
    emoji: "🦔",
    character: "Rosie the Hedgehog",
    cssClass: "fear"
  },
  {
    key: "sadness",
    name: "Sadness",
    emoji: "🐦",
    character: "Wren the Bluebird",
    cssClass: "sadness"
  },
  {
    key: "excitement",
    name: "Excitement",
    emoji: "🦓",
    character: "Ziggy the Zebra",
    cssClass: "excitement"
  }
];
