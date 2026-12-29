/* "Wie zingt dit?": personages, artiestengroepen en foto's. Gedeeld door Draaitafel (tv) en Jukebox (één gsm). Laden na muziek.js.
   Foto's van personages: echte mensen in kostuum (cosplay, pretparken) van Wikimedia Commons, vrij te gebruiken met naamsvermelding.
   Foto's van artiesten: Commons als er een van rond het jaar van het liedje is, anders de artiestenfoto van Deezer.
   De foto's worden ter plekke opgezocht en de links 30 dagen onthouden (localStorage dt_faces). */
'use strict';
/* id|teken|naam~Engels|film~Engels|jaar|groepen|categorieën op Commons (;)|zoekwoorden als de categorie leeg is
   groepen: p prinses en heldin, h held, s schurk, d dier en grappige helper, g griezel, m musical */
const CHAR_RAW = `
elsa|❄️|Elsa|Frozen|2013|p|Cosplay of Elsa;Elsa (Disney)|Elsa Frozen cosplay
anna|🧣|Anna|Frozen|2013|p|Cosplay of Anna (Frozen);Cosplay of Anna;Anna (Disney)|Anna Frozen cosplay
olaf|⛄|Olaf|Frozen|2013|d|Cosplay of Olaf;Olaf (Disney)|Olaf Frozen Disney
kristoff|🦌|Kristoff|Frozen|2013|h|Cosplay of Kristoff;Kristoff (Disney)|Kristoff Frozen cosplay
hans|🧤|Hans|Frozen|2013|h,s|Cosplay of Hans (Frozen);Hans (Disney)|Hans Frozen cosplay
rapunzel|🌼|Rapunzel|Tangled|2010|p|Cosplay of Rapunzel;Rapunzel (Disney)|Rapunzel Tangled cosplay
flynn|🎒|Flynn Rider|Tangled|2010|h|Cosplay of Flynn Rider;Flynn Rider;Flynn Rider (Disney)|Flynn Rider cosplay
gothel|🪞|Moeder Gothel~Mother Gothel|Tangled|2010|s|Cosplay of Mother Gothel;Mother Gothel|Mother Gothel cosplay
ariel|🧜‍♀️|Ariel|De kleine zeemeermin~The Little Mermaid|1989|p|Cosplay of Ariel;Cosplay of Ariel (The Little Mermaid);Ariel (Disney)|Ariel Little Mermaid cosplay
ursula|🐙|Ursula|De kleine zeemeermin~The Little Mermaid|1989|s|Cosplay of Ursula;Cosplay of Ursula (The Little Mermaid);Ursula (Disney)|Ursula Little Mermaid cosplay
sebastian|🦀|Sebastiaan~Sebastian|De kleine zeemeermin~The Little Mermaid|1989|d|Sebastian (Disney);Sebastian (The Little Mermaid)|Sebastian crab Little Mermaid Disney
belle|📖|Belle|Belle en het Beest~Beauty and the Beast|1991|p|Cosplay of Belle;Belle (Disney)|Belle Beauty and the Beast cosplay
beest|🦁|Het Beest~The Beast|Belle en het Beest~Beauty and the Beast|1991|h,g|Cosplay of Beast (Beauty and the Beast);Cosplay of the Beast;Beast (Disney)|Beast Beauty and the Beast Disney cosplay
gaston|💪|Gaston|Belle en het Beest~Beauty and the Beast|1991|s,h|Cosplay of Gaston;Gaston (Disney);Gaston at Disney Experiences|Gaston Disney cosplay
lumiere|🕯️|Lumière~Lumiere|Belle en het Beest~Beauty and the Beast|1991|d|Cosplay of Lumière;Cosplay of Lumiere;Lumière (Disney)|Lumiere Beauty and the Beast costume
potts|🫖|Mevrouw Tuit~Mrs. Potts|Belle en het Beest~Beauty and the Beast|1991|d|Cosplay of Mrs. Potts;Mrs. Potts|Mrs Potts Beauty and the Beast costume
jasmine|🐅|Jasmine|Aladdin|1992|p|Cosplay of Jasmine;Cosplay of Jasmine (Aladdin);Cosplay of Princess Jasmine;Jasmine (Disney)|Jasmine Aladdin cosplay
aladdin|🪔|Aladdin|Aladdin|1992|h|Cosplay of Aladdin;Aladdin (Disney character);Aladdin at Disney Experiences|Aladdin cosplay
genie|🧞|De Geest~Genie|Aladdin|1992|d|Cosplay of Genie;Cosplay of Genie (Aladdin);Genie (Disney)|Genie Aladdin Disney cosplay
jafar|🐍|Jafar|Aladdin|1992|s|Cosplay of Jafar;Cosplay of Jafar (Aladdin);Jafar (Disney);Jafar (Disney character)|Jafar Aladdin cosplay
pocahontas|🍃|Pocahontas|Pocahontas|1995|p|Cosplay of Pocahontas;Pocahontas (Disney);Pocahontas (Disney character)|Pocahontas Disney cosplay
mulan|⚔️|Mulan|Mulan|1998|p|Cosplay of Mulan;Cosplay of Fa Mulan;Mulan (Disney);Fa Mulan (Disney)|Mulan Disney cosplay
shang|🥋|Shang|Mulan|1998|h|Cosplay of Li Shang;Li Shang|Li Shang Mulan cosplay
tiana|🐸|Tiana|De prinses en de kikker~The Princess and the Frog|2009|p|Cosplay of Tiana;Tiana (Disney)|Tiana Princess and the Frog cosplay
facilier|🎩|Dr. Facilier|De prinses en de kikker~The Princess and the Frog|2009|s,g|Cosplay of Dr. Facilier;Cosplay of Doctor Facilier;Dr. Facilier;Doctor Facilier|Facilier cosplay
vaiana|🌊|Vaiana~Moana|Vaiana~Moana|2016|p|Cosplay of Moana;Moana (Disney);Moana (character)|Moana Disney cosplay
maui|🪝|Maui|Vaiana~Moana|2016|h,d|Cosplay of Maui;Cosplay of Maui (Moana);Maui (Disney)|Maui Moana cosplay
merida|🏹|Merida|Brave|2012|p|Cosplay of Merida;Merida (Disney);Merida (Brave)|Merida Brave cosplay
mirabel|🦋|Mirabel|Encanto|2021|p|Cosplay of Mirabel Madrigal;Mirabel Madrigal;Mirabel (Disney)|Mirabel Encanto cosplay
luisa|🏋️|Luisa|Encanto|2021|p|Cosplay of Luisa Madrigal;Luisa Madrigal|Luisa Encanto cosplay
isabela|🌺|Isabela|Encanto|2021|p|Cosplay of Isabela Madrigal;Isabela Madrigal|Isabela Encanto cosplay
megara|🏺|Megara|Hercules|1997|p|Cosplay of Megara;Megara (Disney);Megara (Disney character)|Megara Hercules cosplay
hercules|🏛️|Hercules|Hercules|1997|h|Cosplay of Hercules (Disney);Cosplay of Hercules;Hercules (Disney);Hercules (Disney character)|Hercules Disney cosplay
hades|🔥|Hades|Hercules|1997|s,g|Cosplay of Hades (Disney);Cosplay of Hades;Hades (Disney)|Hades Disney cosplay
sneeuwwitje|🍎|Sneeuwwitje~Snow White|Sneeuwwitje~Snow White|1937|p|Cosplay of Snow White;Cosplay of Snow White (Disney);Snow White (Disney)|Snow White Disney cosplay
assepoester|👠|Assepoester~Cinderella|Assepoester~Cinderella|1950|p|Cosplay of Cinderella;Cinderella (Disney);Cinderella (Disney character)|Cinderella Disney cosplay
petemoei|🪄|De goede fee~Fairy Godmother|Assepoester~Cinderella|1950|d|Cosplay of Fairy Godmother;Fairy Godmother (Disney)|Fairy Godmother Disney Cinderella
doornroosje|🌹|Doornroosje~Aurora|Doornroosje~Sleeping Beauty|1959|p|Cosplay of Aurora;Cosplay of Aurora (Disney);Cosplay of Princess Aurora;Aurora (Disney)|Aurora Sleeping Beauty Disney cosplay
maleficent|🐉|Maleficent|Doornroosje~Sleeping Beauty|1959|s,g|Cosplay of Maleficent;Maleficent;Maleficent (Disney)|Maleficent cosplay
boze koningin|🧪|De boze koningin~The Evil Queen|Sneeuwwitje~Snow White|1937|s|Cosplay of Evil Queen (Disney);Cosplay of the Evil Queen;Cosplay of Evil Queen;Evil Queen (Disney)|Evil Queen Snow White cosplay
cruella|🐾|Cruella de Vil|101 Dalmatiërs~101 Dalmatians|1961|s|Cosplay of Cruella de Vil;Cruella de Vil|Cruella de Vil cosplay
haak|🪝|Kapitein Haak~Captain Hook|Peter Pan|1953|s|Cosplay of Captain Hook;Captain Hook (Disney);Captain Hook|Captain Hook cosplay
peterpan|🪶|Peter Pan|Peter Pan|1953|h|Cosplay of Peter Pan;Peter Pan (Disney);Peter Pan (Disney character)|Peter Pan Disney cosplay
tinkerbel|🧚|Tinkerbel~Tinker Bell|Peter Pan|1953|p,d|Cosplay of Tinker Bell;Tinker Bell;Tinker Bell (Disney)|Tinker Bell cosplay
alice|🐇|Alice|Alice in Wonderland|1951|p|Cosplay of Alice (Alice in Wonderland);Cosplay of Alice (Disney);Alice (Disney);Alice (Disney character)|Alice in Wonderland cosplay blue dress
hoedenmaker|🎩|De gekke hoedenmaker~The Mad Hatter|Alice in Wonderland|1951|d,g|Cosplay of the Mad Hatter;Cosplay of Mad Hatter;Mad Hatter (Disney)|Mad Hatter cosplay
esmeralda|💃|Esmeralda|De klokkenluider van de Notre Dame~The Hunchback of Notre Dame|1996|p|Cosplay of Esmeralda;Cosplay of Esmeralda (Disney);Esmeralda (Disney)|Esmeralda Hunchback cosplay
quasimodo|🔔|Quasimodo|De klokkenluider van de Notre Dame~The Hunchback of Notre Dame|1996|h,g|Cosplay of Quasimodo;Quasimodo (Disney)|Quasimodo costume Notre Dame
frollo|⛪|Frollo|De klokkenluider van de Notre Dame~The Hunchback of Notre Dame|1996|s|Cosplay of Claude Frollo;Cosplay of Frollo;Claude Frollo (Disney)|Frollo cosplay
simba|🦁|Simba|De leeuwenkoning~The Lion King|1994|d|Cosplay of Simba;Simba (Disney character);Simba (Disney)|Simba Lion King Disney costume
scar|🌒|Scar|De leeuwenkoning~The Lion King|1994|s,d|Cosplay of Scar (The Lion King);Scar (Disney character)|Scar Lion King costume
timon|🐛|Timon|De leeuwenkoning~The Lion King|1994|d|Cosplay of Timon;Timon (Disney);Timon (The Lion King);Timon and Pumbaa|Timon Lion King Disney character
baloe|🐻|Baloe~Baloo|Jungle Book|1967|d|Cosplay of Baloo;Baloo (Disney);Baloo|Baloo Disney character
louie|🦧|Koning Louie~King Louie|Jungle Book|1967|d|Cosplay of King Louie;King Louie|King Louie Disney character
stitch|👽|Stitch|Lilo & Stitch|2002|d|Cosplay of Stitch;Stitch (Lilo & Stitch)|Stitch Disney cosplay
goofy|🐶|Goofy|Goofy|1932|d|Cosplay of Goofy;Goofy|Goofy Disney character
teigetje|🐯|Teigetje~Tigger|Winnie de Poeh~Winnie the Pooh|1968|d|Cosplay of Tigger;Tigger|Tigger Disney character
woody|🤠|Woody|Toy Story|1995|h,d|Cosplay of Woody (Toy Story);Cosplay of Woody;Woody (Toy Story)|Woody Toy Story cosplay
jessie|🐎|Jessie|Toy Story 2|1999|p,d|Cosplay of Jessie (Toy Story);Cosplay of Jessie;Jessie (Toy Story)|Jessie Toy Story cosplay
miguel|🎸|Miguel|Coco|2017|h,d|Cosplay of Miguel Rivera;Miguel Rivera|Miguel Coco cosplay guitar
giselle|👗|Giselle|Enchanted|2007|p|Cosplay of Giselle (Enchanted);Cosplay of Giselle;Giselle (Enchanted)|Giselle Enchanted cosplay
jack|🎃|Jack Skellington|The Nightmare Before Christmas|1993|g|Cosplay of Jack Skellington;Jack Skellington;Jack Skellington at Disney Experiences|Jack Skellington cosplay
sally|🧵|Sally|The Nightmare Before Christmas|1993|g,p|Cosplay of Sally (The Nightmare Before Christmas);Cosplay of Sally;Sally (The Nightmare Before Christmas)|Sally Nightmare Before Christmas cosplay
oogie|🎲|Oogie Boogie|The Nightmare Before Christmas|1993|g,s|Cosplay of Oogie Boogie;Oogie Boogie|Oogie Boogie cosplay
emily|💍|Emily, de dode bruid~Emily, the Corpse Bride|Corpse Bride|2005|g|Cosplay of Emily (Corpse Bride);Cosplay of Corpse Bride|Corpse Bride cosplay
beetlejuice|🪲|Beetlejuice|Beetlejuice|1988|g|Cosplay of Beetlejuice;Cosplay of Betelgeuse|Beetlejuice cosplay
poppins|☂️|Mary Poppins|Mary Poppins|1964|m,p|Cosplay of Mary Poppins;Mary Poppins (Disney);Mary Poppins (character)|Mary Poppins cosplay
bert|🧹|Bert|Mary Poppins|1964|m,h|Cosplay of Bert (Mary Poppins);Bert (Mary Poppins)|Bert Mary Poppins Disney
elphaba|🧙‍♀️|Elphaba|Wicked|2003|m,g|Cosplay of Elphaba;Elphaba|Elphaba Wicked cosplay
glinda|🫧|Glinda|Wicked|2003|m,p|Cosplay of Glinda;Cosplay of Glinda the Good Witch;Glinda|Glinda Wicked cosplay
dorothy|👟|Dorothy|The Wizard of Oz|1939|m,p|Cosplay of Dorothy Gale;Dorothy Gale|Dorothy Wizard of Oz cosplay
frank|💄|Frank-N-Furter|The Rocky Horror Picture Show|1975|m,g|Cosplay of Dr. Frank-N-Furter;Cosplay of Frank-N-Furter;Cosplay of The Rocky Horror Picture Show|Frank-N-Furter Rocky Horror
phantom|🎭|Het spook van de opera~The Phantom|The Phantom of the Opera|1986|m,g|Cosplay of The Phantom of the Opera;Cosplay of Erik (The Phantom of the Opera)|Phantom of the Opera cosplay mask
wonka|🍫|Willy Wonka|Sjakie en de chocoladefabriek~Willy Wonka & the Chocolate Factory|1971|m,h|Cosplay of Willy Wonka;Willy Wonka|Willy Wonka cosplay
jareth|🔮|Jareth|Labyrinth|1986|g,s,m|Cosplay of Jareth;Cosplay of Jareth (Labyrinth);Cosplay of Labyrinth (1986 film)|Jareth Labyrinth cosplay
jessica|👠|Jessica Rabbit|Who Framed Roger Rabbit|1988|p,m|Cosplay of Jessica Rabbit;Jessica Rabbit|Jessica Rabbit cosplay
rumi|🗡️|Rumi|KPop Demon Hunters|2025|p|Cosplay of Rumi (KPop Demon Hunters);Cosplay of Rumi;Cosplay of KPop Demon Hunters|Rumi KPop Demon Hunters cosplay
sandy|🕶️|Sandy|Grease|1978|m,p|Cosplay of Sandy Olsson;Cosplay of Grease (film)|Sandy Grease costume
megamind|⚡|Megamind|Megamind|2010|s|Cosplay of Megamind;Megamind|Megamind cosplay
shrek|🧅|Shrek|Shrek|2001|d,h|Cosplay of Shrek;Shrek (character)|Shrek cosplay
fiona|👑|Fiona|Shrek|2001|p|Cosplay of Princess Fiona;Cosplay of Fiona;Princess Fiona|Fiona Shrek cosplay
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
ursula|Poor Unfortunate Souls|Melissa McCarthy|2023
sebastian|Under the Sea|Samuel E. Wright|1989
sebastian|Kiss the Girl|Samuel E. Wright|1989
sebastian|Under the Sea|Daveed Diggs|2023
belle|Belle|Paige O'Hara|1991
belle|Belle (Reprise)|Paige O'Hara|1991
belle|How Does a Moment Last Forever (Montmartre)|Emma Watson|2017
beest|Evermore|Dan Stevens|2017
gaston|The Mob Song|Richard White|1991
lumiere|Be Our Guest|Jerry Orbach|1991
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
oogie|Oogie Boogie's Song|Ken Page|1993
poppins|A Spoonful of Sugar|Julie Andrews|1964
poppins|Feed the Birds (Tuppence a Bag)|Julie Andrews|1964
poppins|Stay Awake|Julie Andrews|1964
poppins|The Place Where Lost Things Go|Emily Blunt|2018
bert|Chim Chim Cher-ee|Dick Van Dyke|1964
elphaba|Defying Gravity|Idina Menzel|2003
elphaba|The Wizard and I|Idina Menzel|2003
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

const CHARS = new Map(); CHAR_RAW.trim().split('\n').forEach((l) => { const [id, em, nm, fm, y, g, cats, find] = l.split('|'); const two = (s) => { const p = s.split('~'); return [p[0], p[1] || p[0]]; }; CHARS.set(id, { id, em, nm: two(nm), fm: two(fm), y: +y, g: g.split(','), cats: cats.split(';'), find }); });
const CH_SONGS = CSONG_RAW.trim().split('\n').map((l) => { const [ch, title, artist, year] = l.split('|'); return { key: 'k' + hashKey(norm(title) + '|' + norm(artist)), title, artist, year: +year, tags: 'pW', ch, esc: true }; }).filter((s) => CHARS.has(s.ch));
const AGRP = AGRP_RAW.trim().split('\n').map((l) => { const i = l.indexOf('|'); return { nm: l.slice(0, i), L: l.slice(i + 1).split(';').map((x) => { const k = x.indexOf('='); return k > 0 ? { n: x.slice(0, k), cat: x.slice(k + 1) } : { n: x }; }) }; });
/* pas opbouwen als het nodig is: 10.000 nummers */
let aSongM = null; const aSongs = () => { if (!aSongM) { aSongM = new Map(); SONGS.forEach((s) => { const k = norm(s.artist); if (!aSongM.has(k)) aSongM.set(k, []); aSongM.get(k).push(s); }); } return aSongM; };
const A_GRP = new Map(); AGRP.forEach((g) => g.L.forEach((a) => { const k = norm(a.n); a.k = k; if (!A_GRP.has(k)) A_GRP.set(k, []); A_GRP.get(k).push(g); }));
const fLg = () => (typeof LANG !== 'undefined' && LANG === 'en' ? 1 : 0);

/* ---------- foto's opzoeken ---------- */
const F_KID = /\b(child|children|kids?|baby|babies|toddlers?|little (girl|boy)|girls?|boys?|enfants?|kinder|niñ[ao]s?|teens?|teenagers?|school|young|students?|famil(y|ies)|daughter|son|minor)\b/i;
const F_BAD = /\b(sexy|nude|topless|bikini|lingerie|body ?paint\w*|erotic|fetish|naked|swimsuit|logos?|posters?|statues?|sculptures?|wax(work)?|tussauds?|toys?|dolls?|lego|figurines?|plush|balloons?|cakes?|murals?|graffiti|signs?|tickets?|signatures?|autographs?|walk of fame|star on|handprints?|drawings?|sketch|fan ?art|books?|covers?|pants|shoes?|museum|exhibit\w*|floats?|crowds?|audience|fans|mash-?ups?|zombie|t-?shirts?|merch\w*|store|shop|ride|attraction|hotel|street|avenue|grave|tomb|house|building|map|chart|diagram|spoken|record label|album|vinyl|guitar case|tour bus|unidentified)\b/i;
const F_MORE = /\b(and|with|et|y|und|en|vs|two|three|four|duo|trio|group|couple|friends|cast|meets?|together)\b|&/i;
const charRx = [...CHARS.values()].map((c) => ({ id: c.id, r: new RegExp('\\b(' + [...new Set([c.nm[1].replace(/^the /i, '').replace(/,.*$/, '')])].map((x) => x.replace(/[^\w\s.-]/g, '.')).join('|') + ')\\b', 'i') }));
const F_API = 'https://commons.wikimedia.org/w/api.php';
let faceC = null, faceT = 0;
const faceStore = () => { if (!faceC) { faceC = store.get('dt_faces', {}) || {}; const cut = Date.now() - 30 * 864e5; for (const k in faceC) if (!faceC[k] || !(faceC[k].at > (faceC[k].L.length ? cut : Date.now() - 2 * 864e5))) delete faceC[k]; } return faceC; };
function faceSave() { clearTimeout(faceT); faceT = setTimeout(() => { const c = faceStore(), ks = Object.keys(c); if (ks.length > 420) ks.sort((a, b) => c[a].at - c[b].at).slice(0, ks.length - 380).forEach((k) => delete c[k]); store.set('dt_faces', c); }, 900); }
let faceBad = null; const badFaces = () => faceBad || (faceBad = new Set(store.get('dt_faces_bad', []) || []));
/* foto klopt niet: nooit meer tonen op dit toestel */
function faceReport(u) { if (!u) return; badFaces().add(u); store.set('dt_faces_bad', [...badFaces()].slice(-300)); }
/* hoogstens 4 vragen tegelijk aan Commons */
let cRun = 0; const cWait = []; const cSlot = () => cRun < 4 ? (cRun++, Promise.resolve()) : new Promise((r) => cWait.push(r)); const cFree = () => { const n = cWait.shift(); if (n) n(); else cRun--; };
const strip = (h) => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim();
async function commons(search, n) {
  const q = new URLSearchParams({ action: 'query', format: 'json', origin: '*', generator: 'search', gsrsearch: search, gsrnamespace: '6', gsrlimit: String(n), prop: 'imageinfo', iiprop: 'url|size|mime|extmetadata', iiurlwidth: '330', iiextmetadatafilter: 'Artist|LicenseShortName|DateTimeOriginal|Categories|ImageDescription' });
  await cSlot(); const ac = typeof AbortController !== 'undefined' ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 7000);
  try {
    const rs = await fetch(F_API + '?' + q, ac ? { signal: ac.signal } : {}); if (!rs.ok) throw new Error('net'); const d = await rs.json(); if (d.error) throw new Error('net');
    return Object.values((d.query && d.query.pages) || {}).map((p) => {
      const i = (p.imageinfo || [])[0]; if (!i || !i.thumburl || !/^image\/(jpeg|png|webp)$/.test(i.mime)) return null; const m = i.extmetadata || {}, v = (k) => strip((m[k] || {}).value);
      const dt = /\b(19[3-9]\d|20[0-3]\d)\b/.exec(v('DateTimeOriginal'));
      return { t: p.title.replace(/^File:/, '').replace(/\.\w+$/, '').replace(/_/g, ' '), u: i.thumburl, w: i.width, h: i.height, by: v('Artist').slice(0, 40), lic: v('LicenseShortName').slice(0, 24), pg: i.descriptionurl, y: dt ? +dt[1] : 0, cat: v('Categories'), ds: v('ImageDescription').slice(0, 400) };
    }).filter(Boolean);
  } finally { clearTimeout(tm); cFree(); }
}
/* geen kinderen, geen poppen of posters, niemand anders in de titel, en liefst een staande foto van dichtbij */
function photoScore(p, me) {
  if (F_BAD.test(p.t.replace(/toy story/gi, ' ')) || F_KID.test(p.t) || F_KID.test(p.ds) || /children|kids|minors/i.test(p.cat) || badFaces().has(p.u)) return -9;
  const r = p.h / p.w; let s = r >= 1.15 && r <= 1.9 ? 3 : r >= .9 && r < 1.15 ? 2 : r > 1.9 ? 0 : r >= .62 ? 0 : -4;
  if (me) { const fm = CHARS.get(me).fm[1], cut = (x) => x.replace(new RegExp('(beauty and the beast|alice in wonderland|phantom of the opera|' + fm.replace(/[^\w\s]/g, '.') + ')', 'gi'), (h) => (CHARS.get(me).nm[1].toLowerCase() === h.toLowerCase() ? h : ' ')).replace(/\bbelle of\b/gi, ' '), o = (x) => charRx.some((c) => c.id !== me && c.r.test(x));
    if (o(cut(p.t))) return -9; if (o(cut(p.ds))) s -= 1.5; }
  if (F_MORE.test(p.t.replace(/\(.*?\)/g, ''))) s -= 2.5;
  if (p.w < 400) s -= 2; return s;
}
const keep = (p) => ({ u: p.u, b: p.by, l: p.lic, p: p.pg, y: p.y });
async function charPhotos(id) {
  const c = CHARS.get(id), S = faceStore(), k = 'c:' + id; if (S[k]) return S[k].L.filter((p) => !badFaces().has(p.u));
  let L = [], net = 0; const add = (r, own) => { r.forEach((p) => { p.s = photoScore(p, id) + Math.random() * .9; if (own && !charRx.find((x) => x.id === id).r.test(p.t)) p.s = -9; if (p.s > -2 && !L.some((x) => x.u === p.u)) L.push(p); }); };
  try { add(await commons(`incategory:"${c.cats.join('|')}" filetype:bitmap`, 50)); } catch (e) { net++; }
  if (L.filter((p) => p.s >= 0).length < 2) try { add(await commons(c.find + ' filetype:bitmap', 30), true); } catch (e) { net++; }
  if (net === 2) throw new Error('net');
  L.sort((a, b) => b.s - a.s); if (L.length && L[0].s >= 1.5) L = L.filter((p) => p.s >= 1.5);   // goede foto's genoeg? Dan geen groepsfoto's
  L = L.slice(0, 6).map(keep); if (!net || L.length) { S[k] = { at: Date.now(), L }; faceSave(); } return L;
}
async function dzPhoto(name) {
  const S = faceStore(), k = 'd:' + norm(name); if (S[k]) return S[k].L[0] || null;
  const d = await dz('/search/artist', { q: name, limit: 6 }); const h = ((d && d.data) || []).filter((a) => norm(a.name) === norm(name)).sort((a, b) => (b.nb_fan || 0) - (a.nb_fan || 0))[0];
  const u = h && (h.picture_big || h.picture_medium), ok = u && !/\/artist\/\/|\/images\/artist\/(\d+x|$)/.test(u); const L = ok ? [{ u, b: 'Deezer', l: '', p: h.link || '', y: 0 }] : []; S[k] = { at: Date.now(), L }; faceSave(); return L[0] || null;
}
/* artiest: foto van rond het jaar van het liedje, als die er is */
async function yearPhoto(a, year) {
  if (!a.cat && toks(a.n).length < 2) return null; const S = faceStore(), b = Math.round(year / 4) * 4, k = 'y:' + a.k + ':' + b; let L;
  if (S[k]) L = S[k].L; else {
    const base = a.cat || a.n, ys = []; for (let d = 0; d <= 4; d++) ys.push(...(d ? [b - d, b + d] : [b]));
    const r = await commons(`incategory:"${ys.map((y) => base + ' in ' + y).join('|')}" filetype:bitmap`, 40).catch(() => null), r2 = a.cat ? [] : await commons(`intitle:"${a.n}" filetype:bitmap`, 50).catch(() => null); if (!r && (a.cat || !r2)) return null;
    L = (r || []).concat(r2 || []).filter((p) => norm(p.t).includes(a.k) && p.y && Math.abs(p.y - year) <= 5).map((p) => { const rest = norm(p.t).replace(a.k, ' '); p.s = photoScore(Object.assign({}, p, { t: rest })) + (norm(p.t).startsWith(a.k) ? 1 : 0) - Math.abs(p.y - year) * .25; return p; }).filter((p) => p.s >= 2).sort((x, y) => y.s - x.s).slice(0, 4).map(keep);
    S[k] = { at: Date.now(), L }; faceSave();
  }
  L = L.filter((p) => !badFaces().has(p.u)); return L.length ? rnd(L) : null;
}
async function artPhoto(a, year) { const [c, d] = await Promise.all([yearPhoto(a, year).catch(() => null), dzPhoto(a.n).catch(() => null)]); return c || (d && !badFaces().has(d.u) ? d : null); }

/* ---------- een ronde maken ---------- */
const artOf = (name) => { const k = norm(name); for (const g of A_GRP.get(k) || []) { const a = g.L.find((x) => x.k === k); if (a) return a; } return { n: name, k }; };
const cface = (c, p) => ({ id: c.id, n: c.nm[fLg()], sub: c.fm[fLg()], em: c.em, u: p.u, b: p.b, l: p.l, p: p.p });
const aface = (a, p) => ({ id: a.k, n: a.n, sub: p.y ? (fLg() ? 'photo from ' : 'foto uit ') + p.y : '', em: '🎤', u: p.u, b: p.b, l: p.l, p: p.p });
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
const soft = (p, ms) => Promise.race([p.catch(() => null), new Promise((r) => setTimeout(() => r(null), ms))]);
async function gather(list, get, need) { const out = []; let i = 0; while (out.length < need && i < list.length && i < need + 24) { const b = list.slice(i, i + Math.max(4, need - out.length + 2)); i += b.length; (await Promise.all(b.map((x) => soft(get(x), 9000)))).forEach((f) => { if (f && out.length < need && !out.some((o) => o.u === f.u || o.n === f.n)) out.push(f); }); } return out; }
/* liedjes voor deze spelvorm uit de gekozen muziek */
function artPool(P) { P = P.filter((s) => !/[fv]/.test(s.tags || '')); const g = P.filter((s) => A_GRP.has(norm(s.artist))); if (g.length >= 12) return g; const o = P.filter((s) => (aSongs().get(norm(s.artist)) || []).length >= 2 && !/&| x |feat|, /i.test(s.artist)); return o.length >= 8 ? o : SONGS.filter((s) => A_GRP.has(norm(s.artist)) && /[pr]/.test(s.tags)); }
/* o: {kind: film|art|mix, n: aantal foto's, pool, fest: bool, get: (lijst) => liedje met muziek} → {song, faces, options, answer, kind} */
async function makeFace(o) {
  let net = 0;
  for (let j = 0; j < 6; j++) {
    const kind = o.kind === 'mix' ? (!net && Math.random() < .5 ? 'film' : 'art') : o.kind, bl = repBlocked();
    const song = await o.get(kind === 'film' ? CH_SONGS.filter((s) => !bl.has(s.key) && !(faceStore()['c:' + s.ch] && !faceStore()['c:' + s.ch].L.length)) : artPool(o.pool)); if (!song) continue;
    let me = null, L = [];
    try {
      if (kind === 'film') { const c = CHARS.get(song.ch), p = await charPhotos(c.id); if (!p.length) continue; me = cface(c, rnd(p.slice(0, 4))); L = await gather(charRivals(c), async (x) => { const q = await charPhotos(x.id); return q.length ? cface(x, rnd(q.slice(0, 4))) : null; }, o.n - 1); }
      else { const a = artOf(song.artist), p = await artPhoto(a, song.year); if (!p) continue; me = aface(a, p); L = await gather(artRivals(song, o.fest ? o.pool : null), async (x) => { const q = await artPhoto(x, song.year); return q ? aface(x, q) : null; }, o.n - 1); }
    } catch (e) { if (++net >= 3) throw e; continue; }
    if (L.length < 3) continue;
    const faces = shuffle(L.concat([me])); faces.forEach((f) => { try { new Image().src = f.u; } catch (e) {} });
    return { song, kind, faces, options: faces.map((f) => f.n), answer: me.n, me: faces.indexOf(me) };
  }
  if (net) throw new Error('net'); return null;
}
/* halverwege vallen er foute foto's weg; geeft de plaatsen die verdwijnen */
const faceDrop = (R) => shuffle(R.faces.map((_, i) => i).filter((i) => i !== R.me)).slice(0, Math.floor(R.faces.length / 2));
const faceBig = (u) => String(u || '').replace('/330px-', '/500px-');
const faceBy = (f) => [f.b, f.l].filter(Boolean).join(' · ');
