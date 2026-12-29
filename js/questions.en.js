// TRADUZIONE INGLESE DELLE PROVE. In ogni blocco la riga N traduce la riga N dello stesso blocco di questions.js:
// se aggiungete, togliete o spostate una riga in un file, fatelo anche nell'altro.
(root => {
const AREAS = [
  { name: 'The beginnings', topic: 'The Law and the historical books', icon: 'tree' },
  { name: 'Wisdom and prophets', topic: 'Poetry and prophecy', icon: 'scroll' },
  { name: 'Jesus', topic: 'Life and teaching in the Gospels', icon: 'boat' },
  { name: 'The church', topic: 'Acts, letters and Revelation', icon: 'flame' },
  { name: 'The witnesses', topic: 'People of the Bible', icon: 'people' },
  { name: 'Places and objects', topic: 'Places, numbers and objects of the Bible', icon: 'mount' }
];

// DOMANDE DIRETTE. Una per riga: domanda|giusta|sbagliata|sbagliata|sbagliata|riferimento|spiegazione
const DIRETTE = [
// Le origini
[
// Semplice
`Who built the ark?|Noah|Abraham|Moses|David|Genesis 6:13-22|He obeyed God even before the flood came.
In how many days did God create heaven and earth?|6|10|3|40|Exodus 20:11|On the seventh day God rested.
What was the name of the first man?|Adam|Noah|Abel|Abraham|1 Corinthians 15:45|God placed him in a beautiful garden.
What was the name of the first woman?|Eve|Sarah|Mary|Ruth|Genesis 3:20|Her name is linked to the word "life".
Which animal deceived Eve?|The snake|The lion|The fox|The wolf|Genesis 3:1-6|It made her doubt what God had said.
Who led the Israelites out of Egypt?|Moses|David|Noah|Samuel|Exodus 3:10|God called him while he was working as a shepherd.
What was the tower meant to reach the sky called?|Babel|Zion|Siloam|Jericho|Genesis 11:4-9|God confused the languages and the building stopped.
How many commandments were written on the stone tablets?|10|7|12|5|Exodus 34:28|Moses received them on Mount Sinai.
For how many days and nights did it rain during the flood?|40|7|12|100|Genesis 7:12|Noah and his family were safe in the ark.
What did God send from heaven to feed Israel in the desert?|Manna|Honey|Figs|Rice|Exodus 16:14-15, 31|It was gathered every morning except on the Sabbath.
Which giant was defeated by David?|Goliath|Samson|Saul|Haman|1 Samuel 17:49-50|David trusted in God, not in his own strength.
What job did David do as a boy?|Shepherd|Fisherman|Carpenter|Soldier|1 Samuel 16:11; 17:34-35|He protected the sheep even from lions and bears.
Which very strong man was not supposed to cut his hair?|Samson|Gideon|Samuel|Joshua|Judges 16:17|His long hair was the sign of his promise to God.
What did Adam and Eve eat when they disobeyed God?|The fruit of a tree|A loaf of bread|A fish|A lamb|Genesis 3:6|The Bible does not say that it was an apple.
Which city's walls fell down after Israel marched around it?|Jericho|Bethlehem|Nineveh|Damascus|Joshua 6:15-20|On the seventh day the people shouted and the walls fell.
Abraham's descendants would be as many as what?|The stars|The mountains|The rivers|The birds|Genesis 15:5|God had him look up at the night sky.
Who was Isaac's father?|Abraham|Moses|Noah|David|Genesis 21:3|God had promised him that son a long time before.
Who was Solomon's father?|David|Saul|Ahab|Hezekiah|2 Samuel 12:24|Both of them were kings of Israel.
Which people were slaves in Egypt?|Israel|The Philistines|The Romans|The Babylonians|Exodus 1:8-14|Pharaoh forced them to do very hard work.
What did God do on the seventh day?|He rested|He made the fish|He made the moon|He sent the rain|Genesis 2:2|That is why the seventh day is special.
What did God form the first man from?|The dust of the ground|Water|Wood|Stone|Genesis 2:7|Then he breathed life into him.
What was the garden of Adam and Eve called?|Eden|Gethsemane|Carmel|Canaan|Genesis 2:15|Adam was to work it and look after it.`,
// Intermedio
`Which brother of Moses spoke on his behalf?|Aaron|Joshua|Caleb|Joseph|Exodus 4:14-16|Moses said that he was not a good speaker.
Which son was Abraham ready to offer to God?|Isaac|Ishmael|Jacob|Esau|Genesis 22:2, 11-13|God stopped him and provided a ram.
How many plagues of Egypt were there?|10|7|12|5|Exodus 7–12|After the last one Pharaoh let Israel go.
What did Jacob see in a dream?|A ladder reaching to heaven|A ship|A lion|A chariot of fire|Genesis 28:12|Angels were going up and down.
How many sons did Jacob have?|12|7|10|3|Genesis 35:22-26|The tribes of Israel came from them.
Who found baby Moses in the basket?|Pharaoh's daughter|The queen of Sheba|Ruth|Rahab|Exodus 2:5-6|She brought him up as her own son.
What did Aaron's staff turn into in front of Pharaoh?|A snake|A tree|A sword|A fish|Exodus 7:10-12|Then it swallowed the magicians' staffs.
Which festival remembers the escape from Egypt?|Passover|Pentecost|Purim|New Year|Exodus 12:26-27|Parents were to explain it to their children.
What did the Israelites put on their doors on the night of the Passover?|The blood of the lamb|Some oil|Some flour|Water from the Nile|Exodus 12:7, 13|It was the sign that protected the house.
Who was chosen by God as king in place of Saul?|David|Jonathan|Solomon|Samuel|1 Samuel 16:1, 13|God looks at the heart, not at appearances.
What came out of the rock that Moses struck?|Water|Fire|Honey|Wine|Exodus 17:6|The people were very thirsty.
Which birds did God send to give the Israelites meat?|Quails|Doves|Ravens|Hens|Exodus 16:13|They came in the evening and covered the camp.
Who led Israel after Moses died?|Joshua|Aaron|Samuel|Gideon|Joshua 1:1-2|God told him to be strong and brave.
Which woman was a judge of Israel?|Deborah|Esther|Ruth|Delilah|Judges 4:4-5|People went to see her under a palm tree.
Who built the first temple in Jerusalem?|Solomon|David|Herod|Nehemiah|1 Kings 6:1|David wanted to, but it was his son who did it.
Where did David's stone hit Goliath?|On the forehead|On the arm|On the foot|On the back|1 Samuel 17:49|The giant fell face down on the ground.
Which people did Goliath belong to?|The Philistines|The Egyptians|The Moabites|The Romans|1 Samuel 17:4|They were enemies of Israel.
Which bird did Noah send out after the raven?|A dove|An eagle|A sparrow|A quail|Genesis 8:7-8|It was to find out whether the ground was dry.
Why did Sarah laugh when she heard that she would have a son?|Because she was too old|Because she already had ten children|Because she was playing|Because she did not like children|Genesis 18:11-14|Nothing is too hard for God.
Who was Isaac's wife?|Rebekah|Sarah|Rachel|Hagar|Genesis 24:67|A servant met her near a well.
Who sold Joseph?|His brothers|His father|Pharaoh|The Philistines|Genesis 37:27-28|They were jealous of him.
Who did young Samuel run to when he heard someone calling at night?|Eli|Saul|David|Nathan|1 Samuel 3:4-5|But it was God who was calling him.`,
// Esperto
`How old was Abraham when Isaac was born?|100|75|90|120|Genesis 21:5|God kept his promise when it seemed humanly impossible.
What did Solomon ask God for at Gibeon?|Wisdom to govern|Great riches|A long life|Victory over his enemies|1 Kings 3:5-14|God was pleased with the request and added riches and honour too.
What was the first plague of Egypt?|Water turned to blood|The frogs|The hail|The darkness|Exodus 7:20|The waters of the Nile were struck in front of Pharaoh.
With how many men did Gideon defeat the Midianites?|300|100|1,000|3,000|Judges 7:7|God reduced the army so that Israel would not boast of its own strength.
Who was the first king of Israel?|Saul|David|Solomon|Samuel|1 Samuel 10:24|Samuel presented him to the people at Mizpah.
Who led the rebuilding of the walls of Jerusalem?|Nehemiah|Ezra|Zerubbabel|Haggai|Nehemiah 2:17-18|Nehemiah, cupbearer to the king of Persia, encouraged the people to rebuild.
What was the name of Ruth's mother-in-law?|Naomi|Orpah|Hannah|Peninnah|Ruth 1:3-8|Ruth chose to stay with Naomi and to serve her God.
Which prophet anointed David as king?|Samuel|Nathan|Elijah|Gad|1 Samuel 16:13|People look at the outside, but God looks at the heart.
Who was taken up to heaven in a whirlwind?|Elijah|Elisha|Moses|Isaiah|2 Kings 2:11|A chariot and horses of fire separated him from Elisha.
For how many years did the Israelites eat manna?|40|7|12|70|Exodus 16:35|God provided every day until they reached the border of Canaan.
Which plant burned without being consumed when God spoke to Moses?|A bush|A cedar|An olive tree|A fig tree|Exodus 3:2|God called Moses to free Israel from Egypt.
Which animal spoke to Balaam?|A donkey|A snake|An ox|A lamb|Numbers 22:28|The donkey had seen the angel of the Lord on the road.
What did Lot's wife become when she looked back?|A pillar of salt|A rock|Ashes|Dust|Genesis 19:26|The angels had told them not to look back.
Which son was born to Abraham by Hagar?|Ishmael|Isaac|Esau|Midian|Genesis 16:15|Abraham was eighty-six years old.
For what did Esau give up his birthright?|A lentil stew|A lamb|Some wine|Some silver|Genesis 25:33-34|In this way he despised his rights as the firstborn.
Who led Israel across the Jordan?|Joshua|Moses|Caleb|Gideon|Joshua 3:7-17|The waters stopped before the priests carrying the ark.
Where was the basket with baby Moses placed?|Among the reeds of the Nile|In a cave|In a well|Under a palm tree|Exodus 2:3|Pharaoh's daughter found it.
Which woman discovered the secret of Samson's strength?|Delilah|Jael|Rahab|Deborah|Judges 16:18|The Philistine rulers had promised her money.
Which queen tested Solomon's wisdom?|The queen of Sheba|Jezebel|Athaliah|Vashti|1 Kings 10:1|His wisdom and the order of his house left her breathless.
Which idol was made while Moses was on the mountain?|A golden calf|A bronze serpent|A statue of Dagon|A silver eagle|Exodus 32:4|It was made from the people's gold earrings.
What sign of the covenant did God give after the flood?|The rainbow in the clouds|A star|A pillar of fire|An engraved stone|Genesis 9:13|God promised never again to send a flood to destroy the earth.
What did Rahab tie in her window so she would be recognised?|A scarlet cord|A lamp|A white veil|A palm branch|Joshua 2:18|Thanks to that sign her family was spared.`
],
// Sapienza e profeti
[
// Semplice
`Which prophet was swallowed by a big fish?|Jonah|Elijah|Isaiah|Daniel|Jonah 2|He had run away instead of obeying God.
Who was thrown into the lions' den?|Daniel|Jonah|David|Jeremiah|Daniel 6:16|God protected him all night long.
For how many days was Jonah inside the fish?|3|7|1|40|Matthew 12:40|Jesus mentioned this story when he spoke about his resurrection.
Who shut the lions' mouths to save Daniel?|An angel of God|The king|A shepherd|The soldiers|Daniel 6:22-23|Daniel came out without a scratch.
Which book of the Bible is full of songs and prayers?|Psalms|Genesis|Numbers|Acts|Psalm 150:6|You can read them when you are happy or sad.
Which king wrote many psalms?|David|Saul|Herod|Ahab|2 Samuel 23:1|He knew how to play the harp.
How many friends of Daniel were thrown into the furnace?|3|1|7|12|Daniel 3:23|They refused to worship a statue.
What happened to the three young men in the furnace?|They were not burned|They fell asleep|They escaped through a window|They were saved by the rain|Daniel 3:27|They did not even smell of fire.
Where does the Lord, like a good shepherd, let his sheep rest in Psalm 23?|In green fields|On a high tower|In a boat|In a cave|Psalm 23:2|The psalm says that God takes care of us.
How did Jonah get back to dry land?|The fish spat him out on the shore|By swimming|On a raft|The sailors saved him|Jonah 2|Then God sent him to Nineveh again.
Which man lost everything but went on worshipping God?|Job|Ahab|Lot|Herod|Job 1:20-22|In the end God blessed him again.
What is God's word compared to in Psalm 119?|A lamp|A sword|A mountain|A river|Psalm 119:105|It helps us to see where to go.
Who made heaven and earth, according to Psalm 121?|The Lord|The angels|A king|Moses|Psalm 121:2|He is the one who helps us.
What do the heavens tell about, according to Psalm 19?|The glory of God|The story of the kings|Tomorrow's weather|The names of the angels|Psalm 19:1|When we look at the sky we see how great God is.
Which book collects short pieces of advice for living wisely?|Proverbs|Exodus|Acts|Ruth|Proverbs 1:1-4|Many of them come from Solomon.
What does a prophet do?|Tells people God's word|Commands an army|Sells cloth|Builds ships|Jeremiah 1:7|Jeremiah was called when he was very young.
Why was Daniel thrown into the lions' den?|Because he prayed to God|Because he had stolen|Because he had run away|Because he had lost a war|Daniel 6:10-16|He went on praying even when it was forbidden.
What was Jonah doing while the ship was in the storm?|Sleeping|Fishing|Rowing|Singing|Jonah 1:5-6|The captain went to wake him up.
Which of these names does Isaiah give to the promised child?|Prince of Peace|King of the Seas|Lord of the Lions|Chief of the Stars|Isaiah 9|Christians see Jesus in this promise.
As white as what will our sins become, according to Isaiah?|Snow|Milk|Clouds|Lilies|Isaiah 1:18|God can forgive completely.
Which animal will the wolf live with in peace, according to Isaiah?|The lamb|The eagle|The donkey|The horse|Isaiah 11:6|It is a picture of the peaceful world that God promises.
What do many psalms invite us to do?|Sing to the Lord|Build ships|Count the stars|Dig wells|Psalm 95:1|We can praise God with instruments too.`,
// Intermedio
`Which faraway city was Daniel taken to as a boy?|Babylon|Rome|Athens|Damascus|Daniel 1:1-6|He stayed faithful to God there too.
What were the names of the three young men in the furnace?|Shadrach, Meshach and Abednego|Shem, Ham and Japheth|Peter, James and John|Saul, David and Solomon|Daniel 3:16|They were friends of Daniel.
What did the people of Nineveh do after listening to Jonah?|They fasted and changed their ways|They drove Jonah out|They ran away|They built a tower|Jonah 3:5-10|God forgave them.
What did Daniel and his friends want to eat instead of the king's food?|Vegetables|Fish|Meat|Sweets|Daniel 1:12-15|After ten days they looked better than everyone else.
What wrote on the wall during Belshazzar's banquet?|A hand|A sword|An angel with wings|A raven|Daniel 5:5|Only Daniel could explain those words.
Who made a plant grow to give Jonah shade?|God|The sailors|The king of Nineveh|A farmer|Jonah 4:6|With that plant God taught him about mercy.
What ruined Jonah's plant?|A worm|Hail|A lion|Fire|Jonah 4:7|The plant withered and Jonah got angry.
How many times hotter than usual was the furnace heated?|7|2|3|10|Daniel 3:19|Even so, the fire did not hurt the three friends.
Which prophet told God that he was ready to be sent?|Isaiah|Jonah|Elijah|Amos|Isaiah 6:8|He had just seen the Lord on his throne.
Which prophet thought he was too young to speak?|Jeremiah|Isaiah|Ezekiel|Hosea|Jeremiah 1:6-8|God promised to be with him.
According to Isaiah, those who hope in the Lord fly like which bird?|The eagle|The dove|The raven|The sparrow|Isaiah 40:31|God gives new strength to the tired.
According to Proverbs, what calms anger?|A gentle answer|A shout|A run|A long journey|Proverbs 15:1|Harsh words, instead, make it grow.
How does the story of Job end?|God blesses him again|He goes to live in Egypt|He becomes king|He leaves on a ship|Job 42:10-12|Job also prayed for his friends.
In Psalm 1, what is a person who loves God's word like?|A tree near water|A stone house|A lion|A cloud|Psalm 1:2-3|Its leaves do not wither.
In which psalm is the Lord a shepherd who guides and protects?|23|1|119|150|Psalm 23:1-4|It is one of the best-known psalms.
What was the great statue set up by Nebuchadnezzar made of?|Gold|Wood|Stone|Iron|Daniel 3:1|It was sixty cubits high, almost thirty metres.
What did the sailors do to calm the storm?|They threw Jonah into the sea|They cut down the ship's mast|They lit a fire|They blew the trumpets|Jonah 1:12-15|It was Jonah himself who told them to.
Which name given to Jesus means "God with us"?|Immanuel|Messiah|Rabbi|Nazarene|Isaiah 7:14; Matthew 1:23|Isaiah announced it many centuries before.
What is worth more than gold, according to Proverbs?|Wisdom|Strength|Beauty|Speed|Proverbs 16:16|Wisdom helps us to choose well.
Which heart does God promise in place of a heart of stone?|A heart of flesh|A heart of gold|A heart of wood|A heart of iron|Ezekiel 36:26|It means a living heart, able to love.
How many psalms are there in the Bible?|150|100|66|40|Psalm 150|It is the book with the most chapters.
What is the last book of the Old Testament?|Malachi|Daniel|Psalms|Jonah|Malachi 1:1|The Gospel of Matthew starts straight after it.`,
// Esperto
`Which prophet saw a valley full of dry bones?|Ezekiel|Daniel|Jeremiah|Zechariah|Ezekiel 37:1-10|God showed that he could give life back to his people.
To which city did Jonah try to flee?|Tarshish|Tyre|Caesarea|Damascus|Jonah 1:3|Jonah went the opposite way from Nineveh, but God reached him.
Who interpreted Nebuchadnezzar's dream of the great statue?|Daniel|Jeremiah|Ezra|Mordecai|Daniel 2:26-45|Daniel gave the glory to God, who reveals secrets.
Which prophet named Bethlehem as the birthplace of the future ruler?|Micah|Joel|Amos|Habakkuk|Micah 5:2; Matthew 2:5-6|The prophecy is recalled in the story of Jesus' birth.
Which book opens by declaring that everything is vanity?|Ecclesiastes|Proverbs|Job|Lamentations|Ecclesiastes 1:2|The book ends by calling us to fear God and keep his commandments.
Which prophet married Gomer?|Hosea|Amos|Joel|Nahum|Hosea 1:2-3|His family story pictures God's faithful love for Israel.
Which prophet was lowered into a cistern full of mud?|Jeremiah|Isaiah|Ezekiel|Micah|Jeremiah 38:6|He suffered because he faithfully announced the word of God.
What touched Isaiah's lips in his vision?|A burning coal|Oil|Water|A scroll|Isaiah 6:6-7|Once cleansed, Isaiah answered God's call.
Which is the longest psalm?|119|23|100|150|Psalm 119|It has 176 verses and is devoted to the word of God.
Which prophet's words did Peter quote on the day of Pentecost?|Joel|Malachi|Haggai|Jonah|Acts 2:16-17; Joel 2:28-32|Joel had announced that God would pour out his Spirit.
To whom is the Lord compared in Psalm 23?|A shepherd|A potter|A warrior|A judge|Psalm 23:1|It is the psalm that speaks of green pastures and still waters.
How many friends came to comfort Job at the beginning?|3|4|2|7|Job 2:11|They were Eliphaz, Bildad and Zophar.
Which prophet was sent to a potter's house?|Jeremiah|Isaiah|Ezekiel|Amos|Jeremiah 18:1-4|The potter reworked the pot that had been spoiled.
Which animal is held up as an example to the lazy?|The ant|The bee|The stork|The spider|Proverbs 6:6|In summer it stores its food without having a ruler.
How many times a day did Daniel pray?|3|7|1|5|Daniel 6:10|He kept his windows open towards Jerusalem.
What is the beginning of wisdom according to Proverbs?|The fear of the Lord|Experience|Study|Silence|Proverbs 9:10|This theme runs through the whole book.
In which city was Jonah to preach?|Nineveh|Babylon|Tyre|Damascus|Jonah 1:2|It was a great city of the Assyrians.
How many people did the king see in the fiery furnace?|4|3|5|2|Daniel 3:25|Three had been thrown in: Shadrach, Meshach and Abednego.
Which prophet announced the birth of Immanuel?|Isaiah|Micah|Jeremiah|Hosea|Isaiah 7:14; Matthew 1:22-23|Matthew explains that the name means "God with us".
Which son of David is named in the first verse of Proverbs?|Solomon|Absalom|Adonijah|Nathan|Proverbs 1:1|The book also gathers sayings of other wise people.
Which king reluctantly had Daniel thrown into the lions' den?|Darius|Cyrus|Nebuchadnezzar|Belshazzar|Daniel 6:14-16|He spent the night fasting and ran to the den at dawn.
What did Job scrape himself with as he sat in the ashes?|A piece of broken pottery|A stone|A branch|A bone|Job 2:8|He was covered with sores from head to foot.`
],
// Gesù
[
// Semplice
`In which town was Jesus born?|Bethlehem|Nazareth|Jerusalem|Rome|Matthew 2:1|It was King David's town.
What was the name of Jesus' mother?|Mary|Elizabeth|Martha|Anna|Luke 1:30-31|She said yes to what God asked of her.
Who was Mary's husband?|Joseph|Zechariah|Peter|Herod|Matthew 1:20|An angel spoke to him in a dream.
How many apostles did Jesus choose?|12|10|7|3|Matthew 10:2|He sent them out to announce the kingdom of God.
What guided the wise men to Jesus?|A star|The moon|A river|A rainbow|Matthew 2:9-10|When they saw it they were full of joy.
Who baptised Jesus?|John the Baptist|Peter|Paul|Matthew|Matthew 3:13-16|At first he did not feel worthy to do it.
In which river was Jesus baptised?|Jordan|Nile|Tiber|Euphrates|Mark 1:9-10|The Spirit came down on him like a dove.
Who told Mary that Jesus would be born?|The angel Gabriel|A shepherd|A king|Moses|Luke 1:26-31|He told her not to be afraid.
Where was Jesus laid when he was born?|In a manger|In a basket|In a palace|In a boat|Luke 2:7|There was no room at the inn.
Who did the angels tell about the birth of Jesus?|The shepherds|The soldiers|The fishermen|The kings|Luke 2:8-11|They were out in the fields watching over their sheep.
What was the job of Peter and Andrew?|Fishermen|Shepherds|Carpenters|Doctors|Matthew 4:18-19|Jesus called them to fish for people.
On which day after his death did Jesus rise again?|The third|The seventh|The tenth|The fortieth|1 Corinthians 15:4|We remember it every year at Easter.
What did Jesus die on?|A cross|A ship|A tower|A chariot|John 19:17-18|He gave his life for us.
Which prayer did Jesus teach his disciples?|The Lord's Prayer|Psalm 23|The song of Moses|Mary's song|Matthew 6:9-13|We can talk to God as to a father.
What did Jesus do when the storm frightened the disciples?|He calmed the wind and the sea|He rowed to the shore|He lit a fire|He called other fishermen|Mark 4:39|One word from him was enough.
Where did the wise man in the parable build his house?|On rock|On sand|On grass|On water|Matthew 7:24|A wise person listens to Jesus and does what he says.
How many lost sheep did the shepherd in the parable go to look for?|1|10|50|99|Luke 15:4|Each one of us matters to God.
What did Jesus say about children?|To let them come to him|To send them home|To keep them quiet|To make them work|Mark 10:14-16|Then he took them in his arms and blessed them.
Which disciple betrayed Jesus?|Judas Iscariot|Peter|John|Thomas|Matthew 26:14-16|He did it for money.
Which animal did Jesus ride into Jerusalem?|A donkey|A horse|A camel|An ox|Matthew 21:5-7|He was a humble king who brought peace.
What did the soldiers put on Jesus' head?|A crown of thorns|A crown of gold|A helmet|A white veil|Matthew 27:29|They were making fun of him, calling him king.
How did the women find Jesus' tomb on Sunday morning?|Empty|Closed|Full of water|Full of flowers|Luke 24:2-6|Jesus had risen!`,
// Intermedio
`Which gifts did the wise men bring to Jesus?|Gold, frankincense and myrrh|Silver, oil and grain|Bread, wine and honey|Pearls, silk and salt|Matthew 2:11|They were precious gifts, fit for a king.
How old was Jesus when he stayed in the temple listening to the teachers?|12|8|15|30|Luke 2:42-46|Mary and Joseph looked for him for three days.
Which animal made a sound after Peter said he did not know Jesus?|A cock|A raven|A sparrow|A dove|Matthew 26:74-75|Peter wept, but Jesus forgave him.
What was the job of Joseph, Mary's husband?|Carpenter|Fisherman|Shepherd|Tax collector|Matthew 13:55; Mark 6:3|Jesus learned that trade too.
Which name did Jesus use for himself after feeding the crowd?|The bread of life|The king of the seas|The son of Moses|The new Noah|John 6:35|He meant that he is the one who fills our hearts.
What did Jesus do for Bartimaeus?|He gave him back his sight|He made him walk|He raised him from the dead|He healed his hand|Mark 10:46-52|Bartimaeus began to follow him straight away.
How many lepers did Jesus heal all together?|10|1|3|7|Luke 17:12-15|Only one came back to say thank you.
Where did his friends lower the paralysed man from?|The roof|The window|The city walls|A tree|Mark 2:4|There were too many people at the door.
Who helped the injured man in Jesus' parable?|A Samaritan|A priest|A Levite|A soldier|Luke 10:33-34|Our neighbour is anyone who needs us.
Which animals did the son who had wasted everything look after?|Pigs|Sheep|Camels|Oxen|Luke 15:15-16|He was so hungry that he envied their food.
Which small seed did Jesus use to talk about the kingdom of God?|The mustard seed|The apple seed|The flax seed|The pumpkin seed|Matthew 13:31-32|It is tiny, but it grows into a big plant.
What did Jesus do to the disciples' feet at the last supper?|He washed them|He bandaged them|He measured them|He covered them with a cloak|John 13:5|He taught them to serve others.
Which Roman governor handed Jesus over to be crucified?|Pilate|Felix|Festus|Publius|Matthew 27:24-26|He washed his hands in front of the crowd.
Which disciple wanted to see the nail marks before he would believe?|Thomas|Andrew|Philip|Matthew|John 20:24-28|Then he called Jesus his Lord and his God.
Who rolled the stone away from Jesus' tomb?|An angel|Peter|The soldiers|Joseph of Arimathea|Matthew 28:2-3|His clothes were as white as snow.
What did Jesus do to the money changers' tables in the temple?|He turned them over|He bought them|He cleaned them|He mended them|Matthew 21:12-13|The temple was meant to be a house of prayer.
Who should we love as we love ourselves, according to Jesus?|Our neighbour|Only our friends|Only our family|The strongest people|Matthew 22:37-39|It is the second great commandment, after loving God.
Which branches did the crowd take when Jesus entered Jerusalem?|Palm branches|Olive branches|Fig branches|Oak branches|John 12:13|They were shouting "Hosanna!".
What did Jesus promise the crucified man who trusted him?|That he would be with him in paradise|That he would become king|That he would have a lot of gold|That he would come down from the cross|Luke 23:42-43|It is never too late to turn to Jesus.
How many men were crucified along with Jesus?|2|1|3|12|Matthew 27:38|One on his right and one on his left.
What did Jesus compare his disciples to, besides light?|Salt|Honey|Oil|Sugar|Matthew 5:13|Salt gives flavour and preserves food.
Who tried to tempt Jesus in the desert?|The devil|Herod|Judas|A soldier|Matthew 4:1|Each time Jesus answered with the Bible.`,
// Esperto
`Who asked Pilate for the body of Jesus?|Joseph of Arimathea|Simon of Cyrene|Jairus|Zacchaeus|Matthew 27:57-60|He laid it in his own new tomb, cut into the rock.
For how many days did Jesus fast in the desert?|40|7|12|30|Matthew 4:2|He answered temptation by quoting the Scriptures.
Which tree did Zacchaeus climb to see Jesus?|A sycamore fig|An olive tree|A palm tree|A cedar|Luke 19:4|Jesus called him by name and went to his house.
Who was raised after already being in the tomb for four days?|Lazarus|The son of the widow of Nain|The centurion's servant|Eutychus|John 11:39-44|Jesus declared that he is the resurrection and the life.
Which Pharisee went to talk with Jesus at night?|Nicodemus|Gamaliel|Caiaphas|Simon|John 3:1-2|Jesus spoke to him about the need to be born again.
Who was forced to carry the cross of Jesus?|Simon of Cyrene|Barabbas|Joseph of Arimathea|John|Matthew 27:32|Mark also mentions his sons, Alexander and Rufus.
How many of the ten healed lepers came back to thank Jesus?|One|Two|Five|None|Luke 17:15-17|He was a Samaritan.
Where did Jesus pray on the night of his arrest?|Gethsemane|Bethany|Jericho|Capernaum|Matthew 26:36-39|He submitted fully to the Father's will.
Which prisoner was released instead of Jesus?|Barabbas|Silas|Jason|Stephen|Matthew 27:26|The crowd chose Barabbas and called for Jesus to be crucified.
How many times did Peter deny Jesus?|Three|Once|Twice|Seven|Luke 22:54-61|After the resurrection Jesus entrusted his sheep to him again.
Who appeared beside Jesus at the transfiguration?|Moses and Elijah|Abraham and David|Isaiah and Jeremiah|Elijah and Elisha|Matthew 17:3|Peter offered to put up three shelters.
In which village did Jesus turn water into wine?|Cana|Nazareth|Bethany|Emmaus|John 2:1-11|It was the first of his signs.
Where was Peter to find the coin for the temple tax?|In the mouth of a fish|In a field|In a jar|Under a stone|Matthew 17:27|It was enough for Jesus and for Peter.
Which king tried to kill the child Jesus?|Herod|Augustus|Archelaus|Agrippa|Matthew 2:13-16|An angel warned Joseph in a dream.
Which disciple walked on the water towards Jesus?|Peter|John|Andrew|Thomas|Matthew 14:29|When the wind frightened him he began to sink.
With how many loaves and fish did Jesus feed five thousand men?|5 loaves and 2 fish|7 loaves and 2 fish|2 loaves and 5 fish|12 loaves and 3 fish|Matthew 14:17|Twelve full baskets were left over.
Which sister of Martha sat listening at the feet of Jesus?|Mary|Salome|Joanna|Susanna|Luke 10:39|Jesus said she had chosen the good part.
To whom did Jesus entrust his mother from the cross?|The disciple he loved|Peter|Joseph of Arimathea|Mary Magdalene|John 19:26-27|From that time on he took her into his home.
To whom did the risen Jesus appear first, according to Mark?|Mary Magdalene|Martha|Salome|Joanna|Mark 16:9|She went and told those who had been with him.
In which town did Jesus grow up?|Nazareth|Bethlehem|Jericho|Jerusalem|Luke 4:16|In the synagogue he read a passage from Isaiah.
What did the poor widow offer in the temple?|Two small coins|A dove|A shekel|A measure of flour|Mark 12:42|Jesus said she had given more than everyone else.
How many virgins in the parable took extra oil?|5|10|7|3|Matthew 25:1-4|The other five found the door shut.`
],
// La chiesa
[
// Semplice
`Who came down on the disciples on the day of Pentecost?|The Holy Spirit|Elijah|Moses|The angel Gabriel|Acts 2:4|Jesus had promised it.
Where did Jesus go forty days after he rose again?|To heaven|To Rome|To Egypt|To Damascus|Acts 1:9-11|Two men dressed in white said that he will come back.
By what other name is the apostle Paul known?|Saul|Simon|Levi|Cephas|Acts 13:9|Saul is his Hebrew name.
Who spoke to Saul on the road to Damascus?|Jesus|Moses|A king|Peter|Acts 9:3-5|From that day on his life changed.
What are the followers of Jesus Christ called?|Christians|Philistines|Pharisees|Romans|Acts 11:26|The name comes from "Christ".
Which book tells about the first steps of the church?|Acts|Genesis|Psalms|Jonah|Acts 1:1-2|Luke wrote it as the sequel to his Gospel.
What is the last book of the Bible?|Revelation|Matthew|Malachi|Acts|Revelation 1:1|It speaks of God's final victory.
What did Saul do to Christians before he met Jesus?|He persecuted them|He gave them a home|He healed them|He taught them|Acts 8:3|Jesus can change anyone.
How did Paul travel to Rome?|By ship|On horseback|On a camel|In a chariot|Acts 27:1-2|He ran into a terrible storm.
What did Paul write to churches that were far away?|Letters|Songs|Maps|Recipes|1 Corinthians 1:1-2|Many of them are in our Bible.
What did the first Christians do with their belongings?|They shared them|They hid them|They burned them|They counted them every day|Acts 2:44-45|That way no one was left in need.
What were Paul and Silas doing in prison at night?|Praying and singing|Digging a tunnel|Crying|Sleeping|Acts 16:25|The other prisoners were listening to them.
What opened the doors of Paul and Silas' prison?|An earthquake|A key|A soldier|The wind|Acts 16:26|The chains came loose too.
What does Paul ask children to do towards their parents?|Obey|Leave|Keep quiet|Run|Ephesians 6:1-4|Paul also asks fathers not to make their children angry.
How does God want us to give?|With joy|With anger|With fear|With sadness|2 Corinthians 9:7|Giving should not be forced.
According to the first letter of John, what is God?|Love|Silence|Wind|A star|1 John 4:8|Anyone who loves knows God.
What do Christians remember with the bread and the cup?|The death of Jesus|The wedding at Cana|The flood|The tower of Babel|1 Corinthians 11:24-26|Jesus asked us to do it in memory of him.
Which apostle spoke to the crowd at Pentecost?|Peter|Paul|Thomas|Matthew|Acts 2:14|He told everyone who Jesus is.
What did the lame man healed by Peter start to do?|Walk and jump|Swim|Play music|Fish|Acts 3:8|He went into the temple praising God.
What was Peter bound with in prison?|Chains|Ropes|A net|A belt|Acts 12:6-7|They fell off his hands when the angel came.
What will God wipe from our eyes, according to Revelation?|Tears|Rain|Dust|Dew|Revelation 21:4|There will be no more pain or death.
What struck the ship that was taking Paul to Rome?|A storm|A fire|A whale|Another ship|Acts 27:18-20|For many days they saw neither sun nor stars.`,
// Intermedio
`For how many days was Saul blind?|3|1|7|40|Acts 9:9|During those days he did not eat or drink.
Which disciple in Damascus went to pray for Saul?|Ananias|Stephen|Barnabas|Philip|Acts 9:10-17|At first he was afraid of him.
How did Saul escape from Damascus?|Lowered in a basket|By boat|Dressed as a soldier|Hidden in a cart|Acts 9:25|His friends let him down from the walls.
What was the lame man at the temple gate asking for?|Money|Water|A coat|Somewhere to sleep|Acts 3:2-3|He got much more: he was healed.
What sound came from heaven at Pentecost?|A strong wind|A trumpet|A drum|A horse|Acts 2:2|It filled the whole house.
Who was Cornelius?|A Roman centurion|A fisherman|A king|A priest|Acts 10:1-5|An angel told him to send for Peter.
What did the jailer in Philippi ask Paul and Silas?|What he must do to be saved|How to mend the doors|How much money they had|Which town they came from|Acts 16:30-34|That night his whole family believed.
Which woman was raised from the dead when Peter prayed?|Tabitha|Lydia|Phoebe|Martha|Acts 9:36-41|She used to sew clothes for the widows.
Which of these is part of the fruit of the Spirit?|Patience|Cunning|Wealth|Fame|Galatians 5:22|Paul lists nine qualities.
Which piece of the armour of God stands for faith?|The shield|The helmet|The sword|The belt|Ephesians 6:16|It stops the flaming arrows.
What is the sword of the Spirit?|The word of God|Peace|Joy|Patience|Ephesians 6:17|Jesus used it against temptation too.
What does Paul compare the church, made of many different parts, to?|A body|A ship|An army|A mountain|1 Corinthians 12:12-27|Everyone is different and everyone is needed.
Which young helper received two letters from Paul?|Timothy|Titus|Mark|Eutychus|2 Timothy 1:1-2|Paul loved him like a son.
What did Eutychus fall from while Paul was speaking?|A window|A tree|A boat|A horse|Acts 20:9-12|He had fallen asleep, but he came back to life.
Who was the first believer killed for his faith in Jesus?|Stephen|Barnabas|Silas|Luke|Acts 7:59-60|He asked God to forgive those who were attacking him.
In Revelation, what does Jesus do at the door?|He knocks|He breaks it|He paints it|He locks it|Revelation 3:20|He comes in when someone opens.
Which city did Paul reach as a prisoner after the shipwreck?|Rome|Athens|Corinth|Antioch|Acts 28:16|He went on talking about Jesus there too.
Which small part of the body can do great harm, according to James?|The tongue|The hand|The eye|The foot|James 3:5|It is like a spark that sets a forest on fire.
What can we ask God for if we lack it, according to James?|Wisdom|A palace|Winning at games|A ship|James 1:5|God gives it generously.
Who wrote both a Gospel and the book of Acts?|Luke|Matthew|Mark|John|Luke 1:1-3; Acts 1:1|He addressed both books to Theophilus.
What did Peter say he did not have to give the lame man?|Silver and gold|Bread and water|Clothes and shoes|Time|Acts 3:6|He gave what he had: healing in the name of Jesus.
How many people died in Paul's shipwreck?|None|7|12|100|Acts 27:22-24, 44|God had promised Paul this.`,
// Esperto
`Who was stoned while praying for his persecutors?|Stephen|James|Philip|Barnabas|Acts 7:59-60|Saul approved of his killing.
In which city were the disciples first called Christians?|Antioch|Jerusalem|Ephesus|Corinth|Acts 11:26|Barnabas and Saul taught there for a whole year.
With whom did Paul sing in the prison at Philippi?|Silas|Barnabas|Timothy|Luke|Acts 16:25|That night the jailer believed, with his whole household.
On which island did John receive the vision of Revelation?|Patmos|Malta|Cyprus|Crete|Revelation 1:9|He was there because of the testimony of Jesus.
On which island did Paul land after the shipwreck?|Malta|Cyprus|Crete|Patmos|Acts 28:1|The islanders welcomed the survivors with great kindness.
Which seller of purple cloth believed at Philippi?|Lydia|Priscilla|Tabitha|Phoebe|Acts 16:14-15|The Lord opened her heart and she opened her home.
To how many churches in Asia is Revelation addressed?|7|3|10|12|Revelation 1:11|Each church receives a message in chapters 2 and 3.
What trade did Paul, Aquila and Priscilla share?|Tentmakers|Fishermen|Carpenters|Potters|Acts 18:2-3|In Corinth Paul lived and worked with them.
Who took Judas' place among the twelve?|Matthias|Barnabas|Silas|Titus|Acts 1:26|He had to be a witness of the resurrection of Jesus.
Who explained the book of Isaiah to the Ethiopian official?|Philip|Peter|Apollos|Ananias|Acts 8:30-35|Starting from that passage, he told him about Jesus.
Which couple lied about the price of a piece of land?|Ananias and Sapphira|Aquila and Priscilla|Felix and Drusilla|Philemon and Apphia|Acts 5:1-10|Peter said they had lied to God.
Which apostle was woken in prison by an angel?|Peter|James|Andrew|Thomas|Acts 12:7|The chains fell from his hands.
To which city was Saul going when Jesus appeared to him?|Damascus|Antioch|Tarsus|Ephesus|Acts 9:3-5|He wanted to arrest the followers of Jesus.
How many men were chosen to serve at the tables?|7|12|3|10|Acts 6:3|Stephen and Philip were among them.
What rested on the disciples on the day of Pentecost?|Tongues like fire|A dove|A cloud|Ashes|Acts 2:3|They were all filled with the Holy Spirit.
For how many days did the risen Jesus appear to the apostles?|40|50|3|12|Acts 1:3|He spoke to them about the kingdom of God.
According to Paul, which is the greatest: faith, hope or love?|Love|Faith|Hope|None of the three|1 Corinthians 13:13|It is the conclusion of the chapter on love.
To whom did Paul appeal during his trial?|To Caesar|To Agrippa|To Felix|To Herod|Acts 25:11|That is why he was sent to Rome.
How many people joined the believers on the day of Pentecost?|About 3,000|About 5,000|About 120|About 500|Acts 2:41|They accepted the message and were baptised.
Which animal fastened itself on Paul's hand on Malta?|A viper|A scorpion|A spider|A dog|Acts 28:3|Paul shook it off into the fire and was not harmed.
At whose feet did those stoning Stephen lay their cloaks?|Saul's|Barnabas'|Gamaliel's|Nicolas'|Acts 7:58|That young man would become the apostle Paul.
What did Peter see coming down from heaven, full of animals?|A large sheet|A ladder|A chariot of fire|An ark|Acts 10:11|God was preparing him to enter the house of Cornelius.`
],
// I testimoni
[
// Semplice
`Who received a special robe from his father?|Joseph|Benjamin|Moses|David|Genesis 37:3-4|His brothers became jealous.
Who was Cain's brother?|Abel|Noah|Isaac|Esau|Genesis 4:2|Abel was a shepherd, Cain worked the land.
Which short man climbed a tree to see Jesus?|Zacchaeus|Nicodemus|Thomas|Lazarus|Luke 19:2-5|Jesus went to his house.
Which friend of Jesus came out of the tomb alive?|Lazarus|Andrew|Barabbas|Zacchaeus|John 11:43-44|He was the brother of Martha and Mary.
Which apostle was given a name by Jesus that means "rock"?|Peter|Matthew|Thomas|Philip|John 1:42|He was called Simon before.
Who ate locusts and wild honey in the desert?|John the Baptist|Judas|Stephen|Aaron|Matthew 3:4|He was preparing the way for Jesus.
Which boy heard God calling him at night?|Samuel|David|Benjamin|Isaac|1 Samuel 3:4-10|He answered that he was ready to listen.
Who was Martha's sister?|Mary|Eve|Ruth|Sarah|Luke 10:39|She loved listening to Jesus.
Which king did not want to let Israel go?|Pharaoh|Herod|Saul|David|Exodus 5:1-2|He only changed his mind after ten plagues.
Who was the father of Joseph, the boy who had special dreams?|Jacob|Noah|Moses|David|Genesis 37:3-5|Jacob was also called Israel.
Which prophet was fed by ravens?|Elijah|Jonah|Daniel|Isaiah|1 Kings 17:4-6|They brought him bread and meat twice a day.
Which very old woman had a son called Isaac?|Sarah|Eve|Ruth|Esther|Genesis 21:2-3|God had kept his promise.
Who was Goliath?|A Philistine giant|A king of Israel|A prophet|A shepherd|1 Samuel 17:4, 16|He frightened Israel's army for forty days.
Which apostle used to persecute Christians?|Paul|Peter|Andrew|Philip|1 Timothy 1:12-13|He himself told how God had forgiven him.
Who ran away instead of obeying God?|Jonah|Noah|Abraham|Samuel|Jonah 1:1-3|He was meant to go to Nineveh, but he went another way.
Who left his country because God asked him to?|Abraham|Goliath|Herod|Pilate|Genesis 12:1-4|He set out without knowing the way.
Which king was famous for his wisdom?|Solomon|Saul|Herod|Ahab|1 Kings 10:24|People came from far away to listen to him.
Who dreamed of sheaves and stars bowing down to him?|Joseph|Gideon|Peter|Samuel|Genesis 37:7-9|His brothers were not pleased with those dreams.
Who said that he did not know Jesus and then wept?|Peter|John|Philip|Lazarus|Luke 22:61-62|Later Jesus asked him to look after his sheep.
Who were James and John?|Two fishermen who were brothers|Two kings|Two soldiers|Two priests|Matthew 4:21-22|They left their boat to follow Jesus.
Which woman would not leave her mother-in-law Naomi on her own?|Ruth|Delilah|Eve|Jezebel|Ruth 1:16|She became King David's great-grandmother.
Who went into the ark with Noah?|His family|His neighbours|The king|Twelve soldiers|Genesis 7:7; 1 Peter 3:20|There were eight people in all.`,
// Intermedio
`Who were Isaac's twin sons?|Jacob and Esau|Cain and Abel|Peter and Andrew|Moses and Aaron|Genesis 25:24-26|They were very different from each other.
What job did Pharaoh give Joseph?|Governing Egypt|Building ships|Driving horses|Teaching reading|Genesis 41:41|Joseph stored up grain for the famine.
Which priest looked after young Samuel?|Eli|Aaron|Zechariah|Caiaphas|1 Samuel 2:11|He lived in the Lord's house at Shiloh.
Which king became jealous of David?|Saul|Solomon|Herod|Darius|1 Samuel 18:7-9|The people were singing about David's victories.
Who was the youngest of Jacob's sons?|Benjamin|Judah|Reuben|Levi|Genesis 42:13|He was a son of Rachel, like Joseph.
Which wicked official wanted to destroy the Jews?|Haman|Mordecai|Naaman|Nathan|Esther 3:6|Esther exposed him in front of the king.
Who could not speak until his son John was born?|Zechariah|Joseph|Simeon|Eli|Luke 1:20, 63-64|He had not believed the angel's words.
Which relative of Mary was expecting a baby in her old age?|Elizabeth|Martha|Lydia|Deborah|Luke 1:36|That baby was John the Baptist.
Who challenged the prophets of Baal?|Elijah|Elisha|Jonah|Isaiah|1 Kings 18:21-38|God answered by sending fire from heaven.
Which apostle was Peter's brother?|Andrew|John|James|Philip|Matthew 4:18|He was the one who brought Peter to Jesus.
Which wife did Jacob love the most?|Rachel|Leah|Sarah|Rebekah|Genesis 29:30|She was the mother of Joseph and Benjamin.
Who was thrown into an empty cistern by his brothers?|Joseph|David|Samuel|Benjamin|Genesis 37:24|God turned that evil into good.
Who was the father of the twelve-year-old girl raised by Jesus?|Jairus|Zacchaeus|Nicodemus|Cornelius|Mark 5:22-42|Jesus told him to go on believing.
Who helped Saul to be accepted by the apostles?|Barnabas|Stephen|Silas|Luke|Acts 9:26-27|His name means "son of encouragement".
Which king found out who a baby's real mother was?|Solomon|David|Saul|Herod|1 Kings 3:24-27|The real mother wanted above all to save her son.
Which spies trusted God and were not afraid of the giants?|Joshua and Caleb|Moses and Aaron|Peter and John|David and Jonathan|Numbers 14:6-9|The other ten had frightened the people.
Who explained the dreams of the cupbearer and the baker in prison?|Joseph|Daniel|Moses|Samuel|Genesis 40:5-22|He said that only God can explain dreams.
Who stayed at a distance to watch baby Moses' basket?|His sister|His father|A guard|A fisherman|Exodus 2:4-8|Then she had Moses' own mother sent for.
Which old man took the baby Jesus in his arms and thanked God?|Simeon|Nicodemus|Zacchaeus|Pilate|Luke 2:25-32|He had been waiting for that moment all his life.
Who asked Jesus to heal his servant with just one word?|A centurion|A king|A fisherman|A priest|Matthew 8:5-10|Jesus was amazed at his faith.
Which woman gave water to the camels of Abraham's servant?|Rebekah|Sarah|Rachel|Ruth|Genesis 24:15-20|Later she became Isaac's wife.
Which prophet asked for bread from a widow who had very little flour?|Elijah|Jonah|Isaiah|Samuel|1 Kings 17:10-16|The flour and the oil never ran out.`,
// Esperto
`Which son of Saul was a close friend of David?|Jonathan|Abner|Joab|Absalom|1 Samuel 18:1-3|He made a covenant with David because he loved him as himself.
Who married Ruth in Bethlehem?|Boaz|Elimelech|Obed|Jesse|Ruth 4:13|King David was one of their descendants.
Which Syrian army commander was healed of leprosy in the Jordan?|Naaman|Sisera|Ben-hadad|Abner|2 Kings 5:14|At first he had been offended by Elisha's simple instructions.
Who hid the Israelite spies in Jericho?|Rahab|Delilah|Jael|Michal|Joshua 2:1-6|A scarlet cord in the window protected her house.
Which companion of Paul was a doctor?|Luke|Mark|Demas|Titus|Colossians 4:14|Paul calls him the beloved doctor.
Which tax collector became an apostle?|Matthew|Andrew|Philip|Simon|Matthew 9:9|He got up from the tax booth at once and followed Jesus.
Who was the father of John the Baptist?|Zechariah|Simeon|Eli|Cleopas|Luke 1:13|He could not speak until his son was born.
Which son rebelled against King David?|Absalom|Amnon|Solomon|Nathan|2 Samuel 15:10-14|David wept bitterly over his death.
Which king married Jezebel?|Ahab|Jeroboam|Hezekiah|Josiah|1 Kings 16:30-31|With her he promoted the worship of Baal in Israel.
Who set out with Paul on the first missionary journey?|Barnabas|Silas|Luke|Timothy|Acts 13:2-4|The Holy Spirit set them apart while the church was praying.
Who was Jacob's twin brother?|Esau|Laban|Ishmael|Lot|Genesis 25:25-26|He was a skilful hunter.
Which woman prayed at Shiloh to have a son?|Hannah|Peninnah|Naomi|Sarah|1 Samuel 1:10-11|The priest Eli thought she was drunk.
Which queen asked the king to save the Jewish people?|Esther|Vashti|Athaliah|Jezebel|Esther 7:3-4|She exposed Haman's plan during a banquet.
Who was Aaron's sister?|Miriam|Deborah|Zipporah|Leah|Exodus 15:20|She led the women with a tambourine after the crossing of the sea.
Who was the mother of John the Baptist?|Elizabeth|Anna|Salome|Susanna|Luke 1:57-60|She was a relative of Mary.
Who brought Simon Peter to Jesus?|Andrew|Philip|James|Nathanael|John 1:40-42|He told him that he had found the Messiah.
Who walked with God and then disappeared, because God took him?|Enoch|Noah|Seth|Lamech|Genesis 5:24|He was the father of Methuselah.
Which prophet rebuked David by telling him the story of a little lamb?|Nathan|Gad|Samuel|Elijah|2 Samuel 12:1-7|David admitted that he had sinned against the Lord.
Who took Elijah's cloak and continued his work?|Elisha|Gehazi|Obadiah|Micaiah|2 Kings 2:13-15|With that cloak he struck the waters of the Jordan.
Which brother killed Abel?|Cain|Seth|Lamech|Enoch|Genesis 4:8|God had not looked with favour on his offering.
Who brought up Esther after her parents died?|Mordecai|Haman|Hegai|Ezra|Esther 2:7|He was her cousin.
Which daughter of Saul became David's wife?|Michal|Merab|Abigail|Tamar|1 Samuel 18:27|She saved him by letting him down from the window.`
],
// Luoghi e oggetti
[
// Semplice
`Which sea opened up in front of the Israelites?|The Red Sea|The Dead Sea|The Sea of Galilee|The Black Sea|Exodus 14:21-22|Israel went through on dry ground.
What was Noah's ark made of?|Wood|Stone|Iron|Straw|Genesis 6:14|It was coated with pitch to keep the water out.
What did David throw at Goliath?|A stone|A spear|An arrow|A stick|1 Samuel 17:49|He had chosen smooth stones from the stream.
In which country did Pharaoh rule?|Egypt|Israel|Greece|Rome|Exodus 1:8-11|Near the great river Nile.
What were the ten commandments written on?|Stone tablets|A sheet of paper|A piece of cloth|A tree trunk|Exodus 31:18|Moses came down the mountain carrying them.
In which city was Solomon's temple?|Jerusalem|Bethlehem|Nazareth|Jericho|2 Chronicles 3:1|It is also the goal of this game!
What did Peter and his friends use for fishing?|Nets|Spears|Arrows|Buckets|Matthew 4:18-20|They left them behind to follow Jesus.
Into how many main parts, called Testaments, is the Bible divided?|2|3|4|10|From Genesis to Revelation|The Old comes before Jesus, the New tells about him.
What is the first book of the Bible?|Genesis|Exodus|Matthew|Psalms|Genesis 1:1|Its name means "origin".
How many Gospels are there?|4|2|7|12|From Matthew to John|Matthew, Mark, Luke and John.
Where did Moses' mother hide her baby?|In a basket on the river|In a cave|Under a tent|In a well|Exodus 2:3|The basket floated among the reeds of the Nile.
Which instruments did the priests play around Jericho?|Trumpets|Harps|Drums|Flutes|Joshua 6:4|They were made from rams' horns.
What closed Jesus' tomb?|A large stone|An iron door|A net|A curtain|Matthew 27:60|On Sunday morning it had been moved.
What guided the Israelites through the desert at night?|A pillar of fire|A star|The moon|A lamp|Exodus 13:21|By day it was a pillar of cloud.
Where was Jesus when he calmed the storm?|In a boat|In a tent|In a house|On a mountain|Mark 4:36-39|He was asleep on a cushion.
What did the Israelites live in while they were in the desert?|Tents|Castles|Caves|Wooden houses|Exodus 33:8|They took them down every time they moved on.
What did Moses use to strike the rock?|His staff|A hammer|A sword|A stone|Exodus 17:5-6|Water came out of the rock.
What did the water turn into at the wedding at Cana?|Wine|Milk|Oil|Honey|John 2:9-11|It was the first sign that Jesus did.
Where did the seed that produced a large crop fall?|On good soil|On the road|Among the stones|Among the thorns|Matthew 13:8, 23|The good soil is a person who hears and understands God's word.
What do people not hide under a bowl, according to Jesus?|A lamp|A loaf|A coin|A book|Matthew 5:15-16|Our light should shine for others.
Which great light did God make for the day?|The sun|The moon|Fire|Lightning|Genesis 1:16|For the night he made the moon and the stars.
Which city did Jesus enter on a donkey among cheering crowds?|Jerusalem|Nazareth|Rome|Damascus|Matthew 21:7-10|It was a few days before his death.`,
// Intermedio
`On which mountain did Jesus go to pray before his arrest?|The Mount of Olives|Sinai|Nebo|Carmel|Luke 22:39-41|Gethsemane was there.
In which city did Zacchaeus live?|Jericho|Bethlehem|Nazareth|Damascus|Luke 19:1-2|It is the same city whose walls fell down.
In which village did Martha, Mary and Lazarus live?|Bethany|Cana|Bethlehem|Emmaus|John 11:1|It was near Jerusalem.
What tore in the temple when Jesus died?|The curtain|The carpet|The flag|The book of the law|Matthew 27:51|It split in two, from top to bottom.
What did Gideon use to ask God for a sign?|A sheep's fleece|A sword|A lamp|A staff|Judges 6:37-40|One night only the wool got wet, the next night only the ground.
What did Elisha see when Elijah was taken up to heaven?|A chariot of fire|A ship|A ladder|A rainbow|2 Kings 2:11-13|Elisha picked up Elijah's cloak.
Which huge fruit did the spies bring back from Canaan?|A bunch of grapes|A watermelon|A melon|A pumpkin|Numbers 13:23|Two men carried it hanging from a pole.
What flows in the promised land, according to the Bible?|Milk and honey|Wine and oil|Gold and silver|Water and salt|Exodus 3:8|It means that the land was rich and fertile.
What is the first book of the New Testament?|Matthew|Mark|Acts|Romans|Matthew 1:1|It starts with the ancestors of Jesus.
How many books are there in the whole Bible?|66|39|27|100|From Genesis to Revelation|There are 39 in the Old and 27 in the New Testament.
For how many days did the Israelites march around Jericho?|7|3|12|40|Joshua 6:3-4|On the last day they went round seven times.
Where did Peter and Andrew fish?|In the Sea of Galilee|In the Dead Sea|In the Red Sea|In the Nile|Matthew 4:18|It is really a large lake.
What does the name Golgotha mean?|Place of the skull|House of bread|City of peace|Mountain of the sun|John 19:17|It is the place where Jesus was crucified.
In which town did Mary live when the angel spoke to her?|Nazareth|Bethlehem|Jericho|Jerusalem|Luke 1:26-27|It was a village in Galilee.
What did Jacob use as a pillow when he dreamed of the ladder?|A stone|A sack of grain|A piece of wood|A sheep|Genesis 28:11, 18|In the morning he set it up as a reminder.
Which tree's leaves did Adam and Eve cover themselves with?|The fig|The olive|The palm|The oak|Genesis 3:7|They had realised that they were naked.
What did Gideon's men hide inside their jars?|Torches|Stones|Coins|Water|Judges 7:16-20|They broke the jars and the light frightened the enemy.
What did the man in the parable find hidden in the field?|A treasure|A well|A sword|A lamb|Matthew 13:44|He sold everything to buy that field.
What did the merchant in the parable sell everything for?|A pearl|A ship|A house|A horse|Matthew 13:45-46|The kingdom of God is worth more than anything else.
To which country was Joseph taken as a slave?|Egypt|Babylon|Greece|Syria|Genesis 39:1|Later he became its governor.
What did David refuse before fighting Goliath?|Saul's armour|The sling|The stones|The staff|1 Samuel 17:38-39|He was not used to wearing it.
What was the big tent where Israel worshipped God in the desert called?|Tabernacle|Synagogue|Palace|Upper room|Exodus 40:34-36|It could be taken down and carried.`,
// Esperto
`Which city did Paul come from?|Tarsus|Damascus|Antioch|Ephesus|Acts 21:39|Tarsus was in Cilicia.
On which mountain did Elijah challenge the prophets of Baal?|Carmel|Sinai|Nebo|Tabor|1 Kings 18:19-20|The fire of the Lord consumed the burnt offering and even the water.
How many silver coins did Judas receive for betraying Jesus?|30|20|12|50|Matthew 26:15|Later, filled with remorse, he gave them back.
How many books are in the New Testament?|27|22|24|39|From Matthew to Revelation|Four Gospels, Acts, twenty-one letters and Revelation.
For how many shekels of silver was Joseph sold?|20|10|30|40|Genesis 37:28|God turned the harm done by his brothers into good.
Which object held the tablets of the law?|The ark of the covenant|The lampstand|The altar of incense|The table of the bread|1 Kings 8:9|It was placed in the Most Holy Place.
On which mountains did Noah's ark come to rest?|Ararat|Sinai|Moriah|Ebal|Genesis 8:4|It came to rest there in the seventh month.
From which mountain did Moses see the promised land?|Nebo|Carmel|Hermon|Zion|Deuteronomy 34:1-4|He saw it from afar but did not enter it.
How many times did Naaman dip himself in the Jordan?|7|3|5|10|2 Kings 5:14|His skin became like that of a child again.
From which city did Abraham set out with his father Terah?|Ur|Shechem|Hebron|Bethel|Genesis 11:31|On the way they settled in Haran.
In which country did Jesus' family take refuge?|Egypt|Syria|Moab|Phoenicia|Matthew 2:13-14|They stayed there until Herod's death.
On which mountain did God give the law to Moses?|Sinai|Nebo|Carmel|Zion|Exodus 19:20|The mountain was covered with smoke.
How many books are in the Old Testament?|39|27|46|36|From Genesis to Malachi|With the twenty-seven of the New, they make the sixty-six books of the Bible.
How many stones did David choose from the stream to face Goliath?|5|1|3|7|1 Samuel 17:40|One was enough.
In which sea were Pharaoh's chariots swept away?|The Red Sea|The Dead Sea|The Sea of Galilee|The Mediterranean Sea|Exodus 15:4|Moses and the Israelites sang a song to the Lord.
What did the dove bring Noah in its beak?|An olive leaf|A palm branch|An ear of corn|A fig|Genesis 8:11|Noah understood that the waters had gone down.
Which city was destroyed together with Sodom?|Gomorrah|Jericho|Nineveh|Tyre|Genesis 19:24|Lot took refuge in Zoar.
Which instrument did David play to soothe Saul?|The lyre|The flute|The trumpet|The cymbals|1 Samuel 16:23|Then Saul would feel better.
What were John the Baptist's clothes made of?|Camel hair|Sheep's wool|Linen|Lion skin|Matthew 3:4|He also wore a leather belt.
At which place was Jesus crucified?|Golgotha|Gethsemane|Bethany|Siloam|John 19:17-18|The name means "place of the skull".
In which city did Paul find an altar dedicated to an unknown god?|Athens|Corinth|Rome|Ephesus|Acts 17:22-23|That is where he began his speech.
To which land did Moses flee after killing an Egyptian?|Midian|Moab|Edom|Canaan|Exodus 2:15|There he met his future wife by a well.`
]
];

// CHI SONO?. Una per riga: risposta|sbagliata|sbagliata|sbagliata|riferimento|indizio 1 (il più difficile)|…|indizio 5 (il più facile)
const CHI = [
// Le origini
[
// Semplice
`Adam|Noah|Cain|Abraham|Genesis 2–3|I lived in a garden|God formed me from the dust of the ground|I gave the animals their names|My wife was called Eve|I was the first man
Eve|Sarah|Mary|Ruth|Genesis 2–4|I had a son called Abel|I lived in the garden of Eden|I listened to the snake|My husband was called Adam|I was the first woman
Noah|Moses|Abraham|Jonah|Genesis 6–9|I had three sons|God gave me some measurements to follow|I saw it rain for forty days|I brought the animals in two by two|I built the ark
Moses|David|Joshua|Samuel|Exodus 2–20|As a baby I was put in a basket|I saw a bush that was on fire but did not burn up|I spoke to Pharaoh many times|I crossed the sea on dry ground|I received the ten commandments
Abraham|Noah|Moses|David|Genesis 12–21|I left my country|I lived in tents|God had me look up at the stars|My wife was called Sarah|In my old age I had a son, Isaac
Samson|David|Saul|Gideon|Judges 13–16|I fought against the Philistines|I killed a lion with my bare hands|I fell in love with Delilah|I was extremely strong|I lost my strength when they cut my hair`,
// Intermedio
`Isaac|Jacob|Ishmael|Esau|Genesis 21–25|My name reminds people of laughter|I carried the wood up a mountain|My father was Abraham|I married Rebekah|I had twins, Esau and Jacob
Jacob|Isaac|Joseph|Benjamin|Genesis 25–35|I slept with my head on a stone|I had a twin brother|I dreamed of a ladder reaching to heaven|God also called me Israel|I had twelve sons
Aaron|Joshua|Caleb|Eli|Exodus 4–32|I was a good speaker|I was the first high priest of Israel|My staff turned into a snake|I made the golden calf|I was the brother of Moses
Joshua|Caleb|Gideon|Aaron|Numbers 13; Joshua 1–6|I explored the promised land|God told me to be strong and brave|I had been Moses' helper|I crossed the Jordan with the people|I had Israel march around Jericho
Cain|Abel|Seth|Ham|Genesis 4|I worked the land|I was the older brother|I brought an offering that did not please God|I became jealous|I killed my brother Abel
Saul|David|Solomon|Samuel|1 Samuel 9–18|I was looking for my father's donkeys|I was taller than everyone else|I hid among the baggage|I became jealous of David|I was the first king of Israel`,
// Esperto
`Gideon|Samson|Barak|Jephthah|Judges 6–8|My family was the poorest in Manasseh|I was hiding in a winepress when an angel called me|I was also given the name Jerubbaal|I asked for a sign with a fleece|I won with three hundred men, trumpets and jars
Solomon|David|Rehoboam|Hezekiah|2 Samuel 12:24-25; 1 Kings 3–11|The prophet Nathan also called me Jedidiah|My mother was Bathsheba|I received timber from Hiram, king of Tyre|A queen came from far away to test me|I built the temple in Jerusalem
Samson|Gideon|Jephthah|Shamgar|Judges 13–16|My father's name was Manoah|I set a riddle at my wedding|I found honey in the carcass of a lion|I killed a thousand men with a donkey's jawbone|I lost my strength when my hair was cut
Noah|Enoch|Abraham|Seth|Genesis 5–9|My father's name was Lamech|I planted a vineyard|God made a covenant with me|I sent out a raven and a dove|I built an ark
Moses|Aaron|Joshua|Samuel|Exodus 2–34; Numbers 12:3|I named my son Gershom|I was more humble than anyone else on earth|I defended some girls by a well in Midian|I had a brother named Aaron|I received the tablets of the law
Joshua|Caleb|Moses|Gideon|Numbers 13; Joshua 1–10|I was of the tribe of Ephraim|I fought Amalek while others prayed on the hill|I was one of the twelve spies|I asked the sun to stop|I led Israel into the promised land`
],
// Sapienza e profeti
[
// Semplice
`Jonah|Daniel|Elijah|Noah|Jonah 1–3|God sent me to a great city|I ran away in the opposite direction|I got on a ship|I was thrown into the sea|A big fish swallowed me
Daniel|Jonah|David|Samson|Daniel 1–6|I lived far from my own land|I explained dreams to kings|I prayed three times a day|I was accused because I prayed to God|I spent a night among the lions
Jonah's fish|The snake|Balaam's donkey|Noah's raven|Jonah 2|I lived in the sea|I obeyed God|Someone prayed inside me|After three days I left him on the shore|I swallowed a prophet
The lions in the den|Elijah's ravens|David's sheep|Rebekah's camels|Daniel 6|People are usually afraid of us|We were hungry|An angel shut our mouths|A king came to look at dawn|We did Daniel no harm
Job|Jonah|Lot|Esau|Job 1–42|I lived in the land of Uz|I was very rich|I lost everything in a short time|My friends thought it was my fault|I went on worshipping God even in my pain
The blazing furnace|The burning bush|The star of the wise men|The lions' den|Daniel 3|I was extremely hot|A king had me lit|Three young men were thrown into me|I could not burn them|Shadrach, Meshach and Abednego walked out of me`,
// Intermedio
`Isaiah|Jeremiah|Jonah|Amos|Isaiah 6–7|I saw the Lord sitting on a high throne|A burning coal touched my lips|I told God that he could send me|I announced a child called Immanuel|My book comes straight after the Song of Songs
Jeremiah|Isaiah|Ezekiel|Daniel|Jeremiah 1–38|God knew me before I was born|I thought I was too young|I went to watch a potter at work|I wept for my people|I ended up in a cistern full of mud
The ant|The bee|The dove|The locust|Proverbs 6:6-8|I am tiny|I have no boss to give me orders|I work hard|I store up food in the summer|Proverbs tells lazy people to learn from me
Nineveh|Babylon|Jericho|Bethlehem|Jonah 1–4|I was a huge city|My people behaved badly|My king dressed in sackcloth|God forgave me|Jonah did not want to come to me
The book of Psalms|The book of Proverbs|The book of Jonah|The book of Acts|Psalms 1–150|I am almost in the middle of the Bible|I contain joy, sorrow and thanks|David wrote many of my pages|I have a hundred and fifty chapters|I am a collection of songs and prayers
Belshazzar|Darius|Nebuchadnezzar|Ahab|Daniel 5|I was king in Babylon|I held a great banquet|I used the cups taken from the temple|Daniel explained a mysterious message to me|I saw a hand writing on the wall`,
// Esperto
`Jonah|Nahum|Obadiah|Hosea|Jonah 1–4|I am the son of Amittai|I paid the fare for a journey in the wrong direction|I was asleep during a storm|I got angry over a withered plant|I spent three days inside a fish
Ezekiel|Jeremiah|Daniel|Zechariah|Ezekiel 1–37|I was a priest, the son of Buzi|I lived among the exiles by the river Chebar|I ate a scroll as sweet as honey|I was made a watchman for Israel|I saw dry bones come back to life
Daniel|Ezekiel|Jeremiah|Mordecai|Daniel 1–6|I asked to eat vegetables and drink water|I had three brave friends|I explained a king's dream to him|I prayed with my windows open towards Jerusalem|I spent a night among the lions
Jeremiah|Isaiah|Ezekiel|Baruch|Jeremiah 1–38|I came from Anathoth|I said I was too young to speak|The Lord told me not to marry|I bought a field during a siege|I was lowered into a cistern full of mud
Job|Elihu|Eliphaz|Bildad|Job 1–42|I offered sacrifices for my children early in the morning|I lived in the land of Uz|I cursed the day I was born|Three friends sat with me for seven days|I lost everything, but I did not deny God
Nebuchadnezzar|Belshazzar|Darius|Cyrus|Daniel 2–4|I lost sleep over a dream|I walked on the roof of my palace boasting|I lived with the animals and ate grass like an ox|I had a great golden statue set up|I had a furnace heated seven times hotter`
],
// Gesù
[
// Semplice
`Mary|Elizabeth|Martha|Eve|Luke 1–2|I lived in Nazareth|An angel came to talk to me|I went to visit Elizabeth|I married Joseph|I am the mother of Jesus
Joseph|Zechariah|Simeon|Herod|Matthew 1–2; 13:55; Luke 2:4|I was a carpenter|An angel spoke to me in a dream|I went to Bethlehem for the census|I took my family to Egypt|I was Mary's husband
The wise men|The shepherds|The priests|The fishermen|Matthew 2:1-12|We came from the east|We talked with King Herod|We went home by another road|We followed a star|We brought gold, frankincense and myrrh
The shepherds of Bethlehem|The wise men|The soldiers|The disciples|Luke 2:8-20|We were awake at night|We worked in the fields|First we were afraid, then full of joy|An angel gave us good news|We ran to see Jesus in the manger
Peter|Judas|Matthew|Thomas|Matthew 4:18; 14:29; 26:69-75; John 1:42|I was a fisherman|My brother was Andrew|Jesus changed my name|I walked on the water|Three times I said that I did not know Jesus
Judas Iscariot|Peter|Barabbas|Pilate|Matthew 26:14-49; John 12:6|I was one of the twelve|I kept the money bag|I talked in secret with the chief priests|I was given thirty silver coins|I betrayed Jesus with a kiss`,
// Intermedio
`King Herod|Pilate|Caesar|Saul|Matthew 2|I was ruling when Jesus was born|Some wise men came to ask me a question|I was afraid of losing my throne|I pretended that I wanted to worship a child|I tried to kill the young Jesus
Pilate|Herod|Caiaphas|Cornelius|Matthew 27|I was a Roman governor|My wife had a bad dream|I set Barabbas free|I washed my hands in front of the crowd|I handed Jesus over to be crucified
Bartimaeus|Zacchaeus|Lazarus|Malchus|Mark 10:46-52|I was sitting by the road|I was begging near Jericho|I shouted loudly and many told me to be quiet|I threw off my cloak and ran to Jesus|I was blind and I could see again
The good Samaritan|The lost son|The rich fool|The sower|Luke 10:30-37|I am a character in a parable|I was on a journey|I bandaged some wounds|I paid an innkeeper|I helped a man whom two others had ignored
The lost son|The good Samaritan|The older brother|The sower|Luke 15:11-32|I wanted to live far from home|I wasted all my money|I got very hungry|I ended up looking after pigs|My father ran to meet me and threw a party
Mary Magdalene|Martha|Elizabeth|Delilah|Luke 8:2; John 19:25; 20:1-18|Jesus had set me free from evil|I stayed near the cross|I went to the tomb while it was still dark|I thought the risen Jesus was the gardener|I told the disciples that I had seen the Lord`,
// Esperto
`Zacchaeus|Matthew|Bartimaeus|Nicodemus|Luke 19:1-10|I was rich|I lived in Jericho|I was a chief tax collector|I promised to pay back four times as much|I climbed a tree because I was short
Martha|Mary of Bethany|Elizabeth|Joanna|Luke 10:38-42; John 11|I welcomed Jesus into my home|I lived in Bethany|I confessed that Jesus is the Christ, the Son of God|My brother was raised from the dead|I was busy with many tasks while my sister listened
Peter|Andrew|John|James|John 1:42-44; Matthew 8:14; 14:29; 26:69-75|I was from Bethsaida|My mother-in-law was healed of a fever|My brother brought me to Jesus|I walked on the water|A rooster made me weep
John the Baptist|Elijah|James|Philip|Luke 1; Matthew 3; 14:1-12|My parents were elderly|I ate locusts and wild honey|I told a king that his marriage was unlawful|I was beheaded in prison|I baptised Jesus in the Jordan
Lazarus|Jairus|Simon the leper|Nicodemus|John 11–12|I lived in Bethany|I was at the table when a perfume filled the house|The leaders wanted to have me killed too|My sisters sent for Jesus|I came out of the tomb after four days
Thomas|Philip|Bartholomew|Andrew|John 11:16; 14:5; 20:24-28; 21:2|I was ready to die with Jesus|I told Jesus that we did not know the way|I went back to fishing with Peter|They called me Didymus|I wanted to see the mark of the nails`
],
// La chiesa
[
// Semplice
`Paul|Peter|Luke|Judas|Acts 9; 13:9; 27; Philippians 3:5|I was a Pharisee|I wrote many letters|I made long journeys to talk about Jesus|I survived a shipwreck|I used to be called Saul
Peter|Paul|Stephen|Thomas|Acts 2–3; 10; 12|I had been a fisherman|I went to the house of the centurion Cornelius|I healed a lame man in front of the temple|An angel set me free from prison|I spoke to the crowd on the day of Pentecost
The Bible|The synagogue|The ark of the covenant|The temple|2 Timothy 3:16|Many people wrote me|I am made up of many books|I speak about God from beginning to end|I have an Old and a New Testament|You read me to get to know God's word
The Holy Spirit|The angel Gabriel|The prophet Elijah|John the Baptist|John 14:26; Acts 1:8; 2:1-4|Jesus promised me to the disciples|I am also called the Comforter|I give strength to believers|I came with the sound of a strong wind|I came down on the disciples at Pentecost
The lame man healed by Peter|The jailer|Eutychus|Zacchaeus|Acts 3:1-10|Every day I was carried to the front of the temple|I used to beg for money|An apostle told me that he had no silver or gold|He took me by the right hand|I began to walk and jump
The church|The synagogue|The city of Rome|Noah's ark|Acts 2:42-47; 8:1; 1 Corinthians 12:27|Many people persecuted me|I went on growing|Paul compares me to a body|I pray, sing and share|I am all the believers together`,
// Intermedio
`The jailer in Philippi|Cornelius|Eutychus|Ananias|Acts 16:23-34|I had to guard two prisoners|An earthquake woke me up|I saw the open doors and was afraid|I asked what I must do to be saved|I washed Paul and Silas' wounds
Barnabas|Silas|Timothy|Stephen|Acts 4:36-37; 9:27; 13:2|I came from Cyprus|I sold a field and gave the money away|My name means son of encouragement|I introduced Saul to the apostles|I left with Paul on the first journey
Cornelius|Pilate|Festus|The jailer in Philippi|Acts 10|I lived in Caesarea|I prayed to God and helped the poor|I was a Roman centurion|An angel told me to send for Peter|The Holy Spirit came down in my house
Tabitha|Lydia|Priscilla|Rhoda|Acts 9:36-42|I lived in Joppa|I helped the poor|I used to sew clothes|I fell ill and died|Peter prayed and I came back to life
Eutychus|Timothy|Stephen|Silas|Acts 20:7-12|I was a boy from Troas|It was night and there were many lamps|I was listening to a very long talk|I fell asleep sitting in the window|I fell from the third floor, but Paul put his arms around me
Ananias of Damascus|Stephen|Barnabas|Cornelius|Acts 9:10-18|I was a disciple of Jesus|The Lord spoke to me in a vision|I was afraid to meet a man|I went to him in the street called Straight|I prayed for Saul and he could see again`,
// Esperto
`Stephen|Philip|James|Barnabas|Acts 6–7|I was one of seven chosen men|I was full of grace and power|My face looked like that of an angel|I retold the history of Israel before the Sanhedrin|I was stoned while praying for my killers
Timothy|Titus|Silas|Luke|Acts 16:1-3; 2 Timothy 1:5; 3:15|My father was Greek|People in Lystra spoke well of me|I had known the Scriptures since childhood|My mother's name was Eunice|Paul wrote me two letters
Paul|Peter|Barnabas|Silas|Philippians 3:5; Acts 9; 22|I was of the tribe of Benjamin|I was educated at the feet of Gamaliel|I was a Roman citizen|I was lowered from the walls in a basket|A light stopped me on the road to Damascus
Lydia|Phoebe|Priscilla|Tabitha|Acts 16:13-15, 40|I came from Thyatira|I already worshipped God|I listened to Paul beside a river|I opened my home to Paul and his companions|I sold purple cloth
Philip the evangelist|Stephen|Silas|Apollos|Acts 6; 8; 21:8-9|I had four daughters|I was one of the seven chosen to serve at the tables|I proclaimed Christ in Samaria|An angel sent me to the road to Gaza|I baptised an Ethiopian official
John the apostle|James|Peter|Andrew|John 20:4; Acts 3–4; 12:2; Galatians 2:9; Revelation 1:9|I was regarded as a pillar of the church|I was arrested after a lame man was healed|My brother James was killed by Herod|I ran to the tomb faster than Peter|I received a revelation on Patmos`
],
// I testimoni
[
// Semplice
`David|Saul|Samson|Joseph|1 Samuel 16–17; 2 Samuel 5|I was the youngest of my brothers|I was a shepherd|I played the harp|I became king of Israel|I defeated Goliath with a sling
Joseph|Benjamin|David|Jacob|Genesis 37–41|I had eleven brothers|I had special dreams|I was given a beautiful robe|My brothers sold me|I became the most important man in Egypt after Pharaoh
Samuel|David|Isaac|Eli|1 Samuel 1–3|My mother prayed hard to have me|I lived in the Lord's house|My mother brought me a little robe every year|I helped the priest Eli|As a boy I heard God calling me at night
Goliath|Saul|Pharaoh|Samson|1 Samuel 17|I had heavy armour|I made fun of Israel's army|I was a Philistine|I was a giant|David defeated me with a stone
Pharaoh|Herod|Goliath|Nebuchadnezzar|Exodus 5–14|I lived in a palace|I had many slaves|I changed my mind many times|My country was struck by ten plagues|I did not want to let Israel go
Ruth|Esther|Sarah|Deborah|Ruth 1–4|I came from the land of Moab|I became a widow|I gathered ears of grain in the fields|I married Boaz|I did not leave my mother-in-law Naomi`,
// Intermedio
`Esther|Ruth|Vashti|Jezebel|Esther 2–8|I was brought up by my cousin|I kept my people a secret|I became queen in Persia|I went to the king without being called|I saved the Jews from Haman's plan
Elijah|Elisha|Jonah|Samuel|1 Kings 17–19; 2 Kings 2|Ravens brought me food|A widow gave me a room|I ran away from Queen Jezebel|God sent fire on Mount Carmel|I went up to heaven in a whirlwind
Rebekah|Rachel|Sarah|Leah|Genesis 24–25|I used to go to the well with my jar|I gave water to some camels|I left to marry a man I had never seen|My husband was Isaac|I had twins, Esau and Jacob
Jonathan|Saul|Absalom|Abner|1 Samuel 18–20|I was the son of a king|I gave my robe to a friend|I used arrows as a signal|My father was Saul|I was David's best friend
Rahab|Delilah|Ruth|Deborah|Joshua 2; 6|I lived in Jericho|My house was on the city wall|I hid two spies on the roof|I tied a red cord in the window|My family and I were saved
Naaman|Goliath|Cornelius|Saul|2 Kings 5|I commanded the army of Syria|I had leprosy|A young girl told me about a prophet|At first I got angry|I was healed after dipping seven times in the Jordan`,
// Esperto
`Ruth|Esther|Naomi|Rachel|Ruth 1–4|I was a foreigner in Israel|I became a widow|I left the land of Moab|I gleaned in a barley field|I married Boaz
Joseph|Benjamin|Daniel|Moses|Genesis 30:22-24; 37–50|My mother had been childless for a long time|I was falsely accused and put in prison|I had two sons: Manasseh and Ephraim|My father gave me a special robe|I governed Egypt during the famine
Esther|Vashti|Ruth|Abigail|Esther 2–8|My other name was Hadassah|I had lost both father and mother|A relative brought me up|I asked the people to fast for three days|I became queen in place of Vashti
Samuel|Eli|Nathan|David|1 Samuel 1–16|Every year my mother brought me a little robe|I heard my name called at night|I rebuked a king over the spoils of war|I served the Lord at Shiloh|I anointed Saul and David
David|Saul|Solomon|Jonathan|1 Samuel 16 – 2 Samuel 5|I was the youngest of eight brothers|I took bread and cheese to the battlefield|I spared a king in a cave|I played the lyre|I faced Goliath with a sling
Esau|Ishmael|Jacob|Laban|Genesis 25–33|I was also called Edom|I was a skilful hunter|I was very hairy|I embraced my brother after years of hatred|I sold my birthright for some stew`
],
// Luoghi e oggetti
[
// Semplice
`Noah's ark|Peter's boat|The ark of the covenant|Jonah's ship|Genesis 6–8|I am made of wood|I had three decks|I floated for many days|There were animals of every kind inside me|Noah built me
The star of the wise men|The sun|The pillar of fire|The moon|Matthew 2:1-10|I shone in the sky|Some wise men saw me in the east|I made them set out on a long journey|I stopped over the place where a child was|I guided the wise men to Jesus
The cross|The ark|The manger|The tower of Babel|Matthew 27:32-35|I was made of wood|I was very heavy|Simon of Cyrene carried me|I was raised up on Golgotha|Jesus died on me
David's sling|Goliath's sword|David's harp|Moses' staff|1 Samuel 17|I am small|A shepherd carried me with him|I throw stones|No one thought I could beat a giant|David used me against Goliath
The garden of Eden|Gethsemane|The desert|Mount Sinai|Genesis 2–3|I was full of trees|A river watered me|God used to walk in me|One day angels were set to guard my entrance|Adam and Eve lived here
The manger|Moses' basket|The cross|The well|Luke 2:7-16|I usually hold food for animals|I was in Bethlehem|One night I became a cradle|Some shepherds came to me|Mary laid Jesus in me`,
// Intermedio
`Jerusalem|Bethlehem|Nazareth|Rome|2 Samuel 5:6-9; 2 Chronicles 3:1; Matthew 21:10|David captured me|I had walls and many gates|Solomon built the temple here|Jesus came to me on a donkey|I am the goal of this game
Nazareth|Bethlehem|Jericho|Damascus|Luke 1:26; 4:16; John 1:46|I was a village in Galilee|Nathanael thought nothing good could come from me|Mary lived here|Joseph the carpenter worked here|Jesus grew up here
Moses' staff|Goliath's sword|David's sling|The king of Persia's sceptre|Exodus 4:2-4; 14:16; 17:5-6|I was a plain piece of wood|A shepherd held me in his hand|I turned into a snake|I struck a rock and water came out|I was raised over the Red Sea
Manna|The quails|Honey|The barley loaves|Exodus 16|I appeared in the morning|I was white|I had a sweet taste|I nearly always went bad the next day|I fed Israel in the desert for forty years
The Red Sea|The Jordan|The Dead Sea|The Sea of Galilee|Exodus 14|The people were frightened in front of me|A strong wind blew all night|I split into two walls of water|Israel went through on dry ground|I covered Pharaoh's chariots
The tower of Babel|The walls of Jericho|Solomon's temple|Noah's ark|Genesis 11:1-9|I was made of bricks|I was meant to reach the sky|The people building me wanted to become famous|I was never finished|God confused the languages here`,
// Esperto
`The Jordan|The Nile|The Euphrates|The Kishon|2 Kings 2; 5; 6; Joshua 3; Matthew 3|Elijah struck me with his cloak|An iron axe head floated on me|I stopped before the priests carrying the ark|Naaman dipped himself in me seven times|Jesus was baptised in my waters
Bethlehem|Nazareth|Hebron|Bethany|Genesis 35:19; Ruth 1; 1 Samuel 16; Matthew 2|I was also called Ephrath|Rachel was buried on the road to me|Naomi came back here from the land of Moab|Here Samuel anointed David|Here Jesus was born
Jericho|Ai|Hebron|Bethel|Deuteronomy 34:3; Joshua 2; 6; 2 Kings 2:18-22; Luke 19:1|I am called the city of palm trees|Elisha healed my waters|Zacchaeus lived here|Rahab hid two spies here|My walls fell at the sound of the trumpets
The Sea of Galilee|The Dead Sea|The Red Sea|The Jordan|Luke 5:1; John 6:1; 21:1-11; Matthew 4:18; 8:24-26; 14:25|I am also called the lake of Gennesaret|I also have the name Tiberias|Here Simon and Andrew cast their nets|A storm on me was calmed with a word|Jesus walked on me
Noah's ark|The ark of the covenant|The tabernacle|Moses' basket|Genesis 6–8|I was three hundred cubits long|I was coated with pitch|I had three decks|I came to rest on the mountains of Ararat|I gave shelter to animals of every kind
Sinai|Nebo|Carmel|Tabor|Exodus 19; 34; 1 Kings 19|No one was to touch me, on pain of death|I am also called Horeb|Elijah walked forty days to reach me|I was covered with smoke and trembled|On me God gave the law`
]
];

// METTI IN ORDINE. Una per riga: consegna|riferimento|primo|secondo|terzo|quarto
const ORDINE = [
// Le origini
[
// Semplice
`From the first event to the last|Genesis 1–7|God creates the world|Adam and Eve leave the garden|Noah builds the ark|The flood comes
The story of Noah, from beginning to end|Genesis 6–9|Noah builds the ark|The animals go in|It rains for forty days|The rainbow appears in the clouds
The story of Moses, from beginning to end|Exodus 2–14|Moses is in the basket|Moses sees the burning bush|The ten plagues come|The sea opens up
In the garden of Eden, from the first event to the last|Genesis 2–3|God forms Adam|God creates Eve|Adam and Eve eat the fruit|They have to leave the garden
The fall of Jericho, from beginning to end|Joshua 6|Israel marches round once a day for six days|On the seventh day it marches round seven times|The people give a loud shout|The walls fall down
The people, from the earliest to the latest|Genesis 2; 6; 12; Exodus 2|Adam|Noah|Abraham|Moses`,
// Intermedio
`From great-grandfather to great-grandson|Genesis 21:3; 25:26; 30:23-24|Abraham|Isaac|Jacob|Joseph
The kings, from the first to the last|1 Samuel 10; 2 Samuel 5; 1 Kings 1; 12|Saul|David|Solomon|Rehoboam
From the first event to the last|Exodus 12–20|The night of the Passover|The sea opens up|The manna comes|God gives the ten commandments
David and Goliath, from beginning to end|1 Samuel 17|David brings food to his brothers|He refuses Saul's armour|He chooses five stones|He strikes the giant
The life of Abraham, from the first event to the last|Genesis 12–22|He leaves his country|He counts the stars in the sky|Isaac is born|He goes up a mountain with Isaac
A wife for Isaac, from beginning to end|Genesis 24|The servant sets out with the camels|He prays near the well|Rebekah gives him a drink|Isaac marries Rebekah`,
// Esperto
`From the first event to the last|Genesis 6–12|The flood|The tower of Babel|The call of Abraham|Abraham's journey to Egypt
From the first event to the last|Exodus 3–20|The burning bush|The night of the Passover|The crossing of the sea|The ten commandments
From the first event to the last|Genesis 4–8|Cain kills Abel|Enoch is taken by God|Noah builds the ark|The dove returns with an olive leaf
From the first event to the last|Exodus 14–40|The crossing of the sea|The first manna|The golden calf|The tabernacle is completed
From the first event to the last|Exodus 1–14|Pharaoh oppresses Israel|Moses is saved from the water|Moses sees the burning bush|Israel crosses the sea
From the first event to the last|Joshua 2–6|Rahab hides the spies|Israel crosses the Jordan|Israel celebrates the Passover at Gilgal|The walls of Jericho fall`
],
// Sapienza e profeti
[
// Semplice
`The story of Jonah, from beginning to end|Jonah 1–3|He runs away on a ship|He is thrown into the sea|A fish swallows him|He preaches in Nineveh
Daniel and the lions, from beginning to end|Daniel 6|The king signs a ban|Daniel goes on praying|He is thrown to the lions|The king finds him alive
Three friends in the furnace, from beginning to end|Daniel 3|The king sets up a statue|The three do not bow down|They are thrown into the fire|They come out safe and sound
The story of Job, from beginning to end|Job 1–42|He is rich and happy|He loses everything|His friends arrive|God blesses him again
The books, in the order they appear in the Bible|Contents page of the Bible|Genesis|Psalms|Daniel|Matthew
Jonah and the plant, from beginning to end|Jonah 4:5-11|Jonah leaves the city|A plant gives him shade|A worm ruins the plant|God teaches him about mercy`,
// Intermedio
`The books, in the order they appear in the Bible|Contents page of the Bible|Proverbs|Isaiah|Daniel|Jonah
Daniel and the king's food, from beginning to end|Daniel 1|Daniel is taken to Babylon|He asks to eat vegetables|He has a ten-day test|He looks better than the other young men
Belshazzar's banquet, from beginning to end|Daniel 5|The king drinks from the temple cups|A hand writes on the wall|The wise men cannot read the writing|Daniel explains the message
Isaiah's vision, from beginning to end|Isaiah 6|He sees the Lord on the throne|A burning coal touches his lips|God asks whom to send|Isaiah offers to go
Nineveh repents, from beginning to end|Jonah 3|Jonah enters the city|He announces God's message|The people fast|God forgives the city
Jeremiah in the cistern, from beginning to end|Jeremiah 38:1-13|The leaders complain about Jeremiah|He is lowered into the mud|A man asks the king to help him|He is pulled up with ropes`,
// Esperto
`From the first event to the last|Jonah 1–4|Jonah is thrown into the sea|He prays from inside the fish|He preaches in Nineveh|He gets angry over the withered plant
From the first event to the last|Daniel 1–6|Daniel refuses the king's food|He interprets the dream of the statue|He reads the writing on the wall|He is thrown into the lions' den
The books, in the order they appear in the Bible|Contents page of the Bible|Job|Psalms|Proverbs|Ecclesiastes
The vision of the dry bones, from beginning to end|Ezekiel 37:7-10|The bones come together|They receive tendons and flesh|They are covered with skin|Breath enters them and they live
Jonah's flight, from beginning to end|Jonah 1|Jonah boards the ship|A storm breaks out|The sailors cast lots|Jonah is thrown into the sea
The trial of the furnace, from beginning to end|Daniel 3|The king sets up a golden statue|Three young men refuse to worship it|The three are thrown into the fire|The king sees four men in the furnace`
],
// Gesù
[
// Semplice
`The birth of Jesus, from beginning to end|Luke 1–2|The angel speaks to Mary|Mary and Joseph go to Bethlehem|Jesus is born|The shepherds arrive
The life of Jesus, from the first event to the last|Matthew 2–27|He is born in Bethlehem|He is baptised in the Jordan|He enters Jerusalem on a donkey|He dies on the cross
The last days of Jesus, from the first event to the last|Matthew 26–28|The last supper|The arrest|The cross|The resurrection
The lost sheep, from beginning to end|Luke 15:4-6|A sheep gets lost|The shepherd looks for it|He carries it home on his shoulders|He celebrates with his friends
The storm is calmed, from beginning to end|Mark 4:35-39|Jesus gets into the boat|A storm blows up|The disciples wake him|The sea grows calm
Loaves and fish, from beginning to end|John 6:5-13|A large crowd arrives|A boy has loaves and fish|Jesus gives thanks and shares them out|Twelve baskets are left over`,
// Intermedio
`The journey of the wise men, from beginning to end|Matthew 2:1-12|They see the star|They talk with Herod|They offer their gifts|They go home by another road
Lazarus, from beginning to end|John 11|Lazarus falls ill|Jesus arrives in Bethany|Jesus weeps|Lazarus comes out of the tomb
Peter on the night of the arrest, from beginning to end|Matthew 26:33-75|He promises not to abandon Jesus|He falls asleep in Gethsemane|He says he does not know Jesus|He hears the cock and weeps
Jesus walks on the water, from beginning to end|Matthew 14:22-31|The disciples leave in the boat|They see someone walking on the water|Peter gets out of the boat|Jesus catches him by the hand
The life of Jesus, from the first event to the last|Luke 2–4|He is born in Bethlehem|At twelve he stays in the temple|He is baptised|He is tempted in the desert
On the road to Emmaus, from beginning to end|Luke 24:13-35|Two disciples walk along sadly|Jesus joins them and they do not recognise him|Jesus breaks the bread|The two hurry back to Jerusalem`,
// Esperto
`From the first event to the last|Matthew 3–21|The baptism of Jesus|The temptation in the desert|The transfiguration|The entry into Jerusalem
The parable of the two sons, from beginning to end|Luke 15:11-32|The son asks for his share|He squanders his wealth|He feeds the pigs|The father runs to meet him
From the first event to the last|Matthew 2|The Magi worship the child|The family flees to Egypt|Herod dies|The family goes to live in Nazareth
The parable of the good Samaritan, from beginning to end|Luke 10:30-34|A man is attacked by robbers|A priest passes by|A Levite passes by|A Samaritan stops
The passion of Jesus, from the first event to the last|Matthew 26–27|Jesus is arrested|Jesus is taken to Pilate|Jesus is crucified|Jesus is laid in the tomb
The meeting with Zacchaeus, from beginning to end|Luke 19:1-10|Zacchaeus climbs a sycamore fig|Jesus looks up and calls him|Zacchaeus welcomes Jesus gladly|Zacchaeus promises to pay back`
],
// La chiesa
[
// Semplice
`From the first event to the last|Acts 1–9|Jesus goes up to heaven|The Holy Spirit comes down|Peter heals a lame man|Saul meets Jesus
Saul's life changes, from beginning to end|Acts 9:1-18|He travels towards Damascus|He sees a great light|He is blind for three days|Ananias prays for him
Paul and Silas in prison, from beginning to end|Acts 16:23-34|They are put in prison|They sing at night|An earthquake comes|The jailer believes
The Gospels, in the order they appear in the Bible|Contents page of the Bible|Matthew|Mark|Luke|John
The lame man is healed, from beginning to end|Acts 3:1-8|He asks for money|Peter says that he has no money|Peter takes him by the hand|The lame man walks and jumps
Paul on the way to Rome, from beginning to end|Acts 27–28|Paul boards a ship|The storm comes|The ship breaks up|Paul arrives in Rome`,
// Intermedio
`Peter and Cornelius, from beginning to end|Acts 10|An angel speaks to Cornelius|Peter sees a sheet full of animals|Peter enters Cornelius' house|The Holy Spirit comes down on everyone
Young Eutychus, from beginning to end|Acts 20:7-12|Paul talks until midnight|Eutychus falls asleep|He falls from the window|He comes back to life
Paul on Malta, from beginning to end|Acts 28:1-8|The islanders light a fire|A viper fastens on to Paul's hand|Paul shakes it into the fire|Paul heals Publius' father
The books, in the order they appear in the Bible|Contents page of the Bible|Mark|Acts|Galatians|James
The story of Tabitha, from beginning to end|Acts 9:36-41|Tabitha helps the poor|She falls ill and dies|Peter prays beside her|Tabitha opens her eyes
Pentecost, from beginning to end|Acts 2|A strong wind is heard|The disciples speak in other languages|Peter speaks to the crowd|About three thousand people believe`,
// Esperto
`From the first event to the last|Acts 1–9|The ascension|Pentecost|The death of Stephen|The conversion of Saul
Paul in Philippi, from the first event to the last|Acts 16:14-34|Lydia believes|A slave girl is freed from a spirit|Paul and Silas are in prison|The jailer believes
From the first event to the last|Acts 1–5|Matthias is chosen|The Holy Spirit comes|Peter heals a lame man|Ananias and Sapphira lie
The books, in the order they appear in the Bible|Contents page of the Bible|Acts|Romans|Hebrews|Revelation
Peter set free, from beginning to end|Acts 12:4-14|Peter is put in prison|An angel wakes him|The iron gate opens|Rhoda recognises his voice
Philip and the Ethiopian, from beginning to end|Acts 8:26-39|Philip goes to the road to Gaza|Philip hears Isaiah being read|Philip tells him about Jesus|The Ethiopian is baptised`
],
// I testimoni
[
// Semplice
`The life of David, from the first event to the last|1 Samuel 16 – 2 Samuel 5|He is a shepherd|He defeats Goliath|He runs away from Saul|He becomes king
The people, from the earliest to the latest|Genesis 6; 1 Samuel 16; Matthew 1; Acts 9|Noah|David|Jesus|Paul
Samuel at night, from beginning to end|1 Samuel 3:4-10|Samuel hears someone calling|He runs to Eli|Eli understands that it is God|Samuel answers God
Cain and Abel, from beginning to end|Genesis 4:1-8|Two brothers are born|They bring their offerings|Cain becomes jealous|Cain kills Abel
The life of Peter, from the first event to the last|Matthew 4; 14; 26; Acts 2|He leaves his nets|He walks on the water|He says he does not know Jesus|He speaks at Pentecost
The life of Moses, from the first event to the last|Exodus 2–20|He is put in a basket|He runs away from Egypt|He speaks to Pharaoh|He receives the ten commandments`,
// Intermedio
`The story of Joseph, from beginning to end|Genesis 37–42|He is given the special robe|He is sold by his brothers|He explains Pharaoh's dreams|He sees his brothers again
Naaman, from beginning to end|2 Kings 5:1-14|A young girl talks about the prophet|Elisha sends word that he should wash|Naaman gets angry|He dips seven times and is healed
Elijah on Mount Carmel, from beginning to end|1 Kings 18:21-38|Elijah challenges the prophets of Baal|The prophets of Baal shout in vain|Elijah has water poured on the altar|Fire comes down from heaven
The life of Jacob, from the first event to the last|Genesis 27–33|He takes Esau's blessing|He dreams of a ladder|He marries Rachel|He makes peace with Esau
The story of Saul, from the first event to the last|1 Samuel 9–18|He looks for his father's donkeys|He is anointed by Samuel|He is presented to the people as king|He becomes jealous of David
The story of Gideon, from beginning to end|Judges 6–7|An angel calls him|He asks for a sign with the fleece|He is left with three hundred men|He wins with trumpets and jars`,
// Esperto
`The life of David, from the first event to the last|1 Samuel 16 – 2 Samuel 5|He is anointed by Samuel|He faces Goliath|He becomes king in Hebron|He conquers Jerusalem
The life of Moses, from the first event to the last|Exodus 2–19|He is saved from the water|He flees to Midian|He confronts Pharaoh|He meets his father-in-law in the desert
The story of Esther, from beginning to end|Esther 2–7|Esther becomes queen|Haman obtains a decree against the Jews|Esther invites the king to a banquet|Haman is hanged on the gallows
The life of Samson, from the first event to the last|Judges 14–16|He kills a lion|He sets a riddle|He is betrayed by Delilah|He brings the house down on the Philistines
The story of Ruth, from beginning to end|Ruth 1–4|Ruth follows Naomi|Ruth gleans in the fields|Ruth goes to Boaz' threshing floor|Obed is born
Samuel's childhood, from beginning to end|1 Samuel 1–3|Hannah prays at Shiloh|Samuel is born|Samuel is entrusted to Eli|God calls Samuel at night`
],
// Luoghi e oggetti
[
// Semplice
`What God made, from the first day to the sixth|Genesis 1|Light|Sea and land|Fish and birds|Man and woman
From the smallest number to the largest|Genesis 25:24; Exodus 34:28; Matthew 10:2; Genesis 7:12|Isaac's twin sons|The commandments|The apostles|The days of rain in the flood
From the smallest number to the largest|Matthew 2:11; Exodus 20:9-10; Genesis 35:22|The wise men's gifts|The Gospels|The days of the week|Jacob's sons
From the smallest animal to the largest|Proverbs 6:6; Genesis 8:8; Numbers 22:28; Jonah 2|The ant in Proverbs|Noah's dove|Balaam's donkey|Jonah's big fish
The first books of the Bible, in order|Contents page of the Bible|Genesis|Exodus|Leviticus|Numbers
The wedding at Cana, from beginning to end|John 2:1-10|The wine runs out|The servants fill the jars|The water turns into wine|The master of the banquet tastes it`,
// Intermedio
`From the smallest number to the largest|1 Samuel 17:40; Luke 17:12; 15:4; Judges 7:7|The stones David chose|The lepers healed together|The shepherd's sheep|Gideon's men
The books, in the order they appear in the Bible|Contents page of the Bible|Joshua|Ruth|Esther|Psalms
Israel's journey, from the first stop to the last|Exodus 12–19; Joshua 3|Egypt|The Red Sea|Mount Sinai|The river Jordan
The places in the life of Jesus, from first to last|Matthew 2; 21|Bethlehem|Egypt|Nazareth|Jerusalem
The golden calf, from beginning to end|Exodus 24–34|Moses goes up the mountain|The people make a golden calf|Moses smashes the tablets|God writes new tablets
From the earliest to the latest|Genesis 6; 11; 1 Kings 6; Luke 2|Noah's ark|The tower of Babel|Solomon's temple|Jesus' manger`,
// Esperto
`The days of creation, in order|Genesis 1|Light|Dry land and plants|Sun, moon and stars|Fish and birds
From the smallest number to the largest|Exodus 7–12; Luke 6:13|The Gospels|The plagues of Egypt|The apostles|The books of the New Testament
From the smallest number to the largest|Matthew 12:40; Revelation 1:11; Genesis 49:28|Jonah's days in the fish|The books of Moses|The churches of Revelation|The tribes of Israel
The plagues of Egypt, from first to last|Exodus 7–12|Water turned to blood|The gnats|The locusts|The death of the firstborn
From the smallest number to the largest|Exodus 34:28-29; Genesis 49:28; 7:12|The tablets of the law|The commandments|The tribes of Israel|The days of rain in the flood
From the smallest number to the largest|John 6:9-13; 2:6; Matthew 15:37|The boy's barley loaves|The water jars at Cana|The baskets left after the four thousand|The baskets left after the five thousand`
]
];

// TROVA L'INTRUSO. Una per riga: intruso|altro|altro|altro|riferimento|perché
const INTRUSO = [
// Le origini
[
// Semplice
`Peter|Adam|Eve|Abel|Matthew 4:18; Genesis 2–4|Peter lived in the time of Jesus; the others lived at the beginning of the world.
The tower of Babel|The sun|The sea|The animals|Genesis 1; 11:4|People built the tower; God created all the rest.
Goliath|Moses|Aaron|Joshua|1 Samuel 17:4; Exodus 4:14; Joshua 1:1-2|Goliath was an enemy of Israel; the others led God's people.
Noah|Saul|David|Solomon|Genesis 6:9; 1 Samuel 10:24; 2 Samuel 5:3; 1 Kings 1:39|The others were kings of Israel; Noah was not.
Mark|Genesis|Exodus|Numbers|Mark 1:1|Mark is a Gospel in the New Testament; the other books are in the Old.
The sword|The wood|The rain|The dove|Genesis 6:14; 7:12; 8:8|The others are part of the story of Noah.`,
// Intermedio
`The earthquake|The frogs|The hail|The locusts|Exodus 8–10|The others are plagues of Egypt.
David|Abraham|Isaac|Jacob|1 Samuel 16:13; Genesis 21:3; 25:26|The others are father, son and grandson; David lived a long time later.
Delilah|Sarah|Rebekah|Rachel|Judges 16:4; Genesis 17:15; 24:67; 29:28|The others are the wives of Abraham, Isaac and Jacob; Delilah deceived Samson.
Elijah|Gideon|Samson|Deborah|1 Kings 17:1; Judges 4:4; 6:12; 16:31|The others were judges of Israel; Elijah was a prophet.
Travelling far|Honouring your parents|Not stealing|Not murdering|Exodus 20:12-15|The others are among the ten commandments.
Ishmael|Joseph|Benjamin|Judah|Genesis 16:15; 35:23-24|The others are sons of Jacob; Ishmael was a son of Abraham.`,
// Esperto
`Nehemiah|Saul|Hezekiah|Josiah|Nehemiah 1–2|The others were kings; Nehemiah was a cupbearer and then governor.
Seth|Shem|Ham|Japheth|Genesis 5:3; 5:32|The others are sons of Noah; Seth was a son of Adam.
Joshua|Genesis|Leviticus|Numbers|Joshua 1:1|The others are among the five books of Moses; Joshua comes straight after.
Jezebel|Sarah|Rebekah|Rachel|1 Kings 16:31; Genesis 17:15; 24:67; 29:28|The others were wives of the patriarchs; Jezebel was King Ahab's wife.
Esau|Reuben|Judah|Levi|Genesis 25:25; 35:23|The others were sons of Jacob; Esau was his brother.
David|Gideon|Samson|Deborah|Judges 4:4; 8:28; 16:31; 2 Samuel 5:3|The others were judges of Israel; David was king.`
],
// Sapienza e profeti
[
// Semplice
`Pharaoh|Daniel|The lions|King Darius|Exodus 5:1; Daniel 6|The others are part of the story of the lions' den.
The camel|The ship|The big fish|The storm|Jonah 1–2|The others are part of the story of Jonah.
Noah|Jonah|Isaiah|Daniel|Genesis 6:9; Isaiah 1:1; Daniel 1:6; Jonah 1:1|The others give their name to a book of the Bible; Noah does not.
Matthew|Psalms|Proverbs|Isaiah|Matthew 1:1|Matthew is in the New Testament; the other books are in the Old.
Goliath|Shadrach|Meshach|Abednego|1 Samuel 17:4; Daniel 3:23|The others were thrown into the furnace for their faith.
The wolf|The shepherd|The green fields|The quiet waters|Isaiah 11:6; Psalm 23:1-2|The others are in Psalm 23; the wolf is not.`,
// Intermedio
`Peter|Isaiah|Jeremiah|Ezekiel|Matthew 10:2; Isaiah 1:1; Jeremiah 1:1; Ezekiel 1:3|The others were prophets of the Old Testament; Peter was an apostle.
Jericho|Nineveh|Tarshish|Joppa|Joshua 6:1; Jonah 1:2-3|The other places are in the story of Jonah.
Ruth|Jonah|Amos|Hosea|Ruth 1:1; Jonah 1:1; Amos 1:1; Hosea 1:1|The others are books of prophets; Ruth tells the story of a family.
The sling|The banquet|The hand|The wall|1 Samuel 17:40; Daniel 5:1-5|The others are part of the story of Belshazzar.
Moses|Job|Eliphaz|Bildad|Exodus 3:1; Job 2:11|The others are in the story of Job: Eliphaz and Bildad were his friends.
Laziness|Wisdom|Justice|Humility|Proverbs 6:9-11; 11:2; 16:16; 21:3|Proverbs praises the others and warns us against laziness.`,
// Esperto
`Mordecai|Shadrach|Meshach|Abednego|Daniel 3; Esther 2:7|The others were thrown into the furnace; Mordecai was Esther's relative.
Elijah|Amos|Joel|Nahum|1 Kings 17|The others give their name to a book of the Bible; Elijah does not.
Jonah|Isaiah|Jeremiah|Ezekiel|Jonah 1:1|The others are major prophets; Jonah is one of the twelve minor prophets.
Acts|Psalms|Proverbs|Ecclesiastes|Acts 1:1|The others are poetry books of the Old Testament; Acts tells of the church.
Proverbs|Hosea|Joel|Amos|Proverbs 1:1; Hosea 1:1; Joel 1:1; Amos 1:1|The others are prophetic books; Proverbs is a book of wisdom.
Daniel|Shadrach|Meshach|Abednego|Daniel 3:20; 6:16|The others were thrown into the furnace; Daniel into the lions' den.`
],
// Gesù
[
// Semplice
`Goliath|Peter|John|James|1 Samuel 17:4; Matthew 10:2|The others are apostles of Jesus; Goliath was a giant.
Moses|Mary|Joseph|The shepherds|Exodus 2:10; Luke 2:16|The others were in Bethlehem when Jesus was born.
A palace|A manger|A star|The angels|Luke 2:7-13; Matthew 2:9|The others are part of the birth of Jesus, who was not born in a palace.
Opening up the sea|Calming the storm|Giving sight|Multiplying the loaves|Exodus 14:21; Mark 4:39; 6:41; 10:52|The others are miracles of Jesus; the sea opened up in the time of Moses.
Babel|Bethlehem|Nazareth|Jerusalem|Genesis 11:9; Matthew 2:1, 23; 21:10|The others are places in the life of Jesus.
A crown of gold|A cross|Nails|A crown of thorns|John 19:2, 17; 20:25|The others are part of the death of Jesus: the soldiers gave him thorns, not gold.`,
// Intermedio
`Zacchaeus|Martha|Mary|Lazarus|Luke 19:1-2; John 11:1|The others were brother and sisters and lived in Bethany; Zacchaeus lived in Jericho.
Goliath the giant|The sower|The good Samaritan|The lost son|1 Samuel 17:4; Matthew 13:3; Luke 10:33; 15:24|The others are characters in Jesus' parables.
The mighty warrior|The bread of life|The good shepherd|The light of the world|John 6:35; 8:12; 10:11|Jesus used the other names to speak of himself.
Daniel|Andrew|Thomas|Matthew|Daniel 1:6; Matthew 10:2-3|The others were apostles; Daniel lived long before Jesus.
Barnabas|Pilate|Caiaphas|Barabbas|Acts 4:36; Matthew 26:57; 27:2, 16|The others appear in the trial of Jesus.
Taking revenge|Forgiving|Praying|Loving enemies|Matthew 5:38-44; 6:9-14|Jesus taught the other things and told us not to take revenge.`,
// Esperto
`Nicodemus|Andrew|Philip|Bartholomew|Matthew 10:2-4|The others were among the twelve apostles; Nicodemus was not.
Nard|Gold|Frankincense|Myrrh|Matthew 2:11; Mark 14:3|The others are the gifts of the Magi; Jesus was anointed with nard at Bethany.
Stephen|Peter|James|John|Matthew 17:1; Acts 6:5|The others went up the mountain of the transfiguration with Jesus.
The manna|The water turned into wine|The multiplied loaves|The great catch of fish|Exodus 16:31; John 2:9; 6:11; Luke 5:6|The others are miracles of Jesus; the manna was given in Moses' time.
Barabbas|Andrew|Philip|Thomas|Matthew 10:2-3; 27:16|The others were apostles.
A sword|A coin|A sheep|A son|Luke 15:4-24|The others are lost and found in the parables of Luke 15.`
],
// La chiesa
[
// Semplice
`Noah|Paul|Silas|Barnabas|Genesis 6:9; Acts 13:2; 15:40|The others travelled to talk about Jesus.
A giant|A storm|A ship|An island|1 Samuel 17:4; Acts 27:18-41; 28:1|The others are part of Paul's shipwreck.
Anger|Love|Joy|Peace|Galatians 5:20-22|The others are fruit of the Spirit.
Genesis|Acts|Romans|Revelation|Genesis 1:1; Acts 1:1; Romans 1:1; Revelation 1:1|Genesis is in the Old Testament; the other books are in the New.
Quarrelling|Praying|Being together|Sharing|Acts 2:42-46|The first Christians gladly did the other things.
Pharaoh|Paul|Peter|Stephen|Exodus 5:1; Acts 2:14; 6:8-10; 13:9|The others told many people about Jesus.`,
// Intermedio
`The bow|The shield|The helmet|The sword|Ephesians 6:16-17|The others are part of the armour of God.
Jericho|Ephesus|Corinth|Philippi|Joshua 6:1; Acts 16:12; 18:1; 19:1|In the other cities Paul preached the gospel, according to Acts.
Zacchaeus|Cornelius|Lydia|Tabitha|Luke 19:2; Acts 9:36; 10:1; 16:14|The others appear in Acts; Zacchaeus is in the Gospel of Luke.
Ruth|Corinthians|Galatians|Ephesians|Ruth 1:4; 1 Corinthians 1:2; Galatians 1:2; Ephesians 1:1|The others are letters of Paul.
Envy|Faith|Hope|Love|1 Corinthians 13:4, 13|Paul says that the other three last.
Judas Iscariot|Luke|Timothy|Silas|Matthew 26:14; Acts 15:40; 16:1-3; 2 Timothy 4:11|The others travelled with Paul.`,
// Esperto
`1 Peter|Galatians|Philippians|Colossians|1 Peter 1:1|The other letters are by Paul.
Wisdom|Joy|Peace|Gentleness|Galatians 5:22-23|The others are part of the fruit of the Spirit in Galatians 5.
Barabbas|Barnabas|Silas|Timothy|Matthew 27:16; Acts 13:2; 15:40; 16:3|The others travelled with Paul; Barabbas was released instead of Jesus.
Philippi|Cyprus|Malta|Patmos|Acts 13:4; 16:12; 28:1; Revelation 1:9|The others are islands; Philippi was a city in Macedonia.
Mark|Romans|Ephesians|Colossians|Mark 1:1; Romans 1:1; Ephesians 1:1; Colossians 1:1|The others are letters of Paul; Mark is a Gospel.
Herod|Peter|John|Paul|Acts 4:3; 12:4; 16:23|The others were put in prison for the gospel; Herod had Peter locked up.`
],
// I testimoni
[
// Semplice
`Herod|Saul|David|Solomon|Matthew 2:1; 1 Samuel 10:24; 2 Samuel 5:3; 1 Kings 1:39|Herod was king when Jesus was born; the others were kings long before, one after another.
Samson|Eve|Sarah|Ruth|Judges 13:24; Genesis 3:20; 17:15; Ruth 1:4|Samson is a man; the other names are women's names.
A boat|A sling|Five stones|A giant|Matthew 4:21; 1 Samuel 17:4, 40|The others are part of the story of David and Goliath.
Jonah|Joseph|Benjamin|Reuben|Jonah 1:1; Genesis 35:23-24|The others were brothers, sons of Jacob.
Paul|Adam|Noah|Abraham|Acts 13:9; Genesis 2:20; 6:9; 12:1|Paul is in the New Testament; the stories of the others are in Genesis.
Pharaoh|Peter|Andrew|John|Exodus 5:1; Matthew 4:18-21|The others were fishermen and followed Jesus.`,
// Intermedio
`Jezebel|Esther|Ruth|Deborah|1 Kings 18:4; Esther 4:16; Ruth 1:16; Judges 4:4|Jezebel had God's prophets killed; the others are examples of courage and faith.
David and Goliath|Peter and Andrew|Moses and Aaron|Cain and Abel|1 Samuel 17:4; Matthew 4:18; Exodus 4:14; Genesis 4:2|The others were brothers.
Lot|Elijah|Elisha|Nathan|Genesis 11:27; 1 Kings 18:22; 19:16; 2 Samuel 12:1|The others were prophets; Lot was Abraham's nephew.
Abraham|Mordecai|Haman|Esther|Genesis 12:1; Esther 2:7; 3:1|The others are part of the story of Queen Esther.
Jonathan|Boaz|Naomi|Ruth|1 Samuel 18:1; Ruth 1–2|The others are part of the story of Ruth.
Saul|Isaac|Esau|Jacob|1 Samuel 9:2; Genesis 25:21-26|The others are a father and his twin sons.`,
// Esperto
`Hagar|Leah|Rachel|Bilhah|Genesis 16; 29–30|The others bore children to Jacob; Hagar was the mother of Ishmael.
Jonathan|Eliab|Abinadab|Shammah|1 Samuel 14:1; 16:6-9|The others are David's brothers; Jonathan was his friend, a son of Saul.
Benjamin|Cain|Abel|Seth|Genesis 4:1-2, 25; 35:18|The others were sons of Adam; Benjamin was a son of Jacob.
Martha|Hannah|Sarah|Elizabeth|Luke 1:57; 10:38; 1 Samuel 1:20; Genesis 21:2|The others had a son after a long wait.
Lot|Shem|Ham|Japheth|Genesis 6:10; 11:27|The others were sons of Noah; Lot was Abraham's nephew.
Herodias|Mary|Elizabeth|Anna|Luke 1:41-46; 2:36-38; Mark 6:17|The others praised God for the coming of Jesus; Herodias hated John the Baptist.`
],
// Luoghi e oggetti
[
// Semplice
`The fish|The olive|The fig|The palm|Jonah 2; Genesis 8:11; 3:7; John 12:13|The others are trees.
The tower of Babel|Sinai|Carmel|Nebo|Genesis 11:9; Exodus 19:20; 1 Kings 18:20; Deuteronomy 34:1|The others are mountains.
The stone|Bread|Fish|Manna|1 Samuel 17:49; John 6:9; Exodus 16:15|The others can be eaten.
Egypt|Bethlehem|Jericho|Jerusalem|Exodus 1:8; Matthew 2:1; 21:10; Joshua 6:1|Egypt is a country; the others are names of towns and cities.
Sand|Gold|Frankincense|Myrrh|Matthew 2:11; 7:26|The others are the gifts of the wise men.
The train|The boat|The chariot|The camel|Genesis 24:10; Mark 4:36; Acts 8:28|There were no trains in Bible times!`,
// Intermedio
`The Jordan|Bethlehem|Cana|Nazareth|Matthew 2:1, 23; 3:13; John 2:1|The Jordan is a river; the others are places where people live.
The net|The sling|The sword|The spear|Matthew 4:20; 1 Samuel 17:40, 45|The others are weapons.
Bread|Wine|Water|Milk|John 2:9; 4:7; 6:35; Exodus 3:8|The others can be drunk.
The lamp|The harp|The trumpet|The tambourine|Matthew 5:15; 1 Samuel 16:23; Joshua 6:4; Exodus 15:20|The others are musical instruments.
Pharaoh's palace|The tabernacle|The temple|The synagogue|Exodus 7:23; 40:34; 1 Kings 8:29; Luke 4:16|The others are places where people prayed to God.
The lion|The sheep|The camel|The goat|Daniel 6:16; Luke 15:4; Genesis 24:10; 30:32|The lion is a wild animal; people kept the others.`,
// Esperto
`Kidron|Carmel|Nebo|Tabor|John 18:1|The others are mountains; the Kidron is a brook.
The ivory throne|The lampstand|The table of the bread|The altar of incense|Exodus 25; 30; 1 Kings 10:18|The others were in the tabernacle; the throne was made by Solomon.
Sinai|The Nile|The Jordan|The Euphrates|Exodus 19:20|The others are rivers; Sinai is a mountain.
The sling|The lyre|The trumpet|The cymbals|1 Samuel 17:50; Psalm 150:3-5|The others are musical instruments; David struck Goliath with the sling.
Rome|Bethlehem|Nazareth|Capernaum|Matthew 2:1, 23; 4:13; Acts 28:16|Jesus lived in the others; Paul was taken to Rome.
The golden calf|The ark|The lampstand|The table of the bread|Exodus 25:10, 23, 31; 32:4|The others were made at God's command; the calf was an idol.`
]
];

// INDOVINA IL VERSO. Una per riga: racconto|riferimento giusto|sbagliato|sbagliato|sbagliato|dove cercare. I riferimenti sbagliati devono stare ad almeno due versetti di distanza da quello giusto
const VERSO = [
// Le origini
[
// Semplice
`God speaks and light appears|Genesis 1:3|Genesis 1:9|Genesis 1:20|Genesis 1:26|Genesis, chapter 1
God creates man and woman in his own image|Genesis 1:27|Genesis 1:6|Genesis 1:11|Genesis 1:20|Genesis, chapter 1
On the seventh day God rests|Genesis 2:2|Genesis 2:7|Genesis 2:10|Genesis 2:19|Genesis, chapter 2
The rain falls for forty days and forty nights|Genesis 7:12|Genesis 7:2|Genesis 7:9|Genesis 7:24|Genesis, chapter 7
People want to build a tower that reaches the sky|Genesis 11:4|Genesis 11:1|Genesis 11:9|Genesis 11:27|Genesis, chapter 11
God asks us not to steal|Exodus 20:15|Exodus 20:3|Exodus 20:8|Exodus 20:12|Exodus, chapter 20`,
// Intermedio
`God has Abraham look up at the sky and tells him to count the stars|Genesis 15:5|Genesis 15:1|Genesis 15:9|Genesis 15:17|Genesis, chapter 15
Jacob dreams of a ladder with angels going up and down|Genesis 28:12|Genesis 28:5|Genesis 28:16|Genesis 28:20|Genesis, chapter 28
The man gives a name to all the animals|Genesis 2:20|Genesis 2:4|Genesis 2:9|Genesis 2:16|Genesis, chapter 2
God asks us to remember the day of rest|Exodus 20:8|Exodus 20:3|Exodus 20:13|Exodus 20:16|Exodus, chapter 20
Moses stretches out his hand and the sea divides|Exodus 14:21|Exodus 14:5|Exodus 14:13|Exodus 14:31|Exodus, chapter 14
God tells Joshua to be brave, because he will be with him wherever he goes|Joshua 1:9|Joshua 1:2|Joshua 1:4|Joshua 1:12|Joshua, chapter 1`,
// Esperto
`God says it is no good for the man to be without company, and promises a helper suited to him|Genesis 2:18|Genesis 2:7|Genesis 2:15|Genesis 2:24|The book of Genesis
The craftiest animal speaks up and casts doubt on what God has said|Genesis 3:1|Genesis 3:6|Genesis 3:13|Genesis 3:19|The book of Genesis
God promises a man that, thanks to him, blessing will reach every family in the world|Genesis 12:3|Genesis 12:1|Genesis 12:7|Genesis 12:10|The book of Genesis
Moses assures the frightened people that the Lord himself will do the fighting|Exodus 14:14|Exodus 14:10|Exodus 14:21|Exodus 14:27|The book of Exodus
The commandment that comes with the promise of a long life|Exodus 20:12|Exodus 20:3|Exodus 20:8|Exodus 20:15|The book of Exodus
A leader of Israel declares that he and his family have decided whom to serve|Joshua 24:15|Joshua 24:2|Joshua 24:19|Joshua 24:27|The book of Joshua`
],
// Sapienza e profeti
[
// Semplice
`The Lord is like a shepherd: with him nothing is missing|Psalm 23:1|Psalm 23:3|Psalm 23:5|Psalm 23:6|Psalm 23
The skies tell how great God is|Psalm 19:1|Psalm 19:4|Psalm 19:7|Psalm 19:12|Psalm 19
Everything that breathes is invited to praise the Lord|Psalm 150:6|Psalm 150:1|Psalm 150:3|Psalm 150:4|Psalm 150
Help comes from the Lord, who made heaven and earth|Psalm 121:2|Psalm 121:4|Psalm 121:6|Psalm 121:8|Psalm 121
A prophet runs away and finds a ship going far away|Jonah 1:3|Jonah 1:1|Jonah 1:7|Jonah 1:12|Jonah, chapter 1
Daniel is thrown into the lions' den|Daniel 6:16|Daniel 6:1|Daniel 6:10|Daniel 6:26|Daniel, chapter 6`,
// Intermedio
`A kind reply makes anger go away|Proverbs 15:1|Proverbs 15:8|Proverbs 15:16|Proverbs 15:22|Proverbs, chapter 15
Those who hope in the Lord fly like eagles and run without getting tired|Isaiah 40:31|Isaiah 40:3|Isaiah 40:11|Isaiah 40:26|Isaiah, chapter 40
God asks whom to send and the prophet offers to go|Isaiah 6:8|Isaiah 6:1|Isaiah 6:4|Isaiah 6:11|Isaiah, chapter 6
A mysterious hand writes on the palace wall|Daniel 5:5|Daniel 5:1|Daniel 5:17|Daniel 5:30|Daniel, chapter 5
God formed us while we were still in our mother's womb|Psalm 139:13|Psalm 139:1|Psalm 139:7|Psalm 139:23|Psalm 139
The sailors throw the prophet into the sea and the storm dies down|Jonah 1:15|Jonah 1:2|Jonah 1:5|Jonah 1:9|Jonah, chapter 1`,
// Esperto
`Even when crossing a dark valley, the poet is not afraid|Psalm 23:4|Psalm 23:1|Psalm 23:2|Psalm 23:6|The book of Psalms
Relying wholeheartedly on the Lord instead of counting on your own intelligence|Proverbs 3:5|Proverbs 3:1|Proverbs 3:9|Proverbs 3:27|The book of Proverbs
Everything that happens under heaven has its right moment|Ecclesiastes 3:1|Ecclesiastes 3:12|Ecclesiastes 3:14|Ecclesiastes 3:20|The book of Ecclesiastes
We have all got lost like a flock, and everyone's guilt has fallen on one alone|Isaiah 53:6|Isaiah 53:3|Isaiah 53:9|Isaiah 53:12|The book of Isaiah
Even if God did not save them, three men would not bow to the statue|Daniel 3:18|Daniel 3:6|Daniel 3:14|Daniel 3:25|The book of Daniel
God asks whether it is not right to have pity on a city full of people and animals|Jonah 4:11|Jonah 4:2|Jonah 4:5|Jonah 4:8|The book of Jonah`
],
// Gesù
[
// Semplice
`A star stops over the place where the child is|Matthew 2:9|Matthew 2:1|Matthew 2:4|Matthew 2:16|Matthew, chapter 2
An angel tells the shepherds not to be afraid|Luke 2:10|Luke 2:1|Luke 2:7|Luke 2:21|Luke, chapter 2
The prayer that Jesus teaches his disciples begins|Matthew 6:9|Matthew 6:1|Matthew 6:19|Matthew 6:25|Matthew, chapter 6
Jesus wants the children to come to him|Mark 10:14|Mark 10:2|Mark 10:21|Mark 10:46|Mark, chapter 10
Jesus orders the wind and the sea to calm down|Mark 4:39|Mark 4:3|Mark 4:21|Mark 4:35|Mark, chapter 4
An angel tells the women that Jesus is no longer there, because he has risen|Matthew 28:6|Matthew 28:1|Matthew 28:11|Matthew 28:19|Matthew, chapter 28`,
// Intermedio
`Jesus tells his disciples that they are the light of the world|Matthew 5:14|Matthew 5:3|Matthew 5:9|Matthew 5:44|Matthew, chapter 5
God loves the world so much that he gives his only Son|John 3:16|John 3:3|John 3:8|John 3:30|John, chapter 3
We should treat others as we would like them to treat us|Matthew 7:12|Matthew 7:1|Matthew 7:7|Matthew 7:24|Matthew, chapter 7
A short man runs ahead and climbs a tree|Luke 19:4|Luke 19:8|Luke 19:10|Luke 19:41|Luke, chapter 19
Jesus says that he is the good shepherd who gives his life for the sheep|John 10:11|John 10:1|John 10:7|John 10:27|John, chapter 10
A poor widow gives two small coins|Mark 12:42|Mark 12:17|Mark 12:30|Mark 12:38|Mark, chapter 12`,
// Esperto
`Those who work for peace will be called God's children|Matthew 5:9|Matthew 5:5|Matthew 5:13|Matthew 5:37|The Gospel of Matthew
A newborn is wrapped up and laid where animals eat, because there is no space elsewhere|Luke 2:7|Luke 2:4|Luke 2:14|Luke 2:19|The Gospel of Luke
Jesus bursts into tears|John 11:35|John 11:5|John 11:25|John 11:43|The Gospel of John
Jesus explains to Thomas which is the only way to reach the Father|John 14:6|John 14:2|John 14:15|John 14:27|The Gospel of John
A person's heart is found wherever they keep what they treasure|Matthew 6:21|Matthew 6:9|Matthew 6:24|Matthew 6:33|The Gospel of Matthew
A shepherd leaves ninety-nine sheep to look for the lost one|Luke 15:4|Luke 15:1|Luke 15:20|Luke 15:31|The Gospel of Luke`
],
// La chiesa
[
// Semplice
`Jesus goes up towards heaven and a cloud hides him|Acts 1:9|Acts 1:4|Acts 1:14|Acts 1:26|Acts, chapter 1
A light from heaven shines around Saul on the road|Acts 9:3|Acts 9:10|Acts 9:18|Acts 9:25|Acts, chapter 9
At night, in prison, two men pray and sing|Acts 16:25|Acts 16:1|Acts 16:14|Acts 16:33|Acts, chapter 16
The lame man, now healed, walks, jumps and praises God|Acts 3:8|Acts 3:1|Acts 3:12|Acts 3:19|Acts, chapter 3
Children should obey their parents|Ephesians 6:1|Ephesians 6:4|Ephesians 6:10|Ephesians 6:17|Ephesians, chapter 6
Anyone who does not love does not know God, because God is love|1 John 4:8|1 John 4:1|1 John 4:12|1 John 4:19|1 John, chapter 4`,
// Intermedio
`Jesus stands at the door and knocks|Revelation 3:20|Revelation 3:1|Revelation 3:8|Revelation 3:14|Revelation, chapter 3
God will wipe away every tear and there will be no more death|Revelation 21:4|Revelation 21:1|Revelation 21:9|Revelation 21:22|Revelation, chapter 21
We can face anything thanks to the one who gives us strength|Philippians 4:13|Philippians 4:4|Philippians 4:8|Philippians 4:19|Philippians, chapter 4
God loves people who give with joy|2 Corinthians 9:7|2 Corinthians 9:1|2 Corinthians 9:10|2 Corinthians 9:15|2 Corinthians, chapter 9
We should be kind and forgive one another, as God has forgiven us|Ephesians 4:32|Ephesians 4:3|Ephesians 4:15|Ephesians 4:26|Ephesians, chapter 4
Anyone who lacks wisdom can ask God, who gives generously|James 1:5|James 1:2|James 1:12|James 1:19|James, chapter 1`,
// Esperto
`Love knows how to wait, does good, is not jealous and does not show off|1 Corinthians 13:4|1 Corinthians 13:1|1 Corinthians 13:8|1 Corinthians 13:12|The first letter to the Corinthians
For those who love God, everything contributes to what is good|Romans 8:28|Romans 8:1|Romans 8:18|Romans 8:38|The letter to the Romans
Salvation comes by grace, by means of faith: it is a present from God|Ephesians 2:8|Ephesians 2:1|Ephesians 2:14|Ephesians 2:19|The letter to the Ephesians
The four habits of the first believers: teaching, fellowship, broken bread and prayers|Acts 2:42|Acts 2:4|Acts 2:17|Acts 2:38|The book of Acts
Instead of worrying, bring every request to God, with thanks|Philippians 4:6|Philippians 4:3|Philippians 4:13|Philippians 4:19|The letter to the Philippians
The definition of faith: being sure of what is hoped for and not yet seen|Hebrews 11:1|Hebrews 11:6|Hebrews 11:8|Hebrews 11:31|The letter to the Hebrews`
],
// I testimoni
[
// Semplice
`A father loves one son more than the others and has a special robe made for him|Genesis 37:3|Genesis 37:7|Genesis 37:18|Genesis 37:28|Genesis, chapter 37
A stone hits the giant on the forehead|1 Samuel 17:49|1 Samuel 17:4|1 Samuel 17:17|1 Samuel 17:32|1 Samuel, chapter 17
A seventy-five-year-old man sets out as God has told him to|Genesis 12:4|Genesis 12:8|Genesis 12:10|Genesis 12:16|Genesis, chapter 12
Peter and Andrew leave their nets at once and follow Jesus|Matthew 4:20|Matthew 4:1|Matthew 4:11|Matthew 4:24|Matthew, chapter 4
A jealous brother kills his brother in the fields|Genesis 4:8|Genesis 4:1|Genesis 4:15|Genesis 4:20|Genesis, chapter 4
Young Samuel runs to the priest Eli, thinking that he has been called|1 Samuel 3:5|1 Samuel 3:1|1 Samuel 3:11|1 Samuel 3:20|1 Samuel, chapter 3`,
// Intermedio
`Peter remembers Jesus' words about the cock and weeps|Matthew 26:75|Matthew 26:26|Matthew 26:36|Matthew 26:49|Matthew, chapter 26
A powerful man tells his brothers who he really is: Joseph!|Genesis 45:3|Genesis 45:9|Genesis 45:16|Genesis 45:24|Genesis, chapter 45
A queen asks the king to save her and her people|Esther 7:3|Esther 7:1|Esther 7:7|Esther 7:10|Esther, chapter 7
Solomon asks God for a heart that can judge well|1 Kings 3:9|1 Kings 3:3|1 Kings 3:16|1 Kings 3:25|1 Kings, chapter 3
A prince gives David his robe and his weapons|1 Samuel 18:4|1 Samuel 18:7|1 Samuel 18:11|1 Samuel 18:20|1 Samuel, chapter 18
A sister sits at Jesus' feet to listen to him|Luke 10:39|Luke 10:2|Luke 10:25|Luke 10:33|Luke, chapter 10`,
// Esperto
`A daughter-in-law promises her mother-in-law to follow her everywhere and to share her God|Ruth 1:16|Ruth 1:4|Ruth 1:12|Ruth 1:20|The book of Ruth
At night a boy hears his name called and answers that he is ready to listen|1 Samuel 3:10|1 Samuel 3:1|1 Samuel 3:13|1 Samuel 3:18|The first book of Samuel
A young man tells the giant that he comes in the Lord's name, not relying on sword and spear|1 Samuel 17:45|1 Samuel 17:4|1 Samuel 17:28|1 Samuel 17:50|The first book of Samuel
A relative points out to the queen that perhaps she came to the throne for this very moment|Esther 4:14|Esther 4:1|Esther 4:8|Esther 4:16|The book of Esther
A young woman accepts what the angel has announced and calls herself the Lord's servant|Luke 1:38|Luke 1:13|Luke 1:28|Luke 1:63|The Gospel of Luke
In spite of the ban, a man goes on praying three times a day|Daniel 6:10|Daniel 6:3|Daniel 6:16|Daniel 6:22|The book of Daniel`
],
// Luoghi e oggetti
[
// Semplice
`God puts a rainbow in the clouds as a sign of his promise|Genesis 9:13|Genesis 9:1|Genesis 9:7|Genesis 9:20|Genesis, chapter 9
The dove comes back with an olive leaf in its beak|Genesis 8:11|Genesis 8:1|Genesis 8:4|Genesis 8:20|Genesis, chapter 8
A bush is on fire but does not burn up|Exodus 3:2|Exodus 3:5|Exodus 3:11|Exodus 3:14|Exodus, chapter 3
A mother puts her baby in a basket by the river|Exodus 2:3|Exodus 2:10|Exodus 2:15|Exodus 2:21|Exodus, chapter 2
A house stands firm in the storm because it is built on rock|Matthew 7:25|Matthew 7:1|Matthew 7:7|Matthew 7:13|Matthew, chapter 7
The crowd spreads cloaks and branches on the road in front of Jesus|Matthew 21:8|Matthew 21:1|Matthew 21:12|Matthew 21:19|Matthew, chapter 21`,
// Intermedio
`The master of the banquet tastes the water that has become wine|John 2:9|John 2:1|John 2:13|John 2:19|John, chapter 2
A chariot of fire appears and Elijah goes up to heaven|2 Kings 2:11|2 Kings 2:6|2 Kings 2:14|2 Kings 2:20|2 Kings, chapter 2
A man finds a treasure in a field and sells everything to buy it|Matthew 13:44|Matthew 13:3|Matthew 13:31|Matthew 13:55|Matthew, chapter 13
The waters of the Jordan stop and the people cross|Joshua 3:16|Joshua 3:1|Joshua 3:5|Joshua 3:9|Joshua, chapter 3
A bunch of grapes so big that two men carry it|Numbers 13:23|Numbers 13:2|Numbers 13:17|Numbers 13:30|Numbers, chapter 13
The temple curtain tears in two|Matthew 27:51|Matthew 27:5|Matthew 27:24|Matthew 27:37|Matthew, chapter 27`,
// Esperto
`God asks for sandals to be removed, because that place is holy|Exodus 3:5|Exodus 3:2|Exodus 3:8|Exodus 3:12|The book of Exodus
The trumpets sound, the people shout and the walls collapse|Joshua 6:20|Joshua 6:4|Joshua 6:10|Joshua 6:26|The book of Joshua
Walking through the city, an apostle has seen an altar dedicated to a god nobody knows|Acts 17:23|Acts 17:11|Acts 17:18|Acts 17:34|The book of Acts
The people give a name to the white food of the desert, which tastes of honey cakes|Exodus 16:31|Exodus 16:3|Exodus 16:18|Exodus 16:33|The book of Exodus
Jesus promises a water that takes thirst away for good and becomes a spring|John 4:14|John 4:6|John 4:9|John 4:24|The Gospel of John
The city's gates are pearls, one for each, and the main street is gold|Revelation 21:21|Revelation 21:2|Revelation 21:12|Revelation 21:16|The book of Revelation`
]
];

const lines = t => t.split('\n');
const events = {
  // Passi da trovare e leggere ad alta voce
  corsa: lines(`Genesis 1:1
Psalm 23:1
John 3:16
Matthew 5:14
Philippians 4:13
Exodus 20:12
Joshua 1:9
Isaiah 40:31
Psalm 46:1
Romans 8:28
1 Peter 5:7
James 1:5
Hebrews 11:1
Ruth 1:16
Proverbs 3:5
Matthew 6:33
Luke 2:11
Psalm 119:105
Mark 10:14
1 John 4:8
Acts 1:8
Ephesians 6:1
2 Timothy 1:7
Jeremiah 29:11
Psalm 150:6
Revelation 3:20
Matthew 28:20
Proverbs 17:17`),
  // Scene da mimare senza parlare
  mimo: lines(`David faces Goliath
Noah brings the animals into the ark
Jonah and the big fish
Zacchaeus climbs the tree
Samson pulls down the pillars
Moses at the burning bush
Daniel in the lions' den
Elijah fed by the ravens
Balaam and the talking donkey
Peter walks on the water
The lost son among the pigs
Eutychus falls asleep at the window
The good Samaritan helps the injured man
Marching around the walls of Jericho
Adam names the animals
Eve listens to the snake
Jacob dreams of the ladder to heaven
Moses opens the sea with his staff
The wise men follow the star
Naaman dips himself seven times in the Jordan
Jesus calms the storm
The woman looks for the lost coin
Four friends lower a sick man through the roof
The fishermen pull up the full nets
The shepherd finds the lost sheep
Samuel wakes up at night and runs to Eli
Jesus washes the disciples' feet
Jesus enters Jerusalem on a donkey`),
  // Categorie per la catena: decide l'animatore se la parola vale
  catena: lines(`Books of the Bible
Women of the Bible
Animals named in the Bible
Miracles of Jesus
Parables of Jesus
Cities and countries of the Bible
Kings named in the Bible
Brave people of the Bible
Food and drink named in the Bible
Jobs named in the Bible
Mountains, rivers and lakes of the Bible
Things God created
Objects named in the Bible
People who met Jesus
People named in Genesis
Things to thank God for`),
  // Elenchi da completare tutti insieme: titolo|riferimento|voci
  coro: lines(`The twelve apostles|Matthew 10:2-4|Peter|Andrew|James, son of Zebedee|John|Philip|Bartholomew|Thomas|Matthew|James, son of Alphaeus|Thaddaeus|Simon|Judas Iscariot
The ten plagues of Egypt|Exodus 7–12|Blood|Frogs|Gnats|Flies|Death of the livestock|Boils|Hail|Locusts|Darkness|Death of the firstborn
The fruit of the Spirit|Galatians 5:22-23|Love|Joy|Peace|Patience|Kindness|Goodness|Faithfulness|Gentleness|Self-control
What did God create?|Genesis 1|Light|Sky|Sea|Land|Plants|Sun|Moon|Stars|Fish|Birds|Land animals|Man and woman
The ten commandments: what are they about?|Exodus 20:3-17|One God|Idols|God's name|Rest day|Parents|Murder|Unfaithfulness|Stealing|Lying|Envy
The armour of God|Ephesians 6:14-17|Belt of truth|Breastplate of righteousness|Shoes of peace|Shield of faith|Helmet of salvation|Sword of the Spirit
The people in the Christmas story|Matthew 1–2; Luke 1–2|Jesus|Mary|Joseph|Gabriel|Shepherds|Wise men|Herod|Simeon
Places in the life of Jesus|From the four Gospels|Bethlehem|Nazareth|Jerusalem|Jericho|Cana|Bethany|Capernaum|River Jordan|Sea of Galilee
The first books of the Bible|From Genesis to Ruth|Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth
The first books of the New Testament|From Matthew to Galatians|Matthew|Mark|Luke|John|Acts|Romans|1 Corinthians|2 Corinthians|Galatians
Jacob's family|Genesis 29–35|Jacob|Rachel|Leah|Isaac|Rebekah|Esau|Joseph|Benjamin|Judah`).map(l => { const [title, ref, ...items] = l.split('|'); return { title, ref, items }; })
};
const IT = typeof module !== 'undefined' ? require('./questions.js') : root.BANK;
const bank = IT.build(AREAS, { diretta: DIRETTE, chi: CHI, ordine: ORDINE, intruso: INTRUSO, verso: VERSO }, events);
if (typeof module !== 'undefined') module.exports = bank; else root.BANK_EN = bank;
})(typeof window !== 'undefined' ? window : globalThis);
