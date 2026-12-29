/* "Wie zingt dit?": personages, artiestengroepen en liedjes. Gedeeld door Draaitafel (tv) en Jukebox (één gsm). Laden na muziek.js en fotos.js.
   De foto's staan in fotos.js: nummers van bestanden op Wikimedia Commons, één voor één bekeken en gekozen (29 dec. 2026).
   Personages zijn echte mensen in kostuum (cosplay, pretparken). Artiesten krijgen de foto die het dichtst bij het jaar van het liedje ligt.
   Heeft een artiest geen gekozen foto, dan komt zijn artiestenfoto van Deezer. Maker en licentie worden bij Commons opgevraagd en getoond.
   Personage erbij: regel in CHAR_RAW, foto's in PIN_C (fotos.js) en liedjes in CSONG_RAW. */
'use strict';
/* id|teken|naam~Engels|film~Engels|jaar|groepen
   groepen: p prinses en heldin, h held, s schurk, d dier en grappige helper, g griezel, m musical, c strip en game, k k-pop, v Vlaams */
const CHAR_RAW = `
elsa|❄️|Elsa|Frozen|2013|p
anna|🧣|Anna|Frozen|2013|p
olaf|⛄|Olaf|Frozen|2013|d
kristoff|🦌|Kristoff|Frozen|2013|h
hans|🧤|Hans|Frozen|2013|h,s
rapunzel|🌼|Rapunzel|Tangled|2010|p
flynn|🎒|Flynn Rider|Tangled|2010|h
ariel|🧜‍♀️|Ariel|De kleine zeemeermin~The Little Mermaid|1989|p
ursula|🐙|Ursula|De kleine zeemeermin~The Little Mermaid|1989|s
belle|📖|Belle|Belle en het Beest~Beauty and the Beast|1991|p
gaston|💪|Gaston|Belle en het Beest~Beauty and the Beast|1991|s,h
lumiere|🕯️|Lumière~Lumiere|Belle en het Beest~Beauty and the Beast|1991|d
jasmine|🐅|Jasmine|Aladdin|1992|p
aladdin|🪔|Aladdin|Aladdin|1992|h
genie|🧞|De Geest~Genie|Aladdin|1992|d
jafar|🐍|Jafar|Aladdin|1992|s
pocahontas|🍃|Pocahontas|Pocahontas|1995|p
mulan|⚔️|Mulan|Mulan|1998|p
tiana|🐸|Tiana|De prinses en de kikker~The Princess and the Frog|2009|p
facilier|🎩|Dr. Facilier|De prinses en de kikker~The Princess and the Frog|2009|s,g
vaiana|🌊|Vaiana~Moana|Vaiana~Moana|2016|p
maui|🪝|Maui|Vaiana~Moana|2016|h
merida|🏹|Merida|Brave|2012|p
mirabel|🦋|Mirabel|Encanto|2021|p
megara|🏺|Megara|Hercules|1997|p
hercules|🏛️|Hercules|Hercules|1997|h
hades|🔥|Hades|Hercules|1997|s,g
sneeuwwitje|🍎|Sneeuwwitje~Snow White|Sneeuwwitje~Snow White|1937|p
koningin|🧪|De boze koningin~The Evil Queen|Sneeuwwitje~Snow White|1937|s
assepoester|👠|Assepoester~Cinderella|Assepoester~Cinderella|1950|p
stiefmoeder|🗝️|De boze stiefmoeder~Lady Tremaine|Assepoester~Cinderella|1950|s
petemoei|🪄|De goede fee~The Fairy Godmother|Assepoester~Cinderella|1950|d
doornroosje|🌹|Doornroosje~Aurora|Doornroosje~Sleeping Beauty|1959|p
maleficent|🐉|Maleficent|Doornroosje~Sleeping Beauty|1959|s,g
cruella|🐾|Cruella de Vil|101 Dalmatiërs~101 Dalmatians|1961|s
haak|🏴‍☠️|Kapitein Haak~Captain Hook|Peter Pan|1953|s
peterpan|🪶|Peter Pan|Peter Pan|1953|h
tinkerbel|🧚|Tinkerbel~Tinker Bell|Peter Pan|1953|p,d
alice|🐇|Alice|Alice in Wonderland|1951|p
hoedenmaker|🎩|De gekke hoedenmaker~The Mad Hatter|Alice in Wonderland|1951|g,d
harten|♥️|De hartenkoningin~The Queen of Hearts|Alice in Wonderland|1951|s
cheshire|😼|De Cheshire Kat~The Cheshire Cat|Alice in Wonderland|1951|d,g
esmeralda|💃|Esmeralda|De klokkenluider van de Notre Dame~The Hunchback of Notre Dame|1996|p
simba|🦁|Simba|De leeuwenkoning~The Lion King|1994|d
minnie|🎀|Minnie Mouse|Mickey Mouse|1928|d,c
pinokkio|🤥|Pinokkio~Pinocchio|Pinokkio~Pinocchio|1940|d
woody|🤠|Woody|Toy Story|1995|h,d
jessie|🐎|Jessie|Toy Story 2|1999|p,d
buzz|🚀|Buzz Lightyear|Toy Story|1995|h,d
giselle|👗|Giselle|Enchanted|2007|p
vanellope|🏎️|Vanellope|Wreck-It Ralph|2012|p,c
jane|☂️|Jane|Tarzan|1999|p
kuzco|🦙|Kuzco|Keizer Kuzco~The Emperor's New Groove|2000|h
baymax|🤍|Baymax|Big Hero 6|2014|d,c
sulley|👾|Sulley|Monsters en co.~Monsters, Inc.|2001|d
elastigirl|🦸‍♀️|Elastigirl|The Incredibles|2004|p,c
judy|🐰|Judy Hopps|Zootropolis~Zootopia|2016|d,c
nick|🦊|Nick Wilde|Zootropolis~Zootopia|2016|d,c
kim|📟|Kim Possible|Kim Possible|2002|p,c
jack|🎃|Jack Skellington|The Nightmare Before Christmas|1993|g
sally|🧵|Sally|The Nightmare Before Christmas|1993|g
oogie|🎲|Oogie Boogie|The Nightmare Before Christmas|1993|g,s
emily|💍|Emily, de dode bruid~Emily, the Corpse Bride|Corpse Bride|2005|g
beetlejuice|🪲|Beetlejuice|Beetlejuice|1988|g
edward|✂️|Edward Scissorhands|Edward Scissorhands|1990|g
wednesday|🖤|Wednesday Addams|The Addams Family|1991|g
coraline|🔘|Coraline|Coraline|2009|g
winifred|🔮|Winifred Sanderson|Hocus Pocus|1993|g,s
joker|🃏|Joker|Joker|2019|g,s
mask|💛|The Mask|The Mask|1994|g,h
jareth|🔮|Jareth|Labyrinth|1986|g,m
frank|💄|Frank-N-Furter|The Rocky Horror Picture Show|1975|g,m
phantom|🎭|Het spook van de opera~The Phantom|The Phantom of the Opera|1986|m,g
poppins|☂️|Mary Poppins|Mary Poppins|1964|m,p
elphaba|🧙‍♀️|Elphaba|Wicked|2003|m,g
glinda|🫧|Glinda|Wicked|2003|m,p
dorothy|👟|Dorothy|The Wizard of Oz|1939|m,p
vogel|🌾|De vogelverschrikker~The Scarecrow|The Wizard of Oz|1939|m,d
wonka|🍫|Willy Wonka|Willy Wonka & the Chocolate Factory|1971|m,h
cats|🐈|Een kat uit Cats~A cat from Cats|Cats|1981|m,d
marilyn|💎|Marilyn Monroe|Gentlemen Prefer Blondes|1953|m,p
jessica|💋|Jessica Rabbit|Who Framed Roger Rabbit|1988|p,m
barbie|👛|Barbie|Barbie|2023|p,m
ken|🐴|Ken|Barbie|2023|h,m
sparrow|🧭|Jack Sparrow|Pirates of the Caribbean|2003|h
vader|⚫|Darth Vader|Star Wars|1977|s,c
rumi|🗡️|Rumi|KPop Demon Hunters|2025|k,p
mira|🥢|Mira|KPop Demon Hunters|2025|k,p
zoey|🐢|Zoey|KPop Demon Hunters|2025|k,p
shrek|🧅|Shrek|Shrek|2001|d,h
fiona|👑|Fiona|Shrek|2001|p,d
megamind|⚡|Megamind|Megamind|2010|s,c
minion|🍌|Een Minion~A Minion|Despicable Me|2010|c,d
grinch|🎄|De Grinch~The Grinch|How the Grinch Stole Christmas|2000|c,s
smurfin|🍄|Smurfin~Smurfette|De Smurfen~The Smurfs|1981|c,p
mario|🍄|Mario|The Super Mario Bros. Movie|2023|c,h
luigi|💚|Luigi|The Super Mario Bros. Movie|2023|c,h
peach|🍑|Prinses Peach~Princess Peach|The Super Mario Bros. Movie|2023|c,p
bowser|🐢|Bowser|The Super Mario Bros. Movie|2023|c,s
spongebob|🧽|SpongeBob|SpongeBob SquarePants|1999|c,d
patrick|⭐|Patrick Ster~Patrick Star|SpongeBob SquarePants|1999|c,d
kermit|🐸|Kermit de Kikker~Kermit the Frog|The Muppets|1979|c,d
piggy|🐷|Miss Piggy|The Muppets|1979|c,d
popeye|💪|Popeye|Popeye|1933|c,h
marceline|🎸|Marceline|Adventure Time|2010|c,g
bubblegum|🍬|Prinses Bubblegum~Princess Bubblegum|Adventure Time|2010|c,p
plop|🍺|Kabouter Plop|Kabouter Plop|1997|v,d
piet|🏴‍☠️|Piet Piraat|Piet Piraat|2001|v,h
mindy|💗|Mega Mindy|Mega Mindy|2006|v,p
samson|🐕|Samson|Samson & Gert|1990|v,d
`;
/* personage|titel|zanger|jaar. Alleen nummers die (bijna) helemaal door dat personage gezongen worden. */
const CSONG_RAW = `
elsa|Let It Go|Idina Menzel|2013
elsa|Into the Unknown|Idina Menzel|2019
elsa|Show Yourself|Idina Menzel|2019
anna|Do You Want to Build a Snowman?|Kristen Bell|2013
anna|The Next Right Thing|Kristen Bell|2019
olaf|In Summer|Josh Gad|2013
olaf|When I Am Older|Josh Gad|2019
kristoff|Lost in the Woods|Jonathan Groff|2019
kristoff|Reindeer(s) Are Better Than People|Jonathan Groff|2013
rapunzel|When Will My Life Begin?|Mandy Moore|2010
gothel|Mother Knows Best|Donna Murphy|2010
ariel|Part of Your World|Jodi Benson|1989
ariel|Part of Your World|Halle Bailey|2023
ursula|Poor Unfortunate Souls|Pat Carroll|1989
sebastian|Under the Sea|Samuel E. Wright|1989
sebastian|Kiss the Girl|Samuel E. Wright|1989
sebastian|Under the Sea|Daveed Diggs|2023
belle|Belle|Paige O'Hara|1991
belle|How Does a Moment Last Forever (Montmartre)|Emma Watson|2017
beest|Evermore|Dan Stevens|2017
gaston|The Mob Song|Luke Evans|2017
lumiere|Be Our Guest|Ewan McGregor|2017
potts|Beauty and the Beast|Angela Lansbury|1991
potts|Beauty and the Beast|Emma Thompson|2017
jasmine|Speechless|Naomi Scott|2019
aladdin|One Jump Ahead|Brad Kane|1992
aladdin|One Jump Ahead|Mena Massoud|2019
genie|Friend Like Me|Robin Williams|1992
genie|Prince Ali|Robin Williams|1992
genie|Friend Like Me|Will Smith|2019
genie|Prince Ali|Will Smith|2019
genie|Arabian Nights|Will Smith|2019
jafar|Prince Ali (Reprise)|Jonathan Freeman|1992
pocahontas|Colors of the Wind|Judy Kuhn|1995
pocahontas|Just Around the Riverbend|Judy Kuhn|1995
mulan|Reflection|Lea Salonga|1998
shang|I'll Make a Man Out of You|Donny Osmond|1998
tiana|Almost There|Anika Noni Rose|2009
facilier|Friends on the Other Side|Keith David|2009
vaiana|How Far I'll Go|Auli'i Cravalho|2016
vaiana|Beyond|Auliʻi Cravalho|2024
maui|You're Welcome|Dwayne Johnson|2016
maui|Can I Get A Chee Hoo?|Dwayne Johnson|2024
merida|Touch the Sky|Julie Fowlis|2012
mirabel|Waiting on a Miracle|Stephanie Beatriz|2021
luisa|Surface Pressure|Jessica Darrow|2021
megara|I Won't Say (I'm in Love)|Susan Egan|1997
hercules|Go the Distance|Roger Bart|1997
sneeuwwitje|Some Day My Prince Will Come|Adriana Caselotti|1937
sneeuwwitje|Whistle While You Work|Adriana Caselotti|1937
sneeuwwitje|Waiting on a Wish|Rachel Zegler|2025
assepoester|A Dream Is a Wish Your Heart Makes|Ilene Woods|1950
petemoei|Bibbidi-Bobbidi-Boo|Verna Felton|1950
doornroosje|Once Upon a Dream|Mary Costa|1959
doornroosje|I Wonder|Mary Costa|1959
boze koningin|All Is Fair|Gal Gadot|2025
alice|In a World of My Own|Kathryn Beaumont|1951
esmeralda|God Help the Outcasts|Heidi Mollenhauer|1996
quasimodo|Out There|Tom Hulce|1996
frollo|Hellfire|Tony Jay|1996
simba|I Just Can't Wait to Be King|Jason Weaver|1994
scar|Be Prepared|Jeremy Irons|1994
timon|Hakuna Matata|Nathan Lane|1994
baloe|The Bare Necessities|Phil Harris|1967
baloe|The Bare Necessities|Bill Murray|2016
louie|I Wan'na Be Like You|Louis Prima|1967
louie|I Wan'na Be Like You|Christopher Walken|2016
teigetje|The Wonderful Thing About Tiggers|Paul Winchell|1968
miguel|Un Poco Loco|Anthony Gonzalez|2017
miguel|Proud Corazón|Anthony Gonzalez|2017
giselle|That's How You Know|Amy Adams|2007
giselle|Happy Working Song|Amy Adams|2007
jack|What's This?|Danny Elfman|1993
jack|Jack's Lament|Danny Elfman|1993
sally|Sally's Song|Catherine O'Hara|1993
oogie|Oogie Boogie's Song|Ed Ivory|1993
poppins|A Spoonful of Sugar|Julie Andrews|1964
poppins|Feed the Birds (Tuppence a Bag)|Julie Andrews|1964
poppins|Stay Awake|Julie Andrews|1964
poppins|The Place Where Lost Things Go|Emily Blunt|2018
bert|Chim Chim Cher-ee|Dick Van Dyke|1964
elphaba|Defying Gravity|Idina Menzel|2003
elphaba|No Good Deed|Idina Menzel|2003
elphaba|The Wizard and I|Cynthia Erivo|2024
elphaba|I'm Not That Girl|Cynthia Erivo|2024
glinda|Popular|Kristin Chenoweth|2003
glinda|Popular|Ariana Grande|2024
dorothy|Over the Rainbow|Judy Garland|1939
frank|Sweet Transvestite|Tim Curry|1975
frank|I'm Going Home|Tim Curry|1975
phantom|The Music of the Night|Michael Crawford|1986
phantom|The Music of the Night|Gerard Butler|2004
wonka|Pure Imagination|Gene Wilder|1971
wonka|A Hatful of Dreams|Timothée Chalamet|2023
wonka|Pure Imagination|Timothée Chalamet|2023
jareth|Magic Dance|David Bowie|1986
jareth|As the World Falls Down|David Bowie|1986
jessica|Why Don't You Do Right?|Amy Irving|1988
rumi|Golden|HUNTR/X|2025
sandy|Hopelessly Devoted to You|Olivia Newton-John|1978
vanellope|A Place Called Slaughter Race|Sarah Silverman|2018
winifred|One Way or Another (Hocus Pocus 2 Version)|Bette Midler|2022
emily|Tears to Shed|Helena Bonham Carter|2005
beetlejuice|The Whole "Being Dead" Thing|Alex Brightman|2019
joker|For Once in My Life|Joaquin Phoenix|2024
joker|The Joker|Joaquin Phoenix|2024
mask|Cuban Pete|Jim Carrey|1994
marilyn|Diamonds Are a Girl's Best Friend|Marilyn Monroe|1953
marilyn|I Wanna Be Loved by You|Marilyn Monroe|1959
marilyn|My Heart Belongs to Daddy|Marilyn Monroe|1960
cats|Memory|Elaine Paige|1981
cats|Memory|Jennifer Hudson|2019
bowser|Peaches|Jack Black|2023
spongebob|Ripped Pants|SpongeBob SquarePants|1999
spongebob|The Best Day Ever|SpongeBob|2006
spongebob|Goofy Goober Rock|SpongeBob SquarePants|2004
patrick|Under My Rock|Patrick|2006
spongebob|F.U.N. Song|SpongeBob|2001
kermit|Rainbow Connection|Kermit|1979
kermit|Bein' Green|Kermit|1970
piggy|Never Before, Never Again|Miss Piggy|1979
ken|I'm Just Ken|Ryan Gosling|2023
grinch|You're a Mean One Mr. Grinch|Jim Carrey|2000
vogel|If I Only Had a Brain|Ray Bolger|1939
marceline|I'm Just Your Problem|Adventure Time|2011
marceline|Everything Stays|Adventure Time|2015
minion|I Swear|The Minions|2013
minion|Y.M.C.A.|The Minions|2013
minion|Another Irish Drinking Song|The Minions|2013
fiona|Morning Person|Sutton Foster|2008
shrek|When Words Fail|Brian d'Arcy James|2008
popeye|I'm Popeye the Sailor Man|Billy Costello|1933
popeye|I Yam What I Yam|Robin Williams|1980
glinda|Thank Goodness|Kristin Chenoweth|2003
sneeuwwitje|I'm Wishing|Adriana Caselotti|1937
assepoester|Sing Sweet Nightingale|Ilene Woods|1950
assepoester|A Dream Is a Wish Your Heart Makes|Lily James|2015
frank|I Can Make You a Man|Tim Curry|1975
poppins|A Cover Is Not the Book|Emily Blunt|2018
poppins|Can You Imagine That?|Emily Blunt|2018
plop|Kabouterdans|Kabouter Plop|2000
plop|Lalala|Kabouter Plop|1999
piet|Piet Piraat|Piet Piraat|2001
mindy|Mega Mindy|Mega Mindy|2006
mindy|Mega Mindy Tijd|Mega Mindy|2007
samson|Samsonrock|Samson & Gert|1991
samson|Alles is op|Samson & Gert|1994
samson|Wij zijn bij de brandweer|Samson & Gert|1992
samson|Als je bang bent|Samson & Gert|1996
samson|Mexico|Samson & Gert|1997
`;
/* artiesten die op elkaar lijken: zelfde soort, zelfde tijd. "=…" is de naam van de categorie op Commons als die anders is. */
const AGRP_RAW = `
Popzangers rond 2000|Robbie Williams;Enrique Iglesias;Ricky Martin;Mika=Mika (singer);James Morrison=James Morrison (singer);Michael Bublé;Lenny Kravitz;Ronan Keating;Paolo Nutini;Shaggy=Shaggy (musician);Jamie Cullum;Gavin DeGraw;Daniel Powter;Justin Timberlake;James Blunt;Will Young;Gareth Gates;Marc Anthony;Lou Bega;Seal=Seal (musician);Moby;Craig David;Gary Barlow;Nick Carter=Nick Carter (singer);Eros Ramazzotti;Andrea Bocelli;Juanes;Josh Groban
Zangers van de jaren 60 en 70|John Lennon;Paul McCartney;George Harrison;Ringo Starr;Cat Stevens;Van Morrison;Neil Young;Paul Simon;Eric Clapton;Jimi Hendrix;Donovan;Leonard Cohen;Barry Manilow;Mick Jagger;Lou Reed;Iggy Pop;Bob Marley;Jimmy Cliff;Julio Iglesias;Demis Roussos;Art Garfunkel;Gilbert O'Sullivan;Frank Zappa;Isaac Hayes;Al Green;Bill Withers;Curtis Mayfield;Udo Jürgens;Albert Hammond;Leo Sayer;Rod Stewart
Zangeressen van de jaren 60 en 70|Janis Joplin;Dusty Springfield;Nancy Sinatra;Joni Mitchell;Carly Simon;Sandie Shaw;Petula Clark;Cilla Black;Lulu=Lulu (singer);Marianne Faithfull;Carole King;Linda Ronstadt;Roberta Flack;Nina Simone;Joan Baez;Dolly Parton;Diana Ross;Cher=Cher (entertainer);Debbie Harry;Stevie Nicks;Patti Smith;Mariska Veres;Suzi Quatro;Gloria Gaynor;Donna Summer;Barbra Streisand;Aretha Franklin;Tina Turner
Latin en reggae|Bob Marley;Shakira;Jennifer Lopez;Ricky Martin;Enrique Iglesias;Daddy Yankee;Luis Fonsi;Bad Bunny;J Balvin;Maluma;Pitbull=Pitbull (rapper);Juanes;Marc Anthony;Karol G;Rosalía;Don Omar;Julio Iglesias;Santana=Santana (band);Gipsy Kings;Jimmy Cliff;Peter Tosh;Shaggy=Shaggy (musician);Sean Paul;Ziggy Marley;Damian Marley;UB40;Anitta;Becky G;Ozuna;Gente de Zona
Popzangeressen rond 2000|Britney Spears;Christina Aguilera;Jennifer Lopez;Shakira;P!nk=Pink (singer);Jessica Simpson;Mandy Moore;Nelly Furtado;Kylie Minogue;Dido;Anastacia;Avril Lavigne;Sophie Ellis-Bextor;Natalie Imbruglia;Vanessa Carlton;Michelle Branch;Kelly Clarkson;Kate Ryan;Sia=Sia (musician);Fergie=Fergie (singer);Robyn=Robyn (singer);Belle Perez;Geri Halliwell;Melanie C;Lily Allen;Katie Melua;Gwen Stefani;Pink Martini
Popzangeressen van nu|Taylor Swift;Ariana Grande;Dua Lipa;Billie Eilish;Olivia Rodrigo;Sabrina Carpenter;Selena Gomez;Miley Cyrus;Katy Perry;Lady Gaga;Rihanna;Adele=Adele (singer);Ellie Goulding;Halsey=Halsey (singer);Lorde;Charli XCX;Zara Larsson;Anne-Marie;Kesha;Demi Lovato;Rita Ora;Bebe Rexha;Lana Del Rey;Doja Cat;Tate McRae;Chappell Roan;Meghan Trainor;Lizzo;Raye=Raye (singer);SZA=SZA (singer);Camila Cabello;Ava Max;Tones and I;Carly Rae Jepsen;Jessie J;Birdy=Birdy (singer);Aurora=Aurora (singer);Rosalía
Diva's|Whitney Houston;Mariah Carey;Céline Dion=Celine Dion;Celine Dion;Toni Braxton;Tina Turner;Cher=Cher (entertainer);Barbra Streisand;Aretha Franklin;Donna Summer;Diana Ross;Gloria Gaynor;Gloria Estefan;Janet Jackson;Madonna=Madonna (entertainer);Cyndi Lauper;Bonnie Tyler;Kate Bush;Annie Lennox;Sade=Sade Adu;Kim Wilde;Shirley Bassey;Dionne Warwick;Paula Abdul;Sandra=Sandra (singer);Nena;Suzi Quatro;Björk;Bette Midler;Chaka Khan;Grace Jones;Roxette;Sheena Easton;Laura Branigan;Irene Cara;Belinda Carlisle;Olivia Newton-John;Lisa Stansfield;Taylor Dayne;Patti Smith;Joan Jett
R&B en soul|Beyoncé;Alicia Keys;Mary J. Blige;Aaliyah;Ashanti;Kelly Rowland;Brandy;Lauryn Hill;Ciara;Amerie;Kelis;Erykah Badu;Macy Gray;Joss Stone;Amy Winehouse;Duffy=Duffy (singer);Corinne Bailey Rae
Mannen van de R&B|Usher=Usher (singer);Chris Brown;Ne-Yo;R. Kelly;Justin Timberlake;Craig David;Bruno Mars;The Weeknd;John Legend;Jason Derulo;Akon;Sean Paul;Taio Cruz;Pharrell Williams;Lionel Richie;Stevie Wonder;Marvin Gaye;Barry White
Popzangers van nu|Ed Sheeran;Justin Bieber;Harry Styles;Shawn Mendes;Charlie Puth;Sam Smith;Lewis Capaldi;Niall Horan;Troye Sivan;Olly Murs;James Arthur;Tom Odell;George Ezra;Hozier;Teddy Swims;Benson Boone;Milky Chance;James Bay;Zayn;Calum Scott;Alex Warren;Rag'n'Bone Man;Jamie Cullum;Khalid=Khalid (singer);Lauv;Conan Gray;Mark Ronson;Vance Joy
Zangers van de jaren 80|Michael Jackson;Prince=Prince (musician);George Michael;Rick Astley;Phil Collins;Billy Idol;Bryan Adams;Bruce Springsteen;David Bowie;Peter Gabriel;Robert Palmer;Paul Young;Billy Ocean;Falco=Falco (musician);Billy Joel;Elton John;Rod Stewart;Joe Cocker;Sting=Sting (musician);Chris de Burgh;Huey Lewis & The News;Michael Bolton;Shakin' Stevens;Chris Rea;Meat Loaf;Limahl;Nik Kershaw;Howard Jones=Howard Jones (British musician);Kenny Loggins;Eddy Grant;Jimmy Somerville;Bobby Brown;Bruce Hornsby;Richard Marx;John Farnham;Ray Parker Jr.;Bryan Ferry;Morrissey
Bands van de jaren 80|Queen=Queen (band);Duran Duran;Depeche Mode;Simple Minds;U2;The Police;Tears for Fears;INXS;Toto=Toto (band);Journey=Journey (band);Europe=Europe (band);Pet Shop Boys;Erasure;a-ha;Spandau Ballet;The Cure;Eurythmics;Culture Club;Genesis=Genesis (band);Dire Straits;Wham!;Soft Cell;Talk Talk;The Human League;Modern Talking;Frankie Goes to Hollywood;UB40;Simply Red;Madness=Madness (band);Talking Heads;New Order;The Smiths;Foreigner=Foreigner (band);Men at Work;Ultravox;Alphaville=Alphaville (band);Orchestral Manoeuvres in the Dark;Thompson Twins;The Pointer Sisters;Bronski Beat;Level 42;Starship=Starship (band);Survivor=Survivor (band);Crowded House;The B-52's
Bands van de jaren 60 en 70|The Beatles;The Rolling Stones;The Beach Boys;The Doors;The Who;The Kinks;Led Zeppelin;Pink Floyd;Deep Purple;Fleetwood Mac;Eagles;ABBA;Bee Gees;Supertramp;Status Quo;Creedence Clearwater Revival;Boney M.;The Monkees;Golden Earring;Slade;T. Rex;Sweet;Smokie;Electric Light Orchestra;10cc;The Animals;The Hollies;Blondie=Blondie (band);Carpenters=The Carpenters;Village People;Roxy Music;Cream=Cream (band);Santana=Santana (band);Steely Dan;Chicago=Chicago (band);Lynyrd Skynyrd;ZZ Top;Mud=Mud (band);The Clash;Ramones;Sex Pistols;Shocking Blue;Earth, Wind & Fire;The Jackson 5;The Supremes;The Temptations;Kool & the Gang;The Shadows;The Searchers;The Four Tops;Thin Lizzy;Boston=Boston (band);Styx=Styx (band);Middle of the Road;The Cats
Legenden van vroeger|Elvis Presley;Chuck Berry;Buddy Holly;Little Richard;Jerry Lee Lewis;Johnny Cash;Frank Sinatra;Dean Martin;Roy Orbison;Bob Dylan;Ray Charles;Sam Cooke;James Brown;Otis Redding;Louis Armstrong;Nat King Cole;Tom Jones;Neil Diamond;Paul Anka;Cliff Richard;Harry Belafonte;Connie Francis;Andy Williams;Bobby Darin;Perry Como;Hank Williams;Patsy Cline;Brenda Lee;Ricky Nelson;Peggy Lee;The Everly Brothers;Neil Sedaka;Fats Domino;Bill Haley;Gene Vincent;Eddie Cochran;Doris Day;Ella Fitzgerald;Dalida;Engelbert Humperdinck
Hardrock en metal|Metallica;Iron Maiden;AC/DC;Guns N' Roses;Bon Jovi;Black Sabbath;Judas Priest;Motörhead;Slayer;Megadeth;Pantera;Def Leppard;Scorpions;KISS;Aerosmith;Van Halen;Whitesnake;Ozzy Osbourne;Rammstein;System of a Down;Slipknot;Korn;Disturbed;Ghost=Ghost (Swedish band);Volbeat;Nightwish;Within Temptation;Sabaton;Mötley Crüe;Marilyn Manson;Amon Amarth;Powerwolf;Five Finger Death Punch;Bring Me the Horizon;Avenged Sevenfold;Tool=Tool (band);Deftones;Gojira=Gojira (band);Anthrax=Anthrax (American band);Manowar;Helloween;Halestorm;Parkway Drive;Bullet for My Valentine;Trivium=Trivium (band);Arch Enemy;Sepultura;In Flames;Alice Cooper;Dio=Dio (band);Epica=Epica (band);Babymetal;Electric Callboy;Sleep Token;Accept=Accept (band);Saxon=Saxon (band);Kreator;Opeth;HIM=HIM (Finnish band);Lordi;Apocalyptica;Lamb of God=Lamb of God (band);Airbourne=Airbourne (band);Alestorm;Machine Head=Machine Head (band);Twisted Sister;Skid Row=Skid Row (American band);Poison=Poison (American band)
Rock van de jaren 90 en 2000|Nirvana;Pearl Jam;Red Hot Chili Peppers;Foo Fighters;Green Day;The Offspring;Blink-182;Linkin Park;Limp Bizkit;Muse;Radiohead;Oasis=Oasis (band);Blur=Blur (band);Coldplay;The Killers;Arctic Monkeys;Kings of Leon;Placebo=Placebo (band);R.E.M.;The Cranberries;Evanescence;Nickelback;3 Doors Down;Franz Ferdinand;The Strokes;The White Stripes;Smash Mouth;Garbage=Garbage (band);No Doubt;Skunk Anansie;Imagine Dragons;Maroon 5;Alice in Chains;Rage Against the Machine;The Smashing Pumpkins;Queens of the Stone Age;Thirty Seconds to Mars;Keane=Keane (band);Snow Patrol;Kaiser Chiefs;My Chemical Romance;Fall Out Boy;Paramore;Sum 41;Papa Roach;Weezer;Soundgarden;Faith No More;Måneskin;The Black Keys;Arcade Fire;Editors=Editors (band);Twenty One Pilots;Royal Blood=Royal Blood (band);The 1975;Bastille=Bastille (band);OneRepublic;The Script;Simple Plan;Good Charlotte;Jimmy Eat World;Stereophonics;Travis=Travis (band);The Verve;Pulp=Pulp (band);Counting Crows;Live=Live (band);Incubus=Incubus (band);Staind;Florence + the Machine=Florence and the Machine;The Hives;Kasabian;Mumford & Sons;Biffy Clyro;Bloc Party;Stone Sour;Audioslave;Lenny Kravitz
Boysbands en meidengroepen|Backstreet Boys;*NSYNC;Take That;Westlife;Boyzone;Five=Five (band);Blue=Blue (English group);One Direction;New Kids on the Block;Hanson;Spice Girls;All Saints;Destiny's Child;TLC;Sugababes;The Pussycat Dolls;Girls Aloud;Little Mix;Atomic Kitten;Bananarama;The Bangles;En Vogue;K3=K3 (band);BTS;BLACKPINK;East 17;Boyz II Men;S Club 7;Bay City Rollers;McFly;Busted=Busted (band);5 Seconds of Summer;Jonas Brothers;Stray Kids;Twice=Twice (group);Seventeen=Seventeen (South Korean band);Worlds Apart=Worlds Apart (band);O-Zone;Steps=Steps (group);The Corrs;Ch!pz;Tokio Hotel;The Saturdays;Fifth Harmony;Aqua=Aqua (band);t.A.T.u.
Rappers|Eminem;50 Cent;Snoop Dogg;Dr. Dre;2Pac;Jay-Z;Kanye West;Nelly;Coolio;Will Smith;Missy Elliott;Drake=Drake (musician);Kendrick Lamar;Nicki Minaj;Cardi B;Macklemore & Ryan Lewis;Pitbull=Pitbull (rapper);Flo Rida;Lil Wayne;Post Malone;Travis Scott;LL Cool J;Ice Cube;Vanilla Ice;MC Hammer;Cypress Hill;House of Pain;Beastie Boys;Run-DMC;OutKast;Black Eyed Peas;Nas=Nas (rapper);Salt-N-Pepa;Public Enemy=Public Enemy (group);De La Soul;Juice WRLD;Bad Bunny;Daddy Yankee;Lil Nas X;Wiz Khalifa;The Notorious B.I.G.;Orelsan;Booba=Booba (rapper);Gims=Gims (singer);M.I.A.=M.I.A. (artist);Fugees;Shaggy=Shaggy (musician);Busta Rhymes;Ludacris;Timbaland;Stormzy;Tyler, the Creator;Akon;Megan Thee Stallion;Wu-Tang Clan;IAM=IAM (band)
Dance en dj's|David Guetta;Calvin Harris;Avicii;Tiësto;Martin Garrix;Armin van Buuren;Swedish House Mafia;Daft Punk;The Chemical Brothers;Fatboy Slim;Faithless;Moby;The Prodigy;Robin Schulz;Kygo;Alan Walker;Marshmello;Lost Frequencies;Dimitri Vegas & Like Mike;Netsky;2 Unlimited;Eiffel 65;Vengaboys;Scooter=Scooter (band);Snap!;Robin S;Haddaway;Dr. Alban;Culture Beat;Gala=Gala (singer);Alice Deejay;Milk Inc.;Ace of Base;Technotronic;Sylver=Sylver (band);Lasgo;Ian Van Dahl;DJ BoBo;Basshunter;The Chainsmokers;Major Lazer;Hardwell;Eric Prydz;Gigi D'Agostino;Pendulum=Pendulum (band);Clean Bandit;Martin Solveig;deadmau5;Skrillex;Diplo;Zedd;Alesso;Steve Aoki;Afrojack;Bob Sinclar;Paul van Dyk;Carl Cox;Charlotte de Witte;Amelie Lens;Felix Jaehn;Purple Disco Machine;Basement Jaxx;Underworld=Underworld (band);Massive Attack;Kraftwerk;Jean-Michel Jarre;Justice=Justice (band)
Vlaamse zangers en groepen|Clouseau;Niels Destadsbader;Bart Peeters;Raymond van het Groenewoud;Will Tura;Helmut Lotti;Regi;Pommelien Thijs;Metejoor;Bazart;Gorki;Noordkaap;De Mens;Arno;Milow;Axelle Red;Natalia=Natalia Druyts;Dana Winner;Laura Tesoro;Camille;Sam Gooris;Willy Sommers;Christoff;Yevgueni;Eva De Roovere;Stef Bos;K's Choice;dEUS;Hooverphonic;Triggerfinger;Goose=Goose (Belgian band);Soulwax;Balthazar;Tourist LeMC;Het Zesde Metaal;Selah Sue;Stromae;Angèle;Ozark Henry;De Kreuners;Arsenal=Arsenal (Belgian band);Novastar;Vaya Con Dios;Johan Verminnen;Admiral Freebee;Absynthe Minded;Lio=Lio (singer);Bart Kaëll;Salvatore Adamo;Jimmy Frey;Tamino=Tamino (musician);Black Box Revelation;Channel Zero=Channel Zero (band);Gers Pardoel;Marco Z;Tom Helsen;Emma Bale;Tom Dice;Gustaph;Sandra Kim;Plastic Bertrand;Toots Thielemans;Jo Vally;Luc Steeno;Laura Lynn=Laura Lynn (singer);Free Souffriau;Jacques Raymond;Wannes Van de Velde;Kris De Bruyne;Zjef Vanuytsel;Miel Cools;Flip Kowlier;'t Hof van Commerce;Daan=Daan Stuyven;Isabelle A;Belle Perez;Loredana=Loredana De Amicis;Praga Khan;Front 242
Nederlandse zangers en groepen|Marco Borsato;André Hazes;Guus Meeuwis;Frans Bauer;Jan Smit;Nick & Simon;BLØF;Doe Maar;Het Goede Doel;Acda en de Munnik;De Dijk;Boudewijn de Groot;Rob de Nijs;Anouk=Anouk (singer);Ilse DeLange;Suzan & Freek;Snelle;Kensington;Within Temptation;Di-rect;Racoon;VOF de Kunst;Gerard Joling;Gordon;René Froger;Lee Towers;Trijntje Oosterhuis;Waylon;Duncan Laurence;S10;Maan;Froukje;Jeroen van der Boom;Ramses Shaffy;Volumia!;Van Dik Hout;Herman van Veen;André van Duin;Willeke Alberti;Danny de Munk;Wolter Kroes;Snollebollekes;Tino Martin;De Jeugd van Tegenwoordig;Kraantje Pappie;Chef'Special;Rowwen Hèze;Vader Abraham=Pierre Kartner;Lenny Kuhr;Danny Vera;Davina Michelle;Roel van Velzen;Krezip;Do=Do (singer);EliZe;Tatjana=Tatjana Šimić;Joost Klein;Claude Kiambe;Goldband=Goldband (band);Roxy Dekker;Yves Berendse;Mart Hoogkamer;Flemming=Flemming (singer);Frank Boeijen;Henny Vrienten;Hermes House Band;Golden Earring;Normaal=Normaal (band);Herman Brood;Corry Konings
Franstalige sterren|Édith Piaf;Jacques Brel;Charles Aznavour;Johnny Hallyday;Serge Gainsbourg;Françoise Hardy;France Gall;Claude François;Joe Dassin;Michel Sardou;Jean-Jacques Goldman;Vanessa Paradis;Patricia Kaas;Alizée;Zaz;Indila;Stromae;Angèle;Louane;Vianney;Manu Chao;Michel Fugain;Gilbert Bécaud;Mylène Farmer;Kendji Girac;Dalida;Jacques Dutronc;Renaud=Renaud Séchan;Francis Cabrel;Daniel Balavoine;Charles Trenet;Nino Ferrer;Michel Polnareff;Sylvie Vartan;Sheila=Sheila (singer);Julien Clerc;Patrick Bruel;Garou=Garou (singer);Lara Fabian;Christophe Maé;Pierre de Maere;Clara Luciani;Juliette Armanet;Soprano=Soprano (rapper);Calogero=Calogero (singer);Georges Brassens;Léo Ferré;Nana Mouskouri;Mireille Mathieu;Isabelle Boulay;Desireless;Jeanne Mas
Country en singer-songwriters|Dolly Parton;Shania Twain;Kenny Rogers;Willie Nelson;Johnny Cash;Faith Hill;Carrie Underwood;Garth Brooks;Luke Combs;Chris Stapleton;Billy Ray Cyrus;Emmylou Harris;John Denver;Alanis Morissette;Sheryl Crow;Tracy Chapman;Norah Jones;Suzanne Vega;Joan Osborne;Natalie Merchant;James Blunt;Jack Johnson;Damien Rice;Passenger;Jason Mraz;John Mayer;Bob Seger;Leonard Cohen;Joni Mitchell;Carly Simon;James Taylor;Cat Stevens;Van Morrison;Neil Young;Paul Simon;Tom Waits;Nick Cave;Tori Amos;Ed Sheeran;Ben Howard;Amy Macdonald;KT Tunstall;Milow;Jewel=Jewel (singer);Sinéad O'Connor;Enya;Dolores O'Riordan;Jeff Buckley;Elliott Smith;Sufjan Stevens;Kris Kristofferson;Tammy Wynette;Loretta Lynn;Zach Bryan;Morgan Wallen;Kacey Musgraves
`;

const CHARS = new Map(); CHAR_RAW.trim().split('\n').forEach((l) => { const [id, em, nm, fm, y, g] = l.split('|'); const two = (x) => { const p = x.split('~'); return [p[0], p[1] || p[0]]; }; if (PIN_C[id]) CHARS.set(id, { id, em, nm: two(nm), fm: two(fm), y: +y, g: g.split(','), pins: PIN_C[id].split('.').map((x) => parseInt(x, 36)) }); });
const CH_SONGS = CSONG_RAW.trim().split('\n').map((l) => { const [ch, title, artist, year] = l.split('|'); return { key: 'k' + hashKey(norm(title) + '|' + norm(artist)), title, artist, year: +year, tags: 'pW', ch, esc: true }; }).filter((s) => CHARS.has(s.ch));
const AGRP = AGRP_RAW.trim().split('\n').map((l) => { const i = l.indexOf('|'); return { nm: l.slice(0, i), L: l.slice(i + 1).split(';').map((x) => { const k = x.indexOf('='); return k > 0 ? { n: x.slice(0, k), cat: x.slice(k + 1) } : { n: x }; }) }; });
/* pas opbouwen als het nodig is: 10.000 nummers */
let aSongM = null; const aSongs = () => { if (!aSongM) { aSongM = new Map(); SONGS.forEach((s) => { const k = norm(s.artist); if (!aSongM.has(k)) aSongM.set(k, []); aSongM.get(k).push(s); }); } return aSongM; };
const A_GRP = new Map(); AGRP.forEach((g) => g.L.forEach((a) => { const k = norm(a.n); a.k = k; if (!A_GRP.has(k)) A_GRP.set(k, []); A_GRP.get(k).push(g); }));
const fLg = () => (typeof LANG !== 'undefined' && LANG === 'en' ? 1 : 0);

/* ---------- foto's ---------- */
const F_API = 'https://commons.wikimedia.org/w/api.php';
/* gekozen foto's per artiest: [bestandsnummer, jaar of 0] */
let pinA = null; const artPins = (k) => { if (!pinA) { pinA = new Map(); PIN_A.trim().split('\n').forEach((l) => { const i = l.indexOf('|'); pinA.set(norm(l.slice(0, i)), l.slice(i + 1).split(',').map((x) => { const [n, y] = x.split('.'); return [parseInt(n, 36), y ? 1930 + parseInt(y, 36) : 0]; })); }); } return pinA.get(k) || []; };
let faceC = null, faceT = 0;
const faceStore = () => { if (!faceC) { faceC = store.get('dt_faces2', {}) || {}; const cut = Date.now() - 30 * 864e5; for (const k in faceC) if (!faceC[k] || !(faceC[k].at > cut)) delete faceC[k]; try { localStorage.removeItem('dt_faces'); } catch (e) {} } return faceC; };
function faceSave() { clearTimeout(faceT); faceT = setTimeout(() => { const c = faceStore(), ks = Object.keys(c); if (ks.length > 900) ks.sort((a, b) => c[a].at - c[b].at).slice(0, ks.length - 800).forEach((k) => delete c[k]); store.set('dt_faces2', c); }, 900); }
let faceBad = null; const badFaces = () => faceBad || (faceBad = new Set(store.get('dt_faces_bad', []) || []));
/* foto klopt niet: nooit meer tonen op dit toestel */
function faceReport(f) { const k = f && (f.id0 || f.u); if (!k) return; badFaces().add(k); store.set('dt_faces_bad', [...badFaces()].slice(-300)); }
const strip = (h) => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
/* adres, maker en licentie van een hele rij foto's in één vraag; wordt 30 dagen onthouden */
async function pinInfo(ids) {
  const S = faceStore(), miss = [...new Set(ids)].filter((i) => !S[i]).slice(0, 50);
  if (miss.length) {
    const q = new URLSearchParams({ action: 'query', format: 'json', origin: '*', pageids: miss.join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata', iiurlwidth: '330', iiextmetadatafilter: 'Artist|LicenseShortName' });
    const get = async () => { const ac = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 8000); try { const r = await fetch(F_API + '?' + q, ac ? { signal: ac.signal } : {}); if (!r.ok) throw new Error('net'); return await r.json(); } finally { clearTimeout(tm); } };
    let d; try { d = await get(); } catch (e) { await new Promise((r) => setTimeout(r, 700)); try { d = await get(); } catch (x) { throw new Error('net'); } }
    const pg = (d.query && d.query.pages) || {}; for (const k in pg) { const i = (pg[k].imageinfo || [])[0]; if (!i || !i.thumburl) continue; const m = i.extmetadata || {}; S[k] = { at: Date.now(), u: i.thumburl, b: strip((m.Artist || {}).value).slice(0, 40), l: strip((m.LicenseShortName || {}).value).slice(0, 24), p: i.descriptionurl }; }
    faceSave();
  }
  return S;
}
const seenPin = [];   // dezelfde foto niet te vlug opnieuw
function takePin(L) { const ok = L.filter((x) => !badFaces().has(x)), f = ok.filter((x) => !seenPin.includes(x)), r = rnd(f.length ? f : ok); if (r) { seenPin.push(r); if (seenPin.length > 90) seenPin.shift(); } return r; }
/* artiest: uit de foto's die het dichtst bij het jaar liggen */
function yearPin(k, year) { const L = artPins(k).filter((x) => !badFaces().has(x[0])); if (!L.length) return null; const d = (x) => (x[1] ? Math.abs(x[1] - year) : 14), m = Math.min(...L.map(d)), id = takePin(L.filter((x) => d(x) <= m + 3).map((x) => x[0])); return L.find((x) => x[0] === id) || null; }
async function dzPhoto(name) {
  const S = faceStore(), k = 'd:' + norm(name); if (S[k]) return S[k].u && !badFaces().has(S[k].u) ? S[k] : null;
  const d = await dz('/search/artist', { q: name, limit: 6 }); const h = ((d && d.data) || []).filter((a) => norm(a.name) === norm(name)).sort((a, b) => (b.nb_fan || 0) - (a.nb_fan || 0))[0];
  const u = h && (h.picture_big || h.picture_medium), ok = u && !/\/artist\/\/|\/images\/artist\/(\d+x|$)/.test(u); S[k] = { at: Date.now(), u: ok ? u : '', b: 'Deezer', l: '', p: (h && h.link) || '' }; faceSave(); return ok ? S[k] : null;
}

/* ---------- een ronde maken ---------- */
const artOf = (name) => { const k = norm(name); for (const g of A_GRP.get(k) || []) { const a = g.L.find((x) => x.k === k); if (a) return a; } return { n: name, k }; };
const cface = (c, id, p) => ({ id: c.id, id0: id, n: c.nm[fLg()], sub: c.fm[fLg()], em: c.em, u: p.u, b: p.b, l: p.l, p: p.p });
const aface = (a, id, y, p) => ({ id: a.k, id0: id, n: a.n, sub: y ? (fLg() ? 'photo from ' : 'foto uit ') + y : '', em: '🎤', u: p.u, b: p.b, l: p.l, p: p.p });
function charRivals(c) { const o = [...CHARS.values()].filter((x) => x.id !== c.id), w = (x) => (x.g[0] === c.g[0] ? 0 : x.g.some((g) => c.g.includes(g)) ? 25 : 120) + Math.min(60, Math.abs(x.y - c.y)) * .35 + Math.random() * 22; return o.map((x) => [w(x), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]); }
/* rivalen van een artiest: eerst dezelfde groep, dan wie in dezelfde stijl en jaren zit (op een festival: wie daar ook speelde) */
function artRivals(song, own) {
  const k = norm(song.artist), out = [], seen = new Set([k]), add = (a) => { if (!a || seen.has(a.k)) return; seen.add(a.k); out.push(a); };
  const med = (kk) => { const L = aSongs().get(kk); if (!L) return song.year; const y = L.map((s) => s.year).sort((a, b) => a - b); return y.reduce((m, v) => Math.abs(v - song.year) < Math.abs(m - song.year) ? v : m, y[0]); };
  if (own) shuffle(own).forEach((s) => add(artOf(s.artist)));
  shuffle(A_GRP.get(k) || []).slice(0, 1).forEach((g) => g.L.map((a) => [Math.abs(med(a.k) - song.year) + Math.random() * 7, a]).sort((a, b) => a[0] - b[0]).forEach((x) => add(x[1])));
  if (out.length < 14) { const tg = [...song.tags].filter((c) => /[rdhmnbqcPwul]/.test(c)); const c = []; aSongs().forEach((L, kk) => { if (seen.has(kk) || L.length < 3 || /&| x |feat|, /i.test(L[0].artist)) return; const n = L.find((s) => Math.abs(s.year - song.year) <= 6); if (n) c.push([-[...n.tags].filter((x) => tg.includes(x)).length * 3 - Math.min(4, L.length / 4) + Math.random() * 3, n.artist]); }); c.sort((a, b) => a[0] - b[0]).slice(0, 24).forEach((x) => add(artOf(x[1]))); }
  return out;
}
const picOk = (u, ms) => new Promise((r) => { const i = new Image(); i.onload = () => r(true); i.onerror = () => r(false); setTimeout(() => r(false), ms); i.src = u; });
const soft = (p, ms) => Promise.race([p.catch(() => null), new Promise((r) => setTimeout(() => r(null), ms))]);
/* een rij artiesten met hun foto: eerst de gekozen foto's in één keer, de rest bij Deezer */
async function artFaces(L, year, need) {
  const P = L.map((a) => yearPin(a.k, year)); let S = {}; const ids = P.filter(Boolean).map((x) => x[0]); if (ids.length) S = await pinInfo(ids).catch(() => ({}));
  const out = await Promise.all(L.map(async (a, i) => { const p = P[i], q = p && S[p[0]]; if (q) return aface(a, p[0], p[1], q); const d = await soft(dzPhoto(a.n), 6000); return d ? aface(a, 0, 0, d) : null; }));
  return out.filter((f, i) => f && out.findIndex((o) => o && (o.u === f.u || o.n === f.n)) === i).slice(0, need);
}
/* liedjes voor deze spelvorm uit de gekozen muziek */
function artPool(P) { P = P.filter((s) => !/[fv]/.test(s.tags || '')); const g = P.filter((s) => A_GRP.has(norm(s.artist))); if (g.length >= 12) return g; const o = P.filter((s) => (aSongs().get(norm(s.artist)) || []).length >= 2 && !/&| x |feat|, /i.test(s.artist)); return o.length >= 8 ? o : SONGS.filter((s) => A_GRP.has(norm(s.artist)) && /[pr]/.test(s.tags)); }
/* o: {kind: film|art|mix, n: aantal foto's, pool, fest: bool, get: (lijst) => liedje met muziek} → {song, faces, options, answer, kind} */
async function makeFace(o) {
  let net = 0;
  for (let j = 0; j < 6; j++) {
    const kind = o.kind === 'mix' ? (!net && Math.random() < .5 ? 'film' : 'art') : o.kind, bl = repBlocked();
    const song = await o.get(kind === 'film' ? CH_SONGS.filter((s) => !bl.has(s.key) ) : artPool(o.pool)); if (!song) continue;
    let me = null, L = [];
    try {
      if (kind === 'film') {
        const c = CHARS.get(song.ch), R = [c].concat(charRivals(c).slice(0, o.n + 2)).map((x) => [x, takePin(x.pins)]).filter((x) => x[1]), S = await pinInfo(R.map((x) => x[1]));
        const F = R.filter((x) => S[x[1]]).map((x) => cface(x[0], x[1], S[x[1]])); me = F[0]; if (!me || me.id !== c.id) continue; L = F.slice(1);
      } else {
        const a = artOf(song.artist), F = await artFaces([a].concat(artRivals(song, o.fest ? o.pool : null).slice(0, o.n + 5)), song.year, o.n + 6); me = F.find((x) => x.id === a.k); if (!me) continue; L = F.filter((x) => x !== me).slice(0, o.n + 2);
      }
    } catch (e) { if (++net >= 2) throw e; continue; }
    if (L.length < 3) continue;
    /* pas tonen als de foto's er zijn; een foute foto die niet of te traag laadt, wordt vervangen */
    const ok = await Promise.all([me].concat(L).map((f) => picOk(f.u, 5000))); if (!ok[0] && !(await picOk(me.u, 4000))) continue;
    L = L.filter((f, i) => ok[i + 1]).concat(L.filter((f, i) => !ok[i + 1])).slice(0, o.n - 1);
    const faces = shuffle(L.concat([me]));
    return { song, kind, faces, options: faces.map((f) => f.n), answer: me.n, me: faces.indexOf(me) };
  }
  if (net) throw new Error('net'); return null;
}
/* halverwege vallen er foute foto's weg; geeft de plaatsen die verdwijnen */
const faceDrop = (R) => shuffle(R.faces.map((_, i) => i).filter((i) => i !== R.me)).slice(0, Math.floor(R.faces.length / 2));
const faceBig = (u) => String(u || '').replace('/330px-', '/500px-');
const faceBy = (f) => [f.b, f.l].filter(Boolean).join(' · ');
