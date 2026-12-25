/* Draaitafel: alle liedjes. Dit bestand bevat alleen de lijsten; het spel zelf staat in index.html.

   RAW      Titel|Artiest|Jaar|tags            (film & serie: Titel|Artiest|Jaar|tags|Bron~Source)
            genres: p pop, r rock, d dance, x feest, h hiphop/r&b, m metal, n nederlandstalig, b belgisch, f film, v tv
            pakketten: e eurovisie, z zomer, o one-hit wonders, t tijdloos, k kerst
            (alle tags staan in index.html bij GENRES en PACKS)
   ESC_RAW  Titel|Artiest|Jaar|Land|W          (W = winnaar van dat jaar)

   Een nummer toevoegen = een regel toevoegen. Geen backtick (`), backslash of ${ in een regel gebruiken. */
const RAW=`
Heigh-Ho|The Dwarf Chorus|1937|gfW|Sneeuwwitje~Snow White
Some Day My Prince Will Come|Adriana Caselotti|1937|Wfg|Sneeuwwitje~Snow White
Whistle While You Work|Adriana Caselotti|1937|gfW|Sneeuwwitje~Snow White
Y'a d'la joie|Charles Trenet|1938|q
Over the Rainbow|Judy Garland|1939|f|De Tovenaar van Oz~The Wizard of Oz
Hi-Diddle-Dee-Dee (An Actor's Life for Me)|Walter Catlett|1940|Wfg|Pinokkio~Pinocchio
I've Got No Strings|Dickie Jones|1940|Wfg|Pinokkio~Pinocchio
When You Wish Upon a Star|Cliff Edwards|1940|gfW|Pinokkio~Pinocchio
Baby Mine|Betty Noyes|1941|Wfg|Dumbo
As Time Goes By|Dooley Wilson|1942|f|Casablanca
White Christmas|Bing Crosby|1942|pk
Have Yourself a Merry Little Christmas|Judy Garland|1944|pk
La Mer|Charles Trenet|1946|q
Petit papa Noël|Tino Rossi|1946|qk
Douce France|Charles Trenet|1947|q
La vie en rose|Édith Piaf|1947|q
Les feuilles mortes|Yves Montand|1949|q
Rudolph the Red-Nosed Reindeer|Gene Autry|1949|pkg
The Third Man Theme|Anton Karas|1949|f|The Third Man
A Dream Is a Wish Your Heart Makes|Ilene Woods|1950|Wfg|Assepoester~Cinderella
Bibbidi-Bobbidi-Boo|Verna Felton|1950|gfW|Assepoester~Cinderella
Cielito lindo|Trio Los Panchos|1950|l
Dream a Little Dream of Me|Ella Fitzgerald & Louis Armstrong|1950|pR
Frosty the Snowman|Gene Autry|1950|fgk
L'hymne à l'amour|Édith Piaf|1950|q
Mona Lisa|Nat King Cole|1950|pR
Tennessee Waltz|Patti Page|1950|c
Hey, Good Lookin'|Hank Williams|1951|c
Padam... padam...|Édith Piaf|1951|q
The Unbirthday Song|Ed Wynn & Jerry Colonna|1951|Wfg|Alice in Wonderland
Unforgettable|Nat King Cole|1951|pR
De lichtjes van de Schelde|Bobbejaan Schoepen|1952|nb
Jambalaya (On the Bayou)|Hank Williams|1952|c
Singin' in the Rain|Gene Kelly|1952|f|Singin' in the Rain
Never Smile at a Crocodile|Disney Studio Chorus|1953|Wfg|Peter Pan
Santa Baby|Eartha Kitt|1953|pk
That's Amore|Dean Martin|1953|l
The Second Star to the Right|The Jud Conlon Chorus|1953|Wfg|Peter Pan
You Can Fly! You Can Fly! You Can Fly!|The Jud Conlon Chorus|1953|Wfg|Peter Pan
Your Cheatin' Heart|Hank Williams|1953|c
Matilda|Harry Belafonte|1953|pl
Earth Angel|The Penguins|1954|sR
I Got a Woman|Ray Charles|1954|s
Mambo Italiano|Rosemary Clooney|1954|l
Mr. Sandman|The Chordettes|1954|pR
Rock Around the Clock|Bill Haley & His Comets|1954|xrR
Sh-Boom|The Chords|1954|sR
Shake, Rattle and Roll|Bill Haley & His Comets|1954|rR
Smile|Nat King Cole|1954|pR
Sway|Dean Martin|1954|l
Hernando's Hideaway|Archie Bleyer|1954|p
Papa Loves Mambo|Perry Como|1954|pl
Ain't That a Shame|Fats Domino|1955|rR
Bella Notte|George Givot|1955|Wfg|Lady en de Vagebond~Lady and the Tramp
Bij ons in de Jordaan|Johnny Jordaan|1955|n
Bo Diddley|Bo Diddley|1955|rR
Folsom Prison Blues|Johnny Cash|1955|c
Geef mij maar Amsterdam|Johnny Jordaan|1955|n
He's a Tramp|Peggy Lee|1955|gfW|Lady en de Vagebond~Lady and the Tramp
Love and Marriage|Frank Sinatra|1955|v|Married... with Children
Maybellene|Chuck Berry|1955|rR
Only You (And You Alone)|The Platters|1955|sR
Sixteen Tons|Tennessee Ernie Ford|1955|cR
The Great Pretender|The Platters|1955|sR
The Siamese Cat Song|Peggy Lee|1955|Wfg|Lady en de Vagebond~Lady and the Tramp
Tutti Frutti|Little Richard|1955|rR
Cherry Pink (and Apple Blossom White)|Pérez Prado|1955|l
The Yellow Rose of Texas|Mitch Miller|1955|p
Unchained Melody|Les Baxter|1955|pa
Bambino|Dalida|1956|q
Be-Bop-a-Lula|Gene Vincent|1956|rR
Blue Suede Shoes|Elvis Presley|1956|rR
Blue Suede Shoes|Carl Perkins|1956|rR
Blueberry Hill|Fats Domino|1956|rR
Buona sera|Louis Prima|1956|l
Bésame mucho|Trio Los Panchos|1956|l
Day-O (The Banana Boat Song)|Harry Belafonte|1956|f|Beetlejuice
Don't Be Cruel|Elvis Presley|1956|rR
Hallelujah I Love Her So|Ray Charles|1956|s
Heartbreak Hotel|Elvis Presley|1956|rR
Hound Dog|Elvis Presley|1956|rR
I Walk the Line|Johnny Cash|1956|c
I've Got You Under My Skin|Frank Sinatra|1956|pR
Just a Gigolo / I Ain't Got Nobody|Louis Prima|1956|l
Long Tall Sally|Little Richard|1956|rR
Love Me Tender|Elvis Presley|1956|pRa
Quand on n'a que l'amour|Jacques Brel|1956|qb
Que Sera, Sera (Whatever Will Be, Will Be)|Doris Day|1956|pR
Refrain|Lys Assia|1956|pe
Roll Over Beethoven|Chuck Berry|1956|rR
See You Later, Alligator|Bill Haley & His Comets|1956|rR
Tutti Frutti|Pat Boone|1956|pR
Why Do Fools Fall in Love|Frankie Lymon & the Teenagers|1956|sR
In the Still of the Night|The Five Satins|1956|sa
Honky Tonk|Bill Doggett|1956|s
I Put a Spell on You|Screamin' Jay Hawkins|1956|rs
Fever|Little Willie John|1956|s
Banana Boat (Day-O)|Harry Belafonte|1956|pxz
Heimweh|Freddy Quinn|1956|j
All Shook Up|Elvis Presley|1957|rR
At the Hop|Danny & the Juniors|1957|rR
Blue Christmas|Elvis Presley|1957|pk
Bye Bye Love|The Everly Brothers|1957|rR
Catch a Falling Star|Perry Como|1957|pR
Diana|Paul Anka|1957|pR
Everyday|Buddy Holly|1957|rR
Great Balls of Fire|Jerry Lee Lewis|1957|rR
Have Yourself a Merry Little Christmas|Frank Sinatra|1957|pk
Jailhouse Rock|Elvis Presley|1957|rR
Jingle Bell Rock|Bobby Helms|1957|pk
Little Darlin'|The Diamonds|1957|rR
Love Letters in the Sand|Pat Boone|1957|pR
Lucille|Little Richard|1957|rR
Net als toen|Corry Brokken|1957|ne
Peggy Sue|Buddy Holly|1957|rR
Reet Petite|Jackie Wilson|1957|sR
Rock and Roll Music|Chuck Berry|1957|rR
That'll Be the Day|The Crickets|1957|rR
Tulpen uit Amsterdam|Herman Emmink|1957|n
Twee motten|Dorus|1957|n
Wake Up Little Susie|The Everly Brothers|1957|rR
Walkin' After Midnight|Patsy Cline|1957|c
Whole Lotta Shakin' Goin' On|Jerry Lee Lewis|1957|rR
Teddy Bear|Elvis Presley|1957|rp
You Send Me|Sam Cooke|1957|sa
School Day|Chuck Berry|1957|r
Island in the Sun|Harry Belafonte|1957|pz
Tammy|Debbie Reynolds|1957|pa
Young Love|Tab Hunter|1957|p
Butterfly|Andy Williams|1957|p
Searchin'|The Coasters|1957|rs
Silhouettes|The Rays|1957|p
Oh, Boy!|The Crickets|1957|r
Maybe|The Chantels|1957|s
Ik zou wel eens willen weten|Jules de Corte|1957|n
All I Have to Do Is Dream|The Everly Brothers|1958|pR
Bird Dog|The Everly Brothers|1958|rR
C'mon Everybody|Eddie Cochran|1958|rR
Chantilly Lace|The Big Bopper|1958|rR
Come Fly with Me|Frank Sinatra|1958|pR
Donna|Ritchie Valens|1958|pR
Dors, mon amour|André Claveau|1958|qe
Fever|Peggy Lee|1958|pR
Get a Job|The Silhouettes|1958|sR
Good Golly, Miss Molly|Little Richard|1958|rR
Johnny B. Goode|Chuck Berry|1958|rR
La Bamba|Ritchie Valens|1958|lrR
Le poinçonneur des Lilas|Serge Gainsbourg|1958|q
Lollipop|The Chordettes|1958|pR
Lonely Teardrops|Jackie Wilson|1958|sR
Magic Moments|Perry Como|1958|pR
My Baby Just Cares for Me|Nina Simone|1958|s
Nel blu dipinto di blu|Domenico Modugno|1958|pe
Poor Little Fool|Ricky Nelson|1958|rR
Quizás, quizás, quizás|Nat King Cole|1958|l
Rave On|Buddy Holly|1958|rR
Rockin' Around the Christmas Tree|Brenda Lee|1958|pk
Rockin' Robin|Bobby Day|1958|rR
Rumble|Link Wray|1958|rR
Run Rudolph Run|Chuck Berry|1958|pkr
Smoke Gets in Your Eyes|The Platters|1958|sR
Splish Splash|Bobby Darin|1958|rR
Stagger Lee|Lloyd Price|1958|sR
Summertime Blues|Eddie Cochran|1958|rR
Sweet Little Sixteen|Chuck Berry|1958|rR
Tequila|The Champs|1958|lxrR
Volare|Domenico Modugno|1958|pel
Volare|Dean Martin|1958|pR
Yakety Yak|The Coasters|1958|rR
Zuiderzeeballade|Sylvain Poons & Oetze Verschoor|1958|n
Tom Dooley|The Kingston Trio|1958|c
Patricia|Pérez Prado|1958|l
To Know Him Is to Love Him|The Teddy Bears|1958|pa
Who's Sorry Now?|Connie Francis|1958|p
Stupid Cupid|Connie Francis|1958|p
Carolina Moon|Connie Francis|1958|p
Hard Headed Woman|Elvis Presley|1958|r
King Creole|Elvis Presley|1958|r
Witch Doctor|David Seville|1958|pxg
The Purple People Eater|Sheb Wooley|1958|px
Move It|Cliff Richard|1958|r
Since I Don't Have You|The Skyliners|1958|pa
Breathless|Jerry Lee Lewis|1958|r
High School Confidential|Jerry Lee Lewis|1958|r
Lonesome Town|Ricky Nelson|1958|pa
Beyond the Sea|Bobby Darin|1959|pR
Café zonder bier|Bobbejaan Schoepen|1959|nbx
Charlie Brown|The Coasters|1959|rR
Dream Lover|Bobby Darin|1959|pR
Een beetje|Teddy Scholten|1959|ne
El Paso|Marty Robbins|1959|c
La valse à mille temps|Jacques Brel|1959|qb
Let It Snow! Let It Snow! Let It Snow!|Dean Martin|1959|pk
Lonely Boy|Paul Anka|1959|pR
Love Potion No. 9|The Clovers|1959|sR
Mack the Knife|Bobby Darin|1959|pR
Milord|Édith Piaf|1959|q
Ne me quitte pas|Jacques Brel|1959|bqa
Once Upon a Dream|Mary Costa|1959|gfW|Doornroosje~Sleeping Beauty
Personality|Lloyd Price|1959|sR
Poison Ivy|The Coasters|1959|rR
Put Your Head on My Shoulder|Paul Anka|1959|pR
Sea of Love|Phil Phillips|1959|pR
Shout|The Isley Brothers|1959|sx
Tulpen aus Amsterdam|Mieke Telkamp|1959|xj
Venus|Frankie Avalon|1959|pR
What'd I Say|Ray Charles|1959|s
Lipstick on Your Collar|Connie Francis|1959|p
A Big Hunk o' Love|Elvis Presley|1959|r
Living Doll|Cliff Richard|1959|p
There Goes My Baby|The Drifters|1959|sa
Dance with Me|The Drifters|1959|s
Teen Angel|Mark Dinning|1959|p
A Teenager in Love|Dion and the Belmonts|1959|pa
Sleep Walk|Santo & Johnny|1959|r
The Battle of New Orleans|Johnny Horton|1959|c
Oh! Carol|Neil Sedaka|1959|p
Kansas City|Wilbert Harrison|1959|r
Take Five|The Dave Brubeck Quartet|1959|pt
So What|Miles Davis|1959|p
Petite fleur|Chris Barber's Jazz Band|1959|p
Running Bear|Johnny Preston|1959|r
Handy Man|Jimmy Jones|1959|s
Sweet Nothin's|Brenda Lee|1959|p
Money (That's What I Want)|Barrett Strong|1959|s
Ain't That a Kick in the Head?|Dean Martin|1960|pR
At Last|Etta James|1960|has
Daar bij die molen|Willy Alberti|1960|n
Georgia on My Mind|Ray Charles|1960|hs
It's Now or Never|Elvis Presley|1960|pR
Non, je ne regrette rien|Édith Piaf|1960|pq
Only the Lonely|Roy Orbison|1960|prR
Save the Last Dance for Me|The Drifters|1960|psR
Sinterklaas kapoentje|Kinderkoor|1960|gn
The Twist|Chubby Checker|1960|px
Tom Pillibi|Jacqueline Boyer|1960|qe
Where Have All the Flowers Gone?|Pete Seeger|1960|c
Wonderful World|Sam Cooke|1960|hs
Zie ginds komt de stoomboot|Kinderkoor|1960|gn
Calendar Girl|Neil Sedaka|1960|p
Are You Lonesome Tonight?|Elvis Presley|1960|pa
Stuck on You|Elvis Presley|1960|r
Wooden Heart|Elvis Presley|1960|p
Cathy's Clown|The Everly Brothers|1960|p
When Will I Be Loved|The Everly Brothers|1960|p
Apache|The Shadows|1960|r
Itsy Bitsy Teenie Weenie Yellow Polka Dot Bikini|Brian Hyland|1960|pxz
Walk, Don't Run|The Ventures|1960|r
Will You Love Me Tomorrow|The Shirelles|1960|sa
Chain Gang|Sam Cooke|1960|s
Shop Around|The Miracles|1960|s
Poetry in Motion|Johnny Tillotson|1960|p
Tell Laura I Love Her|Ray Peterson|1960|pa
I'm Sorry|Brenda Lee|1960|pa
Everybody's Somebody's Fool|Connie Francis|1960|p
Spanish Harlem|Ben E. King|1960|sa
Rubber Ball|Bobby Vee|1960|p
A Sunday Kind of Love|Etta James|1960|sa
Blue Moon|The Marcels|1961|sR
Can't Help Falling in Love|Elvis Presley|1961|pfaR|Blue Hawaii
Crazy|Patsy Cline|1961|c
Cruella de Vil|Bill Lee|1961|gfW|101 Dalmatiërs~101 Dalmatians
Crying|Roy Orbison|1961|rR
Cupid|Sam Cooke|1961|s
Hello Mary Lou|Ricky Nelson|1961|rR
Hit the Road Jack|Ray Charles|1961|hs
I Fall to Pieces|Patsy Cline|1961|c
Jump in the Line (Shake, Senora)|Harry Belafonte|1961|x
Kom van dat dak af|Peter Koelewijn|1961|n
Let's Twist Again|Chubby Checker|1961|px
Marieke|Jacques Brel|1961|bq
Moon River|Audrey Hepburn|1961|f|Breakfast at Tiffany's
Nous les amoureux|Jean-Claude Pascal|1961|qe
Please Mr. Postman|The Marvelettes|1961|s
Retiens la nuit|Johnny Hallyday|1961|q
Runaround Sue|Dion|1961|prR
Stand by Me|Ben E. King|1961|htsafR|Stand by Me
The Christmas Song|Nat King Cole|1961|pk
The Lion Sleeps Tonight|The Tokens|1961|pf
The Wanderer|Dion|1961|rR
Unchain My Heart|Ray Charles|1961|hs
La Paloma|Freddy Quinn|1961|j
Happy Birthday Sweet Sixteen|Neil Sedaka|1961|p
My Favorite Things|John Coltrane|1961|p
Little Sister|Elvis Presley|1961|r
Kon-Tiki|The Shadows|1961|r
Runaway|Del Shannon|1961|rt
Take Good Care of My Baby|Bobby Vee|1961|p
Running Scared|Roy Orbison|1961|ra
Quarter to Three|Gary U.S. Bonds|1961|r
Michael (Row the Boat Ashore)|The Highwaymen|1961|c
Mother-in-Law|Ernie K-Doe|1961|s
Big Bad John|Jimmy Dean|1961|c
Moliendo café|Hugo Blanco|1961|l
Midnight in Moscow|Kenny Ball|1961|p
Stranger on the Shore|Acker Bilk|1961|p
The Young Ones|Cliff Richard|1961|p
Sukiyaki|Kyu Sakamoto|1961|po
Aan de Amsterdamse grachten|Wim Sonneveld|1962|n
Belles! Belles! Belles!|Claude François|1962|q
Big Girls Don't Cry|The Four Seasons|1962|p
Brandend zand|Anneke Grönloh|1962|n
Do You Love Me|The Contours|1962|pxf|Dirty Dancing
Green Onions|Booker T. & the M.G.'s|1962|hs
Hey! Baby|Bruce Channel|1962|f|Dirty Dancing
I Left My Heart in San Francisco|Tony Bennett|1962|pR
Ik hou van u|Will Tura|1962|nba
James Bond Theme|Monty Norman|1962|f|James Bond: Dr. No
Le Plat Pays|Jacques Brel|1962|bq
Le temps de l'amour|Françoise Hardy|1962|q
Les bourgeois|Jacques Brel|1962|qb
Love Me Do|The Beatles|1962|p
Misirlou|Dick Dale & His Del-Tones|1962|f|Pulp Fiction
Moon River|Andy Williams|1962|pR
Paradiso|Anneke Grönloh|1962|n
Return to Sender|Elvis Presley|1962|rR
Sherry|The Four Seasons|1962|p
The Loco-Motion|Little Eva|1962|p
Tous les garçons et les filles|Françoise Hardy|1962|pq
Twist and Shout|The Isley Brothers|1962|sR
Twistin' the Night Away|Sam Cooke|1962|s
Un premier amour|Isabelle Aubret|1962|qe
Breaking Up Is Hard to Do|Neil Sedaka|1962|p
Good Luck Charm|Elvis Presley|1962|p
Sealed with a Kiss|Brian Hyland|1962|pa
Dream Baby|Roy Orbison|1962|r
Wonderful Land|The Shadows|1962|r
Bachelor Boy|Cliff Richard|1962|p
You've Really Got a Hold on Me|The Miracles|1962|s
Bring It On Home to Me|Sam Cooke|1962|s
Having a Party|Sam Cooke|1962|s
I Can't Stop Loving You|Ray Charles|1962|sa
Telstar|The Tornados|1962|r
Johnny Angel|Shelley Fabares|1962|p
He's a Rebel|The Crystals|1962|p
Monster Mash|Bobby Pickett|1962|px
Surfin' Safari|The Beach Boys|1962|rz
Palisades Park|Freddy Cannon|1962|r
Mashed Potato Time|Dee Dee Sharp|1962|s
Up on the Roof|The Drifters|1962|s
Something's Got a Hold on Me|Etta James|1962|s
Be My Baby|The Ronettes|1963|pf|Dirty Dancing
Blowin' in the Wind|Bob Dylan|1963|c
Blue Velvet|Bobby Vinton|1963|p
Christmas (Baby Please Come Home)|Darlene Love|1963|pk
Da Doo Ron Ron|The Crystals|1963|p
Dansevise|Grethe & Jørgen Ingmann|1963|pe
Doctor Who Theme|Ron Grainer|1963|v|Doctor Who
Eenzaam zonder jou|Will Tura|1963|nb
From Russia with Love|Matt Monro|1963|f|James Bond: From Russia with Love
Heat Wave|Martha and the Vandellas|1963|s
I Want to Hold Your Hand|The Beatles|1963|pr
If I Had a Hammer|Trini Lopez|1963|c
Ik ben zo eenzaam zonder jou|Will Tura|1963|nb
It's the Most Wonderful Time of the Year|Andy Williams|1963|pk
La Javanaise|Serge Gainsbourg|1963|q
Little Saint Nick|The Beach Boys|1963|pk
Mathilde|Jacques Brel|1963|qb
Please Please Me|The Beatles|1963|p
Ring of Fire|Johnny Cash|1963|pc
Ritme van de regen|Rob de Nijs|1963|n
Rote Lippen soll man küssen|Cliff Richard|1963|xj
Sans toi ma mie|Adamo|1963|qb
Schuld war nur der Bossa Nova|Manuela|1963|xj
She Loves You|The Beatles|1963|p
Sleigh Ride|The Ronettes|1963|pk
Spiegelbeeld|Willeke Alberti|1963|n
Summer Holiday|Cliff Richard|1963|pz
Surfin' Bird|The Trashmen|1963|f|Full Metal Jacket
Surfin' U.S.A.|The Beach Boys|1963|pzr
The Pink Panther Theme|Henry Mancini|1963|fG|The Pink Panther
Then He Kissed Me|The Crystals|1963|p
Tombe la neige|Adamo|1963|pbq
Twist and Shout|The Beatles|1963|prxf|Ferris Bueller's Day Off
(You're the) Devil in Disguise|Elvis Presley|1963|r
In Dreams|Roy Orbison|1963|ra
Another Saturday Night|Sam Cooke|1963|s
Wipe Out|The Surfaris|1963|rz
Louie Louie|The Kingsmen|1963|rw
Baby I Love You|The Ronettes|1963|p
Walk Like a Man|The Four Seasons|1963|p
It's My Party|Lesley Gore|1963|p
You Don't Own Me|Lesley Gore|1963|p
One Fine Day|The Chiffons|1963|p
He's So Fine|The Chiffons|1963|p
My Boyfriend's Back|The Angels|1963|p
Puff, the Magic Dragon|Peter, Paul and Mary|1963|cg
On Broadway|The Drifters|1963|s
Cry Baby|Garnet Mimms|1963|s
Pride and Joy|Marvin Gaye|1963|s
Can I Get a Witness|Marvin Gaye|1963|s
Fingertips|Stevie Wonder|1963|s
I Only Want to Be with You|Dusty Springfield|1963|p
Surfer Girl|The Beach Boys|1963|ra
From Me to You|The Beatles|1963|p
I Saw Her Standing There|The Beatles|1963|r
All My Loving|The Beatles|1963|p
Sweets for My Sweet|The Searchers|1963|p
Glad All Over|The Dave Clark Five|1963|p
You'll Never Walk Alone|Gerry & The Pacemakers|1963|px
How Do You Do It?|Gerry & The Pacemakers|1963|p
Just One Look|Doris Troy|1963|s
Mijn dagboek|Willeke Alberti|1963|n
Ik heb eerbied voor jouw grijze haren|Gert Timmerman|1963|n
For Me Formidable|Charles Aznavour|1963|q
A Change Is Gonna Come|Sam Cooke|1964|hs
A Hard Day's Night|The Beatles|1964|prw
A Spoonful of Sugar|Julie Andrews|1964|fgW|Mary Poppins
All Day and All of the Night|The Kinks|1964|rw
Amsterdam|Jacques Brel|1964|bq
Baby Love|The Supremes|1964|hs
Can't Buy Me Love|The Beatles|1964|p
Chapel of Love|The Dixie Cups|1964|p
Chim Chim Cher-ee|Dick Van Dyke|1964|gfW|Mary Poppins
Chérie|Eddy Wally|1964|nb
Dancing in the Street|Martha and the Vandellas|1964|hs
Don't Worry Baby|The Beach Boys|1964|f|Cocktail
Downtown|Petula Clark|1964|p
Everybody Loves Somebody|Dean Martin|1964|pR
Feed the Birds (Tuppence a Bag)|Julie Andrews|1964|Wfg|Mary Poppins
Fly Me to the Moon|Frank Sinatra|1964|pR
Gloria|Them|1964|rw
Goldfinger|Shirley Bassey|1964|f|James Bond: Goldfinger
Hello, Dolly!|Louis Armstrong|1964|pR
Hier encore|Charles Aznavour|1964|q
Holly Jolly Christmas|Burl Ives|1964|pk
House of the Rising Sun|The Animals|1964|rw
I Get Around|The Beach Boys|1964|p
Leader of the Pack|The Shangri-Las|1964|p
Les filles du bord de mer|Adamo|1964|qb
Let's Go Fly a Kite|Dick Van Dyke|1964|Wfg|Mary Poppins
Mon amie la rose|Françoise Hardy|1964|q
My Girl|The Temptations|1964|hsa
My Guy|Mary Wells|1964|hs
Non ho l'età|Gigliola Cinquetti|1964|pe
Oh, Pretty Woman|Roy Orbison|1964|prwfR|Pretty Woman
Shout|Lulu|1964|px
Supercalifragilisticexpialidocious|Julie Andrews|1964|fgW|Mary Poppins
The Addams Family Theme|Vic Mizzy|1964|v|The Addams Family
The Girl from Ipanema|Stan Getz & Astrud Gilberto|1964|l
The House of the Rising Sun|The Animals|1964|rtw
The Times They Are a-Changin'|Bob Dylan|1964|c
The Way You Look Tonight|Frank Sinatra|1964|pR
The Wild Rover|The Dubliners|1964|c
Under the Boardwalk|The Drifters|1964|pzsR
Vous permettez, Monsieur ?|Adamo|1964|qb
Walk On By|Dionne Warwick|1964|s
Where Did Our Love Go|The Supremes|1964|hs
You Never Can Tell|Chuck Berry|1964|frRw|Pulp Fiction
You Really Got Me|The Kinks|1964|rw
Viva Las Vegas|Elvis Presley|1964|r
Rag Doll|The Four Seasons|1964|p
Fun, Fun, Fun|The Beach Boys|1964|rz
I Feel Fine|The Beatles|1964|p
And I Love Her|The Beatles|1964|pa
Eight Days a Week|The Beatles|1964|p
Not Fade Away|The Rolling Stones|1964|r
It's All Over Now|The Rolling Stones|1964|r
Time Is on My Side|The Rolling Stones|1964|r
Do Wah Diddy Diddy|Manfred Mann|1964|p
Needles and Pins|The Searchers|1964|p
Bits and Pieces|The Dave Clark Five|1964|p
Ferry Cross the Mersey|Gerry & The Pacemakers|1964|p
Anyone Who Had a Heart|Cilla Black|1964|pa
You're My World|Cilla Black|1964|pa
Have I the Right?|The Honeycombs|1964|p
I'm into Something Good|Herman's Hermits|1964|p
She's Not There|The Zombies|1964|r
Baby Please Don't Go|Them|1964|r
Don't Throw Your Love Away|The Searchers|1964|p
Remember (Walkin' in the Sand)|The Shangri-Las|1964|p
Come See About Me|The Supremes|1964|s
The Way You Do the Things You Do|The Temptations|1964|s
How Sweet It Is (To Be Loved by You)|Marvin Gaye|1964|s
You've Lost That Lovin' Feelin'|The Righteous Brothers|1964|sa
Yeh Yeh|Georgie Fame|1964|p
De winter was lang|Willeke Alberti|1964|n
Laisse tomber les filles|France Gall|1964|q
(I Can't Get No) Satisfaction|The Rolling Stones|1965|rtw
Aline|Christophe|1965|pq
Barbara Ann|The Beach Boys|1965|px
California Dreamin'|The Mamas & the Papas|1965|prw
California Girls|The Beach Boys|1965|pz
Capri c'est fini|Hervé Vilard|1965|q
Day Tripper|The Beatles|1965|p
Do-Re-Mi|Julie Andrews|1965|fg|The Sound of Music
Don't Let Me Be Misunderstood|The Animals|1965|rw
Feeling Good|Nina Simone|1965|s
Get Off of My Cloud|The Rolling Stones|1965|rw
Help!|The Beatles|1965|prw
I Can't Help Myself (Sugar Pie Honey Bunch)|Four Tops|1965|hs
I Feel Good|James Brown|1965|s
I Got You (I Feel Good)|James Brown|1965|hs
I Got You Babe|Sonny & Cher|1965|p
Il Silenzio|Nini Rosso|1965|po
In the Midnight Hour|Wilson Pickett|1965|hs
It's Not Unusual|Tom Jones|1965|p
King of the Road|Roger Miller|1965|c
L-O-V-E|Nat King Cole|1965|pR
La Bohème|Charles Aznavour|1965|pq
Lara's Theme|Maurice Jarre|1965|f|Doctor Zhivago
Like a Rolling Stone|Bob Dylan|1965|rtcw
Marmor, Stein und Eisen bricht|Drafi Deutscher|1965|xj
Meisje van 16|Boudewijn de Groot|1965|n
Mijn vlakke land|Jacques Brel|1965|nb
Mirza|Nino Ferrer|1965|q
Mr. Tambourine Man|The Byrds|1965|rwc
Mr. Tambourine Man|Bob Dylan|1965|c
My Favorite Things|Julie Andrews|1965|f|The Sound of Music
My Generation|The Who|1965|rw
Nowhere to Run|Martha and the Vandellas|1965|s
Papa's Got a Brand New Bag|James Brown|1965|hs
Poupée de cire, poupée de son|France Gall|1965|peq
Rescue Me|Fontella Bass|1965|s
Shotgun|Jr. Walker & the All Stars|1965|s
Stop! In the Name of Love|The Supremes|1965|hs
The Sound of Silence|Simon & Garfunkel|1965|ptcf|The Graduate
The Tracks of My Tears|Smokey Robinson & The Miracles|1965|h
The Tracks of My Tears|The Miracles|1965|s
Thunderball|Tom Jones|1965|f|James Bond: Thunderball
Ticket to Ride|The Beatles|1965|p
Tracks of My Tears|Smokey Robinson & The Miracles|1965|s
Turn! Turn! Turn!|The Byrds|1965|rwc
Unchained Melody|The Righteous Brothers|1965|pfa|Ghost
Uptight (Everything's Alright)|Stevie Wonder|1965|hs
We Gotta Get Out of This Place|The Animals|1965|rw
Yesterday|The Beatles|1965|ptarw
Help Me, Rhonda|The Beach Boys|1965|r
Norwegian Wood|The Beatles|1965|p
In My Life|The Beatles|1965|pa
Michelle|The Beatles|1965|pa
Drive My Car|The Beatles|1965|r
We Can Work It Out|The Beatles|1965|p
Nowhere Man|The Beatles|1965|p
Girl|The Beatles|1965|p
The Last Time|The Rolling Stones|1965|r
As Tears Go By|The Rolling Stones|1965|ra
Tell Her No|The Zombies|1965|r
Here Comes the Night|Them|1965|r
Tired of Waiting for You|The Kinks|1965|r
Back in My Arms Again|The Supremes|1965|s
It's the Same Old Song|Four Tops|1965|s
Ain't That Peculiar|Marvin Gaye|1965|s
Mr. Pitiful|Otis Redding|1965|s
I've Been Loving You Too Long|Otis Redding|1965|sa
Keep on Running|The Spencer Davis Group|1965|r
What the World Needs Now Is Love|Jackie DeShannon|1965|pa
You Were on My Mind|We Five|1965|p
Catch the Wind|Donovan|1965|c
All I Really Want to Do|Cher|1965|p
Eve of Destruction|Barry McGuire|1965|c
I Fought the Law|The Bobby Fuller Four|1965|r
Wooly Bully|Sam the Sham & the Pharaohs|1965|rx
Hang On Sloopy|The McCoys|1965|r
Do You Believe in Magic|The Lovin' Spoonful|1965|p
For Your Love|The Yardbirds|1965|r
Heart Full of Soul|The Yardbirds|1965|r
Make It Easy on Yourself|The Walker Brothers|1965|pa
Ballad of a Thin Man|Bob Dylan|1965|r
Subterranean Homesick Blues|Bob Dylan|1965|r
It's My Life|The Animals|1965|r
Wasted Words|The Motions|1965|r
Ain't Too Proud to Beg|The Temptations|1966|hs
Bang Bang (My Baby Shot Me Down)|Nancy Sinatra|1966|f|Kill Bill
Batman Theme|Neal Hefti|1966|vG|Batman (tv-serie)~Batman (TV series)
Ces gens-là|Jacques Brel|1966|qb
Eleanor Rigby|The Beatles|1966|prw
Et moi, et moi, et moi|Jacques Dutronc|1966|q
For What It's Worth|Buffalo Springfield|1966|rw
Get Ready|The Temptations|1966|hs
Gimme Some Lovin'|The Spencer Davis Group|1966|rw
God Only Knows|The Beach Boys|1966|p
Good Vibrations|The Beach Boys|1966|pzrw
Guantanamera|The Sandpipers|1966|l
Hey Joe|Jimi Hendrix|1966|rw
Hey Joe|The Jimi Hendrix Experience|1966|rw
Hold On, I'm Comin'|Sam & Dave|1966|s
I'm a Believer|The Monkees|1966|p
It's a Man's Man's Man's World|James Brown|1966|hs
Ja zuster nee zuster|Hetty Blok|1966|n
Knock on Wood|Eddie Floyd|1966|hs
Land of 1000 Dances|Wilson Pickett|1966|hxs
Les cactus|Jacques Dutronc|1966|q
Les Cornichons|Nino Ferrer|1966|q
Les playboys|Jacques Dutronc|1966|q
Mas que nada|Sérgio Mendes & Brasil '66|1966|l
Mellow Yellow|Donovan|1966|p
Merci, Chérie|Udo Jürgens|1966|pe
Monday, Monday|The Mamas & the Papas|1966|p
Mustang Sally|Wilson Pickett|1966|hs
Noir c'est noir|Johnny Hallyday|1966|q
Paint It Black|The Rolling Stones|1966|rtw
Reach Out I'll Be There|Four Tops|1966|hs
River Deep – Mountain High|Ike & Tina Turner|1966|s
Sammy|Ramses Shaffy|1966|n
Scarborough Fair/Canticle|Simon & Garfunkel|1966|c
Sloop John B|The Beach Boys|1966|p
Star Trek Theme|Alexander Courage|1966|v|Star Trek
Strangers in the Night|Frank Sinatra|1966|pR
Summer in the City|The Lovin' Spoonful|1966|rzw
Sunny Afternoon|The Kinks|1966|rzw
Sunshine Superman|Donovan|1966|p
That's Life|Frank Sinatra|1966|pR
The Good, the Bad and the Ugly|Ennio Morricone|1966|f|The Good, the Bad and the Ugly
Theme from Mission: Impossible|Lalo Schifrin|1966|v
These Boots Are Made for Walkin'|Nancy Sinatra|1966|p
Try a Little Tenderness|Otis Redding|1966|hs
Verdronken vlinder|Boudewijn de Groot|1966|n
Welterusten mijnheer de president|Boudewijn de Groot|1966|n
When a Man Loves a Woman|Percy Sledge|1966|sa
Wild Thing|The Troggs|1966|rw
Wouldn't It Be Nice|The Beach Boys|1966|prw
Yellow Submarine|The Beatles|1966|prw
You Can't Hurry Love|The Supremes|1966|hs
You Keep Me Hangin' On|The Supremes|1966|hs
Paperback Writer|The Beatles|1966|r
Here, There and Everywhere|The Beatles|1966|pa
19th Nervous Breakdown|The Rolling Stones|1966|r
Mother's Little Helper|The Rolling Stones|1966|r
Under My Thumb|The Rolling Stones|1966|r
Lady Jane|The Rolling Stones|1966|ra
Pretty Flamingo|Manfred Mann|1966|p
No Milk Today|Herman's Hermits|1966|p
Dedicated Follower of Fashion|The Kinks|1966|r
Dead End Street|The Kinks|1966|r
Last Train to Clarksville|The Monkees|1966|p
Standing in the Shadows of Love|Four Tops|1966|s
634-5789|Wilson Pickett|1966|s
You Don't Know Like I Know|Sam & Dave|1966|s
Tell It Like It Is|Aaron Neville|1966|sa
Cool Jerk|The Capitols|1966|s
Barefootin'|Robert Parker|1966|s
Soul and Inspiration|The Righteous Brothers|1966|sa
What Becomes of the Brokenhearted|Jimmy Ruffin|1966|sa
You Don't Have to Say You Love Me|Dusty Springfield|1966|pa
Green, Green Grass of Home|Tom Jones|1966|c
Season of the Witch|Donovan|1966|r
Bang Bang (My Baby Shot Me Down)|Cher|1966|p
Daydream|The Lovin' Spoonful|1966|p
The Sun Ain't Gonna Shine Anymore|The Walker Brothers|1966|pa
Substitute|The Who|1966|r
I'm a Boy|The Who|1966|r
Bus Stop|The Hollies|1966|p
Friday on My Mind|The Easybeats|1966|r
Hanky Panky|Tommy James & the Shondells|1966|r
Just Like a Woman|Bob Dylan|1966|ca
Rainy Day Women #12 & 35|Bob Dylan|1966|r
Homeward Bound|Simon & Garfunkel|1966|c
I Am a Rock|Simon & Garfunkel|1966|c
I Feel Free|Cream|1966|r
Baby, Come Back|The Equals|1966|p
Black Is Black|Los Bravos|1966|p
Tearoom Tango|Wim Sonneveld|1966|n
The Life I Live|Q65|1966|r
Russian Spy and I|The Hunters|1966|r
(You Make Me Feel Like) A Natural Woman|Aretha Franklin|1967|hs
(Your Love Keeps Lifting Me) Higher and Higher|Jackie Wilson|1967|h
A Day in the Life|The Beatles|1967|rtw
A Whiter Shade of Pale|Procol Harum|1967|rtw
Ain't No Mountain High Enough|Marvin Gaye & Tammi Terrell|1967|hsf|Guardians of the Galaxy
Alice's Restaurant Massacree|Arlo Guthrie|1967|c
All You Need Is Love|The Beatles|1967|prw
Break On Through (To the Other Side)|The Doors|1967|rw
Brown Eyed Girl|Van Morrison|1967|p
Can't Take My Eyes Off You|Frankie Valli|1967|pa
Can't Take My Eyes Off You|Andy Williams|1967|pRa
Chain of Fools|Aretha Franklin|1967|hs
Comme d'habitude|Claude François|1967|pq
Emmenez-moi|Charles Aznavour|1967|q
Foxy Lady|Jimi Hendrix|1967|rw
Happy Together|The Turtles|1967|p
Hello, Goodbye|The Beatles|1967|p
I Wan'na Be Like You|Louis Prima|1967|fgW|Het Jungleboek~The Jungle Book
I'd Rather Go Blind|Etta James|1967|s
Inch'Allah|Adamo|1967|bq
Itchycoo Park|Small Faces|1967|rw
Jackson|Johnny Cash & June Carter|1967|c
Land van Maas en Waal|Boudewijn de Groot|1967|n
Light My Fire|The Doors|1967|rwt
Little Wing|The Jimi Hendrix Experience|1967|rw
Mission: Impossible Theme|Lalo Schifrin|1967|fv|Mission: Impossible
Nights in White Satin|The Moody Blues|1967|rtw
Ode to Billie Joe|Bobbie Gentry|1967|c
Penny Lane|The Beatles|1967|prw
People Are Strange|The Doors|1967|rw
Puppet on a String|Sandie Shaw|1967|pe
Purple Haze|Jimi Hendrix|1967|rw
Purple Haze|The Jimi Hendrix Experience|1967|rw
Release Me|Engelbert Humperdinck|1967|p
Respect|Aretha Franklin|1967|hst
Ruby Tuesday|The Rolling Stones|1967|rw
San Francisco (Be Sure to Wear Flowers in Your Hair)|Scott McKenzie|1967|po
So Long, Marianne|Leonard Cohen|1967|c
Somebody to Love|Jefferson Airplane|1967|rw
Someday at Christmas|Stevie Wonder|1967|sk
Somethin' Stupid|Frank Sinatra & Nancy Sinatra|1967|pR
Soul Man|Sam & Dave|1967|hs
Strawberry Fields Forever|The Beatles|1967|prw
Summer Wine|Nancy Sinatra & Lee Hazlewood|1967|pz
Sunshine of Your Love|Cream|1967|rw
Suzanne|Leonard Cohen|1967|c
Sweet Soul Music|Arthur Conley|1967|s
Testament|Boudewijn de Groot|1967|n
The Bare Necessities|Phil Harris|1967|fgW|Het Jungleboek~The Jungle Book
The End|The Doors|1967|f|Apocalypse Now
Trust in Me|Sterling Holloway|1967|Wfg|Het Jungleboek~The Jungle Book
Waterloo Sunset|The Kinks|1967|rw
What a Wonderful World|Louis Armstrong|1967|ptfR|Good Morning, Vietnam
What Christmas Means to Me|Stevie Wonder|1967|sk
Whiskey in the Jar|The Dubliners|1967|c
White Rabbit|Jefferson Airplane|1967|rw
Lucy in the Sky with Diamonds|The Beatles|1967|p
With a Little Help from My Friends|The Beatles|1967|p
When I'm Sixty-Four|The Beatles|1967|p
Magical Mystery Tour|The Beatles|1967|p
I Am the Walrus|The Beatles|1967|p
Let's Spend the Night Together|The Rolling Stones|1967|r
She's a Rainbow|The Rolling Stones|1967|r
Daydream Believer|The Monkees|1967|p
Pleasant Valley Sunday|The Monkees|1967|p
The Happening|The Supremes|1967|s
Reflections|The Supremes|1967|s
Bernadette|Four Tops|1967|s
Walk Away Renée|Four Tops|1967|s
I Wish It Would Rain|The Temptations|1967|s
I Was Made to Love Her|Stevie Wonder|1967|s
Funky Broadway|Wilson Pickett|1967|s
Baby I Love You|Aretha Franklin|1967|s
I Never Loved a Man (The Way I Love You)|Aretha Franklin|1967|sa
Do Right Woman, Do Right Man|Aretha Franklin|1967|s
Cold Sweat|James Brown|1967|s
Tell Mama|Etta James|1967|s
Expressway to Your Heart|Soul Survivors|1967|s
The Letter|The Box Tops|1967|r
I'm a Man|The Spencer Davis Group|1967|r
The Look of Love|Dusty Springfield|1967|pa
To Sir, with Love|Lulu|1967|p
Big Spender|Shirley Bassey|1967|p
The Last Waltz|Engelbert Humperdinck|1967|pa
The Beat Goes On|Sonny & Cher|1967|p
I Can See for Miles|The Who|1967|r
Pictures of Lily|The Who|1967|r
Carrie Anne|The Hollies|1967|p
Bend Me, Shape Me|The American Breed|1967|p
I Think We're Alone Now|Tommy James & the Shondells|1967|p
Massachusetts|Bee Gees|1967|p
To Love Somebody|Bee Gees|1967|pa
New York Mining Disaster 1941|Bee Gees|1967|p
Strange Brew|Cream|1967|r
The Wind Cries Mary|The Jimi Hendrix Experience|1967|r
Fire|The Jimi Hendrix Experience|1967|r
Love Me Two Times|The Doors|1967|r
Alabama Song (Whisky Bar)|The Doors|1967|r
Everlasting Love|Robert Knight|1967|s
Judy in Disguise (With Glasses)|John Fred & His Playboy Band|1967|p
San Franciscan Nights|Eric Burdon & The Animals|1967|r
See Emily Play|Pink Floyd|1967|r
Beestjes|Ronnie & de Ronnies|1967|nx
Zo mooi, zo blond|Jimmy Frey|1967|nb
The Ballad of Bonnie and Clyde|Georgie Fame|1967|p
You Only Live Twice|Nancy Sinatra|1967|f|You Only Live Twice
Sunday Morning|The Velvet Underground|1967|r
Venus in Furs|The Velvet Underground|1967|r
(Sittin' On) The Dock of the Bay|Otis Redding|1968|hts
54-46 That's My Number|Toots and the Maytals|1968|l
54-46 Was My Number|Toots and the Maytals|1968|l
A Little Less Conversation|Elvis Presley|1968|rRw
Ain't Got No, I Got Life|Nina Simone|1968|s
Albatross|Fleetwood Mac|1968|rw
All Along the Watchtower|Jimi Hendrix|1968|rtw
All Along the Watchtower|The Jimi Hendrix Experience|1968|rwt
Black Magic Woman|Fleetwood Mac|1968|rw
Bonnie and Clyde|Serge Gainsbourg & Brigitte Bardot|1968|q
Born to Be Wild|Steppenwolf|1968|rwf|Easy Rider
Build Me Up Buttercup|The Foundations|1968|p
Chitty Chitty Bang Bang|Dick Van Dyke|1968|fg|Chitty Chitty Bang Bang
Comment te dire adieu|Françoise Hardy|1968|q
Congratulations|Cliff Richard|1968|pe
Dance to the Music|Sly and the Family Stone|1968|hs
De Fabeltjeskrant|Leen Jongewaard|1968|gnv|De Fabeltjeskrant
De glimlach van een kind|Willy Alberti|1968|nj
Delilah|Tom Jones|1968|px
Everyday People|Sly and the Family Stone|1968|hs
Hallo meneer de uil|De Fabeltjeskrant|1968|gnv
Harper Valley P.T.A.|Jeannie C. Riley|1968|c
Harper Valley PTA|Jeannie C. Riley|1968|c
Hawaii Five-O|The Ventures|1968|v|Hawaii Five-O
Hello, I Love You|The Doors|1968|rw
Hey Jude|The Beatles|1968|prtw
Hush|Deep Purple|1968|rw
I Heard It Through the Grapevine|Marvin Gaye|1968|hs
I Say a Little Prayer|Aretha Franklin|1968|hs
Il est cinq heures, Paris s'éveille|Jacques Dutronc|1968|q
Israelites|Desmond Dekker & the Aces|1968|l
Jumpin' Jack Flash|The Rolling Stones|1968|rw
La, la, la|Massiel|1968|pe
Lady Madonna|The Beatles|1968|p
Light My Fire|José Feliciano|1968|l
Mrs. Robinson|Simon & Garfunkel|1968|pfc|The Graduate
Ob-La-Di, Ob-La-Da|The Beatles|1968|prw
Pictures of Matchstick Men|Status Quo|1968|rw
Schwarzbraun ist die Haselnuss|Heino|1968|xj
Son of a Preacher Man|Dusty Springfield|1968|pfs|Pulp Fiction
Stand by Your Man|Tammy Wynette|1968|c
Sympathy for the Devil|The Rolling Stones|1968|rw
The Israelites|Desmond Dekker|1968|l
Think|Aretha Franklin|1968|hs
Voodoo Child (Slight Return)|Jimi Hendrix|1968|rw
Voodoo Child (Slight Return)|The Jimi Hendrix Experience|1968|rw
White Room|Cream|1968|rw
Wichita Lineman|Glen Campbell|1968|c
Blackbird|The Beatles|1968|pa
While My Guitar Gently Weeps|The Beatles|1968|r
Revolution|The Beatles|1968|r
Back in the U.S.S.R.|The Beatles|1968|r
Mighty Quinn|Manfred Mann|1968|p
Time of the Season|The Zombies|1968|r
Days|The Kinks|1968|r
Love Child|The Supremes|1968|s
Cloud Nine|The Temptations|1968|s
Ain't Nothing Like the Real Thing|Marvin Gaye & Tammi Terrell|1968|sa
For Once in My Life|Stevie Wonder|1968|sa
Hard to Handle|Otis Redding|1968|s
I Thank You|Sam & Dave|1968|s
See Saw|Aretha Franklin|1968|s
Tighten Up|Archie Bell & The Drells|1968|s
Say It Loud – I'm Black and I'm Proud|James Brown|1968|s
Cry Like a Baby|The Box Tops|1968|p
Do You Know the Way to San José|Dionne Warwick|1968|p
Help Yourself|Tom Jones|1968|p
Quando quando quando|Engelbert Humperdinck|1968|p
Hurdy Gurdy Man|Donovan|1968|r
Atlantis|Donovan|1968|p
Mony Mony|Tommy James & the Shondells|1968|rx
Crimson and Clover|Tommy James & the Shondells|1968|r
America|Simon & Garfunkel|1968|c
Words|Bee Gees|1968|pa
I Started a Joke|Bee Gees|1968|p
I've Gotta Get a Message to You|Bee Gees|1968|p
Magic Carpet Ride|Steppenwolf|1968|r
In-A-Gadda-Da-Vida|Iron Butterfly|1968|r
Fire|The Crazy World of Arthur Brown|1968|r
Piece of My Heart|Big Brother & The Holding Company|1968|r
Crosstown Traffic|The Jimi Hendrix Experience|1968|r
The Weight|The Band|1968|r
With a Little Help from My Friends|Joe Cocker|1968|r
Touch Me|The Doors|1968|r
Yummy Yummy Yummy|Ohio Express|1968|p
Simon Says|1910 Fruitgum Company|1968|pg
Those Were the Days|Mary Hopkin|1968|p
Everlasting Love|Love Affair|1968|p
Jesamine|The Casuals|1968|p
Lily the Pink|The Scaffold|1968|px
Hooked on a Feeling|B.J. Thomas|1968|p
Little Arrows|Leapy Lee|1968|p
Prikkebeen|Boudewijn de Groot|1968|n
Just a Little Bit of Peace in My Heart|Golden Earring|1968|r
Dong-Dong-Diki-Digi-Dong|Golden Earring|1968|r
Send Me a Postcard|Shocking Blue|1968|r
Lea|The Cats|1968|pa
Why|The Cats|1968|p
D-I-V-O-R-C-E|Tammy Wynette|1968|c
A Boy Named Sue|Johnny Cash|1969|c
Aquarius/Let the Sunshine In|The 5th Dimension|1969|p
Bad Moon Rising|Creedence Clearwater Revival|1969|rcw
Boom Bang-a-Bang|Lulu|1969|pe
Born on the Bayou|Creedence Clearwater Revival|1969|rcw
Both Sides, Now|Joni Mitchell|1969|c
Come Together|The Beatles|1969|rw
Dazed and Confused|Led Zeppelin|1969|rw
De troubadour|Lenny Kuhr|1969|ne
Down on the Corner|Creedence Clearwater Revival|1969|rcw
Everybody's Talkin'|Harry Nilsson|1969|pf|Midnight Cowboy
Fortunate Son|Creedence Clearwater Revival|1969|rcw
Get Back|The Beatles|1969|rw
Gimme Shelter|The Rolling Stones|1969|rtw
Good Times Bad Times|Led Zeppelin|1969|rw
Here Comes the Sun|The Beatles|1969|pzrw
Honky Tonk Women|The Rolling Stones|1969|rw
I Wanna Be Your Dog|The Stooges|1969|Prw
I Want You Back|The Jackson 5|1969|hs
In the Ghetto|Elvis Presley|1969|pR
In the Year 2525|Zager & Evans|1969|po
It's Your Thing|The Isley Brothers|1969|s
Je t'aime... moi non plus|Serge Gainsbourg & Jane Birkin|1969|pq
Le métèque|Georges Moustaki|1969|q
Leaving on a Jet Plane|John Denver|1969|c
Les Champs-Élysées|Joe Dassin|1969|pq
Little Green Bag|George Baker Selection|1969|rfw|Reservoir Dogs
Ma Belle Amie|Tee Set|1969|prw
Many Rivers to Cross|Jimmy Cliff|1969|l
Mendocino|Michael Holm|1969|xj
My Cherie Amour|Stevie Wonder|1969|hs
My Way|Frank Sinatra|1969|pR
Okie from Muskogee|Merle Haggard|1969|c
Pastorale|Ramses Shaffy & Liesbeth List|1969|n
Pastorale|Liesbeth List & Ramses Shaffy|1969|n
Pinball Wizard|The Who|1969|rw
Pressure Drop|Toots and the Maytals|1969|l
Proud Mary|Creedence Clearwater Revival|1969|rcw
Que je t'aime|Johnny Hallyday|1969|q
Raindrops Keep Fallin' on My Head|B.J. Thomas|1969|f|Butch Cassidy and the Sundance Kid
Ramble On|Led Zeppelin|1969|rw
Scooby-Doo, Where Are You!|Larry Marks|1969|gvG|Scooby-Doo
Something|The Beatles|1969|parw
Space Oddity|David Bowie|1969|prtw
Spirit in the Sky|Norman Greenbaum|1969|row
Sugar, Sugar|The Archies|1969|po
Suspicious Minds|Elvis Presley|1969|pR
Suzanne|Herman van Veen|1969|n
Sweet Caroline|Neil Diamond|1969|px
The Boxer|Simon & Garfunkel|1969|pc
Un jour, un enfant|Frida Boccara|1969|qe
Venus|Shocking Blue|1969|prw
Vivo cantando|Salomé|1969|pe
Whole Lotta Love|Led Zeppelin|1969|rtw
The Ballad of John and Yoko|The Beatles|1969|r
Octopus's Garden|The Beatles|1969|pg
You Can't Always Get What You Want|The Rolling Stones|1969|rw
Someday We'll Be Together|The Supremes|1969|sa
I Can't Get Next to You|The Temptations|1969|s
Too Busy Thinking About My Baby|Marvin Gaye|1969|s
Yester-Me, Yester-You, Yesterday|Stevie Wonder|1969|s
I'll Never Fall in Love Again|Dionne Warwick|1969|p
He Ain't Heavy, He's My Brother|The Hollies|1969|pa
Lay Lady Lay|Bob Dylan|1969|ca
Oh Well|Fleetwood Mac|1969|r
Man of the World|Fleetwood Mac|1969|r
Badge|Cream|1969|r
Can't Find My Way Home|Blind Faith|1969|r
Up on Cripple Creek|The Band|1969|r
Stand!|Sly & The Family Stone|1969|s
Thank You (Falettinme Be Mice Elf Agin)|Sly & The Family Stone|1969|s
Hot Fun in the Summertime|Sly & The Family Stone|1969|sz
Dizzy|Tommy Roe|1969|p
One|Three Dog Night|1969|r
Suite: Judy Blue Eyes|Crosby, Stills & Nash|1969|c
Walk On By|Isaac Hayes|1969|s
Feelin' Alright|Joe Cocker|1969|r
Living in the Past|Jethro Tull|1969|r
In the Court of the Crimson King|King Crimson|1969|r
21st Century Schizoid Man|King Crimson|1969|r
Babe I'm Gonna Leave You|Led Zeppelin|1969|r
Communication Breakdown|Led Zeppelin|1969|r
Whipping Post|The Allman Brothers Band|1969|r
Spinning Wheel|Blood, Sweat & Tears|1969|r
Another 45 Miles|Golden Earring|1969|r
Mighty Joe|Shocking Blue|1969|r
Love Buzz|Shocking Blue|1969|r
Marian|The Cats|1969|p
Seasons|Earth & Fire|1969|r
Pale Blue Eyes|The Velvet Underground|1969|ra
(They Long to Be) Close to You|Carpenters|1970|p
ABC|The Jackson 5|1970|hs
All Kinds of Everything|Dana|1970|pe
All Right Now|Free|1970|rw
Annelies uit Sas van Gent|Louis Neefs|1970|nb
Arme Joe|Will Tura|1970|nb
Big Yellow Taxi|Joni Mitchell|1970|c
Black Magic Woman|Santana|1970|l
Black Night|Deep Purple|1970|rwm
Black Sabbath|Black Sabbath|1970|mw
Bridge over Troubled Water|Simon & Garfunkel|1970|pct
Cecilia|Simon & Garfunkel|1970|pc
Child in Time|Deep Purple|1970|rtwm
Coal Miner's Daughter|Loretta Lynn|1970|c
Electric Funeral|Black Sabbath|1970|mw
Everybody Wants to Be a Cat|Scatman Crothers|1970|gfW|De Aristokatten~The Aristocats
Fairies Wear Boots|Black Sabbath|1970|mw
Father and Son|Cat Stevens|1970|pc
Feliz Navidad|José Feliciano|1970|pkl
Get Up (I Feel Like Being a) Sex Machine|James Brown|1970|hs
Gwendolyne|Julio Iglesias|1970|pe
Have You Ever Seen the Rain|Creedence Clearwater Revival|1970|rtcw
Huilen is voor jou te laat|Corry & de Rekels|1970|n
I'll Be There|The Jackson 5|1970|s
Immigrant Song|Led Zeppelin|1970|rw
In the Summertime|Mungo Jerry|1970|pzrw
Iron Man|Black Sabbath|1970|mw
Joy to the World|Three Dog Night|1970|rkw
Laat me nu toch niet alleen|Johan Verminnen|1970|nba
Laat ons een bloem|Louis Neefs|1970|nb
Layla|Derek and the Dominos|1970|rtw
Layla|Eric Clapton|1970|rw
Let It Be|The Beatles|1970|prtw
Lola|The Kinks|1970|rw
Long, Long Time|Linda Ronstadt|1970|v|The Last of Us
Lookin' Out My Back Door|Creedence Clearwater Revival|1970|c
Mijn gebed|D.C. Lewis|1970|n
Move On Up|Curtis Mayfield|1970|hs
N.I.B.|Black Sabbath|1970|mw
Oye como va|Santana|1970|l
Paranoid|Black Sabbath|1970|mwr
Roadhouse Blues|The Doors|1970|rw
Rozen voor Sandra|Jimmy Frey|1970|nb
Run Through the Jungle|Creedence Clearwater Revival|1970|rcw
Santa Claus Is Comin' to Town|The Jackson 5|1970|ksp
Signed, Sealed, Delivered I'm Yours|Stevie Wonder|1970|hs
Teach Your Children|Crosby, Stills, Nash & Young|1970|c
The Aristocats|Maurice Chevalier|1970|Wfg|De Aristokatten~The Aristocats
The Tears of a Clown|Smokey Robinson & the Miracles|1970|s
This Christmas|Donny Hathaway|1970|sk
Un rayo de sol|Los Diablos|1970|l
War|Edwin Starr|1970|s
War Pigs|Black Sabbath|1970|mw
Wild World|Cat Stevens|1970|pc
You Can Get It If You Really Want|Jimmy Cliff|1970|l
Your Song|Elton John|1970|pa
The Long and Winding Road|The Beatles|1970|pa
Across the Universe|The Beatles|1970|p
Apeman|The Kinks|1970|r
Super Bad|James Brown|1970|s
Something|Shirley Bassey|1970|pa
El Cóndor Pasa (If I Could)|Simon & Garfunkel|1970|c
Montego Bay|Bobby Bloom|1970|pz
Mama Told Me Not to Come|Three Dog Night|1970|r
Paint It Black|Eric Burdon & War|1970|r
Spill the Wine|Eric Burdon & War|1970|r
Instant Karma!|John Lennon|1970|r
Working Class Hero|John Lennon|1970|c
My Sweet Lord|George Harrison|1970|rt
What Is Life|George Harrison|1970|r
Maybe I'm Amazed|Paul McCartney|1970|ra
Ride a White Swan|T. Rex|1970|r
Fire and Rain|James Taylor|1970|c
Woodstock|Crosby, Stills, Nash & Young|1970|r
Our House|Crosby, Stills, Nash & Young|1970|c
Southern Man|Neil Young|1970|r
Make It with You|Bread|1970|pa
We've Only Just Begun|Carpenters|1970|pa
Cracklin' Rosie|Neil Diamond|1970|p
Lady D'Arbanville|Cat Stevens|1970|c
Hard Headed Woman|Cat Stevens|1970|c
Where Do the Children Play?|Cat Stevens|1970|c
Lonely Days|Bee Gees|1970|p
I Hear You Knocking|Dave Edmunds|1970|r
Knock Three Times|Tony Orlando & Dawn|1970|px
Candida|Tony Orlando & Dawn|1970|p
Rose Garden|Lynn Anderson|1970|c
Band of Gold|Freda Payne|1970|s
Give Me Just a Little More Time|Chairmen of the Board|1970|s
Ball of Confusion|The Temptations|1970|s
The Love You Save|The Jackson 5|1970|s
Express Yourself|Charles Wright & The Watts 103rd Street Rhythm Band|1970|s
Moondance|Van Morrison|1970|r
Into the Mystic|Van Morrison|1970|ra
Domino|Van Morrison|1970|r
The Letter|Joe Cocker|1970|r
Lucky Man|Emerson, Lake & Palmer|1970|r
Gypsy|Uriah Heep|1970|r
Since I've Been Loving You|Led Zeppelin|1970|r
25 or 6 to 4|Chicago|1970|r
Back Home|Golden Earring|1970|r
Never Marry a Railroad Man|Shocking Blue|1970|r
She Likes Weeds|Tee Set|1970|r
Where Have I Been Wrong|The Cats|1970|pa
House of the King|Focus|1970|r
Waterman|Hearts of Soul|1970|e
Ruby Is the One|Earth & Fire|1970|r
Ik ben verliefd op jou|Paul Severs|1970|nb
Sweet Jane|The Velvet Underground|1970|r
Sunday Mornin' Comin' Down|Johnny Cash|1970|c
Me and Bobby McGee|Kris Kristofferson|1970|c
Ain't No Sunshine|Bill Withers|1971|hs
American Pie|Don McLean|1971|ptc
Baba O'Riley|The Who|1971|rw
Behind Blue Eyes|The Who|1971|rw
Black Dog|Led Zeppelin|1971|rw
Brown Sugar|The Rolling Stones|1971|rw
Changes|David Bowie|1971|rw
Children of the Grave|Black Sabbath|1971|mw
Chirpy Chirpy Cheep Cheep|Middle of the Road|1971|po
Diamonds Are Forever|Shirley Bassey|1971|f|James Bond: Diamonds Are Forever
Eviva España|Samantha|1971|nbx
Family Affair|Sly and the Family Stone|1971|s
Get It On|T. Rex|1971|rw
Happy Xmas (War Is Over)|John Lennon|1971|pk
Hocus Pocus|Focus|1971|rw
Horse with No Name|America|1971|c
Il y avait un jardin|Georges Moustaki|1971|q
Imagine|John Lennon|1971|ptrw
Into the Void|Black Sabbath|1971|mw
Jealous Guy|John Lennon|1971|rw
Just My Imagination (Running Away with Me)|The Temptations|1971|s
L.A. Woman|The Doors|1971|rw
Lady in Black|Uriah Heep|1971|rw
Let's Stay Together|Al Green|1971|hsa
Life on Mars?|David Bowie|1971|rtw
Maggie May|Rod Stewart|1971|rw
Man in Black|Johnny Cash|1971|c
Manuela|Jacques Herb|1971|nj
Me and Bobby McGee|Janis Joplin|1971|c
Moonshadow|Cat Stevens|1971|c
Morning Has Broken|Cat Stevens|1971|pc
Proud Mary|Ike & Tina Turner|1971|s
Pure Imagination|Gene Wilder|1971|fg|Willy Wonka
Riders on the Storm|The Doors|1971|rtw
Rock and Roll|Led Zeppelin|1971|rw
Rock Steady|Aretha Franklin|1971|s
Roundabout|Yes|1971|rw
Schöne Maid|Tony Marshall|1971|xj
Soy rebelde|Jeanette|1971|l
Stairway to Heaven|Led Zeppelin|1971|rtw
Sunshine on My Shoulders|John Denver|1971|c
Sweet Leaf|Black Sabbath|1971|mw
Take Me Home, Country Roads|John Denver|1971|pxtc
Theme from Shaft|Isaac Hayes|1971|fhs|Shaft
Tiny Dancer|Elton John|1971|p
Tired of Being Alone|Al Green|1971|s
Un banc, un arbre, une rue|Séverine|1971|qe
Vincent|Don McLean|1971|pc
What's Going On|Marvin Gaye|1971|hst
Wild Horses|The Rolling Stones|1971|rw
Without You|Harry Nilsson|1971|pa
Won't Get Fooled Again|The Who|1971|rw
Zeven anjers, zeven rozen|Willy Sommers|1971|nb
Zing, vecht, huil, bid, lach, werk en bewonder|Ramses Shaffy|1971|n
Mercy Mercy Me (The Ecology)|Marvin Gaye|1971|s
Inner City Blues|Marvin Gaye|1971|s
Spanish Harlem|Aretha Franklin|1971|s
She's a Lady|Tom Jones|1971|p
Gypsys, Tramps & Thieves|Cher|1971|p
How Can You Mend a Broken Heart|Bee Gees|1971|pa
Mercedes Benz|Janis Joplin|1971|r
Cry Baby|Janis Joplin|1971|r
Love Her Madly|The Doors|1971|r
Power to the People|John Lennon|1971|r
It Don't Come Easy|Ringo Starr|1971|r
Another Day|Paul McCartney|1971|p
(I Know) I'm Losing You|Rod Stewart|1971|r
Stay with Me|Faces|1971|r
Hot Love|T. Rex|1971|r
Coz I Luv You|Slade|1971|r
Co-Co|Sweet|1971|px
You've Got a Friend|James Taylor|1971|ca
It's Too Late|Carole King|1971|pa
I Feel the Earth Move|Carole King|1971|p
So Far Away|Carole King|1971|pa
A Case of You|Joni Mitchell|1971|ca
If|Bread|1971|pa
Baby I'm-a Want You|Bread|1971|pa
Rainy Days and Mondays|Carpenters|1971|pa
Superstar|Carpenters|1971|pa
I Am... I Said|Neil Diamond|1971|p
Peace Train|Cat Stevens|1971|c
Signs|Five Man Electrical Band|1971|r
Never Can Say Goodbye|The Jackson 5|1971|s
Got to Be There|Michael Jackson|1971|sa
Grandma's Hands|Bill Withers|1971|s
Have You Seen Her|The Chi-Lites|1971|sa
How Do You Do|Mouth & MacNeal|1971|p
Wild Night|Van Morrison|1971|r
Aqualung|Jethro Tull|1971|r
Locomotive Breath|Jethro Tull|1971|r
July Morning|Uriah Heep|1971|r
Strange Kind of Woman|Deep Purple|1971|r
Fireball|Deep Purple|1971|r
Going to California|Led Zeppelin|1971|r
When the Levee Breaks|Led Zeppelin|1971|r
One Way Wind|The Cats|1971|pa
True Love That's a Wonder|Sandy Coast|1971|p
Coat of Many Colors|Dolly Parton|1971|c
Ach Margrietje|Louis Neefs|1972|nb
After Midnight|J.J. Cale|1972|rw
All the Young Dudes|Mott the Hoople|1972|rw
Alle duiven op de Dam|Gert & Hermien|1972|nj
Alone Again (Naturally)|Gilbert O'Sullivan|1972|p
Always on My Mind|Elvis Presley|1972|p
Après toi|Vicky Leandros|1972|peq
Back Stabbers|The O'Jays|1972|s
Blau blüht der Enzian|Heino|1972|xj
Brandy (You're a Fine Girl)|Looking Glass|1972|f|Guardians of the Galaxy
Burning Love|Elvis Presley|1972|prRw
Changes|Black Sabbath|1972|mw
Children of the Revolution|T. Rex|1972|rw
City of New Orleans|Arlo Guthrie|1972|c
Crocodile Rock|Elton John|1972|p
Do It Again|Steely Dan|1972|rw
Easy Livin'|Uriah Heep|1972|rw
Fiesta Mexicana|Rex Gildo|1972|xj
Free Ride|The Edgar Winter Group|1972|rw
Heart of Gold|Neil Young|1972|ct
Highway Star|Deep Purple|1972|rwm
I Can See Clearly Now|Johnny Nash|1972|l
If You Don't Know Me by Now|Harold Melvin & the Blue Notes|1972|s
Le lundi au soleil|Claude François|1972|q
Lean on Me|Bill Withers|1972|hs
Listen to the Music|The Doobie Brothers|1972|rw
Love Theme from The Godfather|Nino Rota|1972|f|The Godfather
Love Train|The O'Jays|1972|hs
Me and Mrs. Jones|Billy Paul|1972|s
Papa Was a Rollin' Stone|The Temptations|1972|hs
Peaceful Easy Feeling|Eagles|1972|c
Perfect Day|Lou Reed|1972|rwf|Trainspotting
Pippi Langkous|Paula Majoor|1972|gnv|Pippi Langkous~Pippi Longstocking
Popcorn|Hot Butter|1972|po
Reelin' in the Years|Steely Dan|1972|rw
Rocket Man|Elton John|1972|prw
Rocky Mountain High|John Denver|1972|c
Salut les amoureux|Joe Dassin|1972|q
School's Out|Alice Cooper|1972|rwm
Silver Machine|Hawkwind|1972|rw
Smoke on the Water|Deep Purple|1972|rmwt
Snowblind|Black Sabbath|1972|mw
Starman|David Bowie|1972|rw
Stuck in the Middle with You|Stealers Wheel|1972|f|Reservoir Dogs
Superfly|Curtis Mayfield|1972|s
Superstition|Stevie Wonder|1972|hsxt
Sylvia|Focus|1972|rw
Take It Easy|Eagles|1972|rcw
The First Time Ever I Saw Your Face|Roberta Flack|1972|sa
Top of the World|Carpenters|1972|p
Une belle histoire|Michel Fugain|1972|q
Use Me|Bill Withers|1972|s
Ventura Highway|America|1972|c
Walk on the Wild Side|Lou Reed|1972|rw
Whiskey in the Jar|Thin Lizzy|1972|rw
Ziggy Stardust|David Bowie|1972|rw
Tumbling Dice|The Rolling Stones|1972|r
Long Cool Woman (In a Black Dress)|The Hollies|1972|rw
Mother and Child Reunion|Paul Simon|1972|pl
You Wear It Well|Rod Stewart|1972|r
Telegram Sam|T. Rex|1972|r
Metal Guru|T. Rex|1972|r
Mama Weer All Crazee Now|Slade|1972|r
Wig Wam Bam|Sweet|1972|r
Virginia Plain|Roxy Music|1972|r
The Jean Genie|David Bowie|1972|r
Doctor My Eyes|Jackson Browne|1972|r
You're So Vain|Carly Simon|1972|pt
Old Man|Neil Young|1972|c
The Needle and the Damage Done|Neil Young|1972|c
Everything I Own|Bread|1972|pa
Guitar Man|Bread|1972|p
Goodbye to Love|Carpenters|1972|pa
Song Sung Blue|Neil Diamond|1972|p
Ben|Michael Jackson|1972|f|Ben
Rockin' Robin|Michael Jackson|1972|s
Me and Julio Down by the Schoolyard|Paul Simon|1972|p
Freddie's Dead|Curtis Mayfield|1972|s
Pusherman|Curtis Mayfield|1972|s
Love and Happiness|Al Green|1972|s
I'm Still in Love with You|Al Green|1972|sa
Oh Girl|The Chi-Lites|1972|sa
Betcha by Golly, Wow|The Stylistics|1972|sa
I'll Be Around|The Spinners|1972|s
Could It Be I'm Falling in Love|The Spinners|1972|sa
Neither One of Us|Gladys Knight & The Pips|1972|sa
Honky Cat|Elton John|1972|p
Beautiful Sunday|Daniel Boone|1972|px
Son of My Father|Chicory Tip|1972|p
Mouldy Old Dough|Lieutenant Pigeon|1972|po
Amazing Grace|The Royal Scots Dragoon Guards|1972|p
Hello-A|Mouth & MacNeal|1972|p
I Am Woman|Helen Reddy|1972|p
Jackie Wilson Said|Van Morrison|1972|r
Donna|10cc|1972|p
From the Beginning|Emerson, Lake & Palmer|1972|r
Space Truckin'|Deep Purple|1972|r
Dancing in the Moonlight|King Harvest|1972|p
Paper Plane|Status Quo|1972|r
Saturday in the Park|Chicago|1972|p
Summer Breeze|Seals and Crofts|1972|p
Als de rook om je hoofd is verdwenen|Boudewijn de Groot|1972|n
We zullen doorgaan|Ramses Shaffy|1972|n
Buddy Joe|Golden Earring|1972|r
Memories|Earth & Fire|1972|r
Satellite of Love|Lou Reed|1972|r
I'll Take You There|The Staple Singers|1972|s
20th Century Boy|T. Rex|1973|rw
Angie|The Rolling Stones|1973|rwt
Ballroom Blitz|Sweet|1973|rw
Block Buster!|Sweet|1973|rw
Can the Can|Suzi Quatro|1973|rw
Candle in the Wind|Elton John|1973|p
China Grove|The Doobie Brothers|1973|rw
Cum On Feel the Noize|Slade|1973|rw
Daniel|Elton John|1973|p
De clown|Ben Cramer|1973|ne
Desperado|Eagles|1973|c
Dream On|Aerosmith|1973|rtw
Eres tú|Mocedades|1973|lep
For the Love of Money|The O'Jays|1973|s
Frankenstein|The Edgar Winter Group|1973|rw
Free Bird|Lynyrd Skynyrd|1973|rwt
Get Up, Stand Up|Bob Marley & The Wailers|1973|l
Gimme Three Steps|Lynyrd Skynyrd|1973|rw
Goeiemorgen, morgen|Nicole & Hugo|1973|nbe
Goeiemorgend, goeiendag|Nicole & Hugo|1973|nbe
Goodbye Yellow Brick Road|Elton John|1973|p
Het is weer voorbij die mooie zomer|Gerard Cox|1973|n
Higher Ground|Stevie Wonder|1973|hs
Hoch auf dem gelben Wagen|Walter Scheel|1973|xj
I Shot the Sheriff|Bob Marley & The Wailers|1973|l
I Wish It Could Be Christmas Everyday|Wizzard|1973|pkrw
Il venait d'avoir 18 ans|Dalida|1973|q
Jan Klaassen de trompetter|Rob de Nijs|1973|n
Je suis malade|Serge Lama|1973|q
Je suis malade|Dalida|1973|q
Jimmy|Boudewijn de Groot|1973|n
Jolene|Dolly Parton|1973|pc
Jungle Boogie|Kool & the Gang|1973|s
Killing Me Softly with His Song|Roberta Flack|1973|hsa
Knockin' on Heaven's Door|Bob Dylan|1973|c
La Grange|ZZ Top|1973|rw
La maladie d'amour|Michel Sardou|1973|q
Let's Get It On|Marvin Gaye|1973|hs
Live and Let Die|Wings|1973|rfw|James Bond: Live and Let Die
Living for the City|Stevie Wonder|1973|hs
Long Train Runnin'|The Doobie Brothers|1973|rw
Love|Nancy Adams|1973|Wfg|Robin Hood
Love's Theme|The Love Unlimited Orchestra|1973|s
Merry Xmas Everybody|Slade|1973|pkrw
Midnight Train to Georgia|Gladys Knight & the Pips|1973|s
Money|Pink Floyd|1973|rw
No More Mr. Nice Guy|Alice Cooper|1973|rwm
Nutbush City Limits|Ike & Tina Turner|1973|s
Oo-De-Lally|Roger Miller|1973|Wfg|Robin Hood
Paroles, paroles|Dalida & Alain Delon|1973|q
Piano Man|Billy Joel|1973|p
Radar Love|Golden Earring|1973|rw
Sabbath Bloody Sabbath|Black Sabbath|1973|mw
Saturday Night's Alright for Fighting|Elton John|1973|rw
Simple Man|Lynyrd Skynyrd|1973|rw
Smokin' in the Boys Room|Brownsville Station|1973|rw
Step into Christmas|Elton John|1973|pk
Stir It Up|Bob Marley & The Wailers|1973|l
Tante Julia|Boudewijn de Groot|1973|n
Tequila Sunrise|Eagles|1973|c
That Lady|The Isley Brothers|1973|s
The Joker|Steve Miller Band|1973|rw
Tie a Yellow Ribbon Round the Ole Oak Tree|Tony Orlando & Dawn|1973|p
Time|Pink Floyd|1973|rw
Tu te reconnaîtras|Anne-Marie David|1973|peq
Tubular Bells|Mike Oldfield|1973|f|The Exorcist
Whistle-Stop|Roger Miller|1973|Wfg|Robin Hood
Yesterday Once More|Carpenters|1973|p
You Are the Sunshine of My Life|Stevie Wonder|1973|hs
Ain't No Woman (Like the One I've Got)|Four Tops|1973|s
Until You Come Back to Me|Aretha Franklin|1973|sa
The Payback|James Brown|1973|s
Kodachrome|Paul Simon|1973|p
Mind Games|John Lennon|1973|p
Give Me Love (Give Me Peace on Earth)|George Harrison|1973|r
Photograph|Ringo Starr|1973|p
Jet|Wings|1973|r
My Love|Wings|1973|pa
48 Crash|Suzi Quatro|1973|r
Dyna-mite|Mud|1973|r
See My Baby Jive|Wizzard|1973|p
Drive-In Saturday|David Bowie|1973|r
Sorrow|David Bowie|1973|p
Keep Yourself Alive|Queen|1973|r
Dancing Machine|The Jackson 5|1973|s
Here I Am (Come and Take Me)|Al Green|1973|s
Drift Away|Dobie Gray|1973|s
Dirty Ol' Man|The Three Degrees|1973|s
The Love I Lost|Harold Melvin & The Blue Notes|1973|s
Now That We Found Love|The O'Jays|1973|s
Funky Stuff|Kool & The Gang|1973|s
Hollywood Swinging|Kool & The Gang|1973|s
I'm Gonna Love You Just a Little More Baby|Barry White|1973|sa
Could It Be Magic|Barry Manilow|1973|pa
The Way We Were|Barbra Streisand|1973|f|The Way We Were
Ring Ring|ABBA|1973|p
Delta Dawn|Helen Reddy|1973|c
Rubber Bullets|10cc|1973|r
Showdown|Electric Light Orchestra|1973|r
Roll Over Beethoven|Electric Light Orchestra|1973|r
Us and Them|Pink Floyd|1973|r
Brain Damage|Pink Floyd|1973|r
I Know What I Like (In Your Wardrobe)|Genesis|1973|r
Woman from Tokyo|Deep Purple|1973|r
All the Way from Memphis|Mott the Hoople|1973|r
Roll Away the Stone|Mott the Hoople|1973|r
Over the Hills and Far Away|Led Zeppelin|1973|r
D'yer Mak'er|Led Zeppelin|1973|r
The Ocean|Led Zeppelin|1973|r
Jessica|The Allman Brothers Band|1973|r
Ramblin' Man|The Allman Brothers Band|1973|r
Tuesday's Gone|Lynyrd Skynyrd|1973|ra
This Flight Tonight|Nazareth|1973|r
Broken Down Angel|Nazareth|1973|r
Caroline|Status Quo|1973|r
Summer Breeze|The Isley Brothers|1973|s
Turn the Page|Bob Seger|1973|r
Rosalita (Come Out Tonight)|Bruce Springsteen|1973|r
De eenzame fietser|Boudewijn de Groot|1973|n
Maybe Tomorrow, Maybe Tonight|Earth & Fire|1973|r
Chameleon|Herbie Hancock|1973|s
Annie's Song|John Denver|1974|ca
Band on the Run|Wings|1974|rw
Bennie and the Jets|Elton John|1974|p
Burn|Deep Purple|1974|mw
Can't Get Enough|Bad Company|1974|rw
Can't Get Enough of Your Love, Babe|Barry White|1974|hs
Come and Get Your Love|Redbone|1974|f|Guardians of the Galaxy
Devil Gate Drive|Suzi Quatro|1974|rw
Down Down|Status Quo|1974|rw
Dreamer|Supertramp|1974|rw
Fire|Ohio Players|1974|s
Gigi l'amoroso|Dalida|1974|q
Griechischer Wein|Udo Jürgens|1974|pj
Het dorp|Wim Sonneveld|1974|n
Hooked on a Feeling|Blue Swede|1974|pofx|Guardians of the Galaxy
I See a Star|Mouth & MacNeal|1974|pe
I Shot the Sheriff|Eric Clapton|1974|rw
I Will Always Love You|Dolly Parton|1974|ca
Killer Queen|Queen|1974|rw
Kung Fu Fighting|Carl Douglas|1974|pos
Lady Marmalade|Labelle|1974|hs
Les mots bleus|Christophe|1974|q
Lonely This Christmas|Mud|1974|pkrw
Never Can Say Goodbye|Gloria Gaynor|1974|s
No Woman, No Cry|Bob Marley & The Wailers|1974|ptl
Pick Up the Pieces|Average White Band|1974|s
Porque te vas|Jeanette|1974|l
Rebel Rebel|David Bowie|1974|rw
Rock the Boat|The Hues Corporation|1974|ds
Rock Your Baby|George McCrae|1974|ds
Seasons in the Sun|Terry Jacks|1974|po
Seven Seas of Rhye|Queen|1974|rw
She|Charles Aznavour|1974|paq
Stone Cold Crazy|Queen|1974|rw
Streets of London|Ralph McTell|1974|c
Sweet Home Alabama|Lynyrd Skynyrd|1974|rcw
Takin' Care of Business|Bachman-Turner Overdrive|1974|rw
Tiger Feet|Mud|1974|p
Tränen lügen nicht|Michael Holm|1974|xj
Waterloo|ABBA|1974|pex
You Ain't Seen Nothing Yet|Bachman-Turner Overdrive|1974|rw
You're the First, the Last, My Everything|Barry White|1974|hs
It's Only Rock 'n Roll (But I Like It)|The Rolling Stones|1974|r
You Haven't Done Nothin'|Stevie Wonder|1974|s
Boogie On Reggae Woman|Stevie Wonder|1974|s
The Air That I Breathe|The Hollies|1974|pa
Forever Young|Bob Dylan|1974|c
You Are So Beautiful|Joe Cocker|1974|pa
Whatever Gets You thru the Night|John Lennon|1974|r
Far Far Away|Slade|1974|r
The Six Teens|Sweet|1974|r
The Cat Crept In|Mud|1974|r
Diamond Dogs|David Bowie|1974|r
Now I'm Here|Queen|1974|r
Help Me|Joni Mitchell|1974|p
Please Mr. Postman|Carpenters|1974|p
Another Saturday Night|Cat Stevens|1974|p
Take Me to the River|Al Green|1974|s
You Make Me Feel Brand New|The Stylistics|1974|sa
When Will I See You Again|The Three Degrees|1974|sa
T.S.O.P. (The Sound of Philadelphia)|MFSB & The Three Degrees|1974|s
Best Thing That Ever Happened to Me|Gladys Knight & The Pips|1974|sa
I Can't Leave You Alone|George McCrae|1974|s
Hang On in There Baby|Johnny Bristol|1974|s
The Bitch Is Back|Elton John|1974|r
Mandy|Barry Manilow|1974|pa
Honey, Honey|ABBA|1974|p
Rock Me Gently|Andy Kim|1974|p
Sugar Baby Love|The Rubettes|1974|p
Juke Box Jive|The Rubettes|1974|p
Magic|Pilot|1974|p
Angie Baby|Helen Reddy|1974|p
Billy, Don't Be a Hero|Paper Lace|1974|p
The Night Chicago Died|Paper Lace|1974|p
The Wall Street Shuffle|10cc|1974|r
Can't Get It Out of My Head|Electric Light Orchestra|1974|p
School|Supertramp|1974|r
Bloody Well Right|Supertramp|1974|r
Crime of the Century|Supertramp|1974|r
Soldier of Fortune|Deep Purple|1974|ra
Call Me the Breeze|Lynyrd Skynyrd|1974|r
Love Hurts|Nazareth|1974|ra
Rikki Don't Lose That Number|Steely Dan|1974|r
Be My Day|The Cats|1974|p
Love Is Like a Butterfly|Dolly Parton|1974|c
Doctor Doctor|UFO|1974|r
Rock Bottom|UFO|1974|r
50 Ways to Leave Your Lover|Paul Simon|1975|p
Baby, I Love Your Way|Peter Frampton|1975|rw
Blue Eyes Crying in the Rain|Willie Nelson|1975|c
Bohemian Rhapsody|Queen|1975|rtwfx|Wayne's World
Born to Run|Bruce Springsteen|1975|rtw
Bye Bye Baby|Bay City Rollers|1975|p
C'est ma vie|Adamo|1975|qb
Convoy|C.W. McCall|1975|c
De noorderwind|Will Tura|1975|nb
December, 1963 (Oh, What a Night)|The Four Seasons|1975|px
Ding-a-dong|Teach-In|1975|pen
Er gehört zu mir|Marianne Rosenberg|1975|xj
Et si tu n'existais pas|Joe Dassin|1975|qa
Evil Woman|Electric Light Orchestra|1975|rw
Fame|David Bowie|1975|rw
Feel Like Makin' Love|Bad Company|1975|rw
Fly Robin Fly|Silver Convention|1975|s
Fox on the Run|Sweet|1975|rwf|Guardians of the Galaxy
Gelukkig zijn|Ann Christy|1975|nbe
Get Down Tonight|KC and the Sunshine Band|1975|ds
Give Up the Funk (Tear the Roof off the Sucker)|Parliament|1975|s
Gloria|Patti Smith|1975|Prw
Golden Years|David Bowie|1975|rw
Het kleine café aan de haven|Vader Abraham|1975|nx
I'm Not in Love|10cc|1975|p
It's a Long Way to the Top (If You Wanna Rock 'n' Roll)|AC/DC|1975|rw
Jive Talkin'|Bee Gees|1975|pds
Kashmir|Led Zeppelin|1975|rtw
L'Été indien|Joe Dassin|1975|pq
Le Sud|Nino Ferrer|1975|q
Let the Music Play|Barry White|1975|s
Love Rollercoaster|Ohio Players|1975|s
Love to Love You Baby|Donna Summer|1975|s
Lyin' Eyes|Eagles|1975|c
Main Title (Theme from Jaws)|John Williams|1975|f|Jaws
Malle Babbe|Rob de Nijs|1975|n
Mamma Mia|ABBA|1975|px
Man on the Silver Mountain|Rainbow|1975|mw
Mississippi|Pussycat|1975|p
Ome Jan|Corry Konings|1975|n
Rhinestone Cowboy|Glen Campbell|1975|pc
Rock and Roll All Nite|Kiss|1975|rwm
Rosamunde|Dennie Christian|1975|jx
Sailing|Rod Stewart|1975|p
Shine On You Crazy Diamond|Pink Floyd|1975|rw
Shining Star|Earth, Wind & Fire|1975|s
Show Me the Way|Peter Frampton|1975|rw
SOS|ABBA|1975|p
Sweet Emotion|Aerosmith|1975|rw
Symptom of the Universe|Black Sabbath|1975|mw
T.N.T.|AC/DC|1975|rmw
Telkens weer|Willeke Alberti|1975|n
Thank God I'm a Country Boy|John Denver|1975|c
That's the Way (I Like It)|KC and the Sunshine Band|1975|dxs
The Hustle|Van McCoy|1975|ds
Thunder Road|Bruce Springsteen|1975|rwt
Tush|ZZ Top|1975|rw
Una Paloma Blanca|George Baker Selection|1975|pz
Walk This Way|Aerosmith|1975|rw
Wickie de Viking|Wickie|1975|gnv|Wickie de Viking~Vicky the Viking
Wish You Were Here|Pink Floyd|1975|rtw
You Sexy Thing|Hot Chocolate|1975|ps
Young Americans|David Bowie|1975|rw
Squeeze Box|The Who|1975|r
Tangled Up in Blue|Bob Dylan|1975|c
Hurricane|Bob Dylan|1975|c
Still Crazy After All These Years|Paul Simon|1975|p
Nights on Broadway|Bee Gees|1975|s
Landslide|Fleetwood Mac|1975|ra
Say You Love Me|Fleetwood Mac|1975|r
Low Rider|War|1975|s
Listen to What the Man Said|Wings|1975|p
I Don't Want to Talk About It|Rod Stewart|1975|ra
Love Is the Drug|Roxy Music|1975|r
Cortez the Killer|Neil Young|1975|r
Sister Golden Hair|America|1975|c
Only Yesterday|Carpenters|1975|p
Can't Give You Anything (But My Love)|The Stylistics|1975|s
Sing Baby Sing|The Stylistics|1975|s
Wake Up Everybody|Harold Melvin & The Blue Notes|1975|s
Bad Luck|Harold Melvin & The Blue Notes|1975|s
I Love Music|The O'Jays|1975|s
Rock Me Baby|George McCrae|1975|s
Swing Your Daddy|Jim Gilstrap|1975|s
What Am I Gonna Do with You|Barry White|1975|sa
That's the Way of the World|Earth, Wind & Fire|1975|s
Reasons|Earth, Wind & Fire|1975|sa
Someone Saved My Life Tonight|Elton John|1975|p
Philadelphia Freedom|Elton John|1975|p
I Do, I Do, I Do, I Do, I Do|ABBA|1975|pa
If You Think You Know How to Love Me|Smokie|1975|pa
Don't Play Your Rock 'n' Roll to Me|Smokie|1975|p
Movie Star|Harpo|1975|po
Rocky|Austin Roberts|1975|p
January|Pilot|1975|p
Una paloma blanca|Jonathan King|1975|p
Art for Art's Sake|10cc|1975|r
Strange Magic|Electric Light Orchestra|1975|pa
Have a Cigar|Pink Floyd|1975|r
I Believe in Father Christmas|Greg Lake|1975|pk
Trampled Under Foot|Led Zeppelin|1975|r
Saturday Night Special|Lynyrd Skynyrd|1975|r
Hair of the Dog|Nazareth|1975|r
Slow Ride|Foghat|1975|r
Fly by Night|Rush|1975|r
Jungleland|Bruce Springsteen|1975|r
Tenth Avenue Freeze-Out|Bruce Springsteen|1975|r
Crazy on You|Heart|1975|r
Magic Man|Heart|1975|r
Dolannes Melody|Jean-Claude Borelly|1975|q
Tim|Wim De Craene|1975|nb
Rozane|Wim De Craene|1975|nba
Rockin' All Over the World|John Fogerty|1975|r
(Shake, Shake, Shake) Shake Your Booty|KC and the Sunshine Band|1976|dxs
A far l'amore comincia tu|Raffaella Carrà|1976|l
Aber bitte mit Sahne|Udo Jürgens|1976|xj
Afternoon Delight|Starland Vocal Band|1976|po
American Girl|Tom Petty and the Heartbreakers|1976|rw
Anarchy in the U.K.|Sex Pistols|1976|rwP
Blitzkrieg Bop|Ramones|1976|riwP
Brussel|Johan Verminnen|1976|nb
Car Wash|Rose Royce|1976|ds
Carry On Wayward Son|Kansas|1976|rw
Cette année-là|Claude François|1976|q
Cocaine|J.J. Cale|1976|rw
Daddy Cool|Boney M.|1976|dxs
Dancing Queen|ABBA|1976|pdxt
Detroit Rock City|KISS|1976|rwm
Dirty Deeds Done Dirt Cheap|AC/DC|1976|rw
Disco Inferno|The Trammps|1976|ds
Do Ya|Electric Light Orchestra|1976|rw
Don't Go Breaking My Heart|Elton John & Kiki Dee|1976|p
Don't Leave Me This Way|Thelma Houston|1976|ds
Eenzame kerst|André Hazes|1976|nk
Ein Bett im Kornfeld|Jürgen Drews|1976|xj
Fernando|ABBA|1976|p
Gabrielle|Johnny Hallyday|1976|q
Get Up Offa That Thing|James Brown|1976|s
Gonna Fly Now|Bill Conti|1976|f|Rocky
Happy Days|Pratt & McClain|1976|v|Happy Days
Hotel California|Eagles|1976|rtcw
I Love to Love (But My Baby Loves to Dance)|Tina Charles|1976|s
I Wish|Stevie Wonder|1976|hs
Isn't She Lovely|Stevie Wonder|1976|hs
Jailbreak|Thin Lizzy|1976|rw
Laat me alleen|Rita Hovink|1976|n
Life in the Fast Lane|Eagles|1976|rcw
Livin' Thing|Electric Light Orchestra|1976|rw
Living Next Door to Alice|Smokie|1976|px
Love Hangover|Diana Ross|1976|s
Love Really Hurts Without You|Billy Ocean|1976|s
Money, Money, Money|ABBA|1976|p
More Than a Feeling|Boston|1976|rw
New Rose|The Damned|1976|Prw
Play That Funky Music|Wild Cherry|1976|hos
Rhiannon|Fleetwood Mac|1976|rw
Save Your Kisses for Me|Brotherhood of Man|1976|pe
Shout It Out Loud|KISS|1976|rw
Skifoan|Wolfgang Ambros|1976|xj
Somebody to Love|Queen|1976|rw
Stargazer|Rainbow|1976|mw
Sunny|Boney M.|1976|pzs
The Boys Are Back in Town|Thin Lizzy|1976|rw
The Muppet Show Theme|The Muppets|1976|v
Tie Your Mother Down|Queen|1976|rw
Victim of Changes|Judas Priest|1976|mw
Willempie|André van Duin|1976|nx
You Should Be Dancing|Bee Gees|1976|ds
You to Me Are Everything|The Real Thing|1976|s
You're My Best Friend|Queen|1976|rw
Young Hearts Run Free|Candi Staton|1976|s
Zeven dagen lang|Bots|1976|n
As|Stevie Wonder|1976|s
Pastime Paradise|Stevie Wonder|1976|s
Silly Love Songs|Wings|1976|pa
Tonight's the Night (Gonna Be Alright)|Rod Stewart|1976|ra
The First Cut Is the Deepest|Rod Stewart|1976|ra
Let's Stick Together|Bryan Ferry|1976|r
You Take My Breath Away|Queen|1976|ra
Good Old-Fashioned Lover Boy|Queen|1976|p
Beautiful Noise|Neil Diamond|1976|p
The Rubberband Man|The Spinners|1976|s
Getaway|Earth, Wind & Fire|1976|s
Evergreen|Barbra Streisand|1976|f|A Star Is Born
Jungle Rock|Hank Mizell|1976|r
Year of the Cat|Al Stewart|1976|p
On the Border|Al Stewart|1976|p
The Things We Do for Love|10cc|1976|p
Oh Lori|Alessi Brothers|1976|p
Wild Side of Life|Status Quo|1976|r
Lowdown|Boz Scaggs|1976|s
Lido Shuffle|Boz Scaggs|1976|r
If You Leave Me Now|Chicago|1976|pat
Harvest for the World|The Isley Brothers|1976|s
Fly Like an Eagle|Steve Miller Band|1976|r
Rock'n Me|Steve Miller Band|1976|r
Take the Money and Run|Steve Miller Band|1976|r
Peace of Mind|Boston|1976|r
Night Moves|Bob Seger|1976|r
Breakdown|Tom Petty and the Heartbreakers|1976|r
Lost in France|Bonnie Tyler|1976|p
Bombay|Golden Earring|1976|r
I'll Meet You at Midnight|Smokie|1976|pa
Georgie|Pussycat|1976|p
Smile|Pussycat|1976|p
Je vais t'aimer|Michel Sardou|1976|qa
't Smurfenlied|Vader Abraham|1977|gnv|De Smurfen~The Smurfs
Alexandrie Alexandra|Claude François|1977|q
Barracuda|Heart|1977|rw
Bat Out of Hell|Meat Loaf|1977|mw
Best of My Love|The Emotions|1977|s
Black Betty|Ram Jam|1977|row
Brick House|Commodores|1977|hs
Cantina Band|John Williams|1977|f|Star Wars
Cocaine|Eric Clapton|1977|rw
Cold as Ice|Foreigner|1977|rw
De Smurfen|Vader Abraham|1977|gn
De vlieger|André Hazes|1977|n
Don't Let Me Be Misunderstood|Santa Esmeralda|1977|s
Don't Stop|Fleetwood Mac|1977|rw
Dreams|Fleetwood Mac|1977|rtwT
Dust in the Wind|Kansas|1977|rw
Easy|Commodores|1977|hsa
Everybody Dance|Chic|1977|s
Fantasy|Earth, Wind & Fire|1977|s
Feels Like the First Time|Foreigner|1977|rw
Fiesta|Raffaella Carrà|1977|l
Flash Light|Parliament|1977|s
Give a Little Bit|Supertramp|1977|rw
Go Your Own Way|Fleetwood Mac|1977|rw
God Save the Queen|Sex Pistols|1977|rwP
Got to Give It Up|Marvin Gaye|1977|s
Heidi|Gitti & Erika|1977|gv|Heidi
Here You Come Again|Dolly Parton|1977|c
Heroes|David Bowie|1977|rtw
Het Smurfenlied|Vader Abraham|1977|n
Het werd zomer|Rob de Nijs|1977|n
Hoe sterk is de eenzame fietser|Kris De Bruyne|1977|nb
Holidays in the Sun|Sex Pistols|1977|Prw
How Deep Is Your Love|Bee Gees|1977|psaf|Saturday Night Fever
I Feel Love|Donna Summer|1977|ds
It's a Heartache|Bonnie Tyler|1977|p
Jamming|Bob Marley & The Wailers|1977|pl
Je wordt ouder papa|Peter Koelewijn|1977|n
Just the Way You Are|Billy Joel|1977|pa
Knowing Me, Knowing You|ABBA|1977|p
L'oiseau et l'enfant|Marie Myriam|1977|peq
Laisse béton|Renaud|1977|q
Lay Back in the Arms of Someone|Smokie|1977|p
Let There Be Rock|AC/DC|1977|rwm
Love Is in the Air|John Paul Young|1977|s
Lovely Day|Bill Withers|1977|hsz
Lucille|Kenny Rogers|1977|c
Lust for Life|Iggy Pop|1977|riwfP|Trainspotting
Ma Baker|Boney M.|1977|ds
Maya de Bij|Karel Svoboda|1977|gnv|Maya de Bij~Maya the Bee
Meisjes|Raymond van het Groenewoud|1977|nb
Mit 66 Jahren|Udo Jürgens|1977|xj
More Than a Woman|Bee Gees|1977|psf|Saturday Night Fever
Mr. Blue Sky|Electric Light Orchestra|1977|pfrw|Guardians of the Galaxy
Mull of Kintyre|Wings|1977|p
Nobody Does It Better|Carly Simon|1977|f|James Bond: The Spy Who Loved Me
Oerend hard|Normaal|1977|nrw
One Love/People Get Ready|Bob Marley & The Wailers|1977|pl
Only the Good Die Young|Billy Joel|1977|p
Paradise by the Dashboard Light|Meat Loaf|1977|rw
Petite Marie|Francis Cabrel|1977|q
Pretty Vacant|Sex Pistols|1977|Prw
Psycho Killer|Talking Heads|1977|riwP
Rockaway Beach|Ramones|1977|Prw
Rockin' All Over the World|Status Quo|1977|rxw
Shame|Evelyn "Champagne" King|1977|s
Sheena Is a Punk Rocker|Ramones|1977|Prw
Si maman si|France Gall|1977|q
Sir Duke|Stevie Wonder|1977|hs
Smurfenlied|Vader Abraham|1977|ng
Solsbury Hill|Peter Gabriel|1977|rw
Star Wars (Main Title)|John Williams|1977|f|Star Wars
Stayin' Alive|Bee Gees|1977|pdfs|Saturday Night Fever
Telephone Line|Electric Light Orchestra|1977|rw
Thank You for the Music|ABBA|1977|p
The Chain|Fleetwood Mac|1977|rwt
The Passenger|Iggy Pop|1977|riwP
Three Little Birds|Bob Marley & The Wailers|1977|pzl
Ti amo|Howard Carpendale|1977|xj
Ti amo|Umberto Tozzi|1977|l
Vienna|Billy Joel|1977|p
Vluchten kan niet meer|Jenny Arean & Frans Halsema|1977|n
We Are the Champions|Queen|1977|rxw
We Will Rock You|Queen|1977|rxw
White Riot|The Clash|1977|Priw
Whole Lotta Rosie|AC/DC|1977|rwm
Wij zijn de vuilnisman|Dennie Christian|1977|jnx
Wonderful Tonight|Eric Clapton|1977|parw
Yes Sir, I Can Boogie|Baccara|1977|dos
Zillertaler Hochzeitsmarsch|Zillertaler Schürzenjäger|1977|jx
Ça plane pour moi|Plastic Bertrand|1977|rbqwo
You Make Loving Fun|Fleetwood Mac|1977|r
You're in My Heart|Rod Stewart|1977|pa
Hot Legs|Rod Stewart|1977|r
Sound and Vision|David Bowie|1977|r
Spread Your Wings|Queen|1977|r
Running on Empty|Jackson Browne|1977|r
Stay|Jackson Browne|1977|r
Like a Hurricane|Neil Young|1977|r
Baby Don't Change Your Mind|Gladys Knight & The Pips|1977|s
Just the Way You Are|Barry White|1977|sa
Strawberry Letter 23|The Brothers Johnson|1977|s
Float On|The Floaters|1977|so
Love's Unkind|Donna Summer|1977|s
The Name of the Game|ABBA|1977|p
Eagle|ABBA|1977|p
Belfast|Boney M.|1977|sx
Needles and Pins|Smokie|1977|p
Good Morning Judge|10cc|1977|p
Turn to Stone|Electric Light Orchestra|1977|p
Fool's Overture|Supertramp|1977|r
Fanfare for the Common Man|Emerson, Lake & Palmer|1977|r
C'est la vie|Greg Lake|1977|pa
Hymn|Barclay James Harvest|1977|r
Dancing in the Moonlight (It's Caught Me in Its Spotlight)|Thin Lizzy|1977|r
Closer to the Heart|Rush|1977|r
Peg|Steely Dan|1977|r
Jungle Love|Steve Miller Band|1977|r
Two Tickets to Paradise|Eddie Money|1977|r
Native New Yorker|Odyssey|1977|s
Two Out of Three Ain't Bad|Meat Loaf|1977|ra
You Took the Words Right Out of My Mouth|Meat Loaf|1977|r
Come Sail Away|Styx|1977|r
Een vriend zien huilen|Jacques Brel|1977|q
My Broken Souvenirs|Pussycat|1977|p
Starlight Dancer|Kayak|1977|p
Voor haar|Frans Halsema|1977|na
Margaritaville|Jimmy Buffett|1977|cz
Waiting in Vain|Bob Marley & The Wailers|1977|la
Exodus|Bob Marley & The Wailers|1977|l
Magnolias for Ever|Claude François|1977|q
Bad Boy for Love|Rose Tattoo|1977|r
Lights Out|UFO|1977|r
Too Hot to Handle|UFO|1977|r
A-Ba-Ni-Bi|Izhar Cohen & Alphabeta|1978|pe
Ain't Talkin' 'bout Love|Van Halen|1978|rwm
Alles is voor Bassie|Bassie & Adriaan|1978|gnv
Alternative Ulster|Stiff Little Fingers|1978|Prw
Baker Street|Gerry Rafferty|1978|p
Bassie en Adriaan|Bassie & Adriaan|1978|gnv
Because the Night|Patti Smith Group|1978|Prw
Bicycle Race|Queen|1978|rw
Blame It on the Boogie|The Jacksons|1978|ds
Boogie Oogie Oogie|A Taste of Honey|1978|s
Born to Be Alive|Patrick Hernandez|1978|dos
Da Ya Think I'm Sexy?|Rod Stewart|1978|pd
Dallas Theme|Jerrold Immel|1978|v|Dallas
Dreadlock Holiday|10cc|1978|pl
En chantant|Michel Sardou|1978|q
Eruption|Van Halen|1978|mw
Ever Fallen in Love (With Someone You Shouldn't've)|Buzzcocks|1978|iPrw
Fat Bottomed Girls|Queen|1978|rw
Got to Be Real|Cheryl Lynn|1978|s
Grease|Frankie Valli|1978|f|Grease
Greased Lightnin'|John Travolta|1978|f|Grease
Halloween Theme|John Carpenter|1978|f|Halloween
Hanging on the Telephone|Blondie|1978|Priw
Hit Me with Your Rhythm Stick|Ian Dury and the Blockheads|1978|p
Hold the Line|Toto|1978|rw
Hopelessly Devoted to You|Olivia Newton-John|1978|f|Grease
Hot Blooded|Foreigner|1978|rw
Hurry Up Harry|Sham 69|1978|Prw
I Wanna Be Sedated|Ramones|1978|rwP
I Will Survive|Gloria Gaynor|1978|dxs
I'm Every Woman|Chaka Khan|1978|s
Is This Love|Bob Marley & The Wailers|1978|pl
Je vole|Michel Sardou|1978|q
KL 204 (Als ik God was)|Peter Koelewijn|1978|n
Laat me|Ramses Shaffy|1978|n
Last Dance|Donna Summer|1978|ds
Le chanteur|Daniel Balavoine|1978|q
Le Freak|Chic|1978|ds
Long Live Rock 'n' Roll|Rainbow|1978|mw
Ma préférence|Julien Clerc|1978|q
Macho Man|Village People|1978|s
Mammas Don't Let Your Babies Grow Up to Be Cowboys|Waylon Jennings & Willie Nelson|1978|c
Mary's Boy Child – Oh My Lord|Boney M.|1978|ks
Miss You|The Rolling Stones|1978|rw
My Life|Billy Joel|1978|p
Night Fever|Bee Gees|1978|dsf|Saturday Night Fever
Now That We Found Love|Third World|1978|sl
Old Time Rock & Roll|Bob Seger|1978|frw|Risky Business
One Nation Under a Groove|Funkadelic|1978|s
One Way or Another|Blondie|1978|riw
Pump It Up|Elvis Costello & The Attractions|1978|Prw
Rasputin|Boney M.|1978|pxsT
Riff Raff|AC/DC|1978|mw
Rivers of Babylon|Boney M.|1978|ds
Rock 'n' Roll Damnation|AC/DC|1978|mw
Roxanne|The Police|1978|rw
Runnin' with the Devil|Van Halen|1978|rw
September|Earth, Wind & Fire|1978|dhxsf|Night at the Museum
Shake Your Body (Down to the Ground)|The Jacksons|1978|ds
SOS d'un terrien en détresse|Daniel Balavoine|1978|q
Sultans of Swing|Dire Straits|1978|rtw
Summer Night City|ABBA|1978|pd
Summer Nights|John Travolta & Olivia Newton-John|1978|fzp|Grease
Sun Is Shining|Bob Marley & The Wailers|1978|lz
Take a Chance on Me|ABBA|1978|px
Teenage Kicks|The Undertones|1978|iPrw
Thank You for Being a Friend|Andrew Gold|1978|v|The Golden Girls
The Gambler|Kenny Rogers|1978|pc
The Model|Kraftwerk|1978|d
Theme from Superman|John Williams|1978|f|Superman
Three Times a Lady|Commodores|1978|hsa
Vlaanderen boven|Raymond van het Groenewoud|1978|nb
Who Are You|The Who|1978|rw
Wuthering Heights|Kate Bush|1978|pi
Y.M.C.A.|Village People|1978|dxs
YMCA|Village People|1978|s
You Make Me Feel (Mighty Real)|Sylvester|1978|s
You're the Greatest Lover|Luv'|1978|p
You're the One That I Want|John Travolta & Olivia Newton-John|1978|pf|Grease
Zondag|Rob de Nijs|1978|n
Beast of Burden|The Rolling Stones|1978|r
Too Much Heaven|Bee Gees|1978|sa
With a Little Luck|Wings|1978|p
Love Is Like Oxygen|Sweet|1978|r
Stumblin' In|Suzi Quatro & Chris Norman|1978|pa
If You Can't Give Me Love|Suzi Quatro|1978|p
Forever in Blue Jeans|Neil Diamond|1978|p
Use ta Be My Girl|The O'Jays|1978|s
Song for Guy|Elton John|1978|p
Copacabana (At the Copa)|Barry Manilow|1978|px
You Don't Bring Me Flowers|Barbra Streisand & Neil Diamond|1978|pa
MacArthur Park|Donna Summer|1978|sd
Heaven Knows|Donna Summer|1978|s
Painter Man|Boney M.|1978|px
Brown Girl in the Ring|Boney M.|1978|px
Oh Carol|Smokie|1978|p
Mexican Girl|Smokie|1978|p
Right Down the Line|Gerry Rafferty|1978|p
Sweet Talkin' Woman|Electric Light Orchestra|1978|p
Follow You Follow Me|Genesis|1978|pa
Don't Look Back|Boston|1978|r
Still the Same|Bob Seger|1978|r
Hollywood Nights|Bob Seger|1978|r
We've Got Tonight|Bob Seger|1978|ra
Badlands|Bruce Springsteen|1978|r
Prove It All Night|Bruce Springsteen|1978|r
Being Boiled|The Human League|1978|p
Cuba|Gibson Brothers|1978|s
In the Bush|Musique|1978|s
I Want Your Love|Chic|1978|s
Fire|The Pointer Sisters|1978|s
Wheel in the Sky|Journey|1978|r
Double Vision|Foreigner|1978|r
Georgy Porgy|Toto|1978|s
So Lonely|The Police|1978|r
Can't Stand Losing You|The Police|1978|r
The Man with the Child in His Eyes|Kate Bush|1978|pa
Wow|Kate Bush|1978|p
Fool (If You Think It's Over)|Chris Rea|1978|p
Trojan Horse|Luv'|1978|x
U.O.Me|Luv'|1978|x
Ruthless Queen|Kayak|1978|ra
Saturday Night|Herman Brood & His Wild Romance|1978|rt
Still Believe|Herman Brood & His Wild Romance|1978|r
Hendrik Haverkamp|Normaal|1978|nx
Hong Kong Garden|Siouxsie and the Banshees|1978|i
Rock Lobster|The B-52's|1978|ix
Satisfy My Soul|Bob Marley & The Wailers|1978|l
Nice Boys|Rose Tattoo|1978|r
Last Caress|Misfits|1978|P
Only You Can Rock Me|UFO|1978|r
New York Groove|Ace Frehley|1978|r
Rat Trap|The Boomtown Rats|1978|r
A Message to You Rudy|The Specials|1979|i
After the Love Has Gone|Earth, Wind & Fire|1979|s
Ain't No Stoppin' Us Now|McFadden & Whitehead|1979|s
Another Brick in the Wall, Pt. 2|Pink Floyd|1979|rtw
Aux armes et cætera|Serge Gainsbourg|1979|q
Bad Girls|Donna Summer|1979|ds
Banana Split|Lio|1979|pb
Bomber|Motörhead|1979|mw
Boogie Wonderland|Earth, Wind & Fire|1979|ds
Boys Don't Cry|The Cure|1979|rtiw
Breakfast in America|Supertramp|1979|rw
California Über Alles|Dead Kennedys|1979|Prw
Cars|Gary Numan|1979|p
Cha cha cha|Raymond van het Groenewoud|1979|nb
Chiquitita|ABBA|1979|p
Comfortably Numb|Pink Floyd|1979|rtw
Coward of the County|Kenny Rogers|1979|c
Crazy Little Thing Called Love|Queen|1979|rw
Devil Went Down to Georgia|The Charlie Daniels Band|1979|c
Does Your Mother Know|ABBA|1979|p
Don't Bring Me Down|Electric Light Orchestra|1979|rw
Don't Stop 'Til You Get Enough|Michael Jackson|1979|pds
Don't Stop Me Now|Queen|1979|rxw
Dschinghis Khan|Dschinghis Khan|1979|pexjs
Er is geen bal op de tv|Jacques Herb|1979|njx
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|1979|pdxs
Gloria|Umberto Tozzi|1979|pl
Go West|Village People|1979|ds
Good Times|Chic|1979|ds
Goodbye Stranger|Supertramp|1979|rw
Hallelujah|Milk and Honey|1979|pe
He's the Greatest Dancer|Sister Sledge|1979|ds
Heart of Glass|Blondie|1979|pdi
Heartbreaker|Pat Benatar|1979|rw
Hell Bent for Leather|Judas Priest|1979|mw
Hey You|Pink Floyd|1979|rw
Highway to Hell|AC/DC|1979|rmw
Holiday|Scorpions|1979|mw
Hot Stuff|Donna Summer|1979|ds
I Fought the Law|The Clash|1979|Priw
I Have a Dream|ABBA|1979|p
I Want You to Want Me|Cheap Trick|1979|rw
I Was Made for Lovin' You|Kiss|1979|rdwm
In the Navy|Village People|1979|dxs
Je l'aime à mourir|Francis Cabrel|1979|qa
Knock on Wood|Amii Stewart|1979|ds
Ladies' Night|Kool & The Gang|1979|dxs
Laissez-moi danser (Monday, Tuesday)|Dalida|1979|q
Le Banana Split|Lio|1979|qb
London Calling|The Clash|1979|riwtP
Lost in Music|Sister Sledge|1979|ds
Ma gueule|Johnny Hallyday|1979|q
Mayonaka no Door (Stay with Me)|Miki Matsubara|1979|pT
Message in a Bottle|The Police|1979|rw
Moscow|Dschinghis Khan|1979|sj
Moskau|Dschinghis Khan|1979|jx
Moskow Diskow|Telex|1979|db
My Sharona|The Knack|1979|row
Never Be Clever|Herman Brood & His Wild Romance|1979|rw
Oliver's Army|Elvis Costello & The Attractions|1979|Prw
On the Radio|Donna Summer|1979|s
One Step Beyond|Madness|1979|pxi
Opzij|Herman van Veen|1979|n
Overkill|Motörhead|1979|mw
Please Don't Go|KC and the Sunshine Band|1979|s
Pop Muzik|M|1979|po
Rapper's Delight|The Sugarhill Gang|1979|hs
Ring My Bell|Anita Ward|1979|dos
Rock with You|Michael Jackson|1979|ps
Sara|Fleetwood Mac|1979|r
Since You Been Gone|Rainbow|1979|rwm
Smash It Up|The Damned|1979|Prw
Stay Clean|Motörhead|1979|mw
The Devil Went Down to Georgia|The Charlie Daniels Band|1979|c
The Logical Song|Supertramp|1979|rw
The Zoo|Scorpions|1979|mw
Tragedy|Bee Gees|1979|pds
Video Killed the Radio Star|The Buggles|1979|po
Voulez-Vous|ABBA|1979|pds
Vous les femmes (Pobre diablo)|Julio Iglesias|1979|q
Walking on the Moon|The Police|1979|rw
We Are Family|Sister Sledge|1979|ds
Weekend|Earth & Fire|1979|p
What a Fool Believes|The Doobie Brothers|1979|s
Whatever You Want|Status Quo|1979|rw
When You're in Love with a Beautiful Woman|Dr. Hook|1979|p
Wonderful Christmastime|Paul McCartney|1979|pk
Tusk|Fleetwood Mac|1979|r
She's in Love with You|Suzi Quatro|1979|p
Dance Away|Roxy Music|1979|p
Boys Keep Swinging|David Bowie|1979|r
Too Hot|Kool & The Gang|1979|sa
No More Tears (Enough Is Enough)|Barbra Streisand & Donna Summer|1979|sx
Dim All the Lights|Donna Summer|1979|s
Angeleyes|ABBA|1979|p
Hooray! Hooray! It's a Holi-Holiday|Boney M.|1979|pxz
Gotta Go Home|Boney M.|1979|px
El Lute|Boney M.|1979|p
Bahama Mama|Boney M.|1979|pxz
Bright Side of the Road|Van Morrison|1979|r
Night Owl|Gerry Rafferty|1979|p
Get It Right Next Time|Gerry Rafferty|1979|p
Shine a Little Love|Electric Light Orchestra|1979|p
Last Train to London|Electric Light Orchestra|1979|p
Confusion|Electric Light Orchestra|1979|p
Take the Long Way Home|Supertramp|1979|p
Run Like Hell|Pink Floyd|1979|r
Mother|Pink Floyd|1979|r
All My Love|Led Zeppelin|1979|ra
Fool in the Rain|Led Zeppelin|1979|r
Sarah|Thin Lizzy|1979|ra
Waiting for an Alibi|Thin Lizzy|1979|r
Living on an Island|Status Quo|1979|r
Refugee|Tom Petty and the Heartbreakers|1979|r
Don't Do Me Like That|Tom Petty and the Heartbreakers|1979|r
Working My Way Back to You|The Spinners|1979|s
She's Out of My Life|Michael Jackson|1979|sa
I Wanna Be Your Lover|Prince|1979|s
Electricity|Orchestral Manoeuvres in the Dark|1979|p
Are "Friends" Electric?|Tubeway Army|1979|p
D.I.S.C.O.|Ottawan|1979|xs
Que sera mi vida|Gibson Brothers|1979|s
Can You Feel the Force?|The Real Thing|1979|s
Thinking of You|Sister Sledge|1979|s
And the Beat Goes On|The Whispers|1979|s
Street Life|The Crusaders & Randy Crawford|1979|s
Oops Up Side Your Head|The Gap Band|1979|sx
Still|Commodores|1979|sa
Lost in Love|Air Supply|1979|pa
Babe|Styx|1979|ra
Boat on the River|Styx|1979|r
99|Toto|1979|r
Lady Writer|Dire Straits|1979|r
Weekend Love|Golden Earring|1979|r
Casanova|Luv'|1979|x
Ooh, Yes I Do|Luv'|1979|x
Bakske vol met stro|Urbanus|1979|nbkt
Transmission|Joy Division|1979|i
She's Lost Control|Joy Division|1979|i
Bela Lugosi's Dead|Bauhaus|1979|i
Moonraker|Shirley Bassey|1979|f|Moonraker
On My Radio|The Selecter|1979|r
Up the Junction|Squeeze|1979|r
Cool for Cats|Squeeze|1979|r
I Don't Like Mondays|The Boomtown Rats|1979|r
'n Vriend|André Hazes|1980|n
747 (Strangers in the Night)|Saxon|1980|mw
9 to 5|Dolly Parton|1980|pfc|9 to 5
A Forest|The Cure|1980|i
Ace of Spades|Motörhead|1980|mw
Amoureux solitaires|Lio|1980|qb
Amsterdam|Maggie MacNeal|1980|n
Another One Bites the Dust|Queen|1980|rw
Any Way You Want It|Journey|1980|rw
Ashes to Ashes|David Bowie|1980|prw
Atomic|Blondie|1980|pi
Babooshka|Kate Bush|1980|pi
Back in Black|AC/DC|1980|rmwt
Bad Reputation|Joan Jett|1980|rwm
Baggy Trousers|Madness|1980|pi
Breaking the Law|Judas Priest|1980|mw
Call Me|Blondie|1980|pfi|American Gigolo
Can You Feel It|The Jacksons|1980|ds
Celebration|Kool & The Gang|1980|pxs
Could You Be Loved|Bob Marley & The Wailers|1980|pzl
Crazy Train|Ozzy Osbourne|1980|mw
De vogeltjesdans|De Electronica's|1980|nx
Die Young|Black Sabbath|1980|mw
Don't Stand So Close to Me|The Police|1980|rw
Enola Gay|Orchestral Manoeuvres in the Dark|1980|p
Euro-Vision|Telex|1980|be
Everybody Needs Somebody to Love|The Blues Brothers|1980|f|The Blues Brothers
Fade to Grey|Visage|1980|p
Fame|Irene Cara|1980|f|Fame
Flash|Queen|1980|rfw|Flash Gordon
Funkytown|Lipps Inc.|1980|dos
Gimme Some Lovin'|The Blues Brothers|1980|f|The Blues Brothers
Give Me the Night|George Benson|1980|s
Going Underground|The Jam|1980|iPrw
Goodbye to Romance|Ozzy Osbourne|1980|mw
Hallo vrienden|Bassie & Adriaan|1980|gnv|Bassie & Adriaan
Heaven and Hell|Black Sabbath|1980|mw
Heavy Metal Thunder|Saxon|1980|mw
Hells Bells|AC/DC|1980|mwr
Het is koud zonder jou|André Hazes|1980|n
Hit Me with Your Best Shot|Pat Benatar|1980|rw
Holiday in Cambodia|Dead Kennedys|1980|Prw
Hopeloos|Will Tura|1980|nb
Hungry Heart|Bruce Springsteen|1980|rw
I'm Coming Out|Diana Ross|1980|ds
Ik ben God niet|Raymond van het Groenewoud|1980|nb
Ik heb zo waanzinnig gedroomd|Kinderen voor Kinderen|1980|ng
Il jouait du piano debout|France Gall|1980|q
Iron Maiden|Iron Maiden|1980|mw
Je veux de l'amour|Raymond van het Groenewoud|1980|nb
Keep On Loving You|REO Speedwagon|1980|rw
La danse des canards|J.J. Lionel|1980|qxb
La groupie du pianiste|Michel Berger|1980|q
Lay All Your Love on Me|ABBA|1980|pd
Living After Midnight|Judas Priest|1980|mw
Love Will Tear Us Apart|Joy Division|1980|rtiw
Master Blaster (Jammin')|Stevie Wonder|1980|hs
Metal Gods|Judas Priest|1980|mw
Mr. Crowley|Ozzy Osbourne|1980|mw
Neon Knights|Black Sabbath|1980|mw
New York, New York|Frank Sinatra|1980|pR
Off the Wall|Michael Jackson|1980|s
On the Road Again|Willie Nelson|1980|c
Once in a Lifetime|Talking Heads|1980|riw
Phantom of the Opera|Iron Maiden|1980|mw
Quelques mots d'amour|Michel Berger|1980|q
Rapture|Blondie|1980|i
Redemption Song|Bob Marley & The Wailers|1980|pl
Romeo and Juliet|Dire Straits|1980|rw
Running Free|Iron Maiden|1980|mw
Santa Maria|Roland Kaiser|1980|xj
Sexy Eyes|Dr. Hook|1980|p
Shoot to Thrill|AC/DC|1980|rmw
Stop the Cavalry|Jona Lewie|1980|pk
Strong Arm of the Law|Saxon|1980|mw
Suicide Solution|Ozzy Osbourne|1980|mw
Sun of Jamaica|Goombay Dance Band|1980|pz
Super Trouper|ABBA|1980|px
Sweet Home Chicago|The Blues Brothers|1980|f|The Blues Brothers
The Imperial March (Darth Vader's Theme)|John Williams|1980|f|Star Wars
The River|Bruce Springsteen|1980|rw
The Tide Is High|Blondie|1980|pi
The Winner Takes It All|ABBA|1980|p
Theater|Katja Ebstein|1980|pe
Turning Japanese|The Vapors|1980|po
Uit mijn bol|André Hazes|1980|nx
United|Judas Priest|1980|mw
Upside Down|Diana Ross|1980|ds
Visite|Lenny Kuhr|1980|n
What's Another Year|Johnny Logan|1980|pe
Wheels of Steel|Saxon|1980|mw
Woman|John Lennon|1980|rw
You Shook Me All Night Long|AC/DC|1980|rmxw
Über sieben Brücken musst du gehn|Peter Maffay|1980|xj
Emotional Rescue|The Rolling Stones|1980|r
Lately|Stevie Wonder|1980|sa
Spirit of the Radio|Rush|1980|r
(Just Like) Starting Over|John Lennon|1980|p
Coming Up|Paul McCartney|1980|p
Oh Yeah|Roxy Music|1980|p
Fashion|David Bowie|1980|r
Save Me|Queen|1980|ra
Play the Game|Queen|1980|r
Love on the Rocks|Neil Diamond|1980|pa
Stomp!|The Brothers Johnson|1980|sx
Little Jeannie|Elton John|1980|pa
Bermuda Triangle|Barry Manilow|1980|p
Woman in Love|Barbra Streisand|1980|pa
Guilty|Barbra Streisand & Barry Gibb|1980|pa
Happy New Year|ABBA|1980|pk
Turn It On Again|Genesis|1980|r
Life Is for Living|Barclay James Harvest|1980|p
What You're Proposing|Status Quo|1980|r
Hey Nineteen|Steely Dan|1980|r
Against the Wind|Bob Seger|1980|r
Never Knew Love Like This Before|Stephanie Mills|1980|s
To Cut a Long Story Short|Spandau Ballet|1980|p
Hurra, hurra, die Schule brennt|Extrabreit|1980|r
You're OK|Ottawan|1980|x
Can't Stop the Music|Village People|1980|x
It's a Love Thing|The Whispers|1980|s
One Day I'll Fly Away|Randy Crawford|1980|sa
Feels Like I'm in Love|Kelly Marie|1980|s
Use It Up and Wear It Out|Odyssey|1980|s
Burn Rubber on Me|The Gap Band|1980|s
All Out of Love|Air Supply|1980|pa
Fool for Your Loving|Whitesnake|1980|r
I Will Follow|U2|1980|r
De Do Do Do, De Da Da Da|The Police|1980|r
Games Without Frontiers|Peter Gabriel|1980|r
Biko|Peter Gabriel|1980|r
Army Dreamers|Kate Bush|1980|p
Tunnel of Love|Dire Straits|1980|r
Long Blond Animal|Golden Earring|1980|r
Atmosphere|Joy Division|1980|i
Private Idaho|The B-52's|1980|i
He Stopped Loving Her Today|George Jones|1980|c
L'encre de tes yeux|Francis Cabrel|1980|qa
Three Minute Hero|The Selecter|1980|r
Race with the Devil|Girlschool|1980|m
Pay to Cum|Bad Brains|1980|P
Armed and Ready|Michael Schenker Group|1980|r
Into the Arena|Michael Schenker Group|1980|r
Kill the Poor|Dead Kennedys|1980|P
Someone's Looking at You|The Boomtown Rats|1980|r
32 jaar (Sinds 1 dag of 2)|Doe Maar|1981|n
Ai No Corrida|Quincy Jones|1981|s
Angel of the Morning|Juice Newton|1981|c
Arthur's Theme (Best That You Can Do)|Christopher Cross|1981|pf|Arthur
Being with You|Smokey Robinson|1981|sa
Bette Davis Eyes|Kim Carnes|1981|p
Bij ons staat op de keukendeur|Tineke Schouten|1981|nx
Birdie Song (Birdie Dance)|The Tweets|1981|x
Burnin' for You|Blue Öyster Cult|1981|rw
Cambodia|Kim Wilde|1981|p
Centerfold|The J. Geils Band|1981|rw
Chant No. 1 (I Don't Need This Pressure On)|Spandau Ballet|1981|p
Chariots of Fire|Vangelis|1981|f|Chariots of Fire
Chequered Love|Kim Wilde|1981|p
Christmas Wrapping|The Waitresses|1981|pki
Controversy|Prince|1981|s
Dancing with Myself|Billy Idol|1981|rw
Denim and Leather|Saxon|1981|mw
Diary of a Madman|Ozzy Osbourne|1981|mw
Don't Stop Believin'|Journey|1981|rxwt
Don't You Want Me|The Human League|1981|p
Down Under|Men at Work|1981|prw
Edge of Seventeen|Stevie Nicks|1981|rw
Endless Love|Diana Ross & Lionel Richie|1981|sa
Er staat een paard in de gang|André van Duin|1981|nx
Every Little Thing She Does Is Magic|The Police|1981|p
Favourite Shirts (Boy Meets Girl)|Haircut One Hundred|1981|p
Flying High Again|Ozzy Osbourne|1981|mw
For Those About to Rock (We Salute You)|AC/DC|1981|rwm
For Your Eyes Only|Sheena Easton|1981|f|James Bond: For Your Eyes Only
Genius of Love|Tom Tom Club|1981|is
Get Down on It|Kool & The Gang|1981|pxs
Ghost Town|The Specials|1981|riw
Girls on Film|Duran Duran|1981|p
Give It to Me Baby|Rick James|1981|s
Gloria|U2|1981|r
Golden Brown|The Stranglers|1981|i
Goo Goo Muck|The Cramps|1981|vrTw|Wednesday
Green Door|Shakin' Stevens|1981|pR
Hands Up (Give Me Your Heart)|Ottawan|1981|x
Harden My Heart|Quarterflash|1981|r
Heading Out to the Highway|Judas Priest|1981|mw
Hold On Tight|Electric Light Orchestra|1981|r
I Can't Go for That (No Can Do)|Hall & Oates|1981|ps
I Love Rock 'n' Roll|Joan Jett & the Blackhearts|1981|rw
Il est libre Max|Hervé Cristiani|1981|q
Il suffira d'un signe|Jean-Jacques Goldman|1981|q
In the Air Tonight|Phil Collins|1981|rtwp
Invisible Sun|The Police|1981|r
It Must Be Love|Madness|1981|pi
It's My Party|Dave Stewart & Barbara Gaskin|1981|p
Japanese Boy|Aneka|1981|po
Je suis venue te dire que je m'en vais|Jo Lemaire + Flouze|1981|qb
Jessie's Girl|Rick Springfield|1981|rw
Joan of Arc|Orchestral Manoeuvres in the Dark|1981|p
Juke Box Hero|Foreigner|1981|rw
Just Can't Get Enough|Depeche Mode|1981|pi
Just the Two of Us|Grover Washington Jr. & Bill Withers|1981|s
Kids in America|Kim Wilde|1981|pz
Killers|Iron Maiden|1981|mw
Leather and Lace|Stevie Nicks & Don Henley|1981|ra
Les lacs du Connemara|Michel Sardou|1981|q
Let It Go|Def Leppard|1981|mw
Let's Groove|Earth, Wind & Fire|1981|ds
Live Wire|Mötley Crüe|1981|mw
Lonely Is the Night|Billy Squier|1981|mw
Love Action (I Believe in Love)|The Human League|1981|p
Making Your Mind Up|Bucks Fizz|1981|pe
Mickey|Toni Basil|1981|po
Nederwiet|Doe Maar|1981|n
Never Too Much|Luther Vandross|1981|s
New Life|Depeche Mode|1981|p
O Superman|Laurie Anderson|1981|io
Oh la la la|TC Matic|1981|ib
One of Us|ABBA|1981|p
Op een onbewoond eiland|Kinderen voor Kinderen|1981|ng
Open Your Heart|The Human League|1981|p
Our Lips Are Sealed|The Go-Go's|1981|py
Over the Mountain|Ozzy Osbourne|1981|mw
Physical|Olivia Newton-John|1981|p
Planet Earth|Duran Duran|1981|p
Polonaise Hollandaise|Arie Ribbens|1981|njx
Polonäse Blankenese|Gottlieb Wendehals|1981|jx
Postman Pat|Ken Barrie|1981|gv|Pieter Post~Postman Pat
Pretty in Pink|The Psychedelic Furs|1981|i
Prince Charming|Adam and the Ants|1981|p
Princess of the Night|Saxon|1981|mw
Private Eyes|Hall & Oates|1981|p
Pull Up to the Bumper|Grace Jones|1981|s
Queen of Hearts|Juice Newton|1981|c
Raiders March|John Williams|1981|f|Indiana Jones
Rock This Town|Stray Cats|1981|rR
Résiste|France Gall|1981|q
Saragossa|Jimmy Frey|1981|nb
Sarà perché ti amo|Ricchi e Poveri|1981|pxl
Schickeria|Spider Murphy Gang|1981|xj
Shake It Up|The Cars|1981|r
Sinds 1 dag of 2 (32 jaar)|Doe Maar|1981|n
Skandal im Sperrbezirk|Spider Murphy Gang|1981|xj
Slow Hand|The Pointer Sisters|1981|s
Smoorverliefd|Doe Maar|1981|n
Souvenir|Orchestral Manoeuvres in the Dark|1981|p
Stand and Deliver|Adam and the Ants|1981|p
Stars on 45|Stars on 45|1981|px
Start Me Up|The Rolling Stones|1981|rw
Stop Draggin' My Heart Around|Stevie Nicks & Tom Petty and the Heartbreakers|1981|rw
Stray Cat Strut|Stray Cats|1981|rR
Super Freak|Rick James|1981|hxs
Sweet Dreams|Air Supply|1981|pa
Tainted Love|Soft Cell|1981|poi
Take It on the Run|REO Speedwagon|1981|rw
Tempted|Squeeze|1981|p
The Best of Times|Styx|1981|r
The Land of Make Believe|Bucks Fizz|1981|p
The One That You Love|Air Supply|1981|pa
The Stroke|Billy Squier|1981|mw
The Waiting|Tom Petty and the Heartbreakers|1981|rw
This Ole House|Shakin' Stevens|1981|pR
Tom Sawyer|Rush|1981|rw
Tonight I'm Yours (Don't Hurt Me)|Rod Stewart|1981|p
Too Much Time on My Hands|Styx|1981|r
Under Pressure|Queen & David Bowie|1981|rtw
Urgent|Foreigner|1981|rw
Waiting for a Girl Like You|Foreigner|1981|rwa
When All Is Said and Done|ABBA|1981|p
Who Can It Be Now?|Men at Work|1981|prw
Who's Crying Now|Journey|1981|rw
Why Tell Me Why|Anita Meyer|1981|p
Wired for Sound|Cliff Richard|1981|p
Wordy Rappinghood|Tom Tom Club|1981|i
Working for the Weekend|Loverboy|1981|r
Wrathchild|Iron Maiden|1981|mw
You Drive Me Crazy|Shakin' Stevens|1981|pR
Young Turks|Rod Stewart|1981|p
Zij gelooft in mij|André Hazes|1981|nax
Être une femme|Michel Sardou|1981|q
That Girl|Stevie Wonder|1981|s
You Better You Bet|The Who|1981|r
Jealous Guy|Roxy Music|1981|pa
Hello Again|Neil Diamond|1981|pa
Head Over Heels|ABBA|1981|p
Slipping Through My Fingers|ABBA|1981|pa
Ticket to the Moon|Electric Light Orchestra|1981|p
Abacab|Genesis|1981|r
Something 'bout You Baby I Like|Status Quo|1981|r
Limelight|Rush|1981|r
Turn Your Love Around|George Benson|1981|s
Say Hello, Wave Goodbye|Soft Cell|1981|pa
Bedsitter|Soft Cell|1981|p
Maid of Orleans|Orchestral Manoeuvres in the Dark|1981|p
Razzamatazz|Quincy Jones|1981|s
Rainy Night in Georgia|Randy Crawford|1981|sa
Going Back to My Roots|Odyssey|1981|s
Lady (You Bring Me Up)|Commodores|1981|s
Dead Ringer for Love|Meat Loaf & Cher|1981|r
Spirits in the Material World|The Police|1981|r
The Eyes of Jenny|Sandy Coast|1981|p
Madammen met een bontjas|Urbanus|1981|nbt
Ceremony|New Order|1981|i
Spellbound|Siouxsie and the Banshees|1981|i
Welcome to Hell|Venom|1981|m
Witching Hour|Venom|1981|m
Hit and Run|Girlschool|1981|m
Halloween|Misfits|1981|P
Sex & Violence|The Exploited|1981|P
Punks Not Dead|The Exploited|1981|P
Crimson and Clover|Joan Jett & the Blackhearts|1981|r
Too Drunk to Fuck|Dead Kennedys|1981|P
1999|Prince|1982|ps
A Town Called Malice|The Jam|1982|iP
Abracadabra|Steve Miller Band|1982|p
Africa|Toto|1982|rtwxp
Als de zomer weer voorbij zal zijn|Will Tura|1982|nb
Als je huilt|André van Duin|1982|n
Always on My Mind|Willie Nelson|1982|ca
Atomic Dog|George Clinton|1982|s
Bam Bam|Sister Nancy|1982|l
Battle Hymn|Manowar|1982|mw
België (Is er leven op Pluto?)|Het Goede Doel|1982|nx
Belle Hélène|Doe Maar|1982|n
Ben jij ook zo bang|Toontje Lager|1982|n
Bim bam|André van Duin|1982|nx
Blackout|Scorpions|1982|mw
Bloedend hart|De Dijk|1982|n
Cendrillon|Téléphone|1982|q
Children of the Damned|Iron Maiden|1982|mw
Come On Eileen|Dexys Midnight Runners|1982|poxi
Comme toi|Jean-Jacques Goldman|1982|q
Da Da Da|Trio|1982|poj
De bom|Doe Maar|1982|n
Der Kommissar|Falco|1982|pj
Diep in mijn hart|André Hazes|1982|n
Do You Really Want to Hurt Me|Culture Club|1982|p
Don't Go|Yazoo|1982|pd
Doris Day|Doe Maar|1982|n
Dynamite|Scorpions|1982|mw
Een beetje verliefd|André Hazes|1982|n
Ein bisschen Frieden|Nicole|1982|xje
Ein bißchen Frieden|Nicole|1982|pe
Electric Avenue|Eddy Grant|1982|l
Electric Eye|Judas Priest|1982|mw
Eye in the Sky|The Alan Parsons Project|1982|rw
Eye of the Tiger|Survivor|1982|rfw|Rocky
Fast as a Shark|Accept|1982|mw
Felicità|Al Bano & Romina Power|1982|pxl
Femmes je vous aime|Julien Clerc|1982|q
Fields of Athenry|Paddy Reilly|1982|c
Flying Theme (from E.T.)|John Williams|1982|f|E.T.
Forget Me Nots|Patrice Rushen|1982|s
Gloria|Laura Branigan|1982|p
Hallowed Be Thy Name|Iron Maiden|1982|mw
Heat of the Moment|Asia|1982|rw
Hot Hot Hot|Arrow|1982|lxz
Hungry Like the Wolf|Duran Duran|1982|p
Hé lekker beest|Drukwerk|1982|n
I Ran (So Far Away)|A Flock of Seagulls|1982|po
Ich war noch niemals in New York|Udo Jürgens|1982|xj
Iron Fist|Motörhead|1982|mw
Is dit alles|Doe Maar|1982|n
It's Raining Again|Supertramp|1982|rw
Je loog tegen mij|Drukwerk|1982|n
Knight Rider Theme|Stu Phillips|1982|v|Knight Rider
L'aventurier|Indochine|1982|q
Let It Whip|Dazz Band|1982|s
Mad World|Tears for Fears|1982|p
Mamma Maria|Ricchi e Poveri|1982|pxl
Night Nurse|Gregory Isaacs|1982|l
No One Like You|Scorpions|1982|mrw
Nur geträumt|Nena|1982|xj
Open Arms|Journey|1982|rw
Our House|Madness|1982|pi
Pass the Dutchie|Musical Youth|1982|lo
Princess of the Dawn|Accept|1982|mw
Private Investigations|Dire Straits|1982|rw
Quand la musique est bonne|Jean-Jacques Goldman|1982|q
Restless and Wild|Accept|1982|mw
Rio|Duran Duran|1982|p
Rock the Casbah|The Clash|1982|riwP
Rosanna|Toto|1982|rwp
Run to the Hills|Iron Maiden|1982|mwr
Save a Prayer|Duran Duran|1982|p
Sexual Healing|Marvin Gaye|1982|hs
Should I Stay or Should I Go|The Clash|1982|riwvP|Stranger Things
Sternenhimmel|Hubert Kah|1982|xj
The Hellion / Electric Eye|Judas Priest|1982|mw
The Message|Grandmaster Flash and the Furious Five|1982|h
The Number of the Beast|Iron Maiden|1982|mw
The Safety Dance|Men Without Hats|1982|po
Theme from Cheers (Where Everybody Knows Your Name)|Gary Portnoy|1982|v|Cheers
Town Called Malice|The Jam|1982|rwP
Twilight Zone|Golden Earring|1982|rw
Up Where We Belong|Joe Cocker|1982|pfa|An Officer and a Gentleman
Vriendschap|Het Goede Doel|1982|n
Where Everybody Knows Your Name|Gary Portnoy|1982|v
White Wedding|Billy Idol|1982|rw
Words|F. R. David|1982|po
You Can't Hurry Love|Phil Collins|1982|p
You've Got Another Thing Comin'|Judas Priest|1982|mw
Ça (c'est vraiment toi)|Téléphone|1982|q
Do I Do|Stevie Wonder|1982|s
Heartbreaker|Dionne Warwick|1982|p
Hold Me|Fleetwood Mac|1982|r
Gypsy|Fleetwood Mac|1982|r
Ebony and Ivory|Paul McCartney & Stevie Wonder|1982|p
More Than This|Roxy Music|1982|pa
Avalon|Roxy Music|1982|pa
Las palabras de amor|Queen|1982|pa
Why|Carly Simon|1982|p
You Can Do Magic|America|1982|p
Blue Eyes|Elton John|1982|pa
Empty Garden|Elton John|1982|pa
State of Independence|Donna Summer|1982|p
The Day Before You Came|ABBA|1982|p
Under Attack|ABBA|1982|p
Dream On|Nazareth|1982|ra
Hard to Say I'm Sorry|Chicago|1982|pa
Atlantic City|Bruce Springsteen|1982|r
P.Y.T. (Pretty Young Thing)|Michael Jackson|1982|p
Delirious|Prince|1982|p
Everybody|Madonna|1982|p
Hymn|Ultravox|1982|p
Only You|Yazoo|1982|pa
Situation|Yazoo|1982|pd
Time (Clock of the Heart)|Culture Club|1982|p
Lifeline|Spandau Ballet|1982|p
Pale Shelter|Tears for Fears|1982|p
Wishing (If I Had a Photograph of You)|A Flock of Seagulls|1982|p
Der Kommissar|After the Fire|1982|p
A Night to Remember|Shalamar|1982|s
There It Is|Shalamar|1982|s
Inside Out|Odyssey|1982|s
You Dropped a Bomb on Me|The Gap Band|1982|s
Last Night a D.J. Saved My Life|Indeep|1982|so
Risin' to the Top|Keni Burke|1982|s
Truly|Lionel Richie|1982|sa
I'm So Excited|The Pointer Sisters|1982|px
View from a Bridge|Kim Wilde|1982|p
I Won't Hold You Back|Toto|1982|ra
Shock the Monkey|Peter Gabriel|1982|r
Telegraph Road|Dire Straits|1982|r
Don't Pay the Ferryman|Chris de Burgh|1982|r
Promised You a Miracle|Simple Minds|1982|r
Someone Somewhere (In Summertime)|Simple Minds|1982|r
New Gold Dream (81–82–83–84)|Simple Minds|1982|r
Sinterklaas (Wie kent hem niet)|Het Goede Doel & Het Klein Orkest|1982|nk
Temptation|New Order|1982|i
Au bout de mes rêves|Jean-Jacques Goldman|1982|q
City Baby Attacked by Rats|GBH|1982|P
Black Metal|Venom|1982|m
Countess Bathory|Venom|1982|m
Metal on Metal|Anvil|1982|m
Hear Nothing See Nothing Say Nothing|Discharge|1982|P
Banned in D.C.|Bad Brains|1982|P
1 nacht alleen|Doe Maar|1983|n
2000 Miles|The Pretenders|1983|rkw
99 Luftballons|Nena|1983|poxj
Ain't Nobody|Rufus & Chaka Khan|1983|s
All Night Long (All Night)|Lionel Richie|1983|ps
Amarillo by Morning|George Strait|1983|c
Annabel|Hans de Booij|1983|n
Balls to the Wall|Accept|1983|mw
Bark at the Moon|Ozzy Osbourne|1983|mw
Beat It|Michael Jackson|1983|p
Billie Jean|Michael Jackson|1983|pt
Blue Monday|New Order|1983|dti
Brabantse nachten zijn lang|Arie Ribbens|1983|njx
Breaking the Chains|Dokken|1983|mw
Buffalo Soldier|Bob Marley & The Wailers|1983|pl
Burning Down the House|Talking Heads|1983|i
China Girl|David Bowie|1983|p
Club Tropicana|Wham!|1983|pyz
Cold Sweat|Thin Lizzy|1983|mw
Cruel Summer|Bananarama|1983|pzy
Cum On Feel the Noize|Quiet Riot|1983|mw
Das ist Wahnsinn (Hölle, Hölle, Hölle)|Wolfgang Petry|1983|jx
Dolce Vita|Ryan Paris|1983|p
Dès que le vent soufflera|Renaud|1983|q
Every Breath You Take|The Police|1983|prtwa
Faithfully|Journey|1983|rw
Flashdance... What a Feeling|Irene Cara|1983|f|Flashdance
Flight of Icarus|Iron Maiden|1983|mw
Gimme All Your Lovin'|ZZ Top|1983|rw
Girls Just Want to Have Fun|Cyndi Lauper|1983|px
Give It Up|KC and the Sunshine Band|1983|dxs
Gold|Spandau Ballet|1983|p
Hold Me Now|Thompson Twins|1983|p
Holiday|Madonna|1983|p
Holy Diver|Dio|1983|mw
Human Nature|Michael Jackson|1983|p
I Guess That's Why They Call It the Blues|Elton John|1983|p
I Like Chopin|Gazebo|1983|p
I'm Still Standing|Elton John|1983|p
Ils s'aiment|Daniel Lavoie|1983|q
Inspector Gadget Theme|Shuki Levy & Haim Saban|1983|vg|Inspector Gadget
Islands in the Stream|Kenny Rogers & Dolly Parton|1983|pc
Jingle Bell Rock|Hall & Oates|1983|pk
Jump (For My Love)|The Pointer Sisters|1983|fs|Love Actually
Karma Chameleon|Culture Club|1983|p
L'italiano|Toto Cutugno|1983|pl
Legs|ZZ Top|1983|rw
Let's Dance|David Bowie|1983|prw
Lick It Up|KISS|1983|mw
Lieve Louise|Raymond van het Groenewoud|1983|nb
Little Red Corvette|Prince|1983|ps
Love Is a Battlefield|Pat Benatar|1983|rw
Lucky Star|Madonna|1983|p
Major Tom (Völlig losgelöst)|Peter Schilling|1983|pj
Mama|Genesis|1983|rw
Maniac|Michael Sembello|1983|f|Flashdance
Metal Health (Bang Your Head)|Quiet Riot|1983|mw
Modern Love|David Bowie|1983|p
Moonlight Shadow|Mike Oldfield|1983|p
Morgane de toi|Renaud|1983|q
Mourir sur scène|Dalida|1983|q
New Year's Day|U2|1983|rw
Owner of a Lonely Heart|Yes|1983|rw
Pa|Doe Maar|1983|n
Photograph|Def Leppard|1983|rwam
Putain Putain|TC Matic|1983|rbw
Rainbow in the Dark|Dio|1983|mw
Rebel Yell|Billy Idol|1983|rw
Red Red Wine|UB40|1983|pl
Relax|Frankie Goes to Hollywood|1983|pd
Revelations|Iron Maiden|1983|mw
Rock 'n' Roll Is King|Electric Light Orchestra|1983|rw
Rock of Ages|Def Leppard|1983|mw
Seek & Destroy|Metallica|1983|mw
Separate Ways (Worlds Apart)|Journey|1983|rw
Sharp Dressed Man|ZZ Top|1983|rw
She Works Hard for the Money|Donna Summer|1983|s
Shout at the Devil|Mötley Crüe|1983|mrw
Si la vie est cadeau|Corinne Hermès|1983|qe
Stand Up and Shout|Dio|1983|mw
Stiekem gedanst|Toontje Lager|1983|n
Sunday Bloody Sunday|U2|1983|rwt
Sunshine Reggae|Laid Back|1983|pz
Suzanne|VOF De Kunst|1983|n
Sweet Dreams (Are Made of This)|Eurythmics|1983|p
The A-Team|Mike Post & Pete Carpenter|1983|v
The A-Team Theme|Mike Post & Pete Carpenter|1983|v|The A-Team
The Four Horsemen|Metallica|1983|mw
The Trooper|Iron Maiden|1983|mw
This Charming Man|The Smiths|1983|riw
Thriller|Michael Jackson|1983|px
Too Shy|Kajagoogoo|1983|po
Too Young to Fall in Love|Mötley Crüe|1983|mw
Total Eclipse of the Heart|Bonnie Tyler|1983|pax
True|Spandau Ballet|1983|pa
Uptown Girl|Billy Joel|1983|p
Vamos a la playa|Righeira|1983|pdzlo
Wahnsinn|Wolfgang Petry|1983|xj
Wanna Be Startin' Somethin'|Michael Jackson|1983|p
What Is Love?|Howard Jones|1983|p
Where Eagles Dare|Iron Maiden|1983|mw
Wherever I Lay My Hat (That's My Home)|Paul Young|1983|p
Whiplash|Metallica|1983|mw
Zeg maar niets meer|André Hazes|1983|n
Pipes of Peace|Paul McCartney|1983|p
Say Say Say|Paul McCartney & Michael Jackson|1983|p
My Oh My|Slade|1983|r
Joanna|Kool & The Gang|1983|sa
That's All|Genesis|1983|p
Between the Sheets|The Isley Brothers|1983|sa
In Your Eyes|George Benson|1983|sa
(Keep Feeling) Fascination|The Human League|1983|p
Temptation|Heaven 17|1983|p
Everything Counts|Depeche Mode|1983|p
I Won't Let the Sun Go Down on Me|Nik Kershaw|1983|p
New Song|Howard Jones|1983|p
Church of the Poison Mind|Culture Club|1983|p
Victims|Culture Club|1983|pa
It's a Miracle|Culture Club|1983|p
Is There Something I Should Know?|Duran Duran|1983|p
Union of the Snake|Duran Duran|1983|p
Change|Tears for Fears|1983|p
Sunglasses at Night|Corey Hart|1983|p
Overkill|Men at Work|1983|p
Leuchtturm|Nena|1983|p
How Am I Supposed to Live Without You|Laura Branigan|1983|pa
Lunatic|Gazebo|1983|p
Happy Children|P. Lion|1983|p
Let the Music Play|Shannon|1983|d
Juicy Fruit|Mtume|1983|s
Running with the Night|Lionel Richie|1983|p
Cuts Like a Knife|Bryan Adams|1983|r
Straight from the Heart|Bryan Adams|1983|ra
Faster Than the Speed of Night|Bonnie Tyler|1983|r
Making Love Out of Nothing at All|Air Supply|1983|pa
Mr. Roboto|Styx|1983|r
Sister Christian|Night Ranger|1983|r
Two Hearts Beat as One|U2|1983|r
King of Pain|The Police|1983|r
Wrapped Around Your Finger|The Police|1983|r
Synchronicity II|The Police|1983|r
Twisting by the Pool|Dire Straits|1983|rz
Local Hero (Going Home)|Mark Knopfler|1983|f|Local Hero
Waterfront|Simple Minds|1983|r
It's Like That|Run-DMC|1983|h
Zoveel te doen|Toontje Lager|1983|n
Schijn een licht op mij|Drukwerk|1983|n
Vlinders|Het Goede Doel|1983|n
The Lovecats|The Cure|1983|i
The Cutter|Echo & the Bunnymen|1983|i
Temple of Love|The Sisters of Mercy|1983|i
Blister in the Sun|Violent Femmes|1983|i
This Must Be the Place (Naive Melody)|Talking Heads|1983|i
All Time High|Rita Coolidge|1983|f|Octopussy
Institutionalized|Suicidal Tendencies|1983|mP
Rockit|Herbie Hancock|1983|d
Big Log|Robert Plant|1983|r
Mean Streak|Y&T|1983|m
1000 und 1 Nacht (Zoom!)|Klaus Lage|1984|xj
2 Minutes to Midnight|Iron Maiden|1984|mw
Aces High|Iron Maiden|1984|mw
Against All Odds (Take a Look at Me Now)|Phil Collins|1984|pfa|Against All Odds
Airwolf Theme|Sylvester Levay|1984|v|Airwolf
Amsterdam huilt|Danny de Munk|1984|nj
Big City Nights|Scorpions|1984|mrw
Big in Japan|Alphaville|1984|p
Borderline|Madonna|1984|p
Born in the U.S.A.|Bruce Springsteen|1984|rw
Careless Whisper|George Michael|1984|pa
Caribbean Queen (No More Love on the Run)|Billy Ocean|1984|ps
Creeping Death|Metallica|1984|mw
Crusader|Saxon|1984|mw
Dancing in the Dark|Bruce Springsteen|1984|rw
De verzoening|Frank Boeijen Groep|1984|n
Diggi-Loo Diggi-Ley|Herreys|1984|pe
Do They Know It's Christmas?|Band Aid|1984|pk
Dr. Beat|Miami Sound Machine|1984|l
Easy Lover|Philip Bailey & Phil Collins|1984|p
Encore un matin|Jean-Jacques Goldman|1984|q
Envole-moi|Jean-Jacques Goldman|1984|q
Everything She Wants|Wham!|1984|py
Eyes Without a Face|Billy Idol|1984|rw
Fade to Black|Metallica|1984|mw
Femme libérée|Cookie Dingler|1984|q
Footloose|Kenny Loggins|1984|pfxrw|Footloose
For Whom the Bell Tolls|Metallica|1984|mw
Forever Young|Alphaville|1984|p
Freedom|Wham!|1984|py
Freewheel Burning|Judas Priest|1984|mw
Fresh|Kool & The Gang|1984|ps
Fürstenfeld|S.T.S.|1984|xj
Ghostbusters|Ray Parker Jr.|1984|pfG|Ghostbusters
Glory Days|Bruce Springsteen|1984|rw
Hallelujah|Leonard Cohen|1984|c
Hammer to Fall|Queen|1984|rw
Heaven|Bryan Adams|1984|parw
Heaven's on Fire|KISS|1984|mw
Hello|Lionel Richie|1984|psa
Hello Again|Howard Carpendale|1984|xj
Here Comes the Rain Again|Eurythmics|1984|p
Hilversum III|Herman van Veen|1984|n
Holding Out for a Hero|Bonnie Tyler|1984|fp|Footloose
Hot for Teacher|Van Halen|1984|rwm
How Soon Is Now?|The Smiths|1984|i
I Feel for You|Chaka Khan|1984|s
I Just Called to Say I Love You|Stevie Wonder|1984|ps
I Wanna Be Somebody|W.A.S.P.|1984|mw
I Wanna Rock|Twisted Sister|1984|mrw
I Want a New Drug|Huey Lewis and the News|1984|rw
I Want to Break Free|Queen|1984|rw
I Want to Know What Love Is|Foreigner|1984|rwa
Ik ben in de bonen|Koos Alberts|1984|nx
Ik hou van jou|Maribelle|1984|ne
Ik voel me zo verdomd alleen|Danny de Munk|1984|n
Irgendwie, irgendwo, irgendwann|Nena|1984|xj
Joana|Roland Kaiser|1984|xj
Jump|Van Halen|1984|rmw
Killed by Death|Motörhead|1984|mw
Last Christmas|Wham!|1984|pky
Let's Go Crazy|Prince|1984|rsw
Let's Hear It for the Boy|Deniece Williams|1984|sf|Footloose
Like a Virgin|Madonna|1984|p
Live Is Life|Opus|1984|pxoj
Looks That Kill|Mötley Crüe|1984|mw
Love Bites|Judas Priest|1984|mw
Marcia Baila|Les Rita Mitsouko|1984|q
Miami Vice Theme|Jan Hammer|1984|v|Miami Vice
Männer|Herbert Grönemeyer|1984|xj
Panama|Van Halen|1984|rwm
Perfect Strangers|Deep Purple|1984|rwm
Plastic Love|Mariya Takeuchi|1984|pT
Powerslave|Iron Maiden|1984|mw
Pride (In the Name of Love)|U2|1984|rw
Private Dancer|Tina Turner|1984|s
Purple Rain|Prince|1984|rtswf|Purple Rain
Radio Ga Ga|Queen|1984|rw
Ride the Lightning|Metallica|1984|mw
Rime of the Ancient Mariner|Iron Maiden|1984|mw
Rock You Like a Hurricane|Scorpions|1984|mwr
Round and Round|Ratt|1984|mw
Run to You|Bryan Adams|1984|rw
Runaway|Bon Jovi|1984|rw
Self Control|Laura Branigan|1984|p
Sesamstraat|Henny Vrienten|1984|gnv|Sesamstraat~Sesame Street
Seven Spanish Angels|Ray Charles & Willie Nelson|1984|cs
Shout|Tears for Fears|1984|p
Smalltown Boy|Bronski Beat|1984|pd
Smooth Operator|Sade|1984|h
Somebody|Bryan Adams|1984|rw
Somebody's Watching Me|Rockwell|1984|po
Still Loving You|Scorpions|1984|mrwa
Stuck on You|Lionel Richie|1984|sa
Summer of '69|Bryan Adams|1984|rzw
Thank God It's Christmas|Queen|1984|pkrw
The Boys of Summer|Don Henley|1984|rwz
The Heat Is On|Glenn Frey|1984|f|Beverly Hills Cop
The Killing Moon|Echo & the Bunnymen|1984|it
The Last in Line|Dio|1984|mw
The NeverEnding Story|Limahl|1984|f|Het Oneindige Verhaal~The NeverEnding Story
The Power of Love|Frankie Goes to Hollywood|1984|pa
The Price|Twisted Sister|1984|mw
The Reflex|Duran Duran|1984|p
The Riddle|Nik Kershaw|1984|p
Time After Time|Cyndi Lauper|1984|pa
Two Tribes|Frankie Goes to Hollywood|1984|p
Un autre monde|Téléphone|1984|q
Wake Me Up Before You Go-Go|Wham!|1984|pxy
We Rock|Dio|1984|mw
We're Not Gonna Take It|Twisted Sister|1984|rmw
Week-end à Rome|Étienne Daho|1984|q
What's Love Got to Do with It|Tina Turner|1984|ps
When Doves Cry|Prince|1984|ps
When the Lady Smiles|Golden Earring|1984|rw
Wild Boys|Duran Duran|1984|p
Wouldn't It Be Good|Nik Kershaw|1984|p
You Spin Me Round (Like a Record)|Dead or Alive|1984|pd
You're My Heart, You're My Soul|Modern Talking|1984|p
You're the Best|Joe Esposito|1984|f|The Karate Kid
Young at Heart|The Bluebells|1984|p
Zijn het je ogen|Koos Alberts|1984|n
Zo lang de lepel in de brijpot staat|Katastroof|1984|nbx
Zwart wit|Frank Boeijen Groep|1984|n
Nobody Told Me|John Lennon|1984|r
No More Lonely Nights|Paul McCartney|1984|pa
Kalimba de Luna|Boney M.|1984|px
You're the Inspiration|Chicago|1984|pa
Hard Habit to Break|Chicago|1984|pa
Cover Me|Bruce Springsteen|1984|r
My Hometown|Bruce Springsteen|1984|r
I Would Die 4 U|Prince|1984|p
Angel|Madonna|1984|p
The Lebanon|The Human League|1984|p
Electric Dreams (Together in)|Giorgio Moroder & Philip Oakey|1984|f|Electric Dreams
Dancing with Tears in My Eyes|Ultravox|1984|p
People Are People|Depeche Mode|1984|p
Master and Servant|Depeche Mode|1984|p
Welcome to the Pleasuredome|Frankie Goes to Hollywood|1984|p
Why?|Bronski Beat|1984|pd
It Ain't Necessarily So|Bronski Beat|1984|p
Sounds Like a Melody|Alphaville|1984|p
Such a Shame|Talk Talk|1984|p
It's My Life|Talk Talk|1984|p
Flugzeuge im Bauch|Herbert Grönemeyer|1984|pa
Self Control|Raf|1984|p
Comanchero|Moon Ray|1984|p
Mad Desire|Den Harrow|1984|d
Fotonovela|Ivan|1984|l
Somebody Else's Guy|Jocelyn Brown|1984|s
Automatic|The Pointer Sisters|1984|s
Better Be Good to Me|Tina Turner|1984|r
It's Only Love|Bryan Adams|1984|r
Can't Fight This Feeling|REO Speedwagon|1984|ra
That Was Yesterday|Foreigner|1984|r
The Search Is Over|Survivor|1984|ra
Bad|U2|1984|r
High on Emotion|Chris de Burgh|1984|p
Missing You|John Waite|1984|r
Macho|Doe Maar|1984|n
Over de muur|Klein Orkest|1984|nt
Heaven Knows I'm Miserable Now|The Smiths|1984|i
Neutron Dance|The Pointer Sisters|1984|f|Beverly Hills Cop
Come to the Sabbath|Mercyful Fate|1984|m
Heavy Metal Breakdown|Grave Digger|1984|m
Eighties|Killing Joke|1984|r
The Old Man Down the Road|John Fogerty|1984|r
Die, Die My Darling|Misfits|1984|P
Almost Paradise|Mike Reno & Ann Wilson|1984|pf
(I'll Never Be) Maria Magdalena|Sandra|1985|p
19|Paul Hardcastle|1985|do
3e sexe|Indochine|1985|q
A Good Heart|Feargal Sharkey|1985|p
A View to a Kill|Duran Duran|1985|pf|James Bond: A View to a Kill
Addicted to Love|Robert Palmer|1985|rw
Alive and Kicking|Simple Minds|1985|rwp
All I Need Is a Miracle|Mike + The Mechanics|1985|p
And She Was|Talking Heads|1985|i
Axel F|Harold Faltermeyer|1985|f|Beverly Hills Cop
Back to the Future|Alan Silvestri|1985|f|Back to the Future
Bonded by Blood|Exodus|1985|mw
Broken Wings|Mr. Mister|1985|rw
Brothers in Arms|Dire Straits|1985|rtw
Burning Heart|Survivor|1985|rfw|Rocky
Chain Reaction|Diana Ross|1985|ps
Cheri, Cheri Lady|Modern Talking|1985|p
Cherish|Kool & The Gang|1985|ps
Close to Me|The Cure|1985|riw
Cloudbusting|Kate Bush|1985|pi
Conga|Miami Sound Machine|1985|pxl
Crazy for You|Madonna|1985|pa
Dancing in the Street|David Bowie & Mick Jagger|1985|p
Dirty Old Town|The Pogues|1985|c
Don't Lose My Number|Phil Collins|1985|p
Don't You (Forget About Me)|Simple Minds|1985|rfwp|The Breakfast Club
Dress You Up|Madonna|1985|p
Election Day|Arcadia|1985|p
Every Time You Go Away|Paul Young|1985|p
Everybody Wants to Rule the World|Tears for Fears|1985|p
Everytime You Go Away|Paul Young|1985|p
Frankie|Sister Sledge|1985|s
Head over Heels|Tears for Fears|1985|p
Hell Awaits|Slayer|1985|mw
Holding Back the Years|Simply Red|1985|p
Home Sweet Home|Mötley Crüe|1985|mrw
How Will I Know|Whitney Houston|1985|ps
Hunting High and Low|a-ha|1985|pa
I'm on Fire|Bruce Springsteen|1985|rw
I'm Your Man|Wham!|1985|py
If You Love Somebody Set Them Free|Sting|1985|p
Ik meen 't|André Hazes|1985|n
In Between Days|The Cure|1985|riw
In My Dreams|Dokken|1985|mw
In the Heat of the Night|Sandra|1985|p
Into the Groove|Madonna|1985|p
Je te donne|Jean-Jacques Goldman|1985|q
Jeanny|Falco|1985|xjp
Kayleigh|Marillion|1985|rw
Kronenburg Park|Frank Boeijen Groep|1985|n
Kyrie|Mr. Mister|1985|rw
L'Aziza|Daniel Balavoine|1985|q
La det swinge|Bobbysocks!|1985|pe
La Montanara|Kastelruther Spatzen|1985|xj
Lavender|Marillion|1985|r
Lena|2 Belgen|1985|ib
Les yeux revolver|Marc Lavoine|1985|q
Life in a Northern Town|The Dream Academy|1985|po
Life Is Life|Opus|1985|po
Lightning Strikes Again|Dokken|1985|mw
Living in America|James Brown|1985|sf|Rocky
Macumba|Jean-Pierre Mader|1985|q
Madhouse|Anthrax|1985|mw
Main Theme (Super Mario Bros.)|Koji Kondo|1985|fG
Material Girl|Madonna|1985|p
Mechanix|Megadeth|1985|mw
Meidengroep|Kinderen voor Kinderen|1985|ng
Merry Christmas Everyone|Shakin' Stevens|1985|pk
Metal Heart|Accept|1985|mw
Mistral gagnant|Renaud|1985|q
Money for Nothing|Dire Straits|1985|rw
Nightshift|Commodores|1985|hs
Nikita|Elton John|1985|p
Oh Sheila|Ready for the World|1985|s
Oh Yeah|Yello|1985|f|Ferris Bueller's Day Off
Ohne dich (schlaf ich heut Nacht nicht ein)|Münchener Freiheit|1985|xj
One More Night|Phil Collins|1985|p
One Vision|Queen|1985|rw
Part-Time Lover|Stevie Wonder|1985|ps
Partenaire particulier|Partenaire Particulier|1985|q
Party All the Time|Eddie Murphy|1985|po
Pizzalied (Effe wachten)|André van Duin|1985|n
Quelque chose de Tennessee|Johnny Hallyday|1985|q
Raspberry Beret|Prince|1985|ps
Rhythm of the Night|DeBarge|1985|s
Road to Nowhere|Talking Heads|1985|riw
Rock and Roll Children|Dio|1985|mw
Rock Me Amadeus|Falco|1985|pj
Running Up That Hill|Kate Bush|1985|ptivT|Stranger Things
Russians|Sting|1985|p
Sara|Starship|1985|pa
Sauver l'amour|Daniel Balavoine|1985|q
Saving All My Love for You|Whitney Houston|1985|ps
Say You, Say Me|Lionel Richie|1985|psa
Separate Lives|Phil Collins & Marilyn Martin|1985|pa
Shake the Disease|Depeche Mode|1985|p
She Sells Sanctuary|The Cult|1985|rw
Silent Running (On Dangerous Ground)|Mike + The Mechanics|1985|p
Sisters Are Doin' It for Themselves|Eurythmics & Aretha Franklin|1985|ps
Slave to the Rhythm|Grace Jones|1985|s
So Far Away|Dire Straits|1985|rw
Some Like It Hot|The Power Station|1985|r
St. Elmo's Fire (Man in Motion)|John Parr|1985|frw|St. Elmo's Fire
Sussudio|Phil Collins|1985|p
Take On Me|a-ha|1985|pt
Tarzan Boy|Baltimora|1985|po
The Captain of Her Heart|Double|1985|po
The Power of Love|Huey Lewis and the News|1985|farw|Back to the Future
The Sun Always Shines on T.V.|a-ha|1985|p
The Sweetest Taboo|Sade|1985|s
The Whole of the Moon|The Waterboys|1985|it
There Must Be an Angel (Playing with My Heart)|Eurythmics|1985|p
Things Can Only Get Better|Howard Jones|1985|p
Ticket to the Tropics|Gerard Joling|1985|p
Tombé pour la France|Étienne Daho|1985|q
Trapped|Colonel Abrams|1985|d
Voices Carry|'Til Tuesday|1985|i
Walk of Life|Dire Straits|1985|rw
Walking on Sunshine|Katrina and the Waves|1985|pz
We Are the World|USA for Africa|1985|p
We Built This City|Starship|1985|rw
We Don't Need Another Hero (Thunderdome)|Tina Turner|1985|pfs|Mad Max Beyond Thunderdome
West End Girls|Pet Shop Boys|1985|p
When the Going Gets Tough, the Tough Get Going|Billy Ocean|1985|ps
Working Class Man|Jimmy Barnes|1985|rw
Would I Lie to You?|Eurythmics|1985|p
You Can Win If You Want|Modern Talking|1985|p
Overjoyed|Stevie Wonder|1985|sa
Freeway of Love|Aretha Franklin|1985|s
Slave to Love|Bryan Ferry|1985|pa
Don't Stop the Dance|Bryan Ferry|1985|p
Wrap Her Up|Elton John & George Michael|1985|p
Santa Lucia by Night|George Baker Selection|1985|p
Cannonball|Supertramp|1985|p
If I Was|Midge Ure|1985|p
Hit That Perfect Beat|Bronski Beat|1985|pd
You Are My World|The Communards|1985|p
Get It On (Bang a Gong)|The Power Station|1985|r
Life's What You Make It|Talk Talk|1985|p
Vienna Calling|Falco|1985|p
Touch by Touch|Joy|1985|p
Future Brain|Den Harrow|1985|d
Tonight|Tina Turner & David Bowie|1985|pa
These Dreams|Heart|1985|ra
What About Love|Heart|1985|r
Never|Heart|1985|r
Take Me Home|Phil Collins|1985|p
Hounds of Love|Kate Bush|1985|p
Your Latest Trick|Dire Straits|1985|r
Josephine|Chris Rea|1985|pa
Sanctify Yourself|Simple Minds|1985|r
Love Is in Your Eyes|Gerard Joling|1985|pa
Cities in Dust|Siouxsie and the Banshees|1985|i
Rain|The Cult|1985|r
Ik dans wel met mezelf|De Kreuners|1985|nb
Love Like Blood|Killing Joke|1985|r
Centerfield|John Fogerty|1985|r
Circle of the Tyrants|Celtic Frost|1985|m
Bestial Invasion|Destruction|1985|m
Summertime Girls|Y&T|1985|m
Wild Child|W.A.S.P.|1985|m
Blind in Texas|W.A.S.P.|1985|m
(I Just) Died in Your Arms|Cutting Crew|1986|po
(You Gotta) Fight for Your Right (To Party!)|Beastie Boys|1986|hx
A Different Corner|George Michael|1986|pa
A Kind of Magic|Queen|1986|rw
Absolute Beginners|David Bowie|1986|pf|Absolute Beginners
Ain't Nothin' Goin' On but the Rent|Gwen Guthrie|1986|s
Always the Sun|The Stranglers|1986|i
Amanda|Boston|1986|rwa
Angel of Death|Slayer|1986|mw
Anne|Herman van Veen|1986|n
Atlantis Is Calling (S.O.S. for Love)|Modern Talking|1986|p
Battery|Metallica|1986|mw
Big Time|Peter Gabriel|1986|p
Bigmouth Strikes Again|The Smiths|1986|i
Bizarre Love Triangle|New Order|1986|it
Brother Louie|Modern Talking|1986|p
C'est comme ça|Les Rita Mitsouko|1986|q
Caravan of Love|The Housemartins|1986|p
Caruso|Lucio Dalla|1986|p
Dancing on the Ceiling|Lionel Richie|1986|ps
Danger Zone|Kenny Loggins|1986|frw|Top Gun
Disposable Heroes|Metallica|1986|mw
Don't Dream It's Over|Crowded House|1986|prw
Don't Get Me Wrong|The Pretenders|1986|p
Don't Give Up|Peter Gabriel & Kate Bush|1986|rw
Don't Leave Me This Way|The Communards|1986|d
Driving Home for Christmas|Chris Rea|1986|pk
En rouge et noir|Jeanne Mas|1986|q
Friends Will Be Friends|Queen|1986|r
Geronimo's Cadillac|Modern Talking|1986|p
Glory of Love|Peter Cetera|1986|fa|The Karate Kid
Graceland|Paul Simon|1986|c
Greatest Love of All|Whitney Houston|1986|ps
Happy Hour|The Housemartins|1986|i
He's Back (The Man Behind the Mask)|Alice Cooper|1986|mw
Heartbeat|Don Johnson|1986|r
Heaven Can Wait|Iron Maiden|1986|mw
Higher Love|Steve Winwood|1986|p
Hijo de la luna|Mecano|1986|la
Hip to Be Square|Huey Lewis and the News|1986|rw
Holiday Rap|MC Miker G & DJ Sven|1986|hxz
Human|The Human League|1986|p
I Ain't Superstitious|Megadeth|1986|mw
If You Leave|Orchestral Manoeuvres in the Dark|1986|f|Pretty in Pink
In the Army Now|Status Quo|1986|rw
In Your Eyes|Peter Gabriel|1986|frw|Say Anything...
Invisible Touch|Genesis|1986|rwp
Is This Love|Alison Moyet|1986|p
It's Tricky|Run-DMC|1986|h
J'aime la vie|Sandra Kim|1986|pbeq
Je te promets|Johnny Hallyday|1986|qa
Kiss|Prince|1986|ps
L'envie|Johnny Hallyday|1986|q
Land of Confusion|Genesis|1986|rwp
Les brunes comptent pas pour des prunes|Lio|1986|qb
Les démons de minuit|Images|1986|q
Lessons in Love|Level 42|1986|p
Libertine|Mylène Farmer|1986|q
Live to Tell|Madonna|1986|pa
Livin' on a Prayer|Bon Jovi|1986|rxwm
MacGyver Theme|Randy Edelman|1986|v|MacGyver
Manic Monday|The Bangles|1986|py
Master of Puppets|Metallica|1986|mwv|Stranger Things
Midnight Lady|Chris Norman|1986|pa
Missionary Man|Eurythmics|1986|r
Nasty|Janet Jackson|1986|p
Nobody's Fool|Cinderella|1986|mw
Notorious|Duran Duran|1986|p
Oh l'amour|Erasure|1986|p
On My Own|Patti LaBelle & Michael McDonald|1986|sa
On the Beach|Chris Rea|1986|pz
Open Your Heart|Madonna|1986|p
Orgasmatron|Motörhead|1986|mw
Orion|Metallica|1986|mw
Ouragan|Stéphanie|1986|q
Panic|The Smiths|1986|i
Papa Don't Preach|Madonna|1986|p
Peace Sells|Megadeth|1986|mw
Pleasure to Kill|Kreator|1986|mw
Rage Hard|Frankie Goes to Hollywood|1986|p
Raining Blood|Slayer|1986|mw
Rock the Night|Europe|1986|mw
Rumors|Timex Social Club|1986|s
Shake Me|Cinderella|1986|mw
Shake You Down|Gregory Abbott|1986|s
Shot in the Dark|Ozzy Osbourne|1986|mw
Showing Out (Get Fresh at the Weekend)|Mel & Kim|1986|d
Sledgehammer|Peter Gabriel|1986|prw
Sometimes|Erasure|1986|p
Stranger in a Strange Land|Iron Maiden|1986|mw
Stuck with You|Huey Lewis and the News|1986|p
Suburbia|Pet Shop Boys|1986|p
Sweet Freedom|Michael McDonald|1986|s
Sweet Love|Anita Baker|1986|sa
Take Me Home Tonight|Eddie Money|1986|r
Take My Breath Away|Berlin|1986|fa|Top Gun
The Edge of Heaven|Wham!|1986|p
The Final Countdown|Europe|1986|rxwm
The Lady in Red|Chris de Burgh|1986|pa
The Way It Is|Bruce Hornsby and the Range|1986|p
There Is a Light That Never Goes Out|The Smiths|1986|rtiw
There'll Be Sad Songs (To Make You Cry)|Billy Ocean|1986|sa
Thorn in My Side|Eurythmics|1986|p
Top Gun Anthem|Harold Faltermeyer|1986|f|Top Gun
Touch Me (I Want Your Body)|Samantha Fox|1986|p
True Blue|Madonna|1986|p
True Colors|Cyndi Lauper|1986|p
Turbo Lover|Judas Priest|1986|mw
Two of Hearts|Stacey Q|1986|do
Typical Male|Tina Turner|1986|p
Venus|Bananarama|1986|pdy
Voyage Voyage|Desireless|1986|pdqo
Wake Up Dead|Megadeth|1986|mw
Walk Like an Egyptian|The Bangles|1986|py
Walk This Way|Run-DMC|1986|h
Wasted Years|Iron Maiden|1986|mw
We Don't Have to Take Our Clothes Off|Jermaine Stewart|1986|p
Welcome Home (Sanitarium)|Metallica|1986|mw
What Have You Done for Me Lately|Janet Jackson|1986|s
When I Think of You|Janet Jackson|1986|s
Who Wants to Live Forever|Queen|1986|rfw|Highlander
Why Can't This Be Love|Van Halen|1986|rw
Wild Wild Life|Talking Heads|1986|i
Word Up!|Cameo|1986|s
You Be Illin'|Run-D.M.C.|1986|h
You Can Call Me Al|Paul Simon|1986|pc
You Can Leave Your Hat On|Joe Cocker|1986|rfw|9½ Weeks
You Give Love a Bad Name|Bon Jovi|1986|rw
You Keep Me Hangin' On|Kim Wilde|1986|p
You're the Voice|John Farnham|1986|rw
Zelda Main Theme|Koji Kondo|1986|fG
Ève lève-toi|Julie Pietri|1986|q
Diamonds on the Soles of Her Shoes|Paul Simon|1986|p
Coming Around Again|Carly Simon|1986|p
Tonight, Tonight, Tonight|Genesis|1986|r
Throwing It All Away|Genesis|1986|pa
In Too Deep|Genesis|1986|pa
A Question of Time|Depeche Mode|1986|p
Stripped|Depeche Mode|1986|p
Through the Barricades|Spandau Ballet|1986|pa
Skin Trade|Duran Duran|1986|p
Living in Another World|Talk Talk|1986|p
Easy Lady|Spagna|1986|d
Almaz|Randy Crawford|1986|sa
Big Fun|The Gap Band|1986|s
Candy|Cameo|1986|s
I'll Be Over You|Toto|1986|ra
Cherokee|Europe|1986|r
Red Rain|Peter Gabriel|1986|r
Cry Wolf|a-ha|1986|p
Manhattan Skyline|a-ha|1986|p
Jongens hebben geluk|De Kreuners|1986|nb
Real Wild Child (Wild One)|Iggy Pop|1986|r
Solitude|Candlemass|1986|m
Curse the Gods|Destruction|1986|m
We Gotta Know|Cro-Mags|1986|P
Hard Times|Cro-Mags|1986|P
I Against I|Bad Brains|1986|P
(Empty) Tankard|Tankard|1986|mx
(I've Had) The Time of My Life|Bill Medley & Jennifer Warnes|1987|f|Dirty Dancing
Alone|Heart|1987|rw
Always on My Mind|Pet Shop Boys|1987|p
Angel|Aerosmith|1987|rwa
Animal|Def Leppard|1987|mw
Armageddon It|Def Leppard|1987|mw
Bad|Michael Jackson|1987|p
Bad Boys|Inner Circle|1987|l
Bamboléo|Gipsy Kings|1987|pzl
Beds Are Burning|Midnight Oil|1987|rw
Bombenhagel|Sodom|1987|mw
Boys (Summertime Love)|Sabrina|1987|pz
Brandweerman Sam|Brandweerman Sam|1987|gnv|Brandweerman Sam~Fireman Sam
Call Me|Spagna|1987|p
Carrie|Europe|1987|rwm
Carrousel|Bart Kaëll|1987|nb
Caught in a Mosh|Anthrax|1987|mw
Circle in the Sand|Belinda Carlisle|1987|p
Crazy Crazy Nights|KISS|1987|rwm
Crockett's Theme|Jan Hammer|1987|v|Miami Vice
Dansen op de vulkaan|De Dijk|1987|n
Djobi, Djoba|Gipsy Kings|1987|l
Do You Hear What I Hear?|Whitney Houston|1987|sk
DuckTales Theme|Jeff Pescetto|1987|vgWG|DuckTales
Dude (Looks Like a Lady)|Aerosmith|1987|rw
Ella, elle l'a|France Gall|1987|q
Englishman in New York|Sting|1987|rw
Everywhere|Fleetwood Mac|1987|prw
Everywhere You Look|Jesse Frederick|1987|v|Full House
Fairytale of New York|The Pogues|1987|pkcrw
Faith|George Michael|1987|p
Fighting the World|Manowar|1987|mw
Forever and Ever, Amen|Randy Travis|1987|c
Future World|Helloween|1987|mw
Girls, Girls, Girls|Mötley Crüe|1987|mwr
Halloween|Helloween|1987|mw
Hands to Heaven|Breathe|1987|pa
Heart|Pet Shop Boys|1987|p
Heaven Is a Place on Earth|Belinda Carlisle|1987|p
Here I Go Again|Whitesnake|1987|rmw
Hold Me Now|Johnny Logan|1987|pe
Hungry Eyes|Eric Carmen|1987|pf|Dirty Dancing
Hysteria|Def Leppard|1987|mw
I Should Be So Lucky|Kylie Minogue|1987|p
I Still Haven't Found What I'm Looking For|U2|1987|rw
I Think We're Alone Now|Tiffany|1987|p
I Wanna Dance with Somebody|Whitney Houston|1987|pxs
I'm the Man|Anthrax|1987|mw
Indians|Anthrax|1987|mw
Is This Love|Whitesnake|1987|rwm
It's a Sin|Pet Shop Boys|1987|p
It's the End of the World as We Know It (And I Feel Fine)|R.E.M.|1987|riw
Joe le taxi|Vanessa Paradis|1987|q
Just a Friend of Mine|Vaya Con Dios|1987|pb
Just Like Heaven|The Cure|1987|rtiw
Kiss of Death|Dokken|1987|mw
La Bamba|Los Lobos|1987|pxl
La Isla Bonita|Madonna|1987|pzl
Learning to Fly|Pink Floyd|1987|rw
Leave Me Alone|Michael Jackson|1987|p
Little Lies|Fleetwood Mac|1987|prw
Love Changes (Everything)|Climie Fisher|1987|p
Là-bas|Jean-Jacques Goldman & Sirima|1987|q
Mag het licht uit|De Dijk|1987|n
Mary's Prayer|Danny Wilson|1987|p
Mony Mony|Billy Idol|1987|rw
Mooie dagen|Johan Verminnen|1987|nb
Mr. Brownstone|Guns N' Roses|1987|mw
Need You Tonight|INXS|1987|rw
Never Gonna Give You Up|Rick Astley|1987|pT
Never Let Me Down Again|Depeche Mode|1987|riw
Nightrain|Guns N' Roses|1987|mw
No Sleep till Brooklyn|Beastie Boys|1987|h
Nothing's Gonna Change My Love for You|Glenn Medeiros|1987|pa
Nothing's Gonna Stop Us Now|Starship|1987|p
One More Try|George Michael|1987|pa
Paid in Full|Eric B. & Rakim|1987|h
Paradise City|Guns N' Roses|1987|rmw
Patience|Guns N' Roses|1987|rwm
Pour Some Sugar on Me|Def Leppard|1987|rmw
Pump Up the Volume|MARRS|1987|d
Push It|Salt-N-Pepa|1987|h
Rag Doll|Aerosmith|1987|rw
Rechtop in de wind|Marcha|1987|ne
Respectable|Mel & Kim|1987|p
Rhythm Is Gonna Get You|Gloria Estefan|1987|pl
Rock Me|Great White|1987|mw
Run to Paradise|The Choirboys|1987|rw
Sans contrefaçon|Mylène Farmer|1987|q
She's Like the Wind|Patrick Swayze|1987|pf|Dirty Dancing
Sierra Madre|Zillertaler Schürzenjäger|1987|xj
Sierra Madre del Sur|Zillertaler Schürzenjäger|1987|xj
Sign Your Name|Terence Trent D'Arby|1987|h
Still of the Night|Whitesnake|1987|mw
Sweet Child o' Mine|Guns N' Roses|1987|rmtwx
Sweet Victory|David Glen Eisley|1987|rGw
Talk Dirty to Me|Poison|1987|mrw
Teenage Mutant Ninja Turtles|Chuck Lorre|1987|gvG|Teenage Mutant Ninja Turtles
Tell It to My Heart|Taylor Dayne|1987|pd
The Living Daylights|a-ha|1987|f|James Bond: The Living Daylights
The Loco-Motion|Kylie Minogue|1987|p
The One I Love|R.E.M.|1987|riw
The Way You Make Me Feel|Michael Jackson|1987|p
Tom's Diner|Suzanne Vega|1987|p
True Faith|New Order|1987|pi
Unchain My Heart|Joe Cocker|1987|rw
Wanted Dead or Alive|Bon Jovi|1987|rw
Welcome to the Jungle|Guns N' Roses|1987|rmw
Where the Streets Have No Name|U2|1987|rwt
Who's That Girl|Madonna|1987|pf|Who's That Girl
Wild Side|Mötley Crüe|1987|mw
Wishing Well|Terence Trent D'Arby|1987|h
With or Without You|U2|1987|rtwa
Wonderful Life|Black|1987|pa
Yé ké yé ké|Mory Kanté|1987|dz
Évidemment|France Gall|1987|q
Één kopje koffie|VOF De Kunst|1987|n
You Win Again|Bee Gees|1987|p
Got My Mind Set on You|George Harrison|1987|p
Brilliant Disguise|Bruce Springsteen|1987|r
Tunnel of Love|Bruce Springsteen|1987|r
U Got the Look|Prince|1987|p
Causing a Commotion|Madonna|1987|p
Strangelove|Depeche Mode|1987|p
Behind the Wheel|Depeche Mode|1987|p
Never Can Say Goodbye|The Communards|1987|pd
Everything I Own|Boy George|1987|pl
Everlasting Love|Sandra|1987|p
Hot Girl|Sabrina|1987|p
Rock Steady|The Whispers|1987|s
Heat of the Night|Bryan Adams|1987|r
Fragile|Sting|1987|pa
Let's Dance|Chris Rea|1987|p
I Need Love|LL Cool J|1987|h
Bring the Noise|Public Enemy|1987|h
Why Can't I Be You?|The Cure|1987|i
Lips Like Sugar|Echo & the Bunnymen|1987|i
This Corrosion|The Sisters of Mercy|1987|i
Lucretia My Reflection|The Sisters of Mercy|1987|i
All We Are|Warlock|1987|m
Für immer|Warlock|1987|m
Under Jolly Roger|Running Wild|1987|m
Abigail|King Diamond|1987|m
Hall of the Mountain King|Savatage|1987|m
Satch Boogie|Joe Satriani|1987|r
Surfing with the Alien|Joe Satriani|1987|r
Always with Me, Always with You|Joe Satriani|1987|r
Voracious Souls|Death Angel|1987|m
Bewitched|Candlemass|1987|m
At the Gallows End|Candlemass|1987|m
Mad Butcher|Destruction|1987|m
In Union We Stand|Overkill|1987|m
Fuck You|Overkill|1987|m
Love Removal Machine|The Cult|1987|r
Lil' Devil|The Cult|1987|r
Me Against the World|Lizzy Borden|1987|m
Killing Technology|Voivod|1987|m
...And Justice for All|Metallica|1988|mw
A Groovy Kind of Love|Phil Collins|1988|pa
A Little Respect|Erasure|1988|p
All She Wants Is|Duran Duran|1988|p
Alphabet St.|Prince|1988|s
Angel of Harlem|U2|1988|r
Antisocial|Anthrax|1988|mw
Baby Can I Hold You|Tracy Chapman|1988|ca
Baby Don't Forget My Number|Milli Vanilli|1988|pd
Bad Medicine|Bon Jovi|1988|rw
Bamboleo|Julio Iglesias|1988|l
Beat Dis|Bomb the Bass|1988|d
Big Fun|Inner City|1988|d
Blackened|Metallica|1988|mw
Born to Be My Baby|Bon Jovi|1988|rw
Buffalo Stance|Neneh Cherry|1988|h
Calimero|Danny de Munk|1988|gnv|Calimero
Can I Play with Madness|Iron Maiden|1988|mw
Chains of Love|Erasure|1988|p
Close My Eyes Forever|Lita Ford & Ozzy Osbourne|1988|mw
Cold Hearted|Paula Abdul|1988|p
Dangerous|Roxette|1988|p
Desire|U2|1988|rw
Dirty Diana|Michael Jackson|1988|p
Doctorin' the Tardis|The Timelords|1988|dx
Domino Dancing|Pet Shop Boys|1988|p
Don't Be Cruel|Bobby Brown|1988|h
Don't Turn Around|Aswad|1988|l
Don't Worry Be Happy|Bobby McFerrin|1988|pzlo
Dr. Stein|Helloween|1988|mw
Dressed for Success|Roxette|1988|p
Drop the Boy|Bros|1988|py
Eagle Fly Free|Helloween|1988|mw
Especially for You|Kylie Minogue & Jason Donovan|1988|p
Every Little Step|Bobby Brown|1988|h
Every Rose Has Its Thorn|Poison|1988|rwm
Eyes of a Stranger|Queensrÿche|1988|mw
Fallen Angel|Poison|1988|mw
Fast Car|Tracy Chapman|1988|ptc
Father Figure|George Michael|1988|p
First Time|Robin Beck|1988|pao
Forever Young|Rod Stewart|1988|p
Geef mij je angst|André Hazes|1988|n
Get Outta My Dreams, Get into My Car|Billy Ocean|1988|ps
Gimme Hope Jo'anna|Eddy Grant|1988|pxl
Girl You Know It's True|Milli Vanilli|1988|pd
Good Life|Inner City|1988|d
Got to Be Certain|Kylie Minogue|1988|p
Gypsy Road|Cinderella|1988|mw
Hail and Kill|Manowar|1988|mw
Hand in Hand|Koreana|1988|p
Handle with Care|Traveling Wilburys|1988|rw
Hangin' Tough|New Kids on the Block|1988|py
Harvester of Sorrow|Metallica|1988|mw
Headhunter|Front 242|1988|db
Heart of Steel|Manowar|1988|mw
Hier kommt Alex|Die Toten Hosen|1988|jrw
I Don't Want Your Love|Duran Duran|1988|p
I Owe You Nothing|Bros|1988|py
I Want Out|Helloween|1988|mw
I Want Your Love|Transvision Vamp|1988|r
I'll Be There for You|Bon Jovi|1988|rwa
I'm Gonna Be (500 Miles)|The Proclaimers|1988|rxow
Into the Pit|Testament|1988|mw
It Takes Two|Rob Base and DJ E-Z Rock|1988|hx
Je ne sais pas pourquoi|Kylie Minogue|1988|p
Keeper of the Seven Keys|Helloween|1988|mw
Kings of Metal|Manowar|1988|mw
Kiss|Art of Noise & Tom Jones|1988|p
Kiss Me Deadly|Lita Ford|1988|mw
Kokomo|The Beach Boys|1988|pzf|Cocktail
Lay Your Hands on Me|Bon Jovi|1988|rw
Left to My Own Devices|Pet Shop Boys|1988|p
Listen to Your Heart|Roxette|1988|p
Love Bites|Def Leppard|1988|rw
Man in the Mirror|Michael Jackson|1988|pt
Miracle Man|Ozzy Osbourne|1988|mw
Mistletoe and Wine|Cliff Richard|1988|pk
My Prerogative|Bobby Brown|1988|h
Nathan Jones|Bananarama|1988|py
Ne partez pas sans moi|Céline Dion|1988|qe
Never Tear Us Apart|INXS|1988|rw
Never Trust a Stranger|Kim Wilde|1988|p
New Sensation|INXS|1988|rw
Nothin' but a Good Time|Poison|1988|rwm
Nuit de folie|Début de Soirée|1988|qx
One|Metallica|1988|mwa
One Moment in Time|Whitney Houston|1988|ps
Orange Crush|R.E.M.|1988|ri
Orinoco Flow|Enya|1988|p
Over the Wall|Testament|1988|mw
Parents Just Don't Understand|DJ Jazzy Jeff & The Fresh Prince|1988|h
Perfect|Fairground Attraction|1988|po
Pourvu qu'elles soient douces|Mylène Farmer|1988|q
Puerto Rico|Vaya Con Dios|1988|pb
Pull the Plug|Death|1988|mw
Rhythm of Love|Scorpions|1988|mw
Roll with It|Steve Winwood|1988|p
Rush Hour|Jane Wiedlin|1988|po
Seventeen|Winger|1988|mw
Seventh Son of a Seventh Son|Iron Maiden|1988|mw
Ship of Fools|Erasure|1988|p
Silent Scream|Slayer|1988|mw
Simply Irresistible|Robert Palmer|1988|rw
Smooth Criminal|Michael Jackson|1988|p
South of Heaven|Slayer|1988|mw
Stand|R.E.M.|1988|ri
Stay on These Roads|a-ha|1988|pa
Stop!|Sam Brown|1988|pa
Straight Outta Compton|N.W.A|1988|h
Straight Up|Paula Abdul|1988|p
Suedehead|Morrissey|1988|rw
Sunshine on Leith|The Proclaimers|1988|ca
Superfly Guy|S'Express|1988|d
Talkin' 'bout a Revolution|Tracy Chapman|1988|c
Teardrops|Womack & Womack|1988|s
Tell Me|Nick Kamen|1988|p
The Clairvoyant|Iron Maiden|1988|mw
The Evil That Men Do|Iron Maiden|1988|mw
The Living Years|Mike + The Mechanics|1988|pa
The New Order|Testament|1988|mw
The Only Way Is Up|Yazz|1988|d
The Sound of C|Confetti's|1988|db
The Way to Your Heart|Soulsister|1988|pb
Theme from S-Express|S'Express|1988|d
There She Goes|The La's|1988|i
Together Forever|Rick Astley|1988|p
Twist in My Sobriety|Tanita Tikaram|1988|p
Two Hearts|Phil Collins|1988|p
Under the Milky Way|The Church|1988|row
We Call It Acieed|D Mob|1988|d
Westerland|Die Ärzte|1988|jrw
What's on Your Mind (Pure Energy)|Information Society|1988|d
Wheels of Fire|Manowar|1988|mw
When Will I Be Famous?|Bros|1988|p
Where Is My Mind?|Pixies|1988|rtiw
Wij houden van Oranje|André Hazes|1988|nx
Wild Rhythm|René Froger|1988|xj
Wild Thing|Tone Lōc|1988|h
Wild World|Maxi Priest|1988|l
Wild, Wild West|The Escape Club|1988|po
Wind Beneath My Wings|Bette Midler|1988|paf|Beaches
You Came|Kim Wilde|1988|p
You Got It (The Right Stuff)|New Kids on the Block|1988|py
Zet een kaars voor je raam|Rob de Nijs|1988|n
Stop!|Erasure|1988|p
Four Letter Word|Kim Wilde|1988|pa
Pamela|Toto|1988|r
Stop Loving You|Toto|1988|r
Superstitious|Europe|1988|r
All I Want Is You|U2|1988|ra
Missing You|Chris de Burgh|1988|p
Touchy!|a-ha|1988|p
Express Yourself|N.W.A|1988|h
Don't Believe the Hype|Public Enemy|1988|h
Children's Story|Slick Rick|1988|h
Winter in America|René Froger|1988|pa
Don't Cry for Louie|Vaya Con Dios|1988|pb
Johnny|Vaya Con Dios|1988|pb
Like a Mountain|Soulsister|1988|pb
Welcome to Paradise|Front 242|1988|db
I Sit on Acid|Lords of Acid|1988|db
Everyday Is Like Sunday|Morrissey|1988|i
Teen Age Riot|Sonic Youth|1988|i
Freak Scene|Dinosaur Jr.|1988|i
Mother|Danzig|1988|m
Cult of Personality|Living Colour|1988|r
Fisherman's Blues|The Waterboys|1988|r
Surf Nicaragua|Sacred Reich|1988|m
I Hate Myself for Loving You|Joan Jett & the Blackhearts|1988|r
Stigmata|Ministry|1988|m
Conquistadores|Running Wild|1988|m
Verliefd op Chris Lomme|De Kreuners|1989|nb
18 and Life|Skid Row|1989|rwm
Agent Orange|Sodom|1989|mw
Alfred J. Kwak|Herman van Veen|1989|nvG
Alfred Jodocus Kwak|Herman van Veen|1989|gnv|Alfred J. Kwak
All Around the World|Lisa Stansfield|1989|s
Alles kan een mens gelukkig maken|René Froger & Het Goede Doel|1989|nj
Anne|Clouseau|1989|nb
Another Day in Paradise|Phil Collins|1989|p
Back to Life (However Do You Want Me)|Soul II Soul|1989|s
Batdance|Prince|1989|fs|Batman
Belfast Child|Simple Minds|1989|r
Black Velvet|Alannah Myles|1989|ro
Blame It on the Rain|Milli Vanilli|1989|p
Bust a Move|Young MC|1989|h
Cha-La Head-Cha-La|Hironobu Kageyama|1989|vgG|Dragon Ball Z
Cherish|Madonna|1989|p
Chip 'n Dale Rescue Rangers Theme|The Jets|1989|gvW|Knabbel en Babbel~Chip 'n Dale: Rescue Rangers
De Marie-Louise|Bart Kaëll|1989|nbx
Debaser|Pixies|1989|i
Dirty Cash (Money Talks)|The Adventures of Stevie V|1989|d
Don't Wanna Lose You|Gloria Estefan|1989|pa
Door de wind|Ingeborg|1989|nbe
Dr. Feelgood|Mötley Crüe|1989|mrw
Een eigen huis|René Froger|1989|nj
Electric Youth|Debbie Gibson|1989|p
Epic|Faith No More|1989|rwm
Escapade|Janet Jackson|1989|s
Eternal Flame|The Bangles|1989|pya
Express Yourself|Madonna|1989|p
Fais-moi une place|Julien Clerc|1989|q
Falling to Pieces|Faith No More|1989|rm
Fight the Power|Public Enemy|1989|h
Fools Gold|The Stone Roses|1989|i
Free Fallin'|Tom Petty|1989|rw
French Kiss|Lil Louis|1989|d
Funky Cold Medina|Tone Lōc|1989|h
Get on Your Feet|Gloria Estefan|1989|pl
Getting Away with It|Electronic|1989|p
Girl I'm Gonna Miss You|Milli Vanilli|1989|pa
Groot hart|De Dijk|1989|n
Hand on Your Heart|Kylie Minogue|1989|p
Head Like a Hole|Nine Inch Nails|1989|mw
Heaven|Warrant|1989|ra
Here Comes Your Man|Pixies|1989|i
Here We Are|Gloria Estefan|1989|pa
How Am I Supposed to Live Without You|Michael Bolton|1989|pa
Hélène|Roch Voisine|1989|qa
I Don't Wanna Lose You|Tina Turner|1989|pa
I Drove All Night|Cyndi Lauper|1989|p
I Remember You|Skid Row|1989|mrw
I Wanna Be Adored|The Stone Roses|1989|i
I Want It All|Queen|1989|rw
I Want That Man|Deborah Harry|1989|p
I Won't Back Down|Tom Petty|1989|rw
If I Could Turn Back Time|Cher|1989|p
If You Don't Know Me by Now|Simply Red|1989|p
Ik kan het niet alleen|De Dijk|1989|n
Ik wil de wereld zien|Johan Verminnen|1989|nb
Infinity|Guru Josh|1989|d
Janie's Got a Gun|Aerosmith|1989|rw
Keep On Movin'|Soul II Soul|1989|s
Kickstart My Heart|Mötley Crüe|1989|mwr
Kingston Town|UB40|1989|pl
Kiss the Girl|Samuel E. Wright|1989|gfW|De Kleine Zeemeermin~The Little Mermaid
Lambada|Kaoma|1989|pxzol
Lena|Bart Kaëll|1989|nb
Like a Prayer|Madonna|1989|p
Looking for Freedom|David Hasselhoff|1989|xj
Lost in Your Eyes|Debbie Gibson|1989|pa
Love in an Elevator|Aerosmith|1989|rw
Love Shack|The B-52's|1989|px
Love Will Never Do (Without You)|Janet Jackson|1989|s
Lovesong|The Cure|1989|riw
Lullaby|The Cure|1989|i
Maldòn (La musique dans la peau)|Zouk Machine|1989|qlz
Manchild|Neneh Cherry|1989|h
Me Myself and I|De La Soul|1989|h
Miss You Much|Janet Jackson|1989|s
Monkey Gone to Heaven|Pixies|1989|i
Mooi, 't leven is mooi|Will Tura|1989|nb
Nergens goed voor|De Dijk|1989|n
Never Too Late|Kylie Minogue|1989|p
Niemand in de stad|De Dijk|1989|n
No More Bolero's|Gerard Joling|1989|p
Once Bitten, Twice Shy|Great White|1989|mw
Opposites Attract|Paula Abdul|1989|p
Oye mi canto (Hear My Voice)|Gloria Estefan|1989|l
Pacific State|808 State|1989|d
Part of Your World|Jodi Benson|1989|fgW|De Kleine Zeemeermin~The Little Mermaid
Personal Jesus|Depeche Mode|1989|rtiwp
Pet Sematary|Ramones|1989|Prw
Pictures of You|The Cure|1989|i
Poison|Alice Cooper|1989|mrw
Poor Unfortunate Souls|Pat Carroll|1989|gfW|De Kleine Zeemeermin~The Little Mermaid
Practice What You Preach|Testament|1989|mw
Pump Up the Jam|Technotronic|1989|dbu
Rhythm Nation|Janet Jackson|1989|p
Ride on Time|Black Box|1989|du
Right Here Waiting|Richard Marx|1989|pa
Roam|The B-52's|1989|i
Rock Me|Riva|1989|pe
Rockin' in the Free World|Neil Young|1989|rcwt
Runnin' Down a Dream|Tom Petty|1989|rw
Sacrifice|Elton John|1989|pa
Sealed with a Kiss|Jason Donovan|1989|pa
Seinfeld Theme|Jonathan Wolff|1989|v|Seinfeld
She Bangs the Drums|The Stone Roses|1989|i
She Drives Me Crazy|Fine Young Cannibals|1989|p
Simply the Best|Tina Turner|1989|rsw
Something's Gotten Hold of My Heart|Marc Almond & Gene Pitney|1989|p
Song for Whoever|The Beautiful South|1989|p
Sowing the Seeds of Love|Tears for Fears|1989|p
Spetter pieter pater|Herman van Veen|1989|gnv
Steamy Windows|Tina Turner|1989|r
Sweet Surrender|Wet Wet Wet|1989|p
Swing the Mood|Jive Bunny and the Mastermixers|1989|x
Tears on My Pillow|Kylie Minogue|1989|p
Tetris Theme (Korobeiniki)|Hirokazu Tanaka|1989|fG
The Best|Tina Turner|1989|ps
The Look|Roxette|1989|p
The Simpsons Theme|Danny Elfman|1989|vG|The Simpsons
The Sun Rising|The Beloved|1989|d
This Time I Know It's for Real|Donna Summer|1989|pd
Too Many Broken Hearts|Jason Donovan|1989|p
Toxic Waltz|Exodus|1989|mw
Toy Soldiers|Martika|1989|pa
Under the Sea|Samuel E. Wright|1989|fgW|De Kleine Zeemeermin~The Little Mermaid
Valhalla|Blind Guardian|1989|mw
Veronica|Elvis Costello|1989|p
Volare|Gipsy Kings|1989|l
We Didn't Start the Fire|Billy Joel|1989|p
Wicked Game|Chris Isaak|1989|rwat
Woman in Chains|Tears for Fears|1989|p
Wouldn't Change a Thing|Kylie Minogue|1989|p
You Keep It All In|The Beautiful South|1989|p
Youth Gone Wild|Skid Row|1989|mrw
You Got It|Roy Orbison|1989|r
Breakthru|Queen|1989|r
The Miracle|Queen|1989|r
The Invisible Man|Queen|1989|r
Have I Told You Lately|Van Morrison|1989|pa
Oh Father|Madonna|1989|p
Advice for the Young at Heart|Tears for Fears|1989|p
Around My Heart|Sandra|1989|p
I Wish It Would Rain Down|Phil Collins|1989|pa
Something Happened on the Way to Heaven|Phil Collins|1989|p
This Woman's Work|Kate Bush|1989|pa
The Road to Hell|Chris Rea|1989|r
Mandela Day|Simple Minds|1989|r
On Our Own|Bobby Brown|1989|f|Ghostbusters II
Me So Horny|2 Live Crew|1989|h
Heel alleen|Clouseau|1989|nb
Marie-Louise|Bart Kaëll|1989|nbt
Through Before We Started|Soulsister|1989|pb
C Day|Confetti's|1989|db
Move This|Technotronic|1989|db
About a Girl|Nirvana|1989|r
Licence to Kill|Gladys Knight|1989|f|Licence to Kill
Ojalá que llueva café|Juan Luis Guerra|1989|l
Gutter Ballet|Savatage|1989|m
Slowly We Rot|Obituary|1989|m
Alison Hell|Annihilator|1989|m
7 O'Clock|The Quireboys|1989|r
Hey You|The Quireboys|1989|r
Elimination|Overkill|1989|m
The Magic Number|De La Soul|1989|h
Eye Know|De La Soul|1989|h
Fire Woman|The Cult|1989|r
Edie (Ciao Baby)|The Cult|1989|r
Ausgebombt|Sodom|1989|m
Dead, Jail or Rock 'n' Roll|Michael Monroe|1989|r
Bad to the Bone|Running Wild|1989|m
Just Like Heaven|Dinosaur Jr.|1989|i
Waterfall|The Stone Roses|1989|i
21st Century (Digital Boy)|Bad Religion|1990|Prw
A Little Time|The Beautiful South|1990|p
A Touch of Evil|Judas Priest|1990|mw
All I Wanna Do Is Make Love to You|Heart|1990|ra
All the Man That I Need|Whitney Houston|1990|pa
Als een leeuw in een kooi|Willy Sommers|1990|nbx
Altijd heb ik je lief|Clouseau|1990|nb
Are You Ready|AC/DC|1990|mw
Around the Way Girl|LL Cool J|1990|h
Bachata rosa|Juan Luis Guerra|1990|l
Ball and Chain|Social Distortion|1990|Prw
Been Caught Stealing|Jane's Addiction|1990|ri
Better the Devil You Know|Kylie Minogue|1990|p
Birdhouse in Your Soul|They Might Be Giants|1990|i
Blauw|The Scene|1990|n
Blaze of Glory|Jon Bon Jovi|1990|rwf|Young Guns II
Bleed the Freak|Alice in Chains|1990|mw
Blue Sky Mine|Midnight Oil|1990|r
Bonita Applebum|A Tribe Called Quest|1990|h
Bring Your Daughter... to the Slaughter|Iron Maiden|1990|mw
Can I Kick It?|A Tribe Called Quest|1990|h
Cemetery Gates|Pantera|1990|mw
Cherry Pie|Warrant|1990|mw
Close to You|Maxi Priest|1990|l
Cowboys from Hell|Pantera|1990|mw
Cradle of Love|Billy Idol|1990|r
Crazy|Seal|1990|p
Crying in the Rain|a-ha|1990|p
Daar gaat ze|Clouseau|1990|nba
Dag Sinterklaasje|Kinderen voor Kinderen|1990|gn
Dead Skin Mask|Slayer|1990|mw
Disappear|INXS|1990|r
Do the Bartman|The Simpsons|1990|xv|The Simpsons
Doin' the Do|Betty Boo|1990|h
Domination|Pantera|1990|mw
Domino|Clouseau|1990|nb
Dub Be Good to Me|Beats International|1990|d
Eaten Back to Life|Cannibal Corpse|1990|mw
Empire|Queensrÿche|1990|mw
Enjoy the Silence|Depeche Mode|1990|pti
Everybody Dance Now|C+C Music Factory|1990|du
Everybody Everybody|Black Box|1990|du
Freedom! '90|George Michael|1990|p
Friends in Low Places|Garth Brooks|1990|c
Get Up! (Before the Night Is Over)|Technotronic|1990|dbu
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory|1990|dxuh
Got the Time|Anthrax|1990|mw
Groove Is in the Heart|Deee-Lite|1990|do
Hallo jij daar|Mama's Jasje|1990|nb
Hangar 18|Megadeth|1990|mw
Hard Times|The Scabs|1990|rb
He lekker beest|Isabelle A|1990|nb
Hello Afrika|Dr. Alban|1990|du
Here I Am (Come and Take Me)|UB40|1990|l
Het water is veel te diep|Willy Sommers|1990|nb
Hold On|Wilson Phillips|1990|py
Hold On|En Vogue|1990|hy
Hole Hearted|Extreme|1990|r
Holy Smoke|Iron Maiden|1990|mw
Holy Wars... The Punishment Due|Megadeth|1990|mw
Hungry|Winger|1990|mw
I Can't Stand It|Twenty 4 Seven|1990|du
I Don't Know Anybody Else|Black Box|1990|d
I Touch Myself|Divinyls|1990|ro
I'm Your Baby Tonight|Whitney Houston|1990|s
I've Been Thinking About You|Londonbeat|1990|p
Ice Ice Baby|Vanilla Ice|1990|ho
Ik wil je|De Kreuners|1990|nb
Ik wil niet naar school|Pim Pam Pet|1990|gn
Insieme: 1992|Toto Cutugno|1990|pel
It Must Have Been Love|Roxette|1990|pfa|Pretty Woman
Justify My Love|Madonna|1990|p
Killer|Adamski|1990|d
Kinky Afro|Happy Mondays|1990|i
Kleine jongen|André Hazes|1990|n
Le Jerk!|Thierry Hazard|1990|q
Le paradis blanc|Michel Berger|1990|q
Loaded|Primal Scream|1990|i
Louise|Clouseau|1990|nb
Love Takes Time|Mariah Carey|1990|pa
Mama Said Knock You Out|LL Cool J|1990|h
Man in the Box|Alice in Chains|1990|rwm
Moneytalks|AC/DC|1990|rwm
Mooi was die tijd|Corry Konings|1990|nj
More Than Words|Extreme|1990|rw
Nah Neh Nah|Vaya Con Dios|1990|pb
Naked in the Rain|Blue Pearl|1990|d
No Coke|Dr. Alban|1990|du
Nothing Compares 2 U|Sinéad O'Connor|1990|pta
Nu of nooit|De Kreuners|1990|nb
Ooops Up|Snap!|1990|du
Painkiller|Judas Priest|1990|mw
Papa|Stef Bos|1990|n
Poison|Bell Biv DeVoe|1990|h
Policy of Truth|Depeche Mode|1990|pi
Praying for Time|George Michael|1990|pa
Promise Me|Beverley Craven|1990|pa
Release Me|Wilson Phillips|1990|py
Right Here, Right Now|Jesus Jones|1990|i
Robbin' the Liquor Store|The Scabs|1990|rb
Rockin' Over the Beat|Technotronic|1990|dbu
Run Silent Run Deep|Iron Maiden|1990|mw
Sadeness (Part I)|Enigma|1990|do
Same Ol' Situation (S.O.S.)|Mötley Crüe|1990|mw
Se bastasse una canzone|Eros Ramazzotti|1990|l
Seasons in the Abyss|Slayer|1990|mw
Send Me an Angel|Scorpions|1990|rwm
Show Me Heaven|Maria McKee|1990|fp|Days of Thunder
Silent Lucidity|Queensrÿche|1990|mw
Someday|Mariah Carey|1990|p
Somewhere in My Memory|John Williams|1990|fk|Home Alone
Step Back in Time|Kylie Minogue|1990|pd
Step by Step|New Kids on the Block|1990|py
Step On|Happy Mondays|1990|i
Still Got the Blues|Gary Moore|1990|rwa
Strike It Up|Black Box|1990|du
Suicide Blonde|INXS|1990|r
Sunshine on a Rainy Day|Zoë|1990|po
Tandem|Vanessa Paradis|1990|q
The Dance|Garth Brooks|1990|c
The Fresh Prince of Bel-Air|DJ Jazzy Jeff & The Fresh Prince|1990|vh|The Fresh Prince of Bel-Air
The Humpty Dance|Digital Underground|1990|h
The Only One I Know|The Charlatans|1990|i
The Power|Snap!|1990|du
Thieves in the Temple|Prince|1990|s
Things That Make You Go Hmmm...|C+C Music Factory|1990|du
This Beat Is Technotronic|Technotronic|1990|dbu
Thunderstruck|AC/DC|1990|rmwt
Tornado of Souls|Megadeth|1990|mw
Total Confusion|A Homeboy, a Hippie & a Funki Dredd|1990|du
Twin Peaks Theme|Angelo Badalamenti|1990|v|Twin Peaks
U Can't Touch This|MC Hammer|1990|hx
Unbelievable|EMF|1990|row
Une femme avec une femme|Mecano|1990|q
Unskinny Bop|Poison|1990|mw
Up All Night|Slaughter|1990|mw
Verdammt, ich lieb' dich|Matthias Reim|1990|xj
Vision of Love|Mariah Carey|1990|p
Vogue|Madonna|1990|pd
War Ensemble|Slayer|1990|mw
What Time Is Love?|The KLF|1990|d
What's a Woman|Vaya Con Dios|1990|pb
Where Are You Baby?|Betty Boo|1990|h
Wiggle It|2 in a Room|1990|d
Wil niet dat je weggaat|Clouseau|1990|nb
Wind of Change|Scorpions|1990|rmw
World in My Eyes|Depeche Mode|1990|p
Zeg me dat het niet zo is|Frank Boeijen|1990|n
Zo jong|De Kreuners|1990|nb
Hanky Panky|Madonna|1990|p
Hiroshima|Sandra|1990|p
Play That Funky Music|Vanilla Ice|1990|h
Rigoureus|The Scene|1990|n
She's After My Money|The Scabs|1990|rb
Age of Love|Age of Love|1990|dbt
More|The Sisters of Mercy|1990|i
Velouria|Pixies|1990|i
Kool Thing|Sonic Youth|1990|i
Candy|Iggy Pop & Kate Pierson|1990|r
You Can't Bring Me Down|Suicidal Tendencies|1990|m
Left Hand Path|Entombed|1990|m
Suffer the Children|Napalm Death|1990|m
Heading for Tomorrow|Gamma Ray|1990|m
The American Way|Sacred Reich|1990|m
Beg to Differ|Prong|1990|m
Come Together|Primal Scream|1990|i
Get the Funk Out|Extreme|1990|r
Sick of You|GWAR|1990|mx
(Everything I Do) I Do It for You|Bryan Adams|1991|pfarw|Robin Hood: Prince of Thieves
2 Legit 2 Quit|MC Hammer|1991|h
3 a.m. Eternal|The KLF|1991|d
A Deeper Love|Clivillés & Cole|1991|d
Ain't 2 Proud 2 Beg|TLC|1991|hy
Alive|Pearl Jam|1991|riw
All 4 Love|Color Me Badd|1991|hy
Anasthasia|T99|1991|ub
Anja|Gorki|1991|nb
Any Dream Will Do|Jason Donovan|1991|p
Arise|Sepultura|1991|mw
Auberge|Chris Rea|1991|p
Baby Baby|Amy Grant|1991|p
Bang|Blur|1991|riw
Baywatch Theme (I'm Always Here)|Jimi Jamison|1991|v
Be Our Guest|Jerry Orbach|1991|fgW|Belle en het Beest~Beauty and the Beast
Beauty and the Beast|Celine Dion & Peabo Bryson|1991|fWga|Belle en het Beest~Beauty and the Beast
Beauty and the Beast|Angela Lansbury|1991|gfW|Belle en het Beest~Beauty and the Beast
Belle|Paige O'Hara|1991|gfW|Belle en het Beest~Beauty and the Beast
Bestel mar|Rowwen Hèze|1991|njx
Black|Pearl Jam|1991|rtiw
Black or White|Michael Jackson|1991|p
Bouge de là|MC Solaar|1991|qh
Bring the Noise|Anthrax|1991|mw
Calling Elvis|Dire Straits|1991|r
Can't Stop This Thing We Started|Bryan Adams|1991|r
Caroline|MC Solaar|1991|qh
Charly|The Prodigy|1991|d
Civil War|Guns N' Roses|1991|rwm
Coming Out of the Dark|Gloria Estefan|1991|pa
Cream|Prince|1991|s
Das Boot|U96|1991|du
Dead Embryonic Cells|Sepultura|1991|mw
Diamonds and Pearls|Prince|1991|sa
Dominator|Human Resource|1991|du
Don't Cry|Guns N' Roses|1991|rwm
Don't Let the Sun Go Down on Me|George Michael & Elton John|1991|pa
Don't Talk Just Kiss|Right Said Fred|1991|p
Désenchantée|Mylène Farmer|1991|q
Emotions|Mariah Carey|1991|p
Enter Sandman|Metallica|1991|mwt
Even Better Than the Real Thing|U2|1991|r
Everybody in the Place|The Prodigy|1991|d
Everybody's Free (To Feel Good)|Rozalla|1991|d
Fading Like a Flower (Every Time You Leave)|Roxette|1991|p
Feed My Frankenstein|Alice Cooper|1991|mw
Finally|CeCe Peniston|1991|du
Fångad av en stormvind|Carola|1991|pe
Gaston|Jesse Corti & Richard White|1991|gfW|Belle en het Beest~Beauty and the Beast
Geef het op|Clouseau|1991|nb
Get Ready for This|2 Unlimited|1991|dbxu
Gett Off|Prince|1991|s
Give In to Me|Michael Jackson|1991|r
Give It Away|Red Hot Chili Peppers|1991|riw
Go|Moby|1991|d
God Gave Rock 'n' Roll to You II|KISS|1991|mw
Good Vibrations|Marky Mark and the Funky Bunch|1991|h
Goodnight Girl|Wet Wet Wet|1991|pa
Green Hill Zone|Masato Nakamura|1991|fG
Gypsy Woman (She's Homeless)|Crystal Waters|1991|d
Hazard|Richard Marx|1991|p
Heal the World|Michael Jackson|1991|p
Hij speelde accordeon|Luc Steeno|1991|nbx
Holier Than Thou|Metallica|1991|mw
Hunger Strike|Temple of the Dog|1991|rw
I Can't Dance|Genesis|1991|rwp
I Love Your Smile|Shanice|1991|s
I Wanna Sex You Up|Color Me Badd|1991|hy
I'm Always Here|Jim Jamison|1991|v|Baywatch
I'm Going Slightly Mad|Queen|1991|r
I'm Too Sexy|Right Said Fred|1991|pxo
Iedereen is van de wereld|The Scene|1991|nt
In the Closet|Michael Jackson|1991|p
Innuendo|Queen|1991|rw
Insanity|Oceanic|1991|d
Is dit nu later|Stef Bos|1991|n
It Ain't Over 'til It's Over|Lenny Kravitz|1991|rw
It's So Hard to Say Goodbye to Yesterday|Boyz II Men|1991|hya
Jam|Michael Jackson|1991|p
James Brown Is Dead|L.A. Style|1991|du
Jesus Built My Hotrod|Ministry|1991|mw
Jet City Woman|Queensrÿche|1991|mw
Joyride|Roxette|1991|p
Justified & Ancient|The KLF & Tammy Wynette|1991|d
Killer|Seal|1991|p
Knockin' on Heaven's Door|Guns N' Roses|1991|rwm
Kon ik maar even bij je zijn|Gordon|1991|n
Last Train to Trancentral|The KLF|1991|d
Le Dormeur|Pleasure Game|1991|dq
Learning to Fly|Tom Petty and the Heartbreakers|1991|rw
Let's Talk About Sex|Salt-N-Pepa|1991|h
Liefde voor muziek|Raymond van het Groenewoud|1991|nb
Liever te dik in de kist|Pater Moeskroen|1991|njx
Life Is a Highway|Tom Cochrane|1991|r
Lithium|Nirvana|1991|riw
Live and Let Die|Guns N' Roses|1991|rwm
Losing My Religion|R.E.M.|1991|rtiw
Love Is a Wonderful Thing|Michael Bolton|1991|p
Mama, I'm Coming Home|Ozzy Osbourne|1991|mw
Mind Playing Tricks on Me|Geto Boys|1991|h
Monkey Business|Skid Row|1991|mw
Motownphilly|Boyz II Men|1991|py
Move Any Mountain|The Shamen|1991|d
Mysterious Ways|U2|1991|rw
No More Tears|Ozzy Osbourne|1991|mw
Nothing Else Matters|Metallica|1991|mtwa
November Rain|Guns N' Roses|1991|rmwat
Now That We Found Love|Heavy D & the Boyz|1991|h
O.P.P.|Naughty by Nature|1991|h
Of Wolf and Man|Metallica|1991|mw
One|U2|1991|rtwa
Outshined|Soundgarden|1991|rw
Pandora's Box|Orchestral Manoeuvres in the Dark|1991|p
Rhythm of My Heart|Rod Stewart|1991|p
Rico Suave|Gerardo|1991|lo
Roodkapje|Pater Moeskroen|1991|nx
Rush Rush|Paula Abdul|1991|pa
Sailing on the Seven Seas|Orchestral Manoeuvres in the Dark|1991|p
Saltwater|Julian Lennon|1991|p
Samsonrock|Samson & Gert|1991|nbgv|Samson & Gert
Save the Best for Last|Vanessa Williams|1991|pa
Senza una donna|Zucchero & Paul Young|1991|l
Set Adrift on Memory Bliss|P.M. Dawn|1991|h
Shiny Happy People|R.E.M.|1991|riw
Sit Down|James|1991|i
Slave to the Grind|Skid Row|1991|mw
Smells Like Teen Spirit|Nirvana|1991|rtiw
Something Got Me Started|Simply Red|1991|p
Soms vraagt een mens zich af|Gorki|1991|nb
Spending My Time|Roxette|1991|pa
Stars|Simply Red|1991|p
Summertime|DJ Jazzy Jeff & The Fresh Prince|1991|hz
The Fly|U2|1991|r
The Motown Song|Rod Stewart|1991|p
The One and Only|Chesney Hawkes|1991|po
The Show Must Go On|Queen|1991|rtw
The Unforgiven|Metallica|1991|mw
There's No Other Way|Blur|1991|i
These Are the Days of Our Lives|Queen|1991|ra
To Be with You|Mr. Big|1991|rw
Un homme heureux|William Sheller|1991|q
Unfinished Sympathy|Massive Attack|1991|p
Volle maan|Leopold 3|1991|nb
Walking in Memphis|Marc Cohn|1991|pt
When a Man Loves a Woman|Michael Bolton|1991|pa
Wherever I May Roam|Metallica|1991|mw
Who Is It|Michael Jackson|1991|p
Who's Gonna Ride Your Wild Horses|U2|1991|r
Will You Be There|Michael Jackson|1991|pf|Free Willy
You Could Be Mine|Guns N' Roses|1991|rwm
You Got the Love|The Source & Candi Staton|1991|d
Zo mooi, zo blond en zo alleen|Luc Steeno|1991|nbx
Zo ver weg|Mama's Jasje|1991|nb
Headlong|Queen|1991|r
No Son of Mine|Genesis|1991|r
Hold On My Heart|Genesis|1991|pa
Jesus He Knows Me|Genesis|1991|r
Rescue Me|Madonna|1991|p
Love to Hate You|Erasure|1991|pd
When You Tell Me That You Love Me|Diana Ross|1991|pa
There Will Never Be Another Tonight|Bryan Adams|1991|r
Mad About You|Sting|1991|pa
On Every Street|Dire Straits|1991|r
Looking for the Summer|Chris Rea|1991|p
Let There Be Love|Simple Minds|1991|r
Ring Ring Ring (Ha Ha Hey)|De La Soul|1991|h
Scenario|A Tribe Called Quest|1991|h
Going to the Run|Golden Earring|1991|ra
Quadrophonia|Quadrophonia|1991|db
Mentasm|Second Phase|1991|d
Running Out of Time|Digital Orgasm|1991|db
Startouchers|Digital Orgasm|1991|db
Rusty Cage|Soundgarden|1991|r
Movin' On Up|Primal Scream|1991|i
Safe from Harm|Massive Attack|1991|i
Little Miss Can't Be Wrong|Spin Doctors|1991|r
Layla|De Kreuners|1991|nb
Maak me wakker|De Kreuners|1991|nb
Jerry Was a Race Car Driver|Primus|1991|r
Bro Hymn|Pennywise|1991|P
When You Sleep|My Bloody Valentine|1991|i
Only Shallow|My Bloody Valentine|1991|i
I Want You (Forever)|Carl Cox|1991|d
Vote with a Bullet|Corrosion of Conformity|1991|m
Therapy|Infectious Grooves|1991|m
A Roller Skating Jam Named Saturdays|De La Soul|1991|h
Daddy, Brother, Lover, Little Boy|Mr. Big|1991|r
Green-Tinted Sixties Mind|Mr. Big|1991|r
Tommy the Cat|Primus|1991|r
Little Big Horn|Running Wild|1991|m
A Whole New World|Brad Kane & Lea Salonga|1992|fgaW|Aladdin
A Whole New World|Peabo Bryson & Regina Belle|1992|Wfga|Aladdin
Achy Breaky Heart|Billy Ray Cyrus|1992|pocx
Afraid to Shoot Strangers|Iron Maiden|1992|mw
All That She Wants|Ace of Base|1992|pud
Alles naar de klote|Euromasters|1992|du
Angry Chair|Alice in Chains|1992|mw
Another Day|Dream Theater|1992|mw
Arabian Nights|Bruce Adler|1992|gfW|Aladdin
As I Die|Paradise Lost|1992|mw
Baby Got Back|Sir Mix-a-Lot|1992|ho
Baby-Baby-Baby|TLC|1992|hy
Be Quick or Be Dead|Iron Maiden|1992|mw
Black Sunshine|White Zombie|1992|mw
Bombtrack|Rage Against the Machine|1992|rmw
Boot Scootin' Boogie|Brooks & Dunn|1992|c
Cat's in the Cradle|Ugly Kid Joe|1992|r
Come As You Are|Nirvana|1992|riw
Constant Craving|k.d. lang|1992|p
Could It Be Magic|Take That|1992|py
Creep|Radiohead|1992|rtiw
Creep|Stone Temple Pilots|1992|r
Damn I Wish I Was Your Lover|Sophie B. Hawkins|1992|p
De zon schijnt|André Hazes|1992|n
Deeper and Deeper|Madonna|1992|pd
Deeply Dippy|Right Said Fred|1992|p
Don't You Want Me|Felix|1992|d
Down in a Hole|Alice in Chains|1992|rwm
Dreams|The Cranberries|1992|i
Drive|R.E.M.|1992|ri
Dur dur d'être bébé!|Jordy|1992|qxo
Easy|Faith No More|1992|rwm
Ebeneezer Goode|The Shamen|1992|d
End of the Road|Boyz II Men|1992|hya
Erotica|Madonna|1992|p
Even Flow|Pearl Jam|1992|riw
Everybody Hurts|R.E.M.|1992|riwat
Everything About You|Ugly Kid Joe|1992|rw
Exterminate!|Snap!|1992|du
Fear of the Dark|Iron Maiden|1992|mw
Fever|Madonna|1992|p
Free Your Mind|En Vogue|1992|py
Friday I'm in Love|The Cure|1992|riw
Friend Like Me|Robin Williams|1992|fgW|Aladdin
Fucking Hostile|Pantera|1992|mw
Girl, You'll Be a Woman Soon|Urge Overkill|1992|f|Pulp Fiction
Harvest Moon|Neil Young|1992|c
Heading for a Fall|Vaya Con Dios|1992|pb
Heartbeat|Nick Berry|1992|p
Hela hola (tut tut tut)|Pater Moeskroen|1992|nx
High|The Cure|1992|i
House of Love|East 17|1992|py
How Do You Do!|Roxette|1992|p
I Will Always Love You|Whitney Houston|1992|pfsa|The Bodyguard
Ik zou het zo weer overdoen|Marianne Weber|1992|n
In Bloom|Nirvana|1992|riw
In These Arms|Bon Jovi|1992|r
Informer|Snow|1992|hol
Irene|De Mens|1992|nb
It's My Life|Dr. Alban|1992|du
Jeremy|Pearl Jam|1992|riwt
Jeroen Brouwers (schrijft een boek)|De Mens|1992|nb
Jump|Kris Kross|1992|ho
Jump Around|House of Pain|1992|hx
Just Another Day|Jon Secada|1992|pa
Keep the Faith|Bon Jovi|1992|rw
Killing in the Name|Rage Against the Machine|1992|rmwt
Know Your Enemy|Rage Against the Machine|1992|mw
Lieve kleine piranha|Gorki|1992|nb
Man on the Moon|R.E.M.|1992|riw
Mia|Gorki|1992|nbrtw
Midlife Crisis|Faith No More|1992|rwm
More and More|Captain Hollywood Project|1992|du
Mouth for War|Pantera|1992|mw
Mr. Loverman|Shabba Ranks|1992|l
Mr. Wendal|Arrested Development|1992|h
Murder She Wrote|Chaka Demus & Pliers|1992|l
My Day Will Come|Dinky Toys|1992|pb
My Lovin' (You're Never Gonna Get It)|En Vogue|1992|hy
N.W.O.|Ministry|1992|mw
Nijntje|Nijntje|1992|gnv|Nijntje~Miffy
No Ordinary Love|Sade|1992|h
No Rain|Blind Melon|1992|rio
Nuthin' but a 'G' Thang|Dr. Dre|1992|h
On a Ragga Tip|SL2|1992|d
Open|The Scene|1992|n
Open Your Mind|U.S.U.R.A.|1992|du
Ordinary World|Duran Duran|1992|p
Out of Space|The Prodigy|1992|d
People Everyday|Arrested Development|1992|h
Please Don't Go|KWS|1992|d
Plush|Stone Temple Pilots|1992|rw
Poing|Rotterdam Termination Source|1992|du
Prince Ali|Robin Williams|1992|gfW|Aladdin
Pull Me Under|Dream Theater|1992|mw
Queen of Rain|Roxette|1992|pa
Rain|Madonna|1992|pa
Real Love|Mary J. Blige|1992|h
Remember the Time|Michael Jackson|1992|p
Rhythm Is a Dancer|Snap!|1992|du
Rosie|Claw Boys Claw|1992|rw
Rump Shaker|Wreckx-n-Effect|1992|h
Run to You|Whitney Houston|1992|paf|The Bodyguard
Runaway Train|Soul Asylum|1992|r
Sad but True|Metallica|1992|mw
Samen zijn|Danny de Munk|1992|nj
Sesame's Treet|Smart E's|1992|dx
She Goes Nana|The Radios|1992|pb
Sleeping Satellite|Tasmin Archer|1992|po
Something Good|Utah Saints|1992|d
Stay|Shakespears Sister|1992|pa
Sweat (A La La La La Long)|Inner Circle|1992|pzl
Sweating Bullets|Megadeth|1992|mw
Symphony of Destruction|Megadeth|1992|mw
Take a Chance on Me|Erasure|1992|p
Tears in Heaven|Eric Clapton|1992|parw
Tennessee|Arrested Development|1992|h
Tetris|Doctor Spin|1992|duG
The Bard's Song – In the Forest|Blind Guardian|1992|mw
The Magic Friend|2 Unlimited|1992|ub
The One|Elton John|1992|pa
Them Bones|Alice in Chains|1992|rwm
This Love|Pantera|1992|mw
This Used to Be My Playground|Madonna|1992|paf|A League of Their Own
Thunder Kiss '65|White Zombie|1992|mw
Too Funky|George Michael|1992|p
Tostaky (le continent)|Noir Désir|1992|q
Twilight Zone|2 Unlimited|1992|dbu
Under the Bridge|Red Hot Chili Peppers|1992|riwt
Verlieben, verloren, vergessen, verzeih'n|Wolfgang Petry|1992|xj
Vlieg met me mee|Paul de Leeuw|1992|n
Vonken & vuur|Clouseau|1992|nb
Wake Up|Rage Against the Machine|1992|fmw|The Matrix
Walk|Pantera|1992|mw
Walking on Broken Glass|Annie Lennox|1992|p
Weather with You|Crowded House|1992|rw
What About Your Friends|TLC|1992|hy
Wheel of Fortune|Ace of Base|1992|pu
Why|Annie Lennox|1992|pa
Why Me?|Linda Martin|1992|pe
Wij zijn bij de brandweer|Samson & Gert|1992|nbg
Wish|Nine Inch Nails|1992|mw
Workaholic|2 Unlimited|1992|ub
Would I Lie to You?|Charles & Eddie|1992|so
Would?|Alice in Chains|1992|rwm
Hope of Deliverance|Paul McCartney|1992|p
Simple Life|Elton John|1992|p
Human Touch|Bruce Springsteen|1992|r
Better Days|Bruce Springsteen|1992|r
Sexy MF|Prince|1992|p
Digging in the Dirt|Peter Gabriel|1992|r
Steam|Peter Gabriel|1992|r
Humpin' Around|Bobby Brown|1992|h
It Was a Good Day|Ice Cube|1992|h
Check Yo Self|Ice Cube|1992|h
Passin' Me By|The Pharcyde|1992|h
They Reminisce Over You (T.R.O.Y.)|Pete Rock & CL Smooth|1992|h
Ooit was ik een soldaat|Gorki|1992|nb
Dit is mijn huis|De Mens|1992|nb
Nightswimming|R.E.M.|1992|ia
100%|Sonic Youth|1992|i
Yellow Ledbetter|Pearl Jam|1992|r
Babies|Pulp|1992|i
Motorcycle Emptiness|Manic Street Preachers|1992|i
Hey Jealousy|Gin Blossoms|1992|r
Queen of the Night|Whitney Houston|1992|f|The Bodyguard
Iron Lion Zion|Bob Marley & The Wailers|1992|l
Be My Baby|Vanessa Paradis|1992|p
There Goes the Neighborhood|Body Count|1992|m
Punishment|Biohazard|1992|m
Green Machine|Kyuss|1992|r
Pretend We're Dead|L7|1992|r
Unsung|Helmet|1992|m
Night Goat|Melvins|1992|r
Xtal|Aphex Twin|1992|d
Bob|NOFX|1992|P
Chainsaw Charlie (Murders in the New Morgue)|W.A.S.P.|1992|m
The Idol|W.A.S.P.|1992|m
Just One Fix|Ministry|1992|m
You're Invited (But Your Friend Can't Come)|Vince Neil|1992|m
Neighbor|Ugly Kid Joe|1992|r
Sugar Kane|Sonic Youth|1992|i
(I Can't Help) Falling in Love with You|UB40|1993|l
Again|Janet Jackson|1993|pa
Ain't Nothing to It|Def Dames Dope|1993|hb
All Apologies|Nirvana|1993|ri
All for Love|Bryan Adams, Rod Stewart & Sting|1993|raf|The Three Musketeers
Amazing|Aerosmith|1993|r
Animal Nitrate|Suede|1993|i
Anything|Culture Beat|1993|du
Are You Gonna Go My Way|Lenny Kravitz|1993|r
Babe|Take That|1993|pya
Bed of Roses|Bon Jovi|1993|ra
Believe|Lenny Kravitz|1993|r
Big Gun|AC/DC|1993|m
Black No. 1 (Little Miss Scare-All)|Type O Negative|1993|m
Blow Your Mind|Jamiroquai|1993|s
Boom! Shake the Room|DJ Jazzy Jeff & The Fresh Prince|1993|hx
Both Sides of the Story|Phil Collins|1993|p
C.R.E.A.M.|Wu-Tang Clan|1993|h
Can You Forgive Her?|Pet Shop Boys|1993|p
Cannonball|The Breeders|1993|i
Cantaloop (Flip Fantasia)|Us3|1993|h
Cherub Rock|The Smashing Pumpkins|1993|ri
Come Undone|Duran Duran|1993|p
Cose della vita|Eros Ramazzotti|1993|l
Cryin'|Aerosmith|1993|r
Daughter|Pearl Jam|1993|ri
De pizza-dans|André van Duin|1993|nx
De wereld is mooi|Samson & Gert|1993|nbg
Disarm|The Smashing Pumpkins|1993|ri
Doom E1M1 (At Doom's Gate)|Bobby Prince|1993|mG
Dreamlover|Mariah Carey|1993|p
Dreams|Gabrielle|1993|p
El Tiburón|Proyecto Uno|1993|l
Estranged|Guns N' Roses|1993|m
Faces|2 Unlimited|1993|ub
Fields of Gold|Sting|1993|r
Foule sentimentale|Alain Souchon|1993|q
Get-A-Way|Maxx|1993|du
Give It Up|The Goodmen|1993|d
Go Go Power Rangers|Ron Wasserman|1993|vg|Power Rangers
Go West|Pet Shop Boys|1993|pd
Got to Get It|Culture Beat|1993|du
Hammer Smashed Face|Cannibal Corpse|1993|m
Happy Nation|Ace of Base|1993|pud
Heart-Shaped Box|Nirvana|1993|ri
Hero|Mariah Carey|1993|pa
Hip Hop Hooray|Naughty by Nature|1993|h
Human Behaviour|Björk|1993|i
I Can See Clearly Now|Jimmy Cliff|1993|l
I Don't Wanna Fight|Tina Turner|1993|p
I Feel You|Depeche Mode|1993|r
I Have Nothing|Whitney Houston|1993|pfs|The Bodyguard
I Like to Move It|Reel 2 Real|1993|dxu
I Put a Spell on You|Bette Midler|1993|Wf|Hocus Pocus
I'd Do Anything for Love (But I Won't Do That)|Meat Loaf|1993|rwa
I'm Every Woman|Whitney Houston|1993|psf|The Bodyguard
If|Janet Jackson|1993|s
If I Ever Lose My Faith in You|Sting|1993|p
In Your Eyes|Niamh Kavanagh|1993|pe
Insane in the Brain|Cypress Hill|1993|h
It's Alright|East 17|1993|py
Je danse le Mia|IAM|1993|qh
Jurassic Park Theme|John Williams|1993|f|Jurassic Park
Keep On Dancing!|DJ BoBo|1993|du
Lemon|U2|1993|r
Life|Haddaway|1993|du
Linger|The Cranberries|1993|ri
Livin' on the Edge|Aerosmith|1993|r
Loser|Beck|1993|i
Mary Jane's Last Dance|Tom Petty and the Heartbreakers|1993|r
Maximum Overdrive|2 Unlimited|1993|ub
Mien waar is mijn feestneus|Paul de Leeuw|1993|nx
Mmm Mmm Mmm Mmm|Crash Test Dummies|1993|ro
Moving On Up|M People|1993|d
Mr. Jones|Counting Crows|1993|r
Mr. Vain|Culture Beat|1993|du
Never Alone|2 Brothers on the 4th Floor|1993|du
No Limit|2 Unlimited|1993|dbu
Numb|U2|1993|r
Oh Carolina|Shaggy|1993|l
Only|Anthrax|1993|m
Only with You|Captain Hollywood Project|1993|du
Please Forgive Me|Bryan Adams|1993|pr
Pray|Take That|1993|py
Prison Sex|Tool|1993|m
Refuse/Resist|Sepultura|1993|m
Regret|New Order|1993|i
Relight My Fire|Take That & Lulu|1993|py
Rooster|Alice in Chains|1993|rm
Said I Loved You... But I Lied|Michael Bolton|1993|pa
Schrei nach Liebe|Die Ärzte|1993|jr
Self-Esteem|Channel Zero|1993|mb
Sensualité|Axelle Red|1993|pbq
Shape of My Heart|Sting|1993|r
Shoop|Salt-N-Pepa|1993|h
Show Me Love|Robin S.|1993|du
Sing Hallelujah!|Dr. Alban|1993|du
Slam|Onyx|1993|h
Sober|Tool|1993|m
Somebody Dance with Me|DJ BoBo|1993|du
Stay (Faraway, So Close!)|U2|1993|ra
Sweet Harmony|The Beloved|1993|p
Tease Me|Chaka Demus & Pliers|1993|pzl
Territory|Sepultura|1993|m
That's the Way Love Goes|Janet Jackson|1993|h
The Key, the Secret|Urban Cookie Collective|1993|du
The Power of Love|Céline Dion|1993|pa
The Rhythm of the Night|Corona|1993|dzu
The River of Dreams|Billy Joel|1993|p
The Sign|Ace of Base|1993|pud
The X-Files|Mark Snow|1993|v
The X-Files Theme|Mark Snow|1993|v|The X-Files
Today|The Smashing Pumpkins|1993|ri
Too Young to Die|Jamiroquai|1993|s
Tossed Salads and Scrambled Eggs|Kelsey Grammer|1993|v|Frasier
Tribal Dance|2 Unlimited|1993|dbu
Two Princes|Spin Doctors|1993|ro
U Got 2 Know|Cappella|1993|du
U Got 2 Let the Music|Cappella|1993|du
Venus as a Boy|Björk|1993|i
Vrede|Ruth Jacott|1993|ne
Walking in My Shoes|Depeche Mode|1993|p
What Is Love|Haddaway|1993|dxu
What's Up?|4 Non Blondes|1993|ro
Whatta Man|Salt-N-Pepa & En Vogue|1993|py
Who Am I? (What's My Name?)|Snoop Dogg|1993|h
Whoomp! (There It Is)|Tag Team|1993|ho
Wild World|Mr. Big|1993|r
For Whom the Bell Tolls|Bee Gees|1993|pa
In Your Room|Depeche Mode|1993|p
Break It Down Again|Tears for Fears|1993|p
Alles aus Liebe|Die Toten Hosen|1993|P
Rock and Roll Dreams Come Through|Meat Loaf|1993|r
Seven Days|Sting|1993|p
Julia|Chris Rea|1993|p
None of Your Business|Salt-N-Pepa|1993|h
Freak Me|Silk|1993|h
What's My Name?|Snoop Dogg|1993|h
Protect Ya Neck|Wu-Tang Clan|1993|h
Hits from the Bong|Cypress Hill|1993|h
Electric Relaxation|A Tribe Called Quest|1993|h
This Is the Moment|René Froger|1993|pa
Vive ma liberté|Arno|1993|qb
Elle danse seule|Axelle Red|1993|qb
The First Rebirth|Jones & Stephenson|1993|dbt
Café del Mar|Energy 52|1993|dt
Rape Me|Nirvana|1993|r
Pennyroyal Tea|Nirvana|1993|r
Soul to Squeeze|Red Hot Chili Peppers|1993|r
Play Dead|Björk|1993|i
Strong Enough|Sheryl Crow|1993|pa
Round Here|Counting Crows|1993|r
Chattahoochee|Alan Jackson|1993|c
River Runs Red|Life of Agony|1993|m
Edge of Thorns|Savatage|1993|m
Heartwork|Carcass|1993|m
My Name Is Mud|Primus|1993|r
She Don't Use Jelly|The Flaming Lips|1993|i
Wild Wood|Paul Weller|1993|r
Sunflower|Paul Weller|1993|r
Rez|Underworld|1993|d
Alison|Slowdive|1993|i
29 Palms|Robert Plant|1993|r
God of Emptiness|Morbid Angel|1993|m
Wolverine Blues|Entombed|1993|m
Matando Güeros|Brujeria|1993|m
Set the World on Fire|Annihilator|1993|m
Honey Bucket|Melvins|1993|r
Buried Dreams|Carcass|1993|m
The Truth|Clawfinger|1993|m
5 Minutes Alone|Pantera|1994|m
A Tout le Monde|Megadeth|1994|m
All I Wanna Do|Sheryl Crow|1994|p
All I Want for Christmas Is You|Mariah Carey|1994|pk
Alles is op|Samson & Gert|1994|gnb
Alles of niets|Van Dik Hout|1994|n
Als sterren aan de hemel staan|Frans Bauer|1994|n
Als ze er niet is|De Dijk|1994|n
Always|Bon Jovi|1994|ra
Another Night|Real McCoy|1994|du
Baby Baby|Corona|1994|du
Baby, I Love Your Way|Big Mountain|1994|l
Bad to the Bone|Channel Zero|1994|mb
Basket Case|Green Day|1994|riP
Be Prepared|Jeremy Irons|1994|gfW|De Leeuwenkoning~The Lion King
Better Man|Pearl Jam|1994|ri
Big Poppa|The Notorious B.I.G.|1994|h
Black Hole Sun|Soundgarden|1994|rt
Blijf bij mij|Ruth Jacott & Paul de Leeuw|1994|n
Blind|Korn|1994|m
Buddy Holly|Weezer|1994|ri
Can You Feel the Love Tonight|Elton John|1994|pfgaW|De Leeuwenkoning~The Lion King
Circle of Life|Carmen Twillie|1994|fgW|De Leeuwenkoning~The Lion King
Circle of Life|Elton John|1994|Wfg|De Leeuwenkoning~The Lion King
Close to You|Fun Factory|1994|du
Closer|Nine Inch Nails|1994|m
Clown|Korn|1994|m
Come Out and Play|The Offspring|1994|rP
Cotton Eye Joe|Rednex|1994|xocud
Crazy|Aerosmith|1994|r
Creep|TLC|1994|pyh
Dancing Mad|Nobuo Uematsu|1994|fG
Davidian|Machine Head|1994|m
De oude man en de zee|Dana Winner|1994|nb
Don't Stop (Wiggle Wiggle)|The Outhere Brothers|1994|du
Don't Turn Around|Ace of Base|1994|pu
Dreamer|Livin' Joy|1994|du
Dreams (Will Come Alive)|2 Brothers on the 4th Floor|1994|du
Dromen zijn bedrog|Marco Borsato|1994|na
Droomland|Paul de Leeuw & André Hazes|1994|n
Eins, Zwei, Polizei|Mo-Do|1994|doux
Everybody|DJ BoBo|1994|du
Fantastic Voyage|Coolio|1994|h
Feel the Heat of the Night|Masterboy|1994|du
Fell on Black Days|Soundgarden|1994|r
Flying High|Captain Hollywood Project|1994|du
Freezing Moon|Mayhem|1994|m
Gin and Juice|Snoop Dogg|1994|h
Girls & Boys|Blur|1994|ri
Hakuna Matata|Nathan Lane|1994|fgWG|De Leeuwenkoning~The Lion King
Hallelujah|Jeff Buckley|1994|rtv|The O.C.
Here Comes the Hotstepper|Ini Kamoze|1994|hol
High Hopes|Pink Floyd|1994|r
Hotellounge (Be the Death of Me)|dEUS|1994|ib
Hurt|Nine Inch Nails|1994|m
Hyper Hyper|Scooter|1994|du
I Am the Black Wizards|Emperor|1994|m
I Just Can't Wait to Be King|Jason Weaver|1994|fgW|De Leeuwenkoning~The Lion King
I Swear|All-4-One|1994|pya
I'll Make Love to You|Boyz II Men|1994|hya
I'm Broken|Pantera|1994|m
Ik hou van u|Noordkaap|1994|nbra
Ik wil niet dat je liegt|Paul de Leeuw|1994|n
Inno a Satana|Emperor|1994|m
Interstate Love Song|Stone Temple Pilots|1994|r
Juicy|The Notorious B.I.G.|1994|h
Kiss from a Rose|Seal|1994|paf|Batman Forever
La corrida|Francis Cabrel|1994|q
Lente me|Stef Bos|1994|n
Let the Beat Control Your Body|2 Unlimited|1994|ubd
Let's Get Ready to Rhumble|PJ & Duncan|1994|py
Linoleum|NOFX|1994|Pr
Live Forever|Oasis|1994|rit
Longview|Green Day|1994|riP
Love Is All Around|Wet Wet Wet|1994|pfa|Four Weddings and a Funeral
Love Me for a Reason|Boyzone|1994|py
March of the Pigs|Nine Inch Nails|1994|m
Max Don't Have Sex with Your Ex|E-Rotic|1994|du
Meet the Flintstones|The B-52's|1994|fG
Move on Baby|Cappella|1994|du
Mädchen|Lucilectric|1994|xj
N.Y. State of Mind|Nas|1994|h
No Excuses|Alice in Chains|1994|m
No More (I Can't Stand It)|Maxx|1994|du
No One|2 Unlimited|1994|ub
Ode to My Family|The Cranberries|1994|ri
Old|Machine Head|1994|m
Omen III|Magic Affair|1994|du
Parklife|Blur|1994|ri
Planet Caravan|Pantera|1994|m
Red Right Hand|Nick Cave & The Bad Seeds|1994|v|Peaky Blinders
Regulate|Warren G|1994|h
Rock 'n' Roll Kids|Paul Harrington & Charlie McGettigan|1994|pe
Run Away|Real McCoy|1994|du
Sabotage|Beastie Boys|1994|rh
Saturday Night|Whigfield|1994|dxouz
Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|Scatman John|1994|dou
Self Esteem|The Offspring|1994|rP
Set You Free|N-Trance|1994|du
Shoots and Ladders|Korn|1994|m
Somewhere Over the Rainbow|Marusha|1994|du
Space Cowboy|Jamiroquai|1994|s
Spoonman|Soundgarden|1994|r
Stay Another Day|East 17|1994|pyk
Stil in mij|Van Dik Hout|1994|n
Streets of Philadelphia|Bruce Springsteen|1994|rf|Philadelphia
Such a Night|dEUS|1994|ib
Suck My Energy|Channel Zero|1994|mb
Suds & Soda|dEUS|1994|rbti
Supersonic|Oasis|1994|ri
Sweet Dreams|La Bouche|1994|du
The Man Who Sold the World|Nirvana|1994|ri
The Real Thing|2 Unlimited|1994|dbu
The Summer Is Magic|Playahitty|1994|duz
Think About the Way|Ice MC|1994|d
Transilvanian Hunger|Darkthrone|1994|m
Vlaanderen mijn land|Will Tura|1994|nb
Voodoo People|The Prodigy|1994|d
Waarom nou jij|Marco Borsato|1994|n
Welcome to Paradise|Green Day|1994|Pri
Wonderful Days|Charly Lownoise & Mental Theo|1994|du
You Gotta Be|Des'ree|1994|p
Zombie|The Cranberries|1994|rti
Summer in the City|Joe Cocker|1994|r
Practice What You Preach|Barry White|1994|sa
The Most Beautiful Girl in the World|Prince|1994|pa
Secret|Madonna|1994|p
Take a Bow|Madonna|1994|pa
Human Nature|Madonna|1994|p
Always|Erasure|1994|pa
Two Can Play That Game|Bobby Brown|1994|h
Red Light Special|TLC|1994|h
Without You|Mariah Carey|1994|pa
Anytime You Need a Friend|Mariah Carey|1994|p
On Bended Knee|Boyz II Men|1994|hay
This D.J.|Warren G|1994|h
Waar is de zon|Willeke Alberti|1994|n
Satelliet S.U.Z.Y.|Noordkaap|1994|nbt
Vinde gij mijn gat (niet te dik in deze rok)?|Clement Peerens Explosition|1994|nbx
House of House|Cherrymoon Trax|1994|dbt
What's the Frequency, Kenneth?|R.E.M.|1994|i
Bang and Blame|R.E.M.|1994|i
Possum Kingdom|Toadies|1994|r
Lightning Crashes|Live|1994|r
I Alone|Live|1994|r
Selling the Drama|Live|1994|r
Cigarettes & Alcohol|Oasis|1994|i
Rock 'n' Roll Star|Oasis|1994|i
Whatever|Oasis|1994|i
Rocks|Primal Scream|1994|r
Karmacoma|Massive Attack|1994|i
Sour Times|Portishead|1994|i
Roads|Portishead|1994|i
Lover, You Should've Come Over|Jeff Buckley|1994|ia
Grace|Jeff Buckley|1994|i
Last Goodbye|Jeff Buckley|1994|i
Step Down|Sick of It All|1994|P
Scratch the Surface|Sick of It All|1994|P
Black Winter Day|Amorphis|1994|m
Demon Cleaner|Kyuss|1994|r
Tears of the Dragon|Bruce Dickinson|1994|m
Ants Marching|Dave Matthews Band|1994|r
7 Seconds|Youssou N'Dour & Neneh Cherry|1994|p
Clean My Wounds|Corrosion of Conformity|1994|m
Albatross|Corrosion of Conformity|1994|m
Set It Off|Madball|1994|P
Down by Law|Madball|1994|P
King of the Kill|Annihilator|1994|m
Mother Head's Family Reunion|Richie Kotzen|1994|r
Snap Your Fingers, Snap Your Neck|Prong|1994|m
Don't Call Me White|NOFX|1994|P
No Fronts|Dog Eat Dog|1994|h
Who's the King|Dog Eat Dog|1994|h
Tomorrow|Silverchair|1994|r
Feel the Pain|Dinosaur Jr.|1994|i
Love Spreads|The Stone Roses|1994|i
7 Words|Deftones|1995|m
A Cruel Angel's Thesis|Yoko Takahashi|1995|vG
Ademnood|Linda, Roos & Jessica|1995|n
Alright|Supergrass|1995|i
Any Man of Mine|Shania Twain|1995|c
Back for Good|Take That|1995|pya
Be My Lover|La Bouche|1995|du
Beautiful Life|Ace of Base|1995|pu
Black Fuel|Channel Zero|1995|mb
Boom Boom Boom|The Outhere Brothers|1995|du
Boombastic|Shaggy|1995|hzl
Born Slippy .NUXX|Underworld|1995|dfi|Trainspotting
Breakfast at Tiffany's|Deep Blue Something|1995|por
Bullet with Butterfly Wings|The Smashing Pumpkins|1995|ri
California Love|2Pac|1995|h
Captain Jack|Captain Jack|1995|du
Children|Robert Miles|1995|du
Colors of the Wind|Vanessa Williams|1995|fWg|Pocahontas
Colors of the Wind|Judy Kuhn|1995|gfW|Pocahontas
Come Take My Hand|2 Brothers on the 4th Floor|1995|du
Common People|Pulp|1995|rit
Country House|Blur|1995|ri
Crystal Mountain|Death|1995|m
Da Funk|Daft Punk|1995|d
De leeuw is los|Samson & Gert|1995|gnb
Dear Mama|2Pac|1995|h
Disco 2000|Pulp|1995|ri
Du riechst so gut|Rammstein|1995|m
Fairground|Simply Red|1995|p
Fake Plastic Trees|Radiohead|1995|rit
Fantasy|Mariah Carey|1995|p
Freedom|DJ BoBo|1995|du
Gangsta's Paradise|Coolio|1995|hf|Dangerous Minds
Give Me One Reason|Tracy Chapman|1995|c
Glory Box|Portishead|1995|p
Glycerine|Bush|1995|r
GoldenEye|Tina Turner|1995|fs|James Bond: GoldenEye
Hakuna Matata|Jimmy Cliff & Lebo M.|1995|gl
Hand in My Pocket|Alanis Morissette|1995|pi
Hard as a Rock|AC/DC|1995|m
Hardcore Vibes|Dune|1995|du
Have You Ever Really Loved a Woman?|Bryan Adams|1995|pf|Don Juan DeMarco
Heaven Beside You|Alice in Chains|1995|m
Hemelsblauw|Lenny Kuhr|1995|n
Here I Go|2 Unlimited|1995|ub
Heroin|Channel Zero|1995|mb
Het busje komt zo|Höllenboer|1995|nx
Het is altijd lente in de ogen van de tandartsassistente|Peter de Koning|1995|nj
Het is een nacht|Guus Meeuwis & Vagant|1995|nxa
High and Dry|Radiohead|1995|ri
How Bizarre|OMC|1995|po
I Wanna Be a Hippy|Technohead|1995|duo
I'll Be There for You|The Rembrandts|1995|va|Friends
Ievan Polkka|Loituma|1995|xT
Insomnia|Faithless|1995|du
Ironic|Alanis Morissette|1995|pi
J'irai où tu iras|Céline Dion & Jean-Jacques Goldman|1995|q
Je hoeft niet naar huis vannacht|Marco Borsato|1995|n
Je sais pas|Céline Dion|1995|q
Just|Radiohead|1995|i
Just a Girl|No Doubt|1995|i
Just Around the Riverbend|Judy Kuhn|1995|gfW|Pocahontas
Lemon Tree|Fools Garden|1995|pzo
Les yeux de ma mère|Arno|1995|brq
Lifted|Lighthouse Family|1995|p
Luv U More|Paul Elstak|1995|du
Macarena|Los del Río|1995|xzolu
Maria|Ricky Martin|1995|pl
More Human than Human|White Zombie|1995|m
Move Your Ass!|Scooter|1995|du
Mysterious Girl|Peter Andre|1995|pz
Name|Goo Goo Dolls|1995|r
Never Forget|Take That|1995|py
Nocturne|Secret Garden|1995|pe
Not an Addict|K's Choice|1995|rbi
One of Us|Joan Osborne|1995|po
One Sweet Day|Mariah Carey & Boyz II Men|1995|p
Only Happy When It Rains|Garbage|1995|r
Only You|Bed & Breakfast|1995|py
Passie|Clouseau|1995|nb
Perry Mason|Ozzy Osbourne|1995|m
Pour que tu m'aimes encore|Céline Dion|1995|pqa
Rainbow in the Sky|Paul Elstak|1995|du
Rammstein|Rammstein|1995|m
Replica|Fear Factory|1995|m
Roll with It|Oasis|1995|ri
Ruby Soho|Rancid|1995|Pr
Runaway|The Corrs|1995|p
Say It Ain't So|Weezer|1995|ri
Scatman's World|Scatman John|1995|du
Seemann|Rammstein|1995|m
Shook Ones, Pt. II|Mobb Deep|1995|h
Smelly Cat|Lisa Kudrow|1995|v|Friends
Soirée disco|Boris|1995|qd
Some Might Say|Oasis|1995|ri
Stars|Charly Lownoise & Mental Theo|1995|du
Strange Things|Randy Newman|1995|Wfg|Toy Story
Sunday Morning|No Doubt|1995|i
Sweet Dreams (Are Made of This)|Marilyn Manson|1995|m
Symbolic|Death|1995|m
The Universal|Blur|1995|ri
Think of You|Whigfield|1995|du
This Is How We Do It|Montell Jordan|1995|h
Time Bomb|Rancid|1995|Pr
Waterfalls|TLC|1995|hy
Westenwind|Dana Winner|1995|nb
When I Come Around|Green Day|1995|riP
Wish You Were Here|Rednex|1995|du
Wonderwall|Oasis|1995|rti
You Are Not Alone|Michael Jackson|1995|p
You Oughta Know|Alanis Morissette|1995|ri
You've Got a Friend in Me|Randy Newman|1995|fgWG|Toy Story
Zonder jou|Paul de Leeuw & Simone Kleinsma|1995|n
Zonder jou|Simone Kleinsma & Paul de Leeuw|1995|n
Heaven for Everyone|Queen|1995|r
Too Much Love Will Kill You|Queen|1995|ra
You Don't Fool Me|Queen|1995|r
Believe|Elton John|1995|pa
Days Like This|Van Morrison|1995|p
Secret Garden|Bruce Springsteen|1995|ra
Stranger in Moscow|Michael Jackson|1995|p
Gold|Prince|1995|p
You'll See|Madonna|1995|pa
I'd Lie for You (And That's the Truth)|Meat Loaf|1995|ra
I Will Remember|Toto|1995|ra
When Love & Hate Collide|Def Leppard|1995|ra
Hold Me, Thrill Me, Kiss Me, Kill Me|U2|1995|f|Batman Forever
She's a River|Simple Minds|1995|r
Hypnotised|Simple Minds|1995|r
Always Be My Baby|Mariah Carey|1995|p
Keep Their Heads Ringin'|Dr. Dre|1995|h
Fu-Gee-La|Fugees|1995|h
Why Goodbye|René Froger|1995|pa
Conflictation|Cherrymoon Trax|1995|db
Do What's Good for Me|2 Unlimited|1995|dub
Zero|The Smashing Pumpkins|1995|r
My Friends|Red Hot Chili Peppers|1995|r
Aeroplane|Red Hot Chili Peppers|1995|r
She's Electric|Oasis|1995|i
Charmless Man|Blur|1995|i
Wake Up Boo!|The Boo Radleys|1995|i
Black Steel|Tricky|1995|i
Army of Me|Björk|1995|i
It's Oh So Quiet|Björk|1995|i
Hyperballad|Björk|1995|i
You Learn|Alanis Morissette|1995|p
Head over Feet|Alanis Morissette|1995|pa
Check Yes or No|George Strait|1995|c
Negasonic Teenage Warhead|Monster Magnet|1995|r
Weeds|Life of Agony|1995|m
The Cry of Mankind|My Dying Bride|1995|m
Stone the Crow|Down|1995|m
Blinded by Fear|At the Gates|1995|m
Slaughter of the Soul|At the Gates|1995|m
Weak|Skunk Anansie|1995|r
Down by the Water|PJ Harvey|1995|i
Girl from Mars|Ash|1995|i
You Do Something to Me|Paul Weller|1995|r
Changingman|Paul Weller|1995|r
Strange Machines|The Gathering|1995|m
Leaves|The Gathering|1995|m
Rebellion in Dreamland|Gamma Ray|1995|m
Juke Joint Jezebel|KMFDM|1995|m
Survival of the Fittest|Mobb Deep|1995|h
Future Breed Machine|Meshuggah|1995|m
Wynona's Big Brown Beaver|Primus|1995|r
Do What I Say|Clawfinger|1995|m
Hey Man Nice Shot|Filter|1995|m
Same Old Story|Pennywise|1995|P
's Nachts na tweeën|Van Dik Hout|1996|n
15 miljoen mensen|Fluitsma & Van Tijn|1996|n
18 til I Die|Bryan Adams|1996|r
1979|The Smashing Pumpkins|1996|ri
2 Become 1|Spice Girls|1996|pya
2 Wicky|Hooverphonic|1996|ib
2Wicky|Hooverphonic|1996|pbi
A.D.I.D.A.S.|Korn|1996|m
Als je bang bent|Samson & Gert|1996|gnb
Antichrist Superstar|Marilyn Manson|1996|m
Bailando|Paradisio|1996|dbzlxu
Banger hart|Rob de Nijs|1996|n
Beautiful Ones|Suede|1996|r
Because You Loved Me|Céline Dion|1996|pfa|Up Close & Personal
Black Rose Immortal|Opeth|1996|m
Bob-omb Battlefield|Koji Kondo|1996|fG
Born Slippy|Underworld|1996|df
Breathe|The Prodigy|1996|d
Bulls on Parade|Rage Against the Machine|1996|rm
Champagne Supernova|Oasis|1996|ri
Christmas|Type O Negative|1996|m
Christmas Eve / Sarajevo 12/24|Trans-Siberian Orchestra|1996|mk
Coco Jamboo|Mr. President|1996|dzu
Cosmic Girl|Jamiroquai|1996|ps
De Peel in brand|Rowwen Hèze|1996|nj
Diep|Get Ready!|1996|nby
Disco Superstar|Party Animals|1996|du
Doin' It|LL Cool J|1996|h
Don't Let Go (Love)|En Vogue|1996|py
Don't Look Back in Anger|Oasis|1996|rxi
Don't Speak|No Doubt|1996|pi
Drill Instructor|Captain Jack|1996|du
Dunkelheit|Burzum|1996|m
Fastlove|George Michael|1996|p
Firestarter|The Prodigy|1996|dr
Forty Six & 2|Tool|1996|m
Freed from Desire|Gala|1996|dxuz
God Help the Outcasts|Heidi Mollenhauer|1996|Wfg|De Klokkenluider van de Notre Dame~The Hunchback of Notre Dame
Hakke & Zage|Gabber Piet|1996|uno
Hava Naquila|Party Animals|1996|du
Have You Ever Been Mellow|Party Animals|1996|du
Hero of the Day|Metallica|1996|m
Het ABC|Bart Peeters|1996|nb
Het is een nacht (Levensecht)|Party Animals|1996|dua
Het is zover|Get Ready!|1996|nby
Hit 'Em Up|2Pac|1996|h
How Soon Is Now?|Love Spit Love|1996|v|Charmed
I Don't Want to Wait|Paula Cole|1996|v|Dawson's Creek
If I Ruled the World (Imagine That)|Nas|1996|h
If It Makes You Happy|Sheryl Crow|1996|p
Ik leef niet meer voor jou|Marco Borsato|1996|n
Ik mis je zo|Exit|1996|nby
It's All Coming Back to Me Now|Céline Dion|1996|p
Je t'aime|Lara Fabian|1996|qba
Jump for Joy|2 Unlimited|1996|ub
Killing Me Softly|Fugees|1996|h
Killing Me Softly with His Song|Fugees|1996|h
King Nothing|Metallica|1996|m
Kwestie van geduld|Rowwen Hèze|1996|nj
Liefde is een kaartspel|Lisa del Bo|1996|nbe
Liefde is overal|Samson & Gert|1996|nbg
Limburg|Rowwen Hèze|1996|nj
Little Arithmetics|dEUS|1996|rbi
Love You to Death|Type O Negative|1996|m
Lovefool|The Cardigans|1996|pfi|Romeo + Juliet
Machinehead|Bush|1996|r
Margherita|Marco Borsato|1996|n
My Girlfriend's Girlfriend|Type O Negative|1996|m
No Diggity|Blackstreet|1996|h
Nobelprijs|Clouseau|1996|nb
Ooh Aah... Just a Little Bit|Gina G|1996|pe
Out There|Tom Hulce|1996|Wfg|De Klokkenluider van de Notre Dame~The Hunchback of Notre Dame
Per spoor (Kedeng kedeng)|Guus Meeuwis & Vagant|1996|nx
Più bella cosa|Eros Ramazzotti|1996|l
Pokémon Center|Junichi Masuda|1996|fG
Power|Helloween|1996|m
Professional Widow|Tori Amos|1996|d
Punk Rock Song|Bad Religion|1996|Pr
Quit Playing Games (With My Heart)|Backstreet Boys|1996|py
Ratamahatta|Sepultura|1996|m
Ravers in the UK|DJ Paul Elstak|1996|du
Ready or Not|Fugees|1996|h
Return of the Mack|Mark Morrison|1996|h
Roots Bloody Roots|Sepultura|1996|m
Roses|dEUS|1996|ib
Say You'll Be There|Spice Girls|1996|py
Sex verandert alles|De Mens|1996|nb
Someday|Eternal|1996|Wfg|De Klokkenluider van de Notre Dame~The Hunchback of Notre Dame
Space Jam|Quad City DJ's|1996|f|Space Jam
Stinkfist|Tool|1996|m
Street Spirit (Fade Out)|Radiohead|1996|ri
Stupid Girl|Garbage|1996|r
Swentibold|Clouseau|1996|nb
The Beautiful People|Marilyn Manson|1996|m
The Promised Land|Paul Elstak|1996|du
The Voice|Eimear Quinn|1996|pe
They Don't Care About Us|Michael Jackson|1996|p
Tic, Tic Tac|Carrapicho|1996|lx
Tonight, Tonight|The Smashing Pumpkins|1996|ri
Trash|Suede|1996|r
Twee meisjes|Raymond van het Groenewoud|1996|nb
Un-Break My Heart|Toni Braxton|1996|pa
Until It Sleeps|Metallica|1996|m
Verliefd zijn|Guus Meeuwis & Vagant|1996|n
Virtual Insanity|Jamiroquai|1996|ps
Vivo per lei|Dana Winner & Andrea Bocelli|1996|ba
Wannabe|Spice Girls|1996|pxy
Where It's At|Beck|1996|i
Wie|Marco Borsato|1996|n
Words|Boyzone|1996|py
Zij|Marco Borsato|1996|n
Ænema|Tool|1996|m
Everyday Is a Winding Road|Sheryl Crow|1996|r
Hallo Spaceboy|David Bowie|1996|r
Don't Cry for Me Argentina|Madonna|1996|f|Evita
On Silent Wings|Tina Turner|1996|pa
The Only Thing That Looks Good on Me Is You|Bryan Adams|1996|r
Dance into the Light|Phil Collins|1996|p
Pony|Ginuwine|1996|h
Twisted|Keith Sweat|1996|h
Don't Leave Me|Blackstreet|1996|h
Hail Mary|2Pac|1996|h
Ambitionz az a Ridah|2Pac|1996|h
Tha Crossroads|Bone Thugs-n-Harmony|1996|h
Sheryl Crow|De Mens|1996|nb
Rester femme|Axelle Red|1996|qb
A tâtons|Axelle Red|1996|qb
Theme from Turnpike|dEUS|1996|ib
E-Bow the Letter|R.E.M.|1996|i
Devils Haircut|Beck|1996|i
Swallowed|Bush|1996|r
A Design for Life|Manic Street Preachers|1996|i
6 Underground|Sneaker Pimps|1996|i
Trigger Hippie|Morcheeba|1996|i
Salvation|The Cranberries|1996|r
A Long December|Counting Crows|1996|r
Push|Matchbox Twenty|1996|r
Mother North|Satyricon|1996|m
Opium|Moonspell|1996|m
Rebellion (The Clans Are Marching)|Grave Digger|1996|m
Hedonism (Just Because You Feel Good)|Skunk Anansie|1996|r
Brazen (Weep)|Skunk Anansie|1996|r
Crash into Me|Dave Matthews Band|1996|r
Sell Out|Reel Big Fish|1996|P
Novocaine for the Soul|Eels|1996|i
Susan's House|Eels|1996|i
Pearl's Girl|Underworld|1996|d
Woman|Neneh Cherry|1996|p
Zehn kleine Jägermeister|Die Toten Hosen|1996|Px
Bonnie & Clyde|Die Toten Hosen|1996|P
Roswell 47|Hypocrisy|1996|m
Beat the Bastards|The Exploited|1996|P
Popular|Nada Surf|1996|i
Scooby Snacks|Fun Lovin' Criminals|1996|h
The Fun Lovin' Criminal|Fun Lovin' Criminals|1996|h
Speed of Light|Stratovarius|1996|m
Higher Than the Sky|Rage|1996|m
Isms|Dog Eat Dog|1996|h
3AM|Matchbox Twenty|1997|r
5,6,7,8|Steps|1997|pxy
Als de dag van toen|Mama's Jasje|1997|nb
Als het vuur gedoofd is|Acda en De Munnik|1997|n
Angels|Robbie Williams|1997|pta
Around the World|Daft Punk|1997|d
As Long as You Love Me|Backstreet Boys|1997|py
Asche zu Asche|Rammstein|1997|m
Ashes to Ashes|Faith No More|1997|m
Avond|Boudewijn de Groot|1997|n
Barbie Girl|Aqua|1997|pdxuz
Be Quiet and Drive (Far Away)|Deftones|1997|m
Beetlebum|Blur|1997|ri
Bitch|Meredith Brooks|1997|i
Bitter Sweet Symphony|The Verve|1997|rtoi
Black Diamond|Stratovarius|1997|m
Block Rockin' Beats|The Chemical Brothers|1997|d
Buffy the Vampire Slayer Theme|Nerf Herder|1997|v|Buffy the Vampire Slayer
Chan Chan|Buena Vista Social Club|1997|l
Corazón partío|Alejandro Sanz|1997|l
Counterfeit|Limp Bizkit|1997|m
Dammit|blink-182|1997|Pr
De regenboog|Frans Bauer & Marianne Weber|1997|n
De Soep Is Aangebrand|De Sjonnies|1997|njx
Doctor Jones|Aqua|1997|pu
Du hast|Rammstein|1997|m
Ecuador|Sash!|1997|dzu
Encore une fois|Sash!|1997|du
Engel|Rammstein|1997|m
Everlong|Foo Fighters|1997|rti
Everybody (Backstreet's Back)|Backstreet Boys|1997|pxy
Exit Music (For a Film)|Radiohead|1997|fit|Romeo + Juliet
Faith|Limp Bizkit|1997|m
Fire|Scooter|1997|du
Free|Ultra Naté|1997|d
From This Moment On|Shania Twain|1997|ca
Glory to the Brave|HammerFall|1997|m
Go the Distance|Roger Bart|1997|gfW|Hercules
Go the Distance|Michael Bolton|1997|Wfg|Hercules
Gone Away|The Offspring|1997|Pr
Good Riddance (Time of Your Life)|Green Day|1997|riP
Het water|Marco Borsato|1997|n
High|Lighthouse Family|1997|p
How Do I Live|LeAnn Rimes|1997|ca
Hypnotize|The Notorious B.I.G.|1997|h
I Won't Say (I'm in Love)|Susan Egan|1997|gfW|Hercules
I'll Be Missing You|Puff Daddy|1997|h
Ik zing dit lied voor jou alleen|Jantje Smit|1997|n
Karma Police|Radiohead|1997|rti
La Vache|Milk Inc.|1997|dbu
Laat|Get Ready!|1997|nby
Let a Boy Cry|Gala|1997|du
Lollipop (Candyman)|Aqua|1997|duy
Love Shine a Light|Katrina and the Waves|1997|pe
Lucky Man|The Verve|1997|ri
Meet Her at the Love Parade|Da Hool|1997|du
Men in Black|Will Smith|1997|hf|Men in Black
Mexico|Samson & Gert|1997|gnb
MMMBop|Hanson|1997|poy
Mo Money Mo Problems|The Notorious B.I.G.|1997|h
Monkey Wrench|Foo Fighters|1997|ri
Mourning Palace|Dimmu Borgir|1997|m
My Heart Will Go On|Céline Dion|1997|pfa|Titanic
My Own Summer (Shove It)|Deftones|1997|m
N'oubliez jamais|Joe Cocker|1997|p
Never Ever|All Saints|1997|py
Nobody's Wife|Anouk|1997|r
One Second|Paradise Lost|1997|m
One-Winged Angel|Nobuo Uematsu|1997|fG
Paranoid Android|Radiohead|1997|rti
Phobia|Kreator|1997|m
Picture of You|Boyzone|1997|py
Samba de Janeiro|Bellini|1997|lxu
Save Tonight|Eagle-Eye Cherry|1997|po
Say Just Words|Paradise Lost|1997|m
Say What You Want|Texas|1997|p
Semi-Charmed Life|Third Eye Blind|1997|r
Smack My Bitch Up|The Prodigy|1997|d
Song 2|Blur|1997|rxit
Sonic Empire|Members of Mayday|1997|du
Spice Up Your Life|Spice Girls|1997|pxy
Stay|Sash! & La Trec|1997|du
Sunchyme|Dario G|1997|dz
Superman|Lazlo Bane|1997|v|Scrubs
Teletubbies Say Eh-Oh!|Teletubbies|1997|vg|Teletubbies
The Drugs Don't Work|The Verve|1997|ri
The Memory Remains|Metallica|1997|m
The Perfect Drug|Nine Inch Nails|1997|m
The Unforgiven II|Metallica|1997|m
Together Again|Janet Jackson|1997|p
Torn|Natalie Imbruglia|1997|pi
Tout|Lara Fabian|1997|qb
Truly Madly Deeply|Savage Garden|1997|pa
Trust|Megadeth|1997|m
Tubthumping|Chumbawamba|1997|pxor
Vamos a la discoteca|Paradisio|1997|ub
Wacht niet te lang|Mama's Jasje|1997|nb
Wat is mijn hart|Marco Borsato|1997|n
Wat zou je doen|BLØF|1997|n
Who Do You Think You Are|Spice Girls|1997|py
Woke Up This Morning|Alabama 3|1997|v|The Sopranos
Zero to Hero|Tawatha Agee|1997|gfW|Hercules
History Repeating|Propellerheads & Shirley Bassey|1997|d
Something About the Way You Look Tonight|Elton John|1997|pa
Blood on the Dance Floor|Michael Jackson|1997|p
It's No Good|Depeche Mode|1997|p
Back to You|Bryan Adams|1997|r
Discothèque|U2|1997|r
Staring at the Sun|U2|1997|r
No, No, No Part 2|Destiny's Child|1997|h
Honey|Mariah Carey|1997|h
4 Seasons of Loneliness|Boyz II Men|1997|hay
Too Close|Next|1997|h
C U When U Get There|Coolio|1997|h
Do for Love|2Pac|1997|h
Can't Nobody Hold Me Down|Puff Daddy|1997|h
Gone till November|Wyclef Jean|1997|h
The Rain (Supa Dupa Fly)|Missy Elliott|1997|h
You Make Me Wanna...|Usher|1997|h
Crispy Bacon|Laurent Garnier|1997|d
La Isla Bonita|Milk Inc.|1997|db
D'You Know What I Mean?|Oasis|1997|i
Stand by Me|Oasis|1997|i
All Around the World|Oasis|1997|i
All Mine|Portishead|1997|i
Bachelorette|Björk|1997|i
Tomorrow Never Dies|Sheryl Crow|1997|f|Tomorrow Never Dies
Jumper|Third Eye Blind|1997|r
How Do I Live|Trisha Yearwood|1997|f|Con Air
It's Your Love|Tim McGraw & Faith Hill|1997|ca
Black Eyed Boy|Texas|1997|p
At the River|Groove Armada|1997|d
Blue Fear|Armin van Buuren|1997|d
Punchline|Dark Tranquillity|1997|m
Dig Up Her Bones|Misfits|1997|P
Megalomaniac|KMFDM|1997|m
Not If You Were the Last Junkie on Earth|The Dandy Warhols|1997|i
Come to Daddy|Aphex Twin|1997|d
Sea of Lies|Symphony X|1997|m
Society|Pennywise|1997|P
Freak|Silverchair|1997|r
...Baby One More Time|Britney Spears|1998|p
9 PM (Till I Come)|ATB|1998|du
9PM (Till I Come)|ATB|1998|du
Aan de kust|BLØF|1998|n
Afscheid|Volumia!|1998|n
All My Life|K-Ci & JoJo|1998|py
Allumer le feu|Johnny Hallyday|1998|q
Bailando|Loona|1998|duz
Bawitdaba|Kid Rock|1998|m
Because We Want To|Billie|1998|py
Believe|Cher|1998|pd
Believe|K's Choice|1998|ib
Belle|Garou, Daniel Lavoie & Patrick Fiori|1998|q
Blue (Da Ba Dee)|Eiffel 65|1998|dxouz
Boom, Boom, Boom, Boom!!|Vengaboys|1998|dxu
Broodje van Kootje|De Sjonnies|1998|njx
C'est la vie|B*Witched|1998|py
Changes|2Pac|1998|h
Clandestino|Manu Chao|1998|l
De bestemming|Marco Borsato|1998|n
Die Hände zum Himmel|Die Kolibris|1998|jx
Dis oui|Mélanie Cohl|1998|qbe
Diva|Dana International|1998|pe
Doo Wop (That Thing)|Lauryn Hill|1998|h
Dragula|Rob Zombie|1998|m
Eden|Hooverphonic|1998|ib
Every You Every Me|Placebo|1998|i
Everybody Get Up|Five|1998|py
Everything for Free|K's Choice|1998|ib
Ex-Factor|Lauryn Hill|1998|h
Fade to Black|Apocalyptica|1998|m
Fly Away|Lenny Kravitz|1998|r
Follow the Leader|The Soca Boys|1998|lx
Freak on a Leash|Korn|1998|m
Frozen|Madonna|1998|p
Fuel|Metallica|1998|m
Gerudo Valley|Koji Kondo|1998|fG
Gettin' Jiggy wit It|Will Smith|1998|h
Girlfriend|Billie|1998|py
God Is a DJ|Faithless|1998|du
Got the Life|Korn|1998|m
Hard Knock Life (Ghetto Anthem)|Jay-Z|1998|h
Hemel en aarde|Edsilia Rombley|1998|ne
Het regent zonnestralen|Acda en De Munnik|1998|n
Hijo de la luna|Loona|1998|du
Hou me vast|Volumia!|1998|n
How Much Is the Fish?|Scooter|1998|dxu
I Don't Want to Miss a Thing|Aerosmith|1998|rfa|Armageddon
I'll Make a Man Out of You|Donny Osmond|1998|fgW|Mulan
Ik wil alleen maar bij je zijn|X-Session|1998|nby
Intergalactic|Beastie Boys|1998|h
Iris|Goo Goo Dolls|1998|rfa|City of Angels
Kabouter Plop|Kabouter Plop|1998|nbgv|Kabouter Plop
Kiss Me|Sixpence None the Richer|1998|pifo|She's All That
Laat het los|Van Dik Hout|1998|n
Le premier jour (du reste de ta vie)|Étienne Daho|1998|q
Let Me Entertain You|Robbie Williams|1998|rp
Liefs uit Londen|BLØF|1998|n
Living Dead Girl|Rob Zombie|1998|m
Ma Benz|Suprême NTM|1998|qh
Miami|Will Smith|1998|h
Millennium|Robbie Williams|1998|p
Mirror Mirror|Blind Guardian|1998|m
Music Sounds Better with You|Stardust|1998|do
My Favourite Game|The Cardigans|1998|ri
My Hero|Foo Fighters|1998|ri
Männer sind Schweine|Die Ärzte|1998|xj
Niet of nooit geweest|Acda en De Munnik|1998|n
Nightfall|Blind Guardian|1998|m
No Matter What|Boyzone|1998|pya
No Surprises|Radiohead|1998|ri
Nothing Else Matters|Apocalyptica|1998|ma
November|Rowwen Hèze|1998|nj
One for Sorrow|Steps|1998|py
Open Your Heart|Crush 40|1998|rG
Peephole|System of a Down|1998|m
Pokémon Theme|Jason Paige|1998|vgG|Pokémon
Pretty Fly (For a White Guy)|The Offspring|1998|rP
Pure Morning|Placebo|1998|ri
Reflection|Lea Salonga|1998|fgW|Mulan
Reflection|Christina Aguilera|1998|Wfg|Mulan
S'il suffisait d'aimer|Céline Dion|1998|q
Searchin' My Soul|Vonda Shepard|1998|v|Ally McBeal
Sex and the City Theme|Douglas J. Cuomo|1998|v|Sex and the City
Sleeping Sun|Nightwish|1998|m
Slide|Goo Goo Dolls|1998|r
Song of Storms|Koji Kondo|1998|fG
Sonnet|The Verve|1998|ri
Spiders|System of a Down|1998|m
Stop|Spice Girls|1998|py
Storm op zee|Samson & Gert|1998|gnb
Strong Enough|Cher|1998|p
Suavemente|Elvis Crespo|1998|l
Sugar|System of a Down|1998|m
Superbeast|Rob Zombie|1998|m
Tank!|Seatbelts|1998|vG
Teardrop|Massive Attack|1998|pv|House
Tearin' Up My Heart|NSYNC|1998|py
That Don't Impress Me Much|Shania Twain|1998|pc
The Boy Is Mine|Brandy & Monica|1998|hy
The Cup of Life|Ricky Martin|1998|pxl
The Dope Show|Marilyn Manson|1998|m
The Rockafeller Skank|Fatboy Slim|1998|d
Tragedy|Steps|1998|py
True to Your Heart|98 Degrees & Stevie Wonder|1998|Wfg|Mulan
Tu m'oublieras|Larusso|1998|q
Turn the Page|Metallica|1998|m
Up & Down|Vengaboys|1998|du
Vergeet me niet|Get Ready!|1998|nby
Viva Forever|Spice Girls|1998|py
Voodoo|Godsmack|1998|m
We Like to Party! (The Vengabus)|Vengaboys|1998|dxu
What Can I Do|The Corrs|1998|p
When the Lights Go Out|Five|1998|py
Whiskey in the Jar|Metallica|1998|m
Wide Open Spaces|The Chicks|1998|c
You're Still the One|Shania Twain|1998|pca
Nothing Really Matters|Madonna|1998|p
Out of the Dark|Falco|1998|p
Cloud Number Nine|Bryan Adams|1998|p
When You're Gone|Bryan Adams & Melanie C|1998|p
Sweetest Thing|U2|1998|p
True Colors|Phil Collins|1998|pa
Come with Me|Puff Daddy & Jimmy Page|1998|f|Godzilla
Everything Is Everything|Lauryn Hill|1998|h
Ghetto Supastar|Pras|1998|f|Bulworth
Are You That Somebody?|Aaliyah|1998|f|Dr. Dolittle
Ruff Ryders' Anthem|DMX|1998|h
Body Movin'|Beastie Boys|1998|h
Zelfs je naam is mooi|Henk Westbroek|1998|na
Conversation Intercom|Soulwax|1998|ib
Universal Nation|Push|1998|dbt
Daysleeper|R.E.M.|1998|i
Do the Evolution|Pearl Jam|1998|r
Ava Adore|The Smashing Pumpkins|1998|i
This Is Hardcore|Pulp|1998|i
If You Tolerate This Your Children Will Be Next|Manic Street Preachers|1998|i
Angel|Massive Attack|1998|i
The Sea|Morcheeba|1998|i
I Think I'm Paranoid|Garbage|1998|i
Push It|Garbage|1998|i
Thank U|Alanis Morissette|1998|p
Uninvited|Alanis Morissette|1998|f|City of Angels
My Favorite Mistake|Sheryl Crow|1998|r
Closing Time|Semisonic|1998|r
Secret Smile|Semisonic|1998|p
This Kiss|Faith Hill|1998|cp
La Copa de la Vida|Ricky Martin|1998|lx
On ne change pas|Céline Dion|1998|q
Eye for an Eye|Soulfly|1998|m
Space Lord|Monster Magnet|1998|r
Powertrip|Monster Magnet|1998|r
Gotta Go|Agnostic Front|1998|P
Fragile Dreams|Anathema|1998|m
New Noise|Refused|1998|P
Watching Over Me|Iced Earth|1998|m
Concrete Schoolyard|Jurassic 5|1998|h
Last Stop: This Town|Eels|1998|i
For an Angel|Paul van Dyk|1998|d
La Femme d'argent|Air|1998|d
Pride (Times Are Changing)|Madball|1998|P
Planets Collide|Crowbar|1998|m
Love Unlimited|Fun Lovin' Criminals|1998|h
Get It On|Turbonegro|1998|P
Rabbit in Your Headlights|UNKLE & Thom Yorke|1998|i
(sic)|Slipknot|1999|m
(You Drive Me) Crazy|Britney Spears|1999|p
All Star|Smash Mouth|1999|rfg|Shrek
All the Small Things|blink-182|1999|rP
American Woman|Lenny Kravitz|1999|r
Annemarie|De Sjonnies|1999|njx
Another Way|Gigi D'Agostino|1999|du
Anton aus Tirol|DJ Ötzi|1999|xj
Back in My Life|Alice Deejay|1999|du
Bailamos|Enrique Iglesias|1999|pl
Better Off Alone|Alice Deejay|1999|du
Bills, Bills, Bills|Destiny's Child|1999|py
Binnen|Marco Borsato|1999|n
Bla Bla Bla|Gigi D'Agostino|1999|dxu
Blijf bij mij|Volumia!|1999|n
Bongo Bong|Manu Chao|1999|l
Break Stuff|Limp Bizkit|1999|m
Bring It All Back|S Club 7|1999|py
Californication|Red Hot Chili Peppers|1999|ri
Canned Heat|Jamiroquai|1999|ds
Cars|Fear Factory|1999|m
Coffee & TV|Blur|1999|ri
Colony|In Flames|1999|m
Corazón espinado|Santana & Maná|1999|l
Cowboy|Kid Rock|1999|m
Cowboy Take Me Away|The Chicks|1999|c
Downfall|Children of Bodom|1999|m
Falling Away from Me|Korn|1999|m
Flat Beat|Mr. Oizo|1999|duo
Flying Without Wings|Westlife|1999|pya
Freestyler|Bomfunk MC's|1999|dho
From the Cradle to Enslave|Cradle of Filth|1999|m
Futurama Theme|Christopher Tyng|1999|v
Genie in a Bottle|Christina Aguilera|1999|p
Gone with the Sin|HIM|1999|m
Guerrilla Radio|Rage Against the Machine|1999|rm
Harder dan ik hebben kan|BLØF|1999|n
Hate Me Now|Nas|1999|h
Hey Boy Hey Girl|The Chemical Brothers|1999|d
Heyah mama|K3|1999|nbgy
Higher|Creed|1999|r
I Knew I Loved You|Savage Garden|1999|p
I Need to Know|Marc Anthony|1999|l
I Want It That Way|Backstreet Boys|1999|py
If I Let You Go|Westlife|1999|py
If Ya Gettin' Down|Five|1999|py
If You Had My Love|Jennifer Lopez|1999|pl
Instant Street|dEUS|1999|rbti
It's Not Right but It's Okay|Whitney Houston|1999|ds
Join Me in Death|HIM|1999|m
Kaboutertje|Kabouter Plop|1999|gnb
Keep On Movin'|Five|1999|py
Kernkraft 400|Zombie Nation|1999|dxou
L'Amour Toujours|Gigi D'Agostino|1999|dxu
Lalala|Kabouter Plop|1999|gnb
Larger than Life|Backstreet Boys|1999|py
Last Kiss|Pearl Jam|1999|ri
Le petit bonhomme en mousse|Patrick Sébastien|1999|qx
Learn to Fly|Foo Fighters|1999|ri
Like the Wind|Vanessa Chinitor|1999|pbe
Livin' la Vida Loca|Ricky Martin|1999|pxlz
Make Me Bad|Korn|1999|m
Mambo No. 5|Lou Bega|1999|pxzol
Man! I Feel Like a Woman!|Shania Twain|1999|pxc
Maria|Blondie|1999|pi
Maria Maria|Santana|1999|l
Move Your Body|Eiffel 65|1999|du
Much Against Everyone's Advice|Soulwax|1999|ib
Mudshovel|Staind|1999|m
My Love Is Your Love|Whitney Houston|1999|ps
My Name Is|Eminem|1999|h
N 2 Gether Now|Limp Bizkit|1999|m
No Leaf Clover|Metallica|1999|m
No Scrubs|TLC|1999|hy
Nookie|Limp Bizkit|1999|m
Parce que c'est toi|Axelle Red|1999|qb
Porcelain|Moby|1999|d
Praise You|Fatboy Slim|1999|d
Premier gaou|Magic System|1999|qx
Push It|Static-X|1999|m
Re-Arranged|Limp Bizkit|1999|m
Red Alert|Basement Jaxx|1999|d
Right Here, Right Now|Fatboy Slim|1999|d
Rock Is Dead|Marilyn Manson|1999|m
S Club Party|S Club 7|1999|py
Sandstorm|Darude|1999|dxou
Scar Tissue|Red Hot Chili Peppers|1999|ri
She|Elvis Costello|1999|fa|Notting Hill
She's the One|Robbie Williams|1999|pa
Show Me the Meaning of Being Lonely|Backstreet Boys|1999|py
Silence|Delerium & Sarah McLachlan|1999|d
Sleep Now in the Fire|Rage Against the Machine|1999|m
Smooth|Santana|1999|pl
Sometimes|Britney Spears|1999|p
SpongeBob SquarePants Theme|Painty the Pirate|1999|gv|SpongeBob
SpongeBob SquarePants Theme Song|Painty the Pirate|1999|vG
Steal My Sunshine|Len|1999|pzo
Still D.R.E.|Dr. Dre|1999|h
Strangers Like Me|Phil Collins|1999|gfW|Tarzan
Summer Son|Texas|1999|p
Surfacing|Slipknot|1999|m
Swear It Again|Westlife|1999|py
Sweet Like Chocolate|Shanks & Bigfoot|1999|d
Take Me to Your Heaven|Charlotte Nilsson|1999|pe
Tell Me Why|Prezioso|1999|du
Tender|Blur|1999|ri
Testify|Rage Against the Machine|1999|m
The Bad Touch|Bloodhound Gang|1999|px
The Kids Aren't Alright|The Offspring|1999|rP
The Launch|DJ Jean|1999|d
The Riddle|Gigi D'Agostino|1999|du
The Spirit Carries On|Dream Theater|1999|m
The World Is Not Enough|Garbage|1999|f|James Bond: The World Is Not Enough
Turn Around|Phats & Small|1999|d
Two Worlds|Phil Collins|1999|gfW|Tarzan
Wait and Bleed|Slipknot|1999|m
Waiting for Tonight|Jennifer Lopez|1999|dl
We Are!|Hiroshi Kitadani|1999|vG
We're Going to Ibiza!|Vengaboys|1999|dxuz
What a Girl Wants|Christina Aguilera|1999|p
What's My Age Again?|blink-182|1999|rP
When She Loved Me|Sarah McLachlan|1999|gfW|Toy Story
When You Say Nothing at All|Ronan Keating|1999|fa|Notting Hill
Why Does It Always Rain on Me?|Travis|1999|r
Why Does My Heart Feel So Bad?|Moby|1999|d
Why Don't You Get a Job?|The Offspring|1999|rP
Wild Wild West|Will Smith|1999|hf|Wild Wild West
You'll Be in My Heart|Phil Collins|1999|gfWa|Tarzan
Zehn nackte Friseusen|Mickie Krause|1999|jx
Zombie Nation|Kernkraft 400|1999|d
Beautiful Stranger|Madonna|1999|f|Austin Powers
Whatever You Need|Tina Turner|1999|p
When the Heartache Is Over|Tina Turner|1999|pd
Desert Rose|Sting & Cheb Mami|1999|p
Brand New Day|Sting|1999|p
Unpretty|TLC|1999|h
Jumpin' Jumpin'|Destiny's Child|1999|h
Heartbreaker|Mariah Carey|1999|h
Party Up (Up in Here)|DMX|1999|h
You Can Do It|Ice Cube|1999|h
Yeke Yeke|K3|1999|nbg
Ce matin|Axelle Red|1999|qb
Airwave|Rank 1|1999|d
Dream Universe|Airwave|1999|db
Sexx Laws|Beck|1999|i
Run to the Water|Live|1999|r
The Dolphin's Cry|Live|1999|r
Around the World|Red Hot Chili Peppers|1999|r
Moving|Supergrass|1999|i
Just My Imagination|The Cranberries|1999|p
Animal Instinct|The Cranberries|1999|p
Promises|The Cranberries|1999|r
Hanginaround|Counting Crows|1999|r
Writing to Reach You|Travis|1999|i
Muscle Museum|Muse|1999|i
Sunburn|Muse|1999|i
Breathe|Faith Hill|1999|ca
Turn Your Lights Down Low|Bob Marley & Lauryn Hill|1999|l
Secretly|Skunk Anansie|1999|r
Drive|Incubus|1999|r
Pardon Me|Incubus|1999|r
I Try|Macy Gray|1999|p
FullMoon|Sonata Arctica|1999|m
You Don't Know Me|Armand Van Helden|1999|d
Cassius 1999|Cassius|1999|d
Out of the Blue|System F|1999|d
I See You Baby|Groove Armada|1999|d
Communication|Armin van Buuren|1999|d
Send Me a Sign|Gamma Ray|1999|m
Lit Up|Buckcherry|1999|r
Saturday Night|Misfits|1999|P
Windowlicker|Aphex Twin|1999|d
Quiet Storm|Mobb Deep|1999|h
Feasting on the Blood of the Insane|Six Feet Under|1999|m
Victim of the Paranoid|Six Feet Under|1999|m
Forever|Kamelot|1999|m
Take a Picture|Filter|1999|r
Brackish|Kittie|1999|m
Charlotte|Kittie|1999|m
Alright|Pennywise|1999|P
Alien|Pennywise|1999|P
Once Around the Block|Badly Drawn Boy|1999|i
Adam's Song|blink-182|2000|rP
Again|Lenny Kravitz|2000|r
Aimer|Roméo & Juliette|2000|q
Alle kleuren|K3|2000|nbgy
Around the World (La La La La La)|ATC|2000|duo
Awake|Godsmack|2000|m
Back to School (Mini Maggit)|Deftones|2000|m
Battle Without Honor or Humanity|Tomoyasu Hotei|2000|f|Kill Bill
Beautiful Day|U2|2000|r
Between the Lines|Papa Roach|2000|m
Big Pimpin'|Jay-Z|2000|h
Black Coffee|All Saints|2000|py
Blood Brothers|Iron Maiden|2000|m
Bob the Builder (Can We Fix It?)|Bob the Builder|2000|gv|Bob de Bouwer~Bob the Builder
Bohemian Like You|The Dandy Warhols|2000|r
Breathless|The Corrs|2000|p
Bye Bye Bye|NSYNC|2000|pyf|Deadpool & Wolverine
Can't Fight the Moonlight|LeAnn Rimes|2000|cfp|Coyote Ugly
Cartoon Heroes|Aqua|2000|pu
Castles in the Sky|Ian Van Dahl|2000|dbu
Cha Cha Slide|DJ Casper|2000|xT
Change (In the House of Flies)|Deftones|2000|m
Daddy Cool|Novastar|2000|ib
Dancing in the Moonlight|Toploader|2000|p
Dansen aan zee|BLØF|2000|n
De kabouterdans|Kabouter Plop|2000|nbg
Dig|Mudvayne|2000|m
Digital Bath|Deftones|2000|m
Disposable Teens|Marilyn Manson|2000|m
Down with the Sickness|Disturbed|2000|m
Een ons geluk|Frans Bauer|2000|n
Fill Me In|Craig David|2000|h
Fly on the Wings of Love|Olsen Brothers|2000|pe
Forgot About Dre|Dr. Dre|2000|h
Galway Girl|Steve Earle|2000|c
Goodbye Earl|The Chicks|2000|c
Groovejet (If This Ain't Love)|Spiller|2000|d
Hanging by a Moment|Lifehouse|2000|r
Hate Me!|Children of Bodom|2000|m
Hate to Say I Told You So|The Hives|2000|Pr
Heb ik ooit gezegd|Clouseau|2000|nb
Hello Operator|The White Stripes|2000|ri
Her Ghost in the Fog|Cradle of Filth|2000|m
Hey Baby|DJ Ötzi|2000|xj
Hunting High and Low|Stratovarius|2000|m
I Disappear|Metallica|2000|m
I Would Stay|Krezip|2000|r
I'm Like a Bird|Nelly Furtado|2000|p
If You're Gone|Matchbox Twenty|2000|r
In the End|Linkin Park|2000|rm
Independent Women Part I|Destiny's Child|2000|hfy|Charlie's Angels
It Feels So Good|Sonique|2000|d
It Wasn't Me|Shaggy|2000|hl
It's Gonna Be Me|NSYNC|2000|py
It's My Life|Bon Jovi|2000|rx
Jackie Cane|Hooverphonic|2000|ib
Kabouterdans|Kabouter Plop|2000|njxbg
Kryptonite|3 Doors Down|2000|r
Lady (Hear Me Tonight)|Modjo|2000|do
Last Resort|Papa Roach|2000|rm
Les Rois du monde|Roméo & Juliette|2000|q
Let's Get Loud|Jennifer Lopez|2000|pxl
Lucky|Britney Spears|2000|p
Mad About You|Hooverphonic|2000|pbti
Minority|Green Day|2000|Pri
Moi... Lolita|Alizée|2000|q
Mother Earth|Within Temptation|2000|m
Ms. Jackson|OutKast|2000|h
Music|Madonna|2000|pd
My Generation|Limp Bizkit|2000|m
My Only Wish (This Year)|Britney Spears|2000|pk
Natural Blues|Moby|2000|d
Now We Are Free|Hans Zimmer|2000|f|Gladiator
One More Time|Daft Punk|2000|dx
One Step Closer|Linkin Park|2000|rm
Only for the Weak|In Flames|2000|m
Oops!...I Did It Again|Britney Spears|2000|p
Original Prankster|The Offspring|2000|Pr
Otherside|Red Hot Chili Peppers|2000|ri
Overload|Sugababes|2000|py
Papercut|Linkin Park|2000|m
Path|Apocalyptica|2000|m
Points of Authority|Linkin Park|2000|m
Poison Girl|HIM|2000|m
Pure Shores|All Saints|2000|py
Reach|S Club 7|2000|py
Renegade|HammerFall|2000|m
Renegades of Funk|Rage Against the Machine|2000|m
Revolution Is My Name|Pantera|2000|m
Right Here in My Arms|HIM|2000|m
Rock DJ|Robbie Williams|2000|p
Rollin' (Air Raid Vehicle)|Limp Bizkit|2000|m
Say My Name|Destiny's Child|2000|hy
Seul|Garou|2000|q
Seven Days|Craig David|2000|h
Sex Bomb|Tom Jones|2000|px
Shalala Lala|Vengaboys|2000|du
Shape of My Heart|Backstreet Boys|2000|py
She Bangs|Ricky Martin|2000|pl
Sister|K's Choice|2000|ib
Sleep on the Wrong Side|Rage Against the Machine|2000|m
Song for the Lovers|Richard Ashcroft|2000|i
Spinning Around|Kylie Minogue|2000|pd
Spit It Out|Slipknot|2000|m
Stan|Eminem|2000|h
Stupify|Disturbed|2000|m
Summer Jam|The Underdog Project|2000|dz
Supreme|Robbie Williams|2000|p
Take a Look Around|Limp Bizkit|2000|mf|Mission: Impossible
Teenage Dirtbag|Wheatus|2000|roP
Thank You|Dido|2000|p
The Game|Disturbed|2000|m
The Next Episode|Dr. Dre|2000|h
The Real Slim Shady|Eminem|2000|h
The Wicker Man|Iron Maiden|2000|m
Tijd|De Mens|2000|nb
Too Many DJ's|Soulwax|2000|ib
Trouble|Coldplay|2000|ri
Try Again|Aaliyah|2000|h
Turn the Tide|Sylver|2000|dbu
Vinegar & Salt|Hooverphonic|2000|ib
Vogeltje|Willy Sommers|2000|nb
Voices|Disturbed|2000|m
Wadde hadde dudde da?|Stefan Raab|2000|pe
Walk on Water|Milk Inc.|2000|dbu
Walking Away|Craig David|2000|h
Want You Bad|The Offspring|2000|rP
Weapon of Choice|Fatboy Slim|2000|d
Where Do I Go Now|Kane|2000|r
Where You Lead|Carole King & Louise Goffin|2000|v|Gilmore Girls
Who Let the Dogs Out|Baha Men|2000|pxol
Wishmaster|Nightwish|2000|m
With Arms Wide Open|Creed|2000|r
Wrong|Novastar|2000|ib
Yellow|Coldplay|2000|rpi
Zomer in Nederland|De Sjonnies|2000|njx
American Pie|Madonna|2000|p
Don't Tell Me|Madonna|2000|p
What It Feels Like for a Girl|Madonna|2000|p
Stuck in a Moment You Can't Get Out Of|U2|2000|r
Walk On|U2|2000|r
What It Is|Mark Knopfler|2000|r
Summer Moved On|a-ha|2000|p
Gravel Pit|Wu-Tang Clan|2000|h
911|Wyclef Jean & Mary J. Blige|2000|h
So Fresh, So Clean|OutKast|2000|h
Country Grammar|Nelly|2000|h
The Way I Am|Eminem|2000|h
(Rock) Superstar|Cypress Hill|2000|h
Butterfly|Crazy Town|2000|ro
Hello World|Belle Perez|2000|pb
Almost Happy|K's Choice|2000|ib
The Best Is Yet to Come|Novastar|2000|ib
The Man with the Red Face|Laurent Garnier|2000|d
Land of the Living|Milk Inc.|2000|db
Strange World|Push|2000|db
Till We Meet Again|Push|2000|db
Everything in Its Right Place|Radiohead|2000|i
Idioteque|Radiohead|2000|i
Go Let It Out|Oasis|2000|i
Rome Wasn't Built in a Day|Morcheeba|2000|p
Shiver|Coldplay|2000|i
Don't Panic|Coldplay|2000|i
Main Offender|The Hives|2000|r
If I Ever Feel Better|Phoenix|2000|i
Back to the Primitive|Soulfly|2000|m
Fiddler on the Green|Demons & Wizards|2000|m
Good Fortune|PJ Harvey|2000|i
Judith|A Perfect Circle|2000|r
3 Libras|A Perfect Circle|2000|r
Quality Control|Jurassic 5|2000|h
One Armed Scissor|At the Drive-In|2000|P
Fuck the Pain Away|Peaches|2000|d
Mr. E's Beautiful Blues|Eels|2000|i
Tell Me Why (The Riddle)|Paul van Dyk & Saint Etienne|2000|d
Funeralopolis|Electric Wizard|2000|m
Black Seeds of Vengeance|Nile|2000|m
Toys and Flavors|The Hellacopters|2000|r
Get Off|The Dandy Warhols|2000|i
Am I Wrong|Étienne de Crécy|2000|d
19-2000|Gorillaz|2001|pi
Aan de grens van de Duitse heuvelen|Frans Bauer|2001|n
Afscheid van een vriend|Clouseau|2001|nb
Alive|P.O.D.|2001|r
All for You|Janet Jackson|2001|p
All Rise|Blue|2001|py
Angel|Shaggy|2001|hl
Baila (Sexy Thing)|Zucchero|2001|l
Blackwater Park|Opeth|2001|m
Blauwe ruis|Clouseau|2001|nb
Bleak|Opeth|2001|m
Bleed American|Jimmy Eat World|2001|r
Blub, ik ben een vis|K3|2001|nbgy
Blurry|Puddle of Mudd|2001|m
Bodies|Drowning Pool|2001|m
Boiler|Limp Bizkit|2001|m
Bootylicious|Destiny's Child|2001|hy
Boss of Me|They Might Be Giants|2001|v|Malcolm in the Middle
Can't Get You Out of My Head|Kylie Minogue|2001|pd
Chop Suey!|System of a Down|2001|mr
Click Click Boom|Saliva|2001|m
Clint Eastwood|Gorillaz|2001|hi
Cold|Static-X|2001|m
Come What May|Ewan McGregor & Nicole Kidman|2001|f|Moulin Rouge!
Concerning the Hobbits|Howard Shore|2001|f|The Lord of the Rings
Control|Puddle of Mudd|2001|m
Crawling|Linkin Park|2001|rm
Dansplaat|Brainpower|2001|nh
De kapitein deel II|Acda en De Munnik|2001|n
Dickes B|Seeed|2001|xj
Digital Love|Daft Punk|2001|d
Disciple|Slayer|2001|m
Don't Stop Movin'|S Club 7|2001|py
Dreamer|Ozzy Osbourne|2001|m
Drops of Jupiter (Tell Me)|Train|2001|p
Du hast mich tausendmal belogen|Andrea Berg|2001|xj
Elevation|U2|2001|r
Escape|Enrique Iglesias|2001|lp
Everybody|Tanel Padar & Dave Benton|2001|pe
Everywhere|Michelle Branch|2001|p
Fallin'|Alicia Keys|2001|h
Family Affair|Mary J. Blige|2001|h
Fat Lip|Sum 41|2001|rP
Feel So Numb|Rob Zombie|2001|m
First Date|blink-182|2001|rP
Forest|System of a Down|2001|m
Get the Party Started|P!nk|2001|px
Get Ur Freak On|Missy Elliott|2001|h
Gets Me Through|Ozzy Osbourne|2001|m
Gotta Get Thru This|Daniel Bedingfield|2001|d
Hallelujah|Rufus Wainwright|2001|fg|Shrek
Halo Theme|Martin O'Donnell|2001|fG
Harder, Better, Faster, Stronger|Daft Punk|2001|d
Hash Pipe|Weezer|2001|ri
Have a Nice Day|Stereophonics|2001|r
Hedwig's Theme|John Williams|2001|fg|Harry Potter
Hero|Enrique Iglesias|2001|pla
How You Remind Me|Nickelback|2001|r
Hé gaat het goed met jou|Yasmine|2001|nb
I'm a Believer|Smash Mouth|2001|gf|Shrek
I'm a Slave 4 U|Britney Spears|2001|p
Ice Queen|Within Temptation|2001|m
Ich will|Rammstein|2001|m
If I Didn't Have You|Billy Crystal & John Goodman|2001|gfW|Monsters en Co.~Monsters, Inc.
In My Eyes|Milk Inc.|2001|dbu
In Too Deep|Sum 41|2001|rP
Island in the Sun|Weezer|2001|rzi
It's Been Awhile|Staind|2001|rm
Lady Marmalade|Christina Aguilera|2001|pfy|Moulin Rouge!
Last Nite|The Strokes|2001|ri
Lateralus|Tool|2001|m
Le vent nous portera|Noir Désir|2001|q
Left Behind|Slipknot|2001|m
Let the Bodies Hit the Floor|Drowning Pool|2001|m
Linchpin|Fear Factory|2001|m
Links 2 3 4|Rammstein|2001|m
Little L|Jamiroquai|2001|s
Live and Learn|Crush 40|2001|rG
Love Foolosophy|Jamiroquai|2001|s
Mad World|Gary Jules|2001|fp|Donnie Darko
May It Be|Enya|2001|f|The Lord of the Rings
Me gustas tú|Manu Chao|2001|l
Mein Herz brennt|Rammstein|2001|m
Murder on the Dancefloor|Sophie Ellis-Bextor|2001|pdxfT|Saltburn
Mutter|Rammstein|2001|m
My Plague|Slipknot|2001|m
My Sacrifice|Creed|2001|r
My Way|Limp Bizkit|2001|m
Needles|System of a Down|2001|m
Never Gonna Stop (The Red Red Kroovy)|Rob Zombie|2001|m
New Slang|The Shins|2001|i
Nothing Really Ends|dEUS|2001|ib
Outside|Staind|2001|rm
Over the Hills and Far Away|Nightwish|2001|m
Parabola|Tool|2001|m
People = Shit|Slipknot|2001|m
Piet Piraat|Piet Piraat|2001|nbgv|Piet Piraat
Plug In Baby|Muse|2001|ri
Pretending|HIM|2001|m
Prison Song|System of a Down|2001|m
Psycho|System of a Down|2001|m
Rain Down on Me|Kane|2001|r
Ravenous|Arch Enemy|2001|m
Ride wit Me|Nelly|2001|h
Rock Show|blink-182|2001|rP
Romeo|Basement Jaxx|2001|d
Save Me|Remy Zero|2001|v|Smallville
Schism|Tool|2001|m
Science|System of a Down|2001|m
Sing|Travis|2001|r
Six Feet Under Theme|Thomas Newman|2001|v|Six Feet Under
Someday|The Strokes|2001|ri
Something|Lasgo|2001|dbua
Sonne|Rammstein|2001|m
Sorrow|Bad Religion|2001|Pr
Sous le vent|Garou & Céline Dion|2001|q
Stargazers|Nightwish|2001|m
Starlight|The Supermen Lovers|2001|d
Survivor|Destiny's Child|2001|hy
Tainted Love|Marilyn Manson|2001|m
Tear Away|Drowning Pool|2001|m
Tele-Romeo|K3|2001|nbgy
The Drapery Falls|Opeth|2001|m
The Fight Song|Marilyn Manson|2001|m
The Grudge|Tool|2001|m
The Heretic Anthem|Slipknot|2001|m
The Logical Song|Scooter|2001|du
The Middle|Jimmy Eat World|2001|rP
The Rock Show|blink-182|2001|Pr
Too Close|Blue|2001|py
Tourner les serviettes|Patrick Sébastien|2001|qx
Toxicity|System of a Down|2001|m
Tribute|Tenacious D|2001|mr
U Got It Bad|Usher|2001|h
Underneath Your Clothes|Shakira|2001|pl
Uptown Girl|Westlife|2001|py
Violent Revolution|Kreator|2001|m
Walking in the Rain|Modjo|2001|do
We Come 1|Faithless|2001|du
Whenever, Wherever|Shakira|2001|pl
Where's Your Head At|Basement Jaxx|2001|d
Wherever You Will Go|The Calling|2001|r
Whole Again|Atomic Kitten|2001|py
Will I?|Ian Van Dahl|2001|dbu
Wonderboy|Tenacious D|2001|m
Wonderful Dream (Holidays Are Coming)|Melanie Thornton|2001|pk
World of Our Own|Westlife|2001|py
Your Disease|Saliva|2001|m
Youth of the Nation|P.O.D.|2001|r
Zij maakt het verschil|De Poema's|2001|n
Zo ver weg|Guus Meeuwis|2001|n
Original Sin|Elton John|2001|pa
I Want Love|Elton John|2001|p
You Rock My World|Michael Jackson|2001|p
Dream On|Depeche Mode|2001|p
Emotion|Destiny's Child|2001|pa
Izzo (H.O.V.A.)|Jay-Z|2001|h
No More Drama|Mary J. Blige|2001|h
A Woman's Worth|Alicia Keys|2001|s
More Than a Woman|Aaliyah|2001|h
Rock the Boat|Aaliyah|2001|h
U Remind Me|Usher|2001|h
What's Luv?|Fat Joe & Ashanti|2001|h
Always on Time|Ja Rule & Ashanti|2001|h
My Way|Herman Brood|2001|r
Rescue|Ozark Henry|2001|ib
Never Again|Milk Inc.|2001|db
Forever in Love|Sylver|2001|db
Skin|Sylver|2001|db
Resurrection|PPK|2001|d
The Legacy|Push|2001|db
Crystal|New Order|2001|i
Imitation of Life|R.E.M.|2001|i
Overcome|Live|2001|r
Pyramid Song|Radiohead|2001|i
One Last Breath|Creed|2001|r
Adrienne|The Calling|2001|r
Side|Travis|2001|i
Handbags and Gladrags|Stereophonics|2001|i
New Born|Muse|2001|i
Feeling Good|Muse|2001|i
Bliss|Muse|2001|i
Hotel Yorba|The White Stripes|2001|r
Hard to Explain|The Strokes|2001|i
There You'll Be|Faith Hill|2001|f|Pearl Harbor
Farewell|Avantasia|2001|m
Fuck Authority|Pennywise|2001|P
Wish You Were Here|Incubus|2001|r
Smooth Criminal|Alien Ant Farm|2001|r
Movies|Alien Ant Farm|2001|r
Your Body Is a Wonderland|John Mayer|2001|p
Party Hard|Andrew W.K.|2001|r
Burn Baby Burn|Ash|2001|i
Shining Light|Ash|2001|i
Buck Rogers|Feeder|2001|i
Just a Day|Feeder|2001|i
New York, New York|Ryan Adams|2001|i
Lapdance|N.E.R.D|2001|h
Rock Star|N.E.R.D|2001|h
Souljacker Part I|Eels|2001|i
Inner Smile|Texas|2001|p
One Mic|Nas|2001|h
Superstylin'|Groove Armada|2001|d
My Friend|Groove Armada|2001|d
Lethal Industry|Tiësto|2001|d
Halo|SOiL|2001|m
Unreal|SOiL|2001|m
Amnésie internationale|Starflam|2001|hq
Avril 14th|Aphex Twin|2001|d
Loco|Fun Lovin' Criminals|2001|h
Metal Is Forever|Primal Fear|2001|m
Angel in Black|Primal Fear|2001|m
Kleid aus Rosen|Subway to Sally|2001|m
Straight to Hell|Rage|2001|mx
Silver Screen (Shower Scene)|Felix da Housecat & Miss Kittin|2001|d
A Dios le pido|Juanes|2002|l
Aerials|System of a Down|2002|m
All My Life|Foo Fighters|2002|ri
All the Things She Said|t.A.T.u.|2002|p
Always|Saliva|2002|ma
Asereje (The Ketchup Song)|Las Ketchup|2002|l
Ave María|David Bisbal|2002|l
Beautiful|Christina Aguilera|2002|p
Because the Night|Jan Wayne|2002|du
Bloed, zweet en tranen|André Hazes|2002|n
Burning Love|Wynonna|2002|Wfg|Lilo & Stitch
By the Way|Red Hot Chili Peppers|2002|ri
California|Phantom Planet|2002|v|The O.C.
Can't Stop|Red Hot Chili Peppers|2002|ri
Cheeky Song (Touch My Bum)|The Cheeky Girls|2002|xo
Chihuahua|DJ BoBo|2002|dxu
Cleanin' Out My Closet|Eminem|2002|h
Clocks|Coldplay|2002|rpi
Cloud Connected|In Flames|2002|m
Cochise|Audioslave|2002|r
Complicated|Avril Lavigne|2002|pr
Cry Me a River|Justin Timberlake|2002|ph
Death in Fire|Amon Amarth|2002|m
Deliverance|Opeth|2002|m
Die Another Day|Madonna|2002|f|James Bond: Die Another Day
Dilemma|Nelly|2002|h
Dirrty|Christina Aguilera|2002|p
Désenchantée|Kate Ryan|2002|dbu
Ein Kompliment|Sportfreunde Stiller|2002|xj
En apesanteur|Calogero|2002|q
Ever Dream|Nightwish|2002|m
Extreme Ways|Moby|2002|df|The Bourne Identity
Feel|Robbie Williams|2002|p
Fell in Love with a Girl|The White Stripes|2002|ri
Feuer frei!|Rammstein|2002|m
Fine Again|Seether|2002|m
Freak like Me|Sugababes|2002|py
Gasoline|Seether|2002|m
Gimme the Light|Sean Paul|2002|l
Girl|Anouk|2002|r
Girl All the Bad Guys Want|Bowling for Soup|2002|Pr
Hawaiian Roller Coaster Ride|Mark Keali'i Ho'omalu|2002|Wfg|Lilo & Stitch
Headstrong|Trapt|2002|m
Hearts on Fire|HammerFall|2002|m
Heaven|DJ Sammy|2002|dua
Heaven's a Lie|Lacuna Coil|2002|m
Here to Stay|Korn|2002|m
Here Without You|3 Doors Down|2002|r
Hero|Chad Kroeger|2002|fa|Spider-Man
Hot in Herre|Nelly|2002|hz
Hurt|Johnny Cash|2002|rtc
I Stand Alone|Godsmack|2002|m
I Wanna|Marie N|2002|pe
I'm Just a Kid|Simple Plan|2002|Pr
I'm Still Here (Jim's Theme)|John Rzeznik|2002|Wfg|Treasure Planet
I'm with You|Avril Lavigne|2002|p
In My Place|Coldplay|2002|ri
Innervision|System of a Down|2002|m
J'ai demandé à la lune|Indochine|2002|q
Jenny from the Block|Jennifer Lopez|2002|hl
Just Like a Pill|P!nk|2002|p
Kom maar bij mij|Brainpower|2002|nh
Lifestyles of the Rich & Famous|Good Charlotte|2002|rP
Like Glue|Sean Paul|2002|l
Lloraré las penas|David Bisbal|2002|l
Lopen op het water|Marco Borsato & Sita|2002|n
Lose Yourself|Eminem|2002|hft|8 Mile
Love at First Sight|Kylie Minogue|2002|pd
Mensch|Herbert Grönemeyer|2002|xj
Moonlight Shadow|Groove Coverage|2002|du
Move Your Feet|Junior Senior|2002|pxo
My Friends Over You|New Found Glory|2002|Pr
Nessaja|Scooter|2002|du
No One Knows|Queens of the Stone Age|2002|r
Not Falling|Mudvayne|2002|m
Obsesión|Aventura|2002|l
One Love|Blue|2002|py
Polyamorous|Breaking Benjamin|2002|m
Pray|Lasgo|2002|du
Prayer|Disturbed|2002|m
Rational Gaze|Meshuggah|2002|m
Remember|Disturbed|2002|m
Round Round|Sugababes|2002|py
Satisfaction|Benny Benassi|2002|d
Send Me a Sign|Chevelle|2002|m
Send the Pain Below|Chevelle|2002|m
She Hates Me|Puddle of Mudd|2002|m
Simple and Clean|Hikaru Utada|2002|pG
Sister|Sergio & the Ladies|2002|pbe
Sjoebi doebi dabidee|Kabouter Plop|2002|gnb
Sk8er Boi|Avril Lavigne|2002|rpP
Soak Up the Sun|Sheryl Crow|2002|pz
Somebody Like You|Keith Urban|2002|c
Song for the Dead|Queens of the Stone Age|2002|r
Sorry Seems to Be the Hardest Word|Blue & Elton John|2002|py
Sound of the Underground|Girls Aloud|2002|py
Still Waiting|Sum 41|2002|rP
Stop Crying Your Heart Out|Oasis|2002|ri
Swamped|Lacuna Coil|2002|m
Sweet Instigator|Ozark Henry|2002|pb
Sweetness|Jimmy Eat World|2002|Pr
The Anthem|Good Charlotte|2002|rP
The Ketchup Song (Aserejé)|Las Ketchup|2002|pdxzol
The Red|Chevelle|2002|m
The Scientist|Coldplay|2002|rpia
The Tide Is High (Get the Feeling)|Atomic Kitten|2002|py
The World Is Mine|Hooverphonic|2002|ib
Thoughtless|Korn|2002|m
Toen ik je zag|Hero|2002|n
Toveren|K3|2002|nbgy
Trigger|In Flames|2002|m
Verliefd|K3|2002|nbgy
Warriors of the World United|Manowar|2002|m
Way Down in the Hole|The Blind Boys of Alabama|2002|v|The Wire
What I Go to School For|Busted|2002|pyP
Without Me|Eminem|2002|h
Work It|Missy Elliott|2002|h
Year 3000|Busted|2002|pyP
The Rising|Bruce Springsteen|2002|r
Here I Am|Bryan Adams|2002|f|Spirit
Anyplace, Anywhere, Anytime|Nena & Kim Wilde|2002|p
Electrical Storm|U2|2002|r
Beautiful|Snoop Dogg|2002|h
'03 Bonnie & Clyde|Jay-Z & Beyoncé|2002|h
Made You Look|Nas|2002|h
I Can|Nas|2002|h
Superman|Eminem|2002|h
X Gon' Give It to Ya|DMX|2002|h
Foolish|Ashanti|2002|h
Luv U Better|LL Cool J|2002|h
Miss You More Tomorrow|Belle Perez|2002|pb
Manhattan-Kaboul|Renaud & Axelle Red|2002|qb
Sometimes|Hooverphonic|2002|ib
Sweet Intuition|Ozark Henry|2002|ib
In Your Eyes|Sylver|2002|db
Alone|Lasgo|2002|db
Reason|Ian Van Dahl|2002|db
Try|Ian Van Dahl|2002|db
You Know You're Right|Nirvana|2002|r
The Zephyr Song|Red Hot Chili Peppers|2002|r
Little by Little|Oasis|2002|i
The Hindu Times|Oasis|2002|i
Hands Clean|Alanis Morissette|2002|p
Big Yellow Taxi|Counting Crows|2002|p
When I'm Gone|3 Doors Down|2002|r
God Put a Smile upon Your Face|Coldplay|2002|i
Grace|Supergrass|2002|i
Lost Cause|Beck|2002|i
Get Free|The Vines|2002|r
Obstacle 1|Interpol|2002|i
PDA|Interpol|2002|i
Personal Jesus|Johnny Cash|2002|c
Marie|Johnny Hallyday|2002|q
Bother|Stone Sour|2002|m
Perseverance|Hatebreed|2002|m
I Will Be Heard|Hatebreed|2002|m
Nobody|Skindred|2002|m
Drunken Lullabies|Flogging Molly|2002|Px
The Taste of Ink|The Used|2002|P
The Blower's Daughter|Damien Rice|2002|i
Cannonball|Damien Rice|2002|i
What's Golden|Jurassic 5|2002|h
Do You Realize??|The Flaming Lips|2002|i
Yoshimi Battles the Pink Robots, Pt. 1|The Flaming Lips|2002|i
City of Angels|The Distillers|2002|P
Time for Heroes|The Libertines|2002|i
Two Months Off|Underworld|2002|d
Tyrants|Immortal|2002|m
Jesus, Etc.|Wilco|2002|i
Trains|Porcupine Tree|2002|r
Blackest Eyes|Porcupine Tree|2002|r
Man and Machine|U.D.O.|2002|m
By the Grace of God|The Hellacopters|2002|r
Inside of Love|Nada Surf|2002|i
Again|Archive|2002|i
MF from Hell|The Datsuns|2002|r
Shut Your Mouth|Pain|2002|m
Good for You|Above & Beyond|2002|d
Heartbeats|The Knife|2002|d
Southern Sun|Paul Oakenfold & Carla Werner|2002|d
Starry Eyed Surprise|Paul Oakenfold & Shifty Shellshock|2002|d
Ready Steady Go|Paul Oakenfold|2002|d
Living in America|The Sounds|2002|i
You Were Right|Badly Drawn Boy|2002|i
21 Questions|50 Cent|2003|h
Ab in den Süden|Buddy|2003|x
Addicted|Simple Plan|2003|Pr
Afscheid nemen bestaat niet|Marco Borsato|2003|na
All I Want for Christmas Is You|Olivia Olson|2003|fk|Love Actually
Are You Gonna Be My Girl|Jet|2003|ri
Baby Boy|Beyoncé|2003|h
Behind Blue Eyes|Limp Bizkit|2003|m
Brabant|Guus Meeuwis|2003|nx
Bring Me to Life|Evanescence|2003|rm
Burger Dance|DJ Ötzi|2003|jx
Buried Alive by Love|HIM|2003|m
Children of Tomorrow|Ch!pz|2003|pyg
Christmas Is All Around|Bill Nighy|2003|fk|Love Actually
Christmas Time (Don't Let the Bells End)|The Darkness|2003|pkr
Come with Me|Special D.|2003|du
Cowboy|Ch!pz|2003|pyg
Crazy in Love|Beyoncé|2003|h
De 3 biggetjes|K3|2003|nbgy
Death Whispered a Lullaby|Opeth|2003|m
Did My Time|Korn|2003|m
Don't Let the Bells End|The Darkness|2003|rk
Dragostea Din Tei|O-Zone|2003|xzod
Eat You Alive|Limp Bizkit|2003|m
Everyway That I Can|Sertab Erener|2003|pe
Faint|Linkin Park|2003|rm
Far from Any Road|The Handsome Family|2003|v|True Detective
Feeling This|blink-182|2003|Pr
Fighter|Christina Aguilera|2003|p
From the Inside|Linkin Park|2003|m
Get Busy|Sean Paul|2003|hl
Get Low|Lil Jon & the East Side Boyz|2003|h
Go with the Flow|Queens of the Stone Age|2003|r
Going Under|Evanescence|2003|rm
He's a Pirate|Klaus Badelt|2003|fW|Pirates of the Caribbean
Heb je even voor mij|Frans Bauer|2003|nx
Hey Mama|Black Eyed Peas|2003|h
Hey Ya!|OutKast|2003|hx
Hit That|The Offspring|2003|Pr
Hole in the Head|Sugababes|2003|py
Hysteria|Muse|2003|ri
I Believe in a Thing Called Love|The Darkness|2003|r
I Don't Want to Be|Gavin DeGraw|2003|v|One Tree Hill
I Hate Everything About You|Three Days Grace|2003|rm
Ignition (Remix)|R. Kelly|2003|h
Ik ben Gerrit|Gebroeders Ko|2003|nx
In da Club|50 Cent|2003|h
In My Time of Need|Opeth|2003|m
L'alphabet|Alizée|2003|q
Libertine|Kate Ryan|2003|dbu
Like a Stone|Audioslave|2003|r
Lying from You|Linkin Park|2003|m
Mag ik naar je kijken|Spring|2003|gnbv|Spring
Maps|Yeah Yeah Yeahs|2003|i
Maria (I Like It Loud)|Scooter|2003|dxu
Maybe Tomorrow|Stereophonics|2003|i
Me Against the Music|Britney Spears & Madonna|2003|p
Mijn houten hart|De Poema's|2003|n
Minerva|Deftones|2003|m
mOBSCENE|Marilyn Manson|2003|m
My Immortal|Evanescence|2003|rm
Needled 24/7|Children of Bodom|2003|m
Numb|Linkin Park|2003|rm
Ocean Avenue|Yellowcard|2003|rP
Omarm|BLØF|2003|n
Oya lélé|K3|2003|nbgy
P.I.M.P.|50 Cent|2003|h
Perfect|Simple Plan|2003|raP
Piraten potpourri|Piet Piraat|2003|gnb
Progenies of the Great Apocalypse|Dimmu Borgir|2003|m
Rags 'n' Run|Admiral Freebee|2003|ib
Rainmaker|Iron Maiden|2003|m
Rock Your Body|Justin Timberlake|2003|p
Ruin|Lamb of God|2003|m
Run|Snow Patrol|2003|rpi
Sanomi|Urban Trad|2003|pbe
Seven Nation Army|The White Stripes|2003|rxtiT
Show Me How to Live|Audioslave|2003|r
Sing for the Moment|Eminem|2003|h
Slow|Kylie Minogue|2003|p
So Far Away|Staind|2003|m
Someday|Nickelback|2003|r
Somewhere I Belong|Linkin Park|2003|rm
St. Anger|Metallica|2003|m
Straight Out of Line|Godsmack|2003|m
Such Great Heights|The Postal Service|2003|i
The Bitter End|Placebo|2003|ri
The Funeral of Hearts|HIM|2003|m
The Only|Static-X|2003|m
Time Is Running Out|Muse|2003|ri
Times Like These|Foo Fighters|2003|ri
Tourniquet|Evanescence|2003|m
Traffic|Tiësto|2003|d
Try Honesty|Billy Talent|2003|Pr
Turn Me On|Kevin Lyttle|2003|pzol
Unholy Confessions|Avenged Sevenfold|2003|m
Unwell|Matchbox Twenty|2003|r
Viva Colonia|Höhner|2003|jx
We Will Rise|Arch Enemy|2003|m
What Dreams Are Made Of|Hilary Duff|2003|Wfg|The Lizzie McGuire Movie
Where Is the Love?|Black Eyed Peas|2003|h
Where Is the Love?|The Black Eyed Peas|2003|h
White Flag|Dido|2003|p
Wicked Soul|Admiral Freebee|2003|ib
Wildest Dreams|Iron Maiden|2003|m
Windowpane|Opeth|2003|m
Me, Myself and I|Beyoncé|2003|h
Dirt off Your Shoulder|Jay-Z|2003|h
If I Ain't Got You|Alicia Keys|2003|sa
You Don't Know My Name|Alicia Keys|2003|sa
The Way You Move|OutKast|2003|h
Through the Wire|Kanye West|2003|h
Milkshake|Kelis|2003|h
Trick Me|Kelis|2003|h
Breathe|Blu Cantrell & Sean Paul|2003|h
Ken je mij|Trijntje Oosterhuis|2003|na
Ik wou dat ik jou was|Veldhuis & Kemper|2003|n
Einstein Brain|Admiral Freebee|2003|ib
Longee|Arsenal|2003|ib
The Sun Always Shines on TV|Milk Inc.|2003|db
Livin' My Life|Sylver|2003|db
Why Worry|Sylver|2003|db
Surrender|Lasgo|2003|db
I Can't Let You Go|Ian Van Dahl|2003|db
Bad Day|R.E.M.|2003|i
Heaven|Live|2003|r
Fortune Faded|Red Hot Chili Peppers|2003|r
There There|Radiohead|2003|i
The Reason|Hoobastank|2003|ra
Stockholm Syndrome|Muse|2003|i
Sing for Absolution|Muse|2003|i
The Hardest Button to Button|The White Stripes|2003|r
12:51|The Strokes|2003|i
Cold Hard Bitch|Jet|2003|r
Look What You've Done|Jet|2003|ra
Don't Look Back into the Sun|The Libertines|2003|i
Molly's Chambers|Kings of Leon|2003|r
It's Five O'Clock Somewhere|Alan Jackson & Jimmy Buffett|2003|c
J'en ai marre!|Alizée|2003|q
Wooden Pints|Korpiklaani|2003|m
Stillborn|Black Label Society|2003|m
45|Shinedown|2003|m
A Favor House Atlantic|Coheed and Cambria|2003|r
The Noose|A Perfect Circle|2003|r
Weak and Powerless|A Perfect Circle|2003|r
Juneau|Funeral for a Friend|2003|P
Girl's Not Grey|AFI|2003|P
Comforting Sounds|Mew|2003|i
Am I Wry? No|Mew|2003|i
Fix Up, Look Sharp|Dizzee Rascal|2003|h
Jus' a Rascal|Dizzee Rascal|2003|h
These Are the Days|Jamie Cullum|2003|p
Drain the Blood|The Distillers|2003|P
The Hunger|The Distillers|2003|P
Time of Our Lives|Paul van Dyk & Vega 4|2003|d
Rock Your Body, Rock|Ferry Corsten|2003|d
I Could Care Less|DevilDriver|2003|m
Pure Imagination|Chimaira|2003|m
We Used to Be Friends|The Dandy Warhols|2003|i
Franco Un-American|NOFX|2003|P
Us|Regina Spektor|2003|i
Pass This On|The Knife|2003|d
94 Hours|As I Lay Dying|2003|m
Galang|M.I.A.|2003|h
1, 2 Step|Ciara|2004|h
1001 Arabian Nights|Ch!pz|2004|pyg
1985|Bowling for Soup|2004|Pr
5 Colours in Her Hair|McFly|2004|pyP
99 Problems|Jay-Z|2004|h
Accidentally in Love|Counting Crows|2004|pfgrG|Shrek
American Idiot|Green Day|2004|riP
Amerika|Rammstein|2004|m
Baila Morena|Zucchero|2004|l
Bittersweet|Apocalyptica|2004|m
Blood and Thunder|Mastodon|2004|m
Boulevard of Broken Dreams|Green Day|2004|riP
Breaking the Habit|Linkin Park|2004|rm
Breathe Me|Sia|2004|p
Broken|Seether & Amy Lee|2004|m
Bulería|David Bisbal|2004|l
Burn|Usher|2004|h
Call on Me|Eric Prydz|2004|d
Conquer All|Behemoth|2004|m
Cry for the Moon|Epica|2004|m
Cry of the Black Birds|Amon Amarth|2004|m
Dans je de hele nacht met mij|De Sjonnies|2004|njx
De weg|Guus Meeuwis|2004|n
Desperate Housewives Main Title|Danny Elfman|2004|v|Desperate Housewives
Do You Read Me|Ghinzu|2004|rb
Drop It Like It's Hot|Snoop Dogg|2004|h
Duality|Slipknot|2004|m
Everybody's Changing|Keane|2004|ri
Everybody's Fool|Evanescence|2004|m
Everytime|Britney Spears|2004|p
Eyahe|Djumbo|2004|nyg
Face à la mer|Calogero & Passi|2004|q
Fall to Pieces|Velvet Revolver|2004|m
Float On|Modest Mouse|2004|i
Gasolina|Daddy Yankee|2004|hxzl
Geef mij nu je angst|Guus Meeuwis|2004|n
Getting Away with Murder|Papa Roach|2004|m
Ghost Love Score|Nightwish|2004|m
Golden|Jill Scott|2004|s
Goodies|Ciara|2004|h
Helicopter|Bloc Party|2004|i
Holding Out for a Hero|Jennifer Saunders|2004|gf|Shrek
Holiday in Spain|BLØF & Counting Crows|2004|n
I Just Wanna Live|Good Charlotte|2004|Pr
I Miss You|blink-182|2004|rP
I Predict a Riot|Kaiser Chiefs|2004|ri
I'm Not Okay (I Promise)|My Chemical Romance|2004|rP
Ik ben Bumba|Bumba|2004|nbgv|Bumba
Ik heb de hele nacht liggen dromen|Wolter Kroes|2004|n
Jesus Walks|Kanye West|2004|h
Jongens|Spring|2004|gnb
Just Like You|Three Days Grace|2004|m
Just Lose It|Eminem|2004|h
Keine Lust|Rammstein|2004|m
La Camisa Negra|Juanes|2004|l
Laid to Rest|Lamb of God|2004|m
Leipe mocro flavour|Ali B|2004|nh
Let's Get It Started|Black Eyed Peas|2004|hx
Let's Get It Started|The Black Eyed Peas|2004|h
Lola's Theme|The Shapeshifters|2004|d
Love Machine|Girls Aloud|2004|py
Ma philosophie|Amel Bent|2004|q
Mein Teil|Rammstein|2004|m
Mr. Brightside|The Killers|2004|rxti
My Happy Ending|Avril Lavigne|2004|p
Nemo|Nightwish|2004|m
Never Back Down|Novastar|2004|ib
Now You've Got Something to Die For|Lamb of God|2004|m
Numb/Encore|Jay-Z|2004|hr
Nymphetamine Fix|Cradle of Filth|2004|m
Obviously|McFly|2004|pyP
Ohne dich|Rammstein|2004|m
One (Always Hardcore)|Scooter|2004|dua
Peppa Pig Theme|Julian Nott|2004|gv|Peppa Pig
Personal Jesus|Marilyn Manson|2004|m
Poison|Groove Coverage|2004|du
Porselein|Yasmine|2004|nb
Pump It Up!|Danzel|2004|ubd
Rebellion (Lies)|Arcade Fire|2004|i
Reise, Reise|Rammstein|2004|m
Reptilia|The Strokes|2004|ri
Rich Girl|Gwen Stefani|2004|p
Rose of Sharyn|Killswitch Engage|2004|m
Roses|OutKast|2004|h
Scars|Papa Roach|2004|rm
Schnappi, das kleine Krokodil|Schnappi|2004|fg
She Will Be Loved|Maroon 5|2004|p
Si seulement je pouvais lui manquer|Calogero|2004|q
Since U Been Gone|Kelly Clarkson|2004|p
Slither|Velvet Revolver|2004|m
Snake Eater|Cynthia Harrell|2004|fG
So Cold|Breaking Benjamin|2004|m
Somebody Told Me|The Killers|2004|ri
Somewhere Only We Know|Keane|2004|rpiT
Stand My Ground|Within Temptation|2004|m
Still Frame|Trapt|2004|m
Sway|Michael Bublé|2004|pR
Take Me Out|Franz Ferdinand|2004|ri
The End of Heartache|Killswitch Engage|2004|m
The Pursuit of Vikings|Amon Amarth|2004|m
The Quiet Place|In Flames|2004|m
These Words|Natasha Bedingfield|2004|p
This Love|Maroon 5|2004|p
Tout le bonheur du monde|Sinsemilia|2004|q
Toxic|Britney Spears|2004|p
Unwritten|Natasha Bedingfield|2004|p
Vermilion|Slipknot|2004|m
Vertigo|U2|2004|r
Vitamin R (Leading Us Along)|Chevelle|2004|m
Wake Up|Arcade Fire|2004|i
Wakker met een wijsje|Dirk Scheele|2004|gn
Wat zou je doen|Ali B & Marco Borsato|2004|nh
Welcome to My Life|Simple Plan|2004|rP
Wild Dances|Ruslana|2004|pe
Wish I Had an Angel|Nightwish|2004|m
Word Up!|Korn|2004|m
Y'all Want a Single|Korn|2004|m
Yeah!|Usher|2004|hx
Zelfs je naam is mooi|Bart Peeters|2004|nb
Zinloos|Lange Frans & Baas B|2004|nhu
Open Road|Bryan Adams|2004|r
Sometimes You Can't Make It on Your Own|U2|2004|ra
City of Blinding Lights|U2|2004|r
Lose My Breath|Destiny's Child|2004|h
Soldier|Destiny's Child|2004|h
Signs|Snoop Dogg & Justin Timberlake|2004|h
Over and Over|Nelly & Tim McGraw|2004|h
My Boo|Usher & Alicia Keys|2004|ha
Confessions Part II|Usher|2004|h
How We Do|The Game & 50 Cent|2004|h
Like Toy Soldiers|Eminem|2004|h
Locked Up|Akon|2004|h
All Falls Down|Kanye West|2004|h
Lean Back|Terror Squad|2004|h
Wonderful|Ja Rule|2004|h
Ch-Check It Out|Beastie Boys|2004|h
Liefdeskapitein|K3|2004|nbg
Any Minute Now|Soulwax|2004|ib
Miserable Girl|Soulwax|2004|ib
My Heroics, Part One|Absynthe Minded|2004|ib
One of It|Milow|2004|pb
Whisper|Milk Inc.|2004|db
Only If I|Kate Ryan|2004|db
Out of Touch|Uniting Nations|2004|d
Bedshaped|Keane|2004|i
Walk Idiot Walk|The Hives|2004|r
Smile Like You Mean It|The Killers|2004|i
The Dark of the Matinée|Franz Ferdinand|2004|i
This Fire|Franz Ferdinand|2004|i
Oh My God|Kaiser Chiefs|2004|i
Can't Stand Me Now|The Libertines|2004|i
Evil|Interpol|2004|i
Slow Hands|Interpol|2004|i
The Bucket|Kings of Leon|2004|r
Neighborhood #1 (Tunnels)|Arcade Fire|2004|i
Live Like You Were Dying|Tim McGraw|2004|c
Open Your Eyes|Alter Bridge|2004|m
Metalingus|Alter Bridge|2004|m
Prophecy|Soulfly|2004|m
Trollhammaren|Finntroll|2004|m
Battle Metal|Turisas|2004|m
The Regulator|Clutch|2004|r
Club Foot|Kasabian|2004|i
L.S.F.|Kasabian|2004|i
Megalomaniac|Incubus|2004|r
Down in the Past|Mando Diao|2004|i
Passive|A Perfect Circle|2004|r
I Don't Care as Long as You Sing|Beatsteaks|2004|r
Hand in Hand|Beatsteaks|2004|r
My My My|Armand Van Helden|2004|d
She Wants to Move|N.E.R.D|2004|h
Romantic Rights|Death from Above 1979|2004|r
Everlasting Love|Jamie Cullum|2004|p
Golden Touch|Razorlight|2004|i
First of the Gang to Die|Morrissey|2004|i
Irish Blood, English Heart|Morrissey|2004|i
King of Fools|Edguy|2004|m
Love Comes Again|Tiësto & BT|2004|d
Eraser|Hypocrisy|2004|m
Redefine|SOiL|2004|m
I Love to Say Fuck|Wednesday 13|2004|P
Fuck U|Archive|2004|i
Formed a Band|Art Brut|2004|i
Plus rien ne m'étonne|Tiken Jah Fakoly|2004|q
Hounds of Love|The Futureheads|2004|i
Decent Days and Nights|The Futureheads|2004|i
Que Sera|Wax Tailor|2004|d
Got It Twisted|Mobb Deep|2004|h
Tessie|Dropkick Murphys|2004|P
Beyond the Dark Sun|Wintersun|2004|m
We Will Never Die|Die Apokalyptischen Reiter|2004|m
Augen auf!|Oomph!|2004|m
Mushaboom|Feist|2004|i
22 Grand Job|The Rakes|2004|i
Adagio for Strings|Tiësto|2005|d
All About You|McFly|2005|pyP
All These Things I Hate (Revolve Around Me)|Bullet for My Valentine|2005|m
All These Things That I've Done|The Killers|2005|ri
Angels|Within Temptation|2005|ma
Animals|Nickelback|2005|r
Are You Dead Yet?|Children of Bodom|2005|m
Axel F|Crazy Frog|2005|dogx
B.Y.O.B.|System of a Down|2005|m
Baba Yetu|Christopher Tin|2005|fG
Backbone|Gojira|2005|m
Bad Day|Daniel Powter|2005|po
Bad Things|Jace Everett|2005|v|True Blood
Banquet|Bloc Party|2005|i
Barman|Soulwax|2005|ib
Bat Country|Avenged Sevenfold|2005|m
Be Yourself|Audioslave|2005|r
Beast and the Harlot|Avenged Sevenfold|2005|m
Because of You|Kelly Clarkson|2005|p
Before He Cheats|Carrie Underwood|2005|c
Before I Forget|Slipknot|2005|m
Behind These Hazel Eyes|Kelly Clarkson|2005|p
Benzin|Rammstein|2005|m
Best of You|Foo Fighters|2005|ri
Beverly Hills|Weezer|2005|ri
Black Horse and the Cherry Tree|KT Tunstall|2005|p
Burn It Down|Avenged Sevenfold|2005|m
Candy Shop|50 Cent|2005|h
Coming Undone|Korn|2005|m
Dakota|Stereophonics|2005|ri
Dance, Dance|Fall Out Boy|2005|rP
Dare|Gorillaz|2005|pi
Dirty Little Secret|The All-American Rejects|2005|rP
Do You Want To|Franz Ferdinand|2005|ri
Don't Cha|The Pussycat Dolls|2005|pyh
Donker om je heen|Wolter Kroes|2005|nx
Durch den Monsun|Tokio Hotel|2005|xj
E Talking|Soulwax|2005|ib
Every Day I Love You Less and Less|Kaiser Chiefs|2005|i
Far Away|Nickelback|2005|r
Feel Good Inc.|Gorillaz|2005|phir
Feeling Good|Michael Bublé|2005|pR
First Day of My Life|Bright Eyes|2005|i
Fix You|Coldplay|2005|rtia
Flying Whales|Gojira|2005|m
Galvanize|The Chemical Brothers|2005|d
Ghost of Perdition|Opeth|2005|m
Gold Digger|Kanye West|2005|h
Hand of Blood|Bullet for My Valentine|2005|m
Happy?|Mudvayne|2005|m
Have a Nice Day|Bon Jovi|2005|r
Helena|My Chemical Romance|2005|rP
Het land van|Lange Frans & Baas B|2005|nhu
Hey Beautiful|The Solids|2005|v|How I Met Your Mother
Hide and Seek|Imogen Heap|2005|vi|The O.C.
Holiday|Green Day|2005|riP
Hollaback Girl|Gwen Stefani|2005|p
Home|Michael Bublé|2005|pR
Hung Up|Madonna|2005|pd
Hypnotize|System of a Down|2005|m
I Bet You Look Good on the Dancefloor|Arctic Monkeys|2005|ri
I Like to Move It|Sacha Baron Cohen|2005|gf|Madagascar
I'm Shipping Up to Boston|Dropkick Murphys|2005|Pr
Ik ben je zat|Ali B & Brace|2005|nh
In Your Face|Children of Bodom|2005|m
Into the Thick of It!|The Backyardigans|2005|fgT
Jesus of Suburbia|Green Day|2005|Pri
Jesus, Take the Wheel|Carrie Underwood|2005|c
Kill Rock 'n Roll|System of a Down|2005|m
Killing Loneliness|HIM|2005|m
Kuma hé|K3|2005|nbgy
La Tortura|Shakira|2005|pl
Laffy Taffy|D4L|2005|h
Land of Confusion|Disturbed|2005|m
Laura|Jan Smit|2005|nx
Leef|Mozaïek|2005|ny
Little Sister|Queens of the Stone Age|2005|r
Lonely|Akon|2005|h
Lonely No More|Rob Thomas|2005|p
Lose Control|Missy Elliott|2005|h
Lost in Hollywood|System of a Down|2005|m
Love Generation|Bob Sinclar|2005|d
Memories|Within Temptation|2005|m
Mockingbird|Eminem|2005|hT
Munich|Editors|2005|i
My Number One|Helena Paparizou|2005|pe
Nemesis|Arch Enemy|2005|m
NY Excuse|Soulwax|2005|ib
Oh Darkness|Admiral Freebee|2005|ib
One, Two, Three|Ch!pz|2005|pyg
Panic Attack|Dream Theater|2005|m
Photograph|Nickelback|2005|ra
Pieces|Sum 41|2005|Pr
Pon de Replay|Rihanna|2005|hlp
Primo Victoria|Sabaton|2005|m
Pull Harder on the Strings of Your Martyr|Trivium|2005|m
Pump It|The Black Eyed Peas|2005|d
Push the Button|Sugababes|2005|py
Question!|System of a Down|2005|m
Radio/Video|System of a Down|2005|m
Rakata|Wisin & Yandel|2005|l
Remedy|Seether|2005|m
Right Here|Staind|2005|m
Rosenrot|Rammstein|2005|m
Run It!|Chris Brown|2005|h
Sad Statue|System of a Down|2005|m
Sanctuary|Hikaru Utada|2005|pG
Saudade|Arsenal|2005|ib
Seize the Day|Avenged Sevenfold|2005|m
Shake That|Eminem|2005|h
Sjeng aon de geng|Fabrizio|2005|nx
Speed of Sound|Coldplay|2005|ri
Stickwitu|The Pussycat Dolls|2005|py
Stricken|Disturbed|2005|m
Suddenly I See|KT Tunstall|2005|p
Sugar, We're Goin Down|Fall Out Boy|2005|rP
Temperature|Sean Paul|2005|hl
Ten Thousand Fists|Disturbed|2005|m
The Hand That Feeds|Nine Inch Nails|2005|m
The Office Theme|The Scrantones|2005|v|The Office
Twisted Transistor|Korn|2005|m
Vicinity of Obscenity|System of a Down|2005|m
Vleugels|Marco Borsato|2005|n
Wake Me Up When September Ends|Green Day|2005|riP
Wat ik wil|Djumbo|2005|nyg
Wat wil je doen|The Partysquad|2005|nh
Watskeburt?!|De Jeugd van Tegenwoordig|2005|nh
We Be Burnin'|Sean Paul|2005|l
We Belong Together|Mariah Carey|2005|h
Welcome to Jamrock|Damian Marley|2005|l
Wings of a Butterfly|HIM|2005|m
You Raise Me Up|Westlife|2005|py
You Spin Me Round (Like a Record)|Danzel|2005|ub
You're Beautiful|James Blunt|2005|pa
Electricity|Elton John|2005|p
Sorry|Madonna|2005|pd
Jump|Madonna|2005|pd
Precious|Depeche Mode|2005|p
Check on It|Beyoncé|2005|h
It's Like That|Mariah Carey|2005|h
Shake It Off|Mariah Carey|2005|h
Just a Lil Bit|50 Cent|2005|h
Hate It or Love It|The Game & 50 Cent|2005|h
When I'm Gone|Eminem|2005|h
Touch the Sky|Kanye West|2005|h
Heard 'Em Say|Kanye West & Adam Levine|2005|h
Switch|Will Smith|2005|h
Dat komt door jou|Guus Meeuwis|2005|n
Laat me / Vivre|Alderliefste, Ramses Shaffy & Liesbeth List|2005|nq
Bad Timing|dEUS|2005|ib
7 Days, 7 Weeks|dEUS|2005|ib
The Coming|Arsenal|2005|ib
Mr. Doorman|Arsenal|2005|ib
E-Pro|Beck|2005|i
Lyla|Oasis|2005|i
The Importance of Being Idle|Oasis|2005|i
Savin' Me|Nickelback|2005|r
You and Me|Lifehouse|2005|ra
Talk|Coldplay|2005|i
Blue Orchid|The White Stripes|2005|r
Juicebox|The Strokes|2005|i
This Modern Love|Bloc Party|2005|i
Blood|Editors|2005|i
Bullets|Editors|2005|i
Daft Punk Is Playing at My House|LCD Soundsystem|2005|di
Mr. November|The National|2005|i
Rompe|Daddy Yankee|2005|l
Beer Beer|Korpiklaani|2005|mx
In This River|Black Label Society|2005|m
Burning Beard|Clutch|2005|r
Tarantula|Pendulum|2005|d
Start Wearing Purple|Gogol Bordello|2005|Px
Welcome Home|Coheed and Cambria|2005|r
Woman|Wolfmother|2005|r
Joker & the Thief|Wolfmother|2005|r
Streetcar|Funeral for a Friend|2005|P
Just Hold Me|Maria Mena|2005|p
Hoppípolla|Sigur Rós|2005|i
Body Language|Booka Shade|2005|d
Apply Some Pressure|Maxïmo Park|2005|i
I Will Follow You into the Dark|Death Cab for Cutie|2005|i
Soul Meets Body|Death Cab for Cutie|2005|i
Better Together|Jack Johnson|2005|p
Sitting, Waiting, Wishing|Jack Johnson|2005|p
Rock & Roll Queen|The Subways|2005|i
Oh Yeah|The Subways|2005|i
Feel the Vibe|Axwell|2005|d
Somewhere Else|Razorlight|2005|i
Temptation|Moby|2005|d
Lift Me Up|Moby|2005|d
The Kill|Thirty Seconds to Mars|2005|r
Attack|Thirty Seconds to Mars|2005|r
From Yesterday|Thirty Seconds to Mars|2005|r
Hold Back the Day|DevilDriver|2005|m
Superheroes|Edguy|2005|m
Love You More|Racoon|2005|rp
Lazarus|Porcupine Tree|2005|r
Crazy Bitch|Buckcherry|2005|r
Born|Nevermore|2005|m
Final Product|Nevermore|2005|m
I'm in the Band|The Hellacopters|2005|r
Always Love|Nada Surf|2005|i
Emily Kane|Art Brut|2005|i
Can't Get Enough|Infadels|2005|i
Abbesses|Birdy Nam Nam|2005|d
Sieben|Subway to Sally|2005|m
All My Friends Are Dead|Turbonegro|2005|P
City of Satan|Turbonegro|2005|P
March of Mephisto|Kamelot|2005|m
The Haunting (Somewhere in Time)|Kamelot|2005|m
Same Old Song|Pain|2005|m
We're Not Gonna Fall|Hardcore Superstar|2005|m
Mercy Me|Alkaline Trio|2005|P
Through Struggle|As I Lay Dying|2005|m
Road to Zion|Damian Marley & Nas|2005|h
Everybody|Martin Solveig|2005|d
Bucky Done Gun|M.I.A.|2005|h
Let's Make Love and Listen to Death from Above|CSS|2005|i
Alala|CSS|2005|i
Got Love to Kill|Juliette and the Licks|2005|r
I Turn My Camera On|Spoon|2005|i
Laat de zon in je hart|Willy Sommers|2006|nbx
'54, '74, '90, 2006|Sportfreunde Stiller|2006|jx
A Beautiful Mine|RJD2|2006|v|Mad Men
Ain't No Other Man|Christina Aguilera|2006|p
All Good Things (Come to an End)|Nelly Furtado|2006|p
Als de morgen is gekomen|Jan Smit|2006|nxa
Als de nacht verdwijnt|Jan Smit|2006|n
Amambanda|Treble|2006|pe
America|Razorlight|2006|r
Animal I Have Become|Three Days Grace|2006|m
Back to Black|Amy Winehouse|2006|hts
Big Girls Don't Cry|Fergie|2006|p
Blood Ocean|Lordi|2006|m
Boten Anna|Basshunter|2006|du
Breaking Free|Troy & Gabriella|2006|gfW|High School Musical
Breathe|Breaking Benjamin|2006|m
Bring It On|Goose|2006|ib
British Mode|Goose|2006|ib
Buttons|The Pussycat Dolls|2006|pyh
Call Me When You're Sober|Evanescence|2006|rm
Candyman|Christina Aguilera|2006|p
Chasing Cars|Snow Patrol|2006|rpiav|Grey's Anatomy
Chelsea Dagger|The Fratellis|2006|rxi
Crazy|Gnarls Barkley|2006|hsp
Cupido|Jan Smit|2006|nx
Dani California|Red Hot Chili Peppers|2006|ri
Destination Calabria|Alex Gaudino|2006|d
Dexter Main Title|Rolfe Kent|2006|v|Dexter
Different World|Iron Maiden|2006|m
Door de wind|Het Huis Anubis|2006|gnb
Enjoy the Silence|Lacuna Coil|2006|m
Everytime We Touch|Cascada|2006|du
Fallen Leaves|Billy Talent|2006|Pr
Famous Last Words|My Chemical Romance|2006|rP
Fergalicious|Fergie|2006|p
Fliegerlied (So ein schöner Tag)|Donikkl|2006|jxg
Forever|Papa Roach|2006|m
Hard Rock Hallelujah|Lordi|2006|mep
Hello|Goose|2006|iba
Het Huis Anubis|Nienke|2006|gnbv|Het Huis Anubis
Hey There Delilah|Plain White T's|2006|pro
Hips Don't Lie|Shakira|2006|pxlz
His World|Zebrahead|2006|rG
How to Save a Life|The Fray|2006|pv|Grey's Anatomy
I Don't Feel Like Dancin'|Scissor Sisters|2006|p
I Write Sins Not Tragedies|Panic! at the Disco|2006|r
If Everyone Cared|Nickelback|2006|r
Ik wil dat ons land juicht|Guus Meeuwis|2006|nx
Irreplaceable|Beyoncé|2006|hp
Jambi|Tool|2006|m
Je t'adore|Kate Ryan|2006|qbeu
Je veux te voir|Yelle|2006|q
Kickapoo|Tenacious D|2006|m
Knights of Cydonia|Muse|2006|ri
Lepeltjesgewijs|Bart Peeters|2006|nb
Les sardines|Patrick Sébastien|2006|qx
Lief klein konijntje|Henkie|2006|njx
Life Is a Highway|Rascal Flatts|2006|gfWcG|Cars
Listen|Beyoncé|2006|pf
Lithium|Evanescence|2006|m
London Bridge|Fergie|2006|p
Lonely Day|System of a Down|2006|m
Maak me gek|Gerard Joling|2006|nx
Maneater|Nelly Furtado|2006|p
Mann gegen Mann|Rammstein|2006|m
Mega Mindy|Mega Mindy|2006|nbgv|Mega Mindy
Move Along|The All-American Rejects|2006|rP
My Curse|Killswitch Engage|2006|m
My Love|Justin Timberlake|2006|p
Naive|The Kooks|2006|ri
Omen|Lamb of God|2006|m
One Night Only|Dreamgirls|2006|pf
Open Your Eyes|Snow Patrol|2006|ri
Our Song|Taylor Swift|2006|c
Our Town|James Taylor|2006|Wfg|Cars
Our Truth|Lacuna Coil|2006|m
Pain|Three Days Grace|2006|m
Pak maar m'n hand|Nick & Simon|2006|n
Patience|Take That|2006|py
Prayer of the Refugee|Rise Against|2006|rP
Promiscuous|Nelly Furtado|2006|ph
Promise|Ciara|2006|h
Pump It|Black Eyed Peas|2006|hx
Put Your Hands Up for Detroit|Fedde Le Grand|2006|d
Put Your Records On|Corinne Bailey Rae|2006|ps
Rampeneren|Ali B & Yes-R & The Partysquad|2006|nhx
Real Gone|Sheryl Crow|2006|Wfg|Cars
Rebirthing|Skillet|2006|m
Red Flag|Billy Talent|2006|Pr
Redneck|Lamb of God|2006|m
Rehab|Amy Winehouse|2006|hsp
Relax, Take It Easy|Mika|2006|p
Ridin'|Chamillionaire|2006|h
Riot|Three Days Grace|2006|m
Rock This Party (Everybody Dance Now)|Bob Sinclar|2006|dx
Rockstar|Nickelback|2006|r
Rood|Marco Borsato|2006|n
Say It Right|Nelly Furtado|2006|p
SexyBack|Justin Timberlake|2006|ph
She Moves in Her Own Way|The Kooks|2006|ri
Smack That|Akon|2006|h
Smile|Lily Allen|2006|p
Snow (Hey Oh)|Red Hot Chili Peppers|2006|ri
SOS|Rihanna|2006|hp
Speak|Godsmack|2006|m
Starlight|Muse|2006|ri
Start of Something New|Zac Efron & Vanessa Hudgens|2006|Wfg|High School Musical
Supermassive Black Hole|Muse|2006|rif|Twilight
Sweet Sacrifice|Evanescence|2006|m
Take This Life|In Flames|2006|m
Tears Don't Fall|Bullet for My Valentine|2006|m
Ten Thousand Days (Wings Pt 2)|Tool|2006|m
The Best of Both Worlds|Hannah Montana|2006|gvW|Hannah Montana
The Diary of Jane|Breaking Benjamin|2006|m
The Metal|Tenacious D|2006|mr
The Pot|Tool|2006|m
The Sweet Escape|Gwen Stefani|2006|p
Through the Fire and Flames|DragonForce|2006|mG
Tokyo Drift (Fast & Furious)|Teriyaki Boyz|2006|f|Fast & Furious
Toppertje!|Guillermo & Tropical Danny|2006|nx
Unfaithful|Rihanna|2006|p
Vicarious|Tool|2006|m
Walk with Me in Hell|Lamb of God|2006|m
We're All in This Together|High School Musical Cast|2006|gfW|High School Musical
Welcome to the Black Parade|My Chemical Romance|2006|rP
What Goes Around... Comes Around|Justin Timberlake|2006|p
When You Were Young|The Killers|2006|i
Whispers in the Dark|Skillet|2006|m
Who's Your Daddy?|Lordi|2006|m
World, Hold On (Children of the Sky)|Bob Sinclar|2006|d
Ya ya yippee|K3|2006|nbgy
You Know My Name|Chris Cornell|2006|f|James Bond: Casino Royale
Young Folks|Peter Bjorn and John|2006|i
Zwemmen in Bacardi lemon|Mooi Wark|2006|njx
Déjà Vu|Beyoncé & Jay-Z|2006|h
I Wanna Love You|Akon|2006|h
Don't Matter|Akon|2006|h
Cupid's Chokehold|Gym Class Heroes|2006|h
Aanzoek zonder ringen|BLØF & Kodo|2006|na
Une belle histoire|Alderliefste|2006|q
Que viva la vida|Belle Perez|2006|lb
These Days|Ozark Henry|2006|ib
Tainted Love|Milk Inc.|2006|db
Put Your Hands Up in the Air!|Danzel|2006|db
Tell Me Baby|Red Hot Chili Peppers|2006|r
Country Girl|Primal Scream|2006|r
Is It Any Wonder?|Keane|2006|i
Crystal Ball|Keane|2006|i
You're All I Have|Snow Patrol|2006|i
Map of the Problematique|Muse|2006|i
Steady, as She Goes|The Raconteurs|2006|r
You Only Live Once|The Strokes|2006|i
Read My Mind|The Killers|2006|i
Bones|The Killers|2006|i
Gold Lion|Yeah Yeah Yeahs|2006|i
When the Sun Goes Down|Arctic Monkeys|2006|i
The Funeral|Band of Horses|2006|i
Through Glass|Stone Sour|2006|m
Made of Scars|Stone Sour|2006|m
Lonely Train|Black Stone Cherry|2006|m
Destroy Everything|Hatebreed|2006|m
K.I.N.G.|Satyricon|2006|m
My Twin|Katatonia|2006|m
House of Sleep|Amorphis|2006|m
Cherry Cola|Eagles of Death Metal|2006|r
I Want You So Hard (Boy's Bad News)|Eagles of Death Metal|2006|r
This Could Be Anywhere in the World|Alexisonfire|2006|P
Ex's and Oh's|Atreyu|2006|m
Sorry, You're Not a Winner|Enter Shikari|2006|mP
Empire|Kasabian|2006|i
Anna Molly|Incubus|2006|r
Last Request|Paolo Nutini|2006|p
New Shoes|Paolo Nutini|2006|p
Jenny Don't Be Hasty|Paolo Nutini|2006|p
You Give Me Something|James Morrison|2006|p
Wonderful World|James Morrison|2006|p
Waiting on the World to Change|John Mayer|2006|p
Gravity|John Mayer|2006|p
Moving to New York|The Wombats|2006|i
It's Not Over|Daughtry|2006|r
Home|Daughtry|2006|r
Miss Murder|AFI|2006|P
Over and Over|Hot Chip|2006|d
Upside Down|Jack Johnson|2006|p
The Great Escape|Ilse DeLange|2006|p
Gravity's Rainbow|Klaxons|2006|i
Postcards from Italy|Beirut|2006|i
We Are Your Friends|Justice & Simian|2006|d
Hustler|Simian Mobile Disco|2006|d
Not Ready to Make Nice|The Chicks|2006|c
Phantom Limb|The Shins|2006|i
In the Morning|Razorlight|2006|i
Standing in the Way of Control|Gossip|2006|i
Pray for Plagues|Bring Me the Horizon|2006|m
Pop the Glock|Uffie|2006|d
First Date|Danko Jones|2006|r
You Can't Save Me|Richie Kotzen|2006|r
Get Your Body Beat|Combichrist|2006|m
Love Like Semtex|Infadels|2006|i
Boulbi|Booba|2006|hq
Garde la pêche|Booba|2006|hq
Seeing Double at the Triple Rock|NOFX|2006|P
Raise Your Fist|Angerfist|2006|d
Fidelity|Regina Spektor|2006|i
Samson|Regina Spektor|2006|i
Silent Shout|The Knife|2006|d
Moan|Trentemøller|2006|d
Miss You|Trentemøller|2006|d
Lazy Eye|Silversun Pickups|2006|i
Calm Down Dearest|Jamie T|2006|i
Sheila|Jamie T|2006|i
Tony the Beat|The Sounds|2006|i
Here (In Your Arms)|Hellogoodbye|2006|P
Tamacun|Rodrigo y Gabriela|2006|i
Ice Cream|New Young Pony Club|2006|i
I'm Not Sorry|The Pigeon Detectives|2006|i
Peace and Quiet|The Rifles|2006|i
Burning|The Whitest Boy Alive|2006|i
Golden Cage|The Whitest Boy Alive|2006|i
1973|James Blunt|2007|p
505|Arctic Monkeys|2007|ri
About You Now|Sugababes|2007|py
Acceptable in the 80s|Calvin Harris|2007|d
Aesthetics of Hate|Machine Head|2007|m
Afterlife|Avenged Sevenfold|2007|m
Alles is liefde|BLØF|2007|n
Almost Easy|Avenged Sevenfold|2007|m
Amaranth|Nightwish|2007|m
Apologize|Timbaland|2007|p
Ayo Technology|50 Cent|2007|h
Beautiful Girls|Sean Kingston|2007|hzp
Beautiful Liar|Beyoncé & Shakira|2007|p
Bet on It|Zac Efron|2007|gfW|High School Musical
Bleed It Out|Linkin Park|2007|rm
Bleeding Love|Leona Lewis|2007|p
Breakdown|Seether|2007|m
Bubbly|Colbie Caillat|2007|p
Bye Bye Beautiful|Nightwish|2007|m
Calabria 2007|Enur & Natasja|2007|lz
Carrion|Parkway Drive|2007|m
crushcrushcrush|Paramore|2007|rP
Cupid Shuffle|Cupid|2007|x
Dancing Lasha Tumbai|Verka Serduchka|2007|pe
Das rote Pferd|Markus Becker|2007|jx
De 100.000 watt show|Vinzzent|2007|njx
Dear God|Avenged Sevenfold|2007|m
Dear Maria, Count Me In|All Time Low|2007|Pr
Dis-moi|BB Brunes|2007|q
Dom, lomp en famous|The Opposites|2007|nhx
Don't Stop the Music|Rihanna|2007|dp
Dromen durven delen|Marco Borsato|2007|n
Dromendans|Vinzzent|2007|njx
Ein Stern (... der deinen Namen trägt)|DJ Ötzi & Nik P.|2007|xj
Everything|Michael Bublé|2007|pR
Everything Is Not What It Seems|Selena Gomez|2007|Wvg|Wizards of Waverly Place
Evolution|Korn|2007|m
Fake It|Seether|2007|m
Falling Slowly|Glen Hansard & Markéta Irglová|2007|f|Once
Flashing Lights|Kanye West|2007|h
Fluorescent Adolescent|Arctic Monkeys|2007|ri
Flying the Flag (For You)|Scooch|2007|pe
Foundations|Kate Nash|2007|p
Gimme More|Britney Spears|2007|p
Girlfriend|Avril Lavigne|2007|pP
Given Up|Linkin Park|2007|m
Glamorous|Fergie|2007|p
Gotta Go My Own Way|Vanessa Hudgens & Zac Efron|2007|Wfg|High School Musical
Grace Kelly|Mika|2007|p
Halo|Machine Head|2007|ma
Hate That I Love You|Rihanna|2007|p
Heart-Shaped Glasses|Marilyn Manson|2007|m
Hij gelooft in mij|Nienke|2007|gnb
History of Everything|Barenaked Ladies|2007|v|The Big Bang Theory
Holy Diver|Killswitch Engage|2007|m
Hope Vol. 2|Apocalyptica|2007|m
I Don't Care|Apocalyptica|2007|m
I'm a Gummy Bear (The Gummy Bear Song)|Gummibär|2007|fgG
Icky Thump|The White Stripes|2007|ri
Ik voel me goed|Wolter Kroes|2007|nx
In de blote kont|Mooi Wark|2007|njx
Jij bent zo|Jeroen van der Boom|2007|nx
Junge|Die Ärzte|2007|xj
Kids|MGMT|2007|pi
Kijk omhoog|Nick & Simon|2007|n
Kiss Kiss|Chris Brown|2007|h
Kusjesdag|K3|2007|nbgy
Kvraagetaan|Fixkes|2007|nbx
Ladies and Gentlemen|Saliva|2007|m
Le Festin|Camille|2007|Wfg|Ratatouille
Leave It All to Me|Miranda Cosgrove|2007|vg|iCarly
Leave Out All the Rest|Linkin Park|2007|m
Love Is Gone|David Guetta|2007|d
Love Song|Sara Bareilles|2007|p
Low|Flo Rida|2007|h
Make It wit Chu|Queens of the Stone Age|2007|r
Misery Business|Paramore|2007|rP
Molitva|Marija Šerifović|2007|pe
Never Too Late|Three Days Grace|2007|m
No One|Alicia Keys|2007|h
Nobody's Perfect|Hannah Montana|2007|Wvg|Hannah Montana
Now You're Gone|Basshunter|2007|du
Oogcontact|Clouseau|2007|nb
Our Solemn Hour|Within Temptation|2007|m
Paper Planes|M.I.A.|2007|h
Pijn|Jeroen van der Boom|2007|n
Proper Education|Eric Prydz|2007|d
Psycho|Puddle of Mudd|2007|m
Rise Above This|Seether|2007|m
Rosanne|Nick & Simon|2007|n
Ruby|Kaiser Chiefs|2007|ri
Rule the World|Take That|2007|pfy|Stardust
Sad Man's Tongue|Volbeat|2007|m
Scheiß drauf!|Peter Wackel|2007|jx
Shadow of the Day|Linkin Park|2007|m
Shine|Take That|2007|py
Shut Up and Drive|Rihanna|2007|p
Skinny Love|Bon Iver|2007|i
Smokers Outside the Hospital Doors|Editors|2007|i
Sterker nu dan ooit|Roméo|2007|n
Still Alive|Jonathan Coulton|2007|pG
Stop and Stare|OneRepublic|2007|r
Stronger|Kanye West|2007|h
Teardrops on My Guitar|Taylor Swift|2007|c
Tears Dry on Their Own|Amy Winehouse|2007|s
Teenagers|My Chemical Romance|2007|rP
That's How You Know|Amy Adams|2007|Wfg|Betoverd~Enchanted
The Big Bang Theory Theme|Barenaked Ladies|2007|v
The Gummy Bear Song|Gummibär|2007|fg
The Pretender|Foo Fighters|2007|ri
The Way I Are|Timbaland|2007|dh
This Ain't a Scene, It's an Arms Race|Fall Out Boy|2007|rP
Thnks fr th Mmrs|Fall Out Boy|2007|rP
Tick Tick Boom|The Hives|2007|r
Today Is Gonna Be a Great Day|Bowling for Soup|2007|WvgGP|Phineas en Ferb~Phineas and Ferb
Tranen gelachen|Guus Meeuwis|2007|n
Umbrella|Rihanna|2007|hp
Valerie|Mark Ronson & Amy Winehouse|2007|ps
Valerie|Amy Winehouse|2007|ps
Vonken en vuur|Clouseau|2007|nb
What Have You Done|Within Temptation|2007|m
What I've Done|Linkin Park|2007|rfm|Transformers
What Time Is It|High School Musical Cast|2007|Wfg|High School Musical
Wiegelied|3JS|2007|n
You Are the Music in Me|Zac Efron & Vanessa Hudgens|2007|Wfg|High School Musical
You Know I'm No Good|Amy Winehouse|2007|hs
Radio Nowhere|Bruce Springsteen|2007|r
Sensual Seduction|Snoop Dogg|2007|h
Can't Tell Me Nothing|Kanye West|2007|h
Good Life|Kanye West|2007|h
Homecoming|Kanye West & Chris Martin|2007|h
Crank That (Soulja Boy)|Soulja Boy|2007|ho
Harder Than You Think|Public Enemy|2007|h
Blijf bij mij|André Hazes & Gerard Joling|2007|na
Kusjessoldaten|K3|2007|nbg
Gravity|The Black Box Revelation|2007|rb
Set Your Head on Fire|The Black Box Revelation|2007|rb
Out of My Mind|Lasgo|2007|db
Voyage voyage|Kate Ryan|2007|db
Jigsaw Falling into Place|Radiohead|2007|i
Nude|Radiohead|2007|i
Signal Fire|Snow Patrol|2007|f|Spider-Man 3
Flux|Bloc Party|2007|i
An End Has a Start|Editors|2007|i
Brianstorm|Arctic Monkeys|2007|i
On Call|Kings of Leon|2007|r
No Cars Go|Arcade Fire|2007|i
Keep the Car Running|Arcade Fire|2007|i
All My Friends|LCD Soundsystem|2007|di
Dashboard|Modest Mouse|2007|i
No One's Gonna Love You|Band of Horses|2007|ia
Fake Empire|The National|2007|i
Beggin'|Madcon|2007|px
Me enamora|Juanes|2007|l
Runnin' Wild|Airbourne|2007|m
Too Much, Too Young, Too Fast|Airbourne|2007|m
Rise Today|Alter Bridge|2007|m
Blackbird|Alter Bridge|2007|m
Electric Worry|Clutch|2007|r
I Walk Alone|Tarja|2007|m
You Wouldn't Know|Hellyeah|2007|m
Lost in Space|Avantasia|2007|m
D.A.N.C.E.|Justice|2007|d
Phantom, Pt. II|Justice|2007|d
Genesis|Justice|2007|d
This Is the Life|Amy Macdonald|2007|p
Mr Rock & Roll|Amy Macdonald|2007|p
Let's Dance to Joy Division|The Wombats|2007|i
Into Oblivion (Reunion)|Funeral for a Friend|2007|P
Pogo|Digitalism|2007|d
Our Velocity|Maxïmo Park|2007|i
Empty Walls|Serj Tankian|2007|m
Sky Is Over|Serj Tankian|2007|m
Toothpaste Kisses|The Maccabees|2007|i
NYC Beat|Armand Van Helden|2007|d
Golden Skans|Klaxons|2007|i
It's Not Over Yet|Klaxons|2007|i
Elephant Gun|Beirut|2007|i
Nantes|Beirut|2007|i
Crimewave|Crystal Castles & HEALTH|2007|d
The Story|Brandi Carlile|2007|c
I Found U|Axwell & Max C|2007|d
Hearts on Fire|Cut Copy|2007|i
Pretty Handsome Awkward|The Used|2007|P
Overpowered|Róisín Murphy|2007|d
Let Me Know|Róisín Murphy|2007|d
You Know Me Better|Róisín Murphy|2007|d
Photosynthesis|Frank Turner|2007|P
Please Read the Letter|Robert Plant & Alison Krauss|2007|c
Gone Gone Gone (Done Moved On)|Robert Plant & Alison Krauss|2007|c
Song 4 Mutya (Out of Control)|Groove Armada & Mutya Buena|2007|d
Milk Lizard|The Dillinger Escape Plan|2007|m
Black Bubblegum|The Dillinger Escape Plan|2007|m
Clouds Over California|DevilDriver|2007|m
Impossible Germany|Wilco|2007|i
Faxing Berlin|deadmau5|2007|d
Resurrection|Chimaira|2007|m
Misery's Crown|Dark Tranquillity|2007|m
Terminus (Where Death Is Most Alive)|Dark Tranquillity|2007|m
Life Is Beautiful|Sixx:A.M.|2007|m
The Art of Partying|Municipal Waste|2007|m
Ouvrez les frontières|Tiken Jah Fakoly|2007|q
You! Me! Dancing!|Los Campesinos!|2007|i
Seize the Day|Wax Tailor & Charlotte Savary|2007|d
The State of Massachusetts|Dropkick Murphys|2007|P
Set the World on Fire (The Lie of Lies)|Symphony X|2007|m
Becoming Insane|Infected Mushroom|2007|d
1234|Feist|2007|i
My Moon My Man|Feist|2007|i
5 Years Time|Noah and the Whale|2007|i
Momma Sed|Puscifer|2007|r
What's Up, People?!|Maximum the Hormone|2007|m
Composure|August Burns Red|2007|m
Nothing Left|As I Lay Dying|2007|m
Let Me Think About It|Ida Corr & Fedde Le Grand|2007|d
Straight Lines|Silverchair|2007|r
Atlas|Battles|2007|i
The Underdog|Spoon|2007|i
We Danced Together|The Rakes|2007|i
Starz in Their Eyes|Just Jack|2007|p
Men's Needs|The Cribs|2007|i
Away from Here|The Enemy|2007|i
We'll Live and Die in These Towns|The Enemy|2007|i
Burn My Shadow|UNKLE & Ian Astbury|2007|i
Take Her Back|The Pigeon Detectives|2007|i
Same Jeans|The View|2007|i
Mouthwash|Kate Nash|2007|p
4 Minutes|Madonna & Justin Timberlake|2008|p
40:1|Sabaton|2008|m
A Milli|Lil Wayne|2008|h
Ain't No Rest for the Wicked|Cage the Elephant|2008|r
Alias|In Flames|2008|m
All Summer Long|Kid Rock|2008|rz
Alles neu|Peter Fox|2008|xj
American Boy|Estelle|2008|h
Bad Girlfriend|Theory of a Deadman|2008|r
Beautiful|Akon|2008|h
Believe|Dima Bilan|2008|pe
Black and Gold|Sam Sparro|2008|d
Bleed|Meshuggah|2008|m
Blue Bird|Ikimono-gakari|2008|vG
Breaking Bad Theme|Dave Porter|2008|v|Breaking Bad
Burn It to the Ground|Nickelback|2008|rm
Burnin' Up|Jonas Brothers|2008|py
Chasing Pavements|Adele|2008|p
Chicken Fried|Zac Brown Band|2008|c
Circus|Britney Spears|2008|p
Comme des enfants|Cœur de pirate|2008|q
Dancing Queen|Amanda Seyfried, Meryl Streep, Christine Baranski & Julie Walters|2008|f|Mamma Mia!
De vijf|Het Huis Anubis|2008|gnb
De woonboot|Stef Ekkel|2008|nx
Dead Memories|Slipknot|2008|m
Decode|Paramore|2008|rfP|Twilight
Disturbia|Rihanna|2008|p
Dochters|Marco Borsato|2008|na
Down to Earth|Peter Gabriel|2008|Wfg|WALL-E
Electric Feel|MGMT|2008|pi
Ella elle l'a|Kate Ryan|2008|db
Estupendo|Arsenal|2008|ib
Everywhere I Go|Hollywood Undead|2008|m
Eén keer meer|Jeroen van der Boom|2008|n
Forever|Chris Brown|2008|d
Ghost Division|Sabaton|2008|m
Ghosts 'n' Stuff|deadmau5|2008|d
Gives You Hell|The All-American Rejects|2008|rP
Gods of War|Amon Amarth|2008|m
Gotta Be Somebody|Nickelback|2008|r
Greatest Day|Take That|2008|py
Guardians of Asgaard|Amon Amarth|2008|m
Halo|Beyoncé|2008|pah
Hate My Life|Theory of a Deadman|2008|r
Haus am See|Peter Fox|2008|xj
Heartless|Kanye West|2008|h
Hearts Burst into Fire|Bullet for My Valentine|2008|m
Heroes of Our Time|DragonForce|2008|m
Het vliegerlied|Die Vliegerpiloten|2008|njx
Hollereer|De Jeugd van Tegenwoordig|2008|nh
Hot n Cold|Katy Perry|2008|p
Hou van mij|3JS|2008|n
Human|The Killers|2008|ri
I Kissed a Girl|Katy Perry|2008|p
I'm Yours|Jason Mraz|2008|p
If I Were a Boy|Beyoncé|2008|pa
In and Out of Love|Armin van Buuren|2008|d
Indestructible|Disturbed|2008|m
Infinity 2008|Guru Josh Project|2008|d
Inside the Fire|Disturbed|2008|m
Just Dance|Lady Gaga|2008|pd
Kung Fu Fighting|Cee Lo Green & Jack Black|2008|fg|Kung Fu Panda
Leef nu het kan|Gerard Joling|2008|nx
Lollipop|Lil Wayne|2008|h
Love Story|Taylor Swift|2008|pca
Make You Feel My Love|Adele|2008|pa
Mamma Mia|Meryl Streep|2008|f|Mamma Mia!
Mercy|Duffy|2008|ps
Niet normaal|Wolter Kroes|2008|nx
O Julissi|Ishtar|2008|pbe
Pjanoo|Eric Prydz|2008|d
Pocketful of Sunshine|Natasha Bedingfield|2008|p
Poker Face|Lady Gaga|2008|pd
Proosten|Guus Meeuwis|2008|nx
Psychosocial|Slipknot|2008|m
Right Now (Na Na Na)|Akon|2008|h
Rock N Roll Train|AC/DC|2008|rm
Run|Leona Lewis|2008|p
Savior|Rise Against|2008|rP
Scream Aim Fire|Bullet for My Valentine|2008|m
Second Chance|Shinedown|2008|r
Sex on Fire|Kings of Leon|2008|ri
Shady Lady|Ani Lorak|2008|pe
Shut Up and Let Me Go|The Ting Tings|2008|i
Single Ladies (Put a Ring on It)|Beyoncé|2008|h
Situations|Escape the Fate|2008|m
So What|P!nk|2008|p
Something in Your Mouth|Nickelback|2008|r
Still Counting|Volbeat|2008|m
Stop de tijd|Marco Borsato|2008|n
Swedish Pagans|Sabaton|2008|m
Sweet Disposition|The Temper Trap|2008|i
That's Not My Name|The Ting Tings|2008|pi
That's What You Get|Paramore|2008|Pr
The Architect|dEUS|2008|ib
The Bliss|Volbeat|2008|m
The Day That Never Comes|Metallica|2008|m
The Fear|Lily Allen|2008|p
The Islander|Nightwish|2008|m
The Promise|Girls Aloud|2008|py
This Is Me|Demi Lovato & Joe Jonas|2008|gfW|Camp Rock
This Life|Curtis Stigers & The Forest Rangers|2008|v|Sons of Anarchy
This War Is Ours (The Guillotine Part II)|Escape the Fate|2008|m
Time to Pretend|MGMT|2008|pi
Twilight of the Thunder God|Amon Amarth|2008|m
Undead|Hollywood Undead|2008|m
Use Somebody|Kings of Leon|2008|ri
Viva Hollandia|Wolter Kroes|2008|nx
Viva la Vida|Coldplay|2008|rtpi
Waking the Demon|Bullet for My Valentine|2008|m
Walking on a Dream|Empire of the Sun|2008|p
Warwick Avenue|Duffy|2008|sp
We Rock|Camp Rock Cast|2008|Wfg|Camp Rock
When I Grow Up|The Pussycat Dolls|2008|py
Wit licht|Marco Borsato|2008|n
Womanizer|Britney Spears|2008|p
You Don't Know|Milow|2008|pb
You're Gonna Go Far, Kid|The Offspring|2008|rP
Give It 2 Me|Madonna|2008|pd
Sweet Dreams|Beyoncé|2008|p
Touch My Body|Mariah Carey|2008|h
Love in This Club|Usher|2008|h
Love Lockdown|Kanye West|2008|h
Kiss Me Thru the Phone|Soulja Boy|2008|h
Eén wereld|Jeroen van der Boom|2008|n
Mars Needs Woman|Novastar|2008|ib
Because|Novastar|2008|ib
First Taste|Triggerfinger|2008|rb
I Think I Like You|The Black Box Revelation|2008|rb
Forever|Milk Inc.|2008|db
Supernatural Superserious|R.E.M.|2008|i
Violet Hill|Coldplay|2008|i
Strawberry Swing|Coldplay|2008|i
Spaceman|The Killers|2008|i
Never Miss a Beat|Kaiser Chiefs|2008|i
Revelry|Kings of Leon|2008|r
White Winter Hymnal|Fleet Foxes|2008|i
Mykonos|Fleet Foxes|2008|i
A-Punk|Vampire Weekend|2008|i
Oxford Comma|Vampire Weekend|2008|i
Sleepyhead|Passion Pit|2008|i
Another Way to Die|Jack White & Alicia Keys|2008|f|Quantum of Solace
In Color|Jamey Johnson|2008|c
Blind Man|Black Stone Cherry|2008|m
Captain Morgan's Revenge|Alestorm|2008|mx
Inis Mona|Eluveitie|2008|m
Endzeit|Heaven Shall Burn|2008|m
Mountains|Biffy Clyro|2008|ri
Sound of Madness|Shinedown|2008|m
Wannabe in L.A.|Eagles of Death Metal|2008|r
Propane Nightmares|Pendulum|2008|d
Frei zu sein|In Extremo|2008|m
One Day Like This|Elbow|2008|i
Grounds for Divorce|Elbow|2008|i
Death|White Lies|2008|i
Broken Strings|James Morrison & Nelly Furtado|2008|p
The Man Who Can't Be Moved|The Script|2008|p
Breakeven|The Script|2008|p
The '59 Sound|The Gaslight Anthem|2008|r
All This Time (Pick-Me-Up Song)|Maria Mena|2008|p
Ready for the Floor|Hot Chip|2008|d
Miracle|Ilse DeLange|2008|p
Things Happen That Way|Seasick Steve|2008|r
Started Out with Nothin|Seasick Steve|2008|r
Dance wiv Me|Dizzee Rascal, Calvin Harris & Chrome|2008|hd
Sometime Around Midnight|The Airborne Toxic Event|2008|i
Paris Is Burning|Ladyhawke|2008|i
My Delirium|Ladyhawke|2008|i
Cheap and Cheerful|The Kills|2008|r
Gold Dust|DJ Fresh|2008|d
Suzy|Caravan Palace|2008|d
Let the Bass Kick|Chuckie|2008|d
Help I'm Alive|Metric|2008|i
Lights & Music|Cut Copy|2008|i
Chelsea Smile|Bring Me the Horizon|2008|m
Diamonds Aren't Forever|Bring Me the Horizon|2008|m
The Age of the Understatement|The Last Shadow Puppets|2008|i
Standing Next to Me|The Last Shadow Puppets|2008|i
Inflikted|Cavalera Conspiracy|2008|m
Sanctuary|Cavalera Conspiracy|2008|m
I Remember|deadmau5 & Kaskade|2008|d
Cassius|Foals|2008|i
Sorry|Buckcherry|2008|r
Je collectionne des canards (vivants)|Ultra Vomit|2008|mxq
See These Bones|Nada Surf|2008|i
The Beginning of the Twist|The Futureheads|2008|i
Labyrinth|Oomph!|2008|m
L.E.S. Artistes|Santigold|2008|i
Lights Out|Santigold|2008|i
Little Bit|Lykke Li|2008|i
Move for Me|Kaskade & deadmau5|2008|d
1901|Phoenix|2009|i
21 Guns|Green Day|2009|riP
A Night Like This|Caro Emerald|2009|p
A Prophecy|Asking Alexandria|2009|m
Almost There|Anika Noni Rose|2009|gfW|De Prinses en de Kikker~The Princess and the Frog
Alors on danse|Stromae|2009|dbq
Als er ooit iets fout zou gaan|Clouseau|2009|nb
Angry Birds Theme|Ari Pulkkinen|2009|fG
April Rain|Delain|2009|m
Awake and Alive|Skillet|2009|m
Ayo Technology|Milow|2009|pb
Bad Romance|Lady Gaga|2009|pd
Boom Boom Pow|Black Eyed Peas|2009|h
Boom Boom Pow|The Black Eyed Peas|2009|d
Break|Three Days Grace|2009|m
Break Your Heart|Taio Cruz|2009|p
Broodje bakpao|The Opposites|2009|nhx
Bulletproof|La Roux|2009|p
Check My Brain|Alice in Chains|2009|m
Community Property|Steel Panther|2009|m
Copycat|Patrick Ouchène|2009|pbe
De soldaat|Nick & Simon|2009|n
Dear Agony|Breaking Benjamin|2009|m
Death to All but Metal|Steel Panther|2009|mx
Dig a Little Deeper|Jenifer Lewis|2009|Wfg|De Prinses en de Kikker~The Princess and the Frog
Dog Days Are Over|Florence + the Machine|2009|pi
Don't Stop Believin'|Glee Cast|2009|v|Glee
Down|Jay Sean|2009|ph
Empire State of Mind|Jay-Z|2009|h
Envoi|Absynthe Minded|2009|ib
Evacuate the Dancefloor|Cascada|2009|du
Fairytale|Alexander Rybak|2009|pe
Fireflies|Owl City|2009|p
Give Me a Sign|Breaking Benjamin|2009|m
Gold Guns Girls|Metric|2009|r
Haifisch|Rammstein|2009|m
Haven't Met You Yet|Michael Bublé|2009|pR
He Could Be the One|Hannah Montana|2009|Wvg|Hannah Montana
Heads Will Roll|Yeah Yeah Yeahs|2009|id
Heavy Cross|Gossip|2009|i
Hero|Skillet|2009|ma
Hey Hey|Dennis Ferrer|2009|d
Hey, Soul Sister|Train|2009|p
Home|Edward Sharpe & the Magnetic Zeros|2009|ci
Hordes of Chaos|Kreator|2009|m
Hotel Room Service|Pitbull|2009|dl
I Gotta Feeling|Black Eyed Peas|2009|pdxh
I Gotta Feeling|The Black Eyed Peas|2009|dx
I Know You Want Me (Calle Ocho)|Pitbull|2009|dxl
I See You|Leona Lewis|2009|f|Avatar
I Will Not Bow|Breaking Benjamin|2009|m
I'm Not Alone|Calvin Harris|2009|d
Ich tu dir weh|Rammstein|2009|m
In for the Kill|La Roux|2009|p
Intro|The xx|2009|i
It's Not You|Halestorm|2009|m
Kings and Queens|Thirty Seconds to Mars|2009|r
Know Your Enemy|Green Day|2009|Pri
Kom|3JS|2009|n
Let It Go|HammerFall|2009|m
Lisztomania|Phoenix|2009|i
Little Lion Man|Mumford & Sons|2009|rc
Lotuk|Arsenal|2009|ib
MaMaSé!|K3|2009|nbgy
Many of Horror|Biffy Clyro|2009|r
Married Life|Michael Giacchino|2009|gfW|Up
Meet Me Halfway|Black Eyed Peas|2009|p
Mistral|Absynthe Minded|2009|ib
Monster|Skillet|2009|mr
Need You Now|Lady A|2009|c
Never Enough|Five Finger Death Punch|2009|m
New Divide|Linkin Park|2009|m
Not Fair|Lily Allen|2009|p
Nothin' on You|B.o.B|2009|h
Oblivion|Mastodon|2009|m
Omen|The Prodigy|2009|d
Ov Fire and the Void|Behemoth|2009|m
Paparazzi|Lady Gaga|2009|p
Papillon|Editors|2009|i
Party All Day (F*ck All Night)|Steel Panther|2009|m
Party in the U.S.A.|Miley Cyrus|2009|px
Pursuit of Happiness|Kid Cudi|2009|h
Pussy|Rammstein|2009|m
Replay|Iyaz|2009|h
Resurrection by Erection|Powerwolf|2009|m
Right Round|Flo Rida|2009|h
Run This Town|Jay-Z|2009|h
Schatje mag ik je foto|Gebroeders Ko|2009|nx
Sexy Bitch|David Guetta & Akon|2009|d
She Wolf|Shakira|2009|l
Shots|LMFAO & Lil Jon|2009|dx
Snuff|Slipknot|2009|m
Sorry|Halestorm|2009|m
Stereo Love|Edward Maya & Vika Jigulina|2009|dzo
Stuk|The Partysquad|2009|nh
Sulfur|Slipknot|2009|m
Swag Surfin'|F.L.Y.|2009|h
Sweet Caroline|DJ Ötzi|2009|jx
Sweet Goodbyes|Krezip|2009|p
The Climb|Miley Cyrus|2009|pfgW|Hannah Montana
The Czar|Mastodon|2009|m
The Final Episode (Let's Change the Channel)|Asking Alexandria|2009|m
The Pride|Five Finger Death Punch|2009|m
Tik Tok|Kesha|2009|pd
Toes|Zac Brown Band|2009|c
Underground|Das Pop|2009|ib
Uprising|Muse|2009|ri
Vallende sterren|Nick & Simon|2009|n
Weightless|All Time Low|2009|Pr
Whatcha Say|Jason Derulo|2009|p
When Love Takes Over|David Guetta|2009|d
You Belong with Me|Taylor Swift|2009|pc
You've Got the Love|Florence + the Machine|2009|pi
Wrong|Depeche Mode|2009|p
Get On Your Boots|U2|2009|r
Foot of the Mountain|a-ha|2009|p
Obsessed|Mariah Carey|2009|h
Young Forever|Jay-Z|2009|h
Try Sleeping with a Broken Heart|Alicia Keys|2009|p
Best I Ever Had|Drake|2009|h
Work|Ciara|2009|d
Moodswing Baby|Absynthe Minded|2009|ib
Blackout|Milk Inc.|2009|db
Babacar|Kate Ryan|2009|db
Just Breathe|Pearl Jam|2009|ra
Just Say Yes|Snow Patrol|2009|i
Undisclosed Desires|Muse|2009|i
Resistance|Muse|2009|i
Ulysses|Franz Ferdinand|2009|i
No You Girls|Franz Ferdinand|2009|i
Zero|Yeah Yeah Yeahs|2009|i
Crying Lightning|Arctic Monkeys|2009|i
Cornerstone|Arctic Monkeys|2009|i
Two Weeks|Grizzly Bear|2009|i
My Girls|Animal Collective|2009|i
Crystalised|The xx|2009|i
Islands|The xx|2009|i
The House That Built Me|Miranda Lambert|2009|c
Keelhauled|Alestorm|2009|mx
Vodka|Korpiklaani|2009|mx
The Downfall of Us All|A Day to Remember|2009|mP
If It Means a Lot to You|A Day to Remember|2009|P
Bubbles|Biffy Clyro|2009|ri
Silver Bride|Amorphis|2009|m
Bible Black|Heaven & Hell|2009|m
Oh Yeah|Chickenfoot|2009|r
Juggernauts|Enter Shikari|2009|mP
To Lose My Life|White Lies|2009|i
Farewell to the Fairground|White Lies|2009|i
Fire|Kasabian|2009|i
Underdog|Kasabian|2009|i
End Credits|Chase & Status|2009|d
Something Good Can Work|Two Door Cinema Club|2009|i
Candy|Paolo Nutini|2009|p
Dance with Somebody|Mando Diao|2009|i
New Fang|Them Crooked Vultures|2009|r
No One Loves Me & Neither Do I|Them Crooked Vultures|2009|r
Sky and Sand|Paul Kalkbrenner & Fritz Kalkbrenner|2009|d
Catgroove|Parov Stelar|2009|d
Warp|The Bloody Beetroots|2009|d
Animal|Miike Snow|2009|i
Poison Lips|Vitalic|2009|d
Bonkers|Dizzee Rascal & Armand Van Helden|2009|hd
Holiday|Dizzee Rascal|2009|h
Remedy|Little Boots|2009|p
New in Town|Little Boots|2009|p
Ambling Alp|Yeasayer|2009|i
Leave the World Behind|Axwell, Ingrosso, Angello, Laidback Luke & Deborah Cox|2009|d
Superman|Black Coffee & Bucie|2009|d
Gimme Sympathy|Metric|2009|i
Wheels|Foo Fighters|2009|r
Follow the Water|Architects|2009|m
This Is War|Thirty Seconds to Mars|2009|r
Closer to the Edge|Thirty Seconds to Mars|2009|r
All Shall Fall|Immortal|2009|m
Prehistoric Dog|Red Fang|2009|r
Good One Comin' On|Blackberry Smoke|2009|c
Bullets|Archive|2009|i
Controlling Crowds|Archive|2009|i
The Parachute Ending|Birdy Nam Nam|2009|d
Last Call for Alcohol|Hardcore Superstar|2009|m
Who Can Say|The Horrors|2009|i
Daniel|Bat for Lashes|2009|i
Don't Upset the Rhythm (Go Baby Go)|Noisettes|2009|p
Never Forget You|Noisettes|2009|p
The Humbling River|Puscifer|2009|r
Knas|Steve Angello|2009|d
Sticks 'n' Stones|Jamie T|2009|i
Good Girls Go Bad|Cobra Starship & Leighton Meester|2009|p
A Warrior's Call|Volbeat|2010|m
Airplanes|B.o.B|2010|h
Alejandro|Lady Gaga|2010|p
All Night Long|Triggerfinger|2010|ib
All Time Low|The Wanted|2010|py
Anger Never Dies|Hooverphonic|2010|ib
Another Way to Die|Disturbed|2010|m
Baby|Justin Bieber|2010|p
Back from Cali|Slash|2010|m
Bad Company|Five Finger Death Punch|2010|m
Barbra Streisand|Duck Sauce|2010|dx
Billionaire|Travie McCoy|2010|p
Black and Yellow|Wiz Khalifa|2010|h
Buried Alive|Avenged Sevenfold|2010|m
California Gurls|Katy Perry|2010|pz
Christmas Lights|Coldplay|2010|ki
Club Can't Handle Me|Flo Rida|2010|d
Dancing on My Own|Robyn|2010|pd
Danza Kuduro|Don Omar|2010|xzl
De wielen van de bus|Kinderliedjes|2010|gn
Despicable Me|Pharrell Williams|2010|gf|Verschrikkelijke Ikke~Despicable Me
Diamond Eyes|Deftones|2010|m
DJ Got Us Fallin' in Love|Usher|2010|d
Do I Know You|The Black Box Revelation|2010|rb
Downton Abbey (Main Theme)|John Lunn|2010|v|Downton Abbey
Downton Abbey Theme|John Lunn|2010|v
Dynamite|Taio Cruz|2010|d
Désolé|Sexion d'Assaut|2010|q
El Dorado|Iron Maiden|2010|m
Fallen|Volbeat|2010|m
Firework|Katy Perry|2010|p
Forget You|CeeLo Green|2010|s
Gateways|Dimmu Borgir|2010|m
Grenade|Bruno Mars|2010|p
Hear Me Now|Hollywood Undead|2010|m
Heaven nor Hell|Volbeat|2010|m
Hello|Martin Solveig|2010|da
Hoofd, schouders, knie en teen|Kinderliedjes|2010|gn
Howlin' for You|The Black Keys|2010|r
Hurricane|Thirty Seconds to Mars|2010|r
I Like It|Enrique Iglesias|2010|l
I See the Light|Mandy Moore & Zachary Levi|2010|gfWa|Rapunzel~Tangled
Ik ben verliefd (Shalalie)|Sieneke|2010|ne
Is It|Triggerfinger|2010|ib
Je veux|Zaz|2010|q
Jodelahiti|Zware Jongens|2010|njx
Just a Dream|Nelly|2010|h
Just the Way You Are|Bruno Mars|2010|pa
Knives and Pens|Black Veil Brides|2010|m
Like a G6|Far East Movement|2010|d
Loca|Shakira|2010|l
Love the Way You Lie|Eminem|2010|h
Love-Hate-Sex-Pain|Godsmack|2010|m
Make Me Wanna Die|The Pretty Reckless|2010|m
Marry You|Bruno Mars|2010|p
Me and My Guitar|Tom Dice|2010|pbe
Memories|David Guetta|2010|d
Mother Knows Best|Donna Murphy|2010|Wfg|Rapunzel~Tangled
Mr. Rager|Kid Cudi|2010|h
Mr. Saxobeat|Alexandra Stan|2010|dz
My Medicine|The Pretty Reckless|2010|m
Na Na Na (Na Na Na Na Na Na Na Na Na)|My Chemical Romance|2010|Pr
Nightcall|Kavinsky|2010|i
Nightmare|Avenged Sevenfold|2010|m
Not Afraid|Eminem|2010|h
Not the American Average|Asking Alexandria|2010|m
OMG|Usher|2010|d
On Melancholy Hill|Gorillaz|2010|pi
One (Your Name)|Swedish House Mafia|2010|da
One for the Money|Escape the Fate|2010|m
Only Girl (In the World)|Rihanna|2010|pd
Power|Kanye West|2010|h
Pumped Up Kicks|Foster the People|2010|pi
Raise Your Glass|P!nk|2010|p
Ready to Start|Arcade Fire|2010|i
Ritual|Ghost|2010|m
Rolling in the Deep|Adele|2010|pt
Rude Boy|Rihanna|2010|hlp
Run Away|SunStroke Project & Olia Tira|2010|pe
S&M|Rihanna|2010|p
Satellite|Lena|2010|pe
Schatzi schenk mir ein Foto|Mickie Krause|2010|jx
Sextape|Deftones|2010|m
Sherlock Theme|David Arnold & Michael Price|2010|v|Sherlock
So Far Away|Avenged Sevenfold|2010|m
Starlight|Slash|2010|m
Sterker dan Clouseau|Bart Peeters|2010|nb
Sterrenstof|De Jeugd van Tegenwoordig|2010|nh
Synrise|Goose|2010|ib
Teach Me How to Dougie|Cali Swag District|2010|h
Teenage Dream|Katy Perry|2010|p
Telephone|Lady Gaga|2010|pd
The Cave|Mumford & Sons|2010|c
The Time (Dirty Bit)|Black Eyed Peas|2010|pd
The Walking Dead Main Title|Bear McCreary|2010|v|The Walking Dead
Tighten Up|The Black Keys|2010|ri
Time|Hans Zimmer|2010|f|Inception
Tommy Gun|Royal Republic|2010|r
Tonight (I'm Lovin' You)|Enrique Iglesias|2010|l
Uprising|Sabaton|2010|m
Vanavond (Uit mijn bol)|Jeroen van der Boom|2010|nx
Waiting for the End|Linkin Park|2010|m
Waka Waka (This Time for Africa)|Shakira|2010|pxlz
We Belong Together|Randy Newman|2010|Wfg|Toy Story
We No Speak Americano|Yolanda Be Cool|2010|dxzo
Welcome to the Family|Avenged Sevenfold|2010|m
What's My Name?|Rihanna|2010|hp
When Will My Life Begin?|Mandy Moore|2010|gfW|Rapunzel~Tangled
Wonderful Life|Hurts|2010|p
Words|Goose|2010|ib
Your Betrayal|Bullet for My Valentine|2010|m
Zuipen|PartyfrieX|2010|njx
Runaway|Kanye West|2010|h
6 Foot 7 Foot|Lil Wayne|2010|h
Find Your Love|Drake|2010|h
Magic|B.o.B & Rivers Cuomo|2010|h
Moment 4 Life|Nicki Minaj & Drake|2010|h
Acapella|Kelis|2010|d
Hallo K3|K3|2010|nbg
Always on the Run|Admiral Freebee|2010|ib
All This Dancin' Around|Triggerfinger|2010|rb
Love Lost in Love|Triggerfinger|2010|rb
Let It Ride|Triggerfinger|2010|rb
High on a Wire|The Black Box Revelation|2010|rb
Te quiero|Stromae|2010|qb
Fifteen Floors|Balthazar|2010|ib
Blood Like Wine|Balthazar|2010|ib
Come and Get It|Netsky|2010|db
Iron Heart|Netsky|2010|db
Halfway Gone|Lifehouse|2010|r
Radioactive|Kings of Leon|2010|r
Pyro|Kings of Leon|2010|r
Dance Yrself Clean|LCD Soundsystem|2010|di
Bloodbuzz Ohio|The National|2010|i
Spanish Sahara|Foals|2010|i
Cough Syrup|Young the Giant|2010|i
My Body|Young the Giant|2010|i
Limit to Your Love|James Blake|2010|i
No Way But the Hard Way|Airbourne|2010|m
Isolation|Alter Bridge|2010|m
Say You'll Haunt Me|Stone Sour|2010|m
All I Want|A Day to Remember|2010|P
All Signs Point to Lauderdale|A Day to Remember|2010|P
Mjød|Kvelertak|2010|m
Watercolour|Pendulum|2010|d
Witchcraft|Pendulum|2010|d
Underdog|You Me at Six|2010|P
Bigger Than Us|White Lies|2010|i
Enter the Ninja|Die Antwoord|2010|h
What You Know|Two Door Cinema Club|2010|i
Undercover Martyn|Two Door Cinema Club|2010|i
For the First Time|The Script|2010|p
If You Ever Come Back|The Script|2010|p
Booty Swing|Parov Stelar|2010|d
I Need a Dollar|Aloe Blacc|2010|s
Pass Out|Tinie Tempah|2010|h
Written in the Stars|Tinie Tempah|2010|h
Young Blood|The Naked and Famous|2010|i
Punching in a Dream|The Naked and Famous|2010|i
O.N.E.|Yeasayer|2010|i
Plage|Crystal Fighters|2010|i
Not in Love|Crystal Castles & Robert Smith|2010|d
I <3 U So|Cassius|2010|d
Night Air|Jamie Woon|2010|s
Tightrope|Janelle Monáe & Big Boi|2010|s
Take Over Control|Afrojack & Eva Simons|2010|d
Again and Again|Basto|2010|d
Cousins|Vampire Weekend|2010|i
It Never Ends|Bring Me the Horizon|2010|m
Blessed with a Curse|Bring Me the Horizon|2010|m
I Still Believe|Frank Turner|2010|P
Crows|While She Sleeps|2010|m
ADD SUV|Uffie & Pharrell Williams|2010|d
I Need Air|Magnetic Man & Angela Hunte|2010|d
Perfect Stranger|Magnetic Man & Katy B|2010|d
My Feelings for You|Avicii & Sebastien Drums|2010|d
C'mon|Tiësto & Diplo|2010|d
Not Giving Up on Love|Armin van Buuren & Sophie Ellis-Bextor|2010|d
Miami 2 Ibiza|Swedish House Mafia & Tinie Tempah|2010|d
Scary Monsters and Nice Sprites|Skrillex|2010|d
Kill Everybody|Skrillex|2010|d
Some Chords|deadmau5|2010|d
Raise Your Weapon|deadmau5|2010|d
Had Enough|Danko Jones|2010|r
Full of Regret|Danko Jones|2010|r
Never Surrender|Combichrist|2010|m
Between the Lines|The Ghost Inside|2010|m
Lemonade|CocoRosie|2010|i
Woo Boost|Rusko|2010|d
Sick Bubblegum|Rob Zombie|2010|m
Geboren um zu leben|Unheilig|2010|p
Innocence|Nero|2010|d
I Can't Stop|Flux Pavilion|2010|d
Rill Rill|Sleigh Bells|2010|i
Stay|Hurts|2010|p
Better Than Love|Hurts|2010|p
Katy on a Mission|Katy B|2010|d
Lights On|Katy B & Ms. Dynamite|2010|d
Kickstarts|Example|2010|d
Ai se eu te pego|Michel Teló|2011|lxzo
All of the Lights|Kanye West|2011|h
Atlas Hands|Benjamin Francis Leftwich|2011|i
Bagagedrager|Gers Pardoel & Sef|2011|nh
Balada|Gusttavo Lima|2011|lxz
Bangarang|Skrillex & Sirah|2011|d
Bloody Mary|Lady Gaga|2011|pvT|Wednesday
Blow Me Away|Breaking Benjamin|2011|m
Born This Way|Lady Gaga|2011|p
Born to Die|Lana Del Rey|2011|i
Call Me Maybe|Carly Rae Jepsen|2011|p
Can't Hold Us|Macklemore & Ryan Lewis|2011|h
Charlie Brown|Coldplay|2011|r
Cinema (Skrillex Remix)|Benny Benassi & Gary Go|2011|d
Country Girl (Shake It for Me)|Luke Bryan|2011|c
Country Song|Seether|2011|m
Cowboys en indianen|Dries Roelvink|2011|njx
Curl of the Burl|Mastodon|2011|m
Die mooie blauwe ogen|Django Wagner|2011|njx
Domino|Jessie J|2011|p
Dragonborn|Jeremy Soule|2011|fG
E.T.|Katy Perry|2011|p
Elle m'a dit|Mika|2011|q
Elle me dit|Mika|2011|q
Epic|Sandro Silva & Quintino|2011|d
Every Teardrop Is a Waterfall|Coldplay|2011|pi
Fallen Angels|Black Veil Brides|2011|m
Faster|Within Temptation|2011|m
Feel So Close|Calvin Harris|2011|d
Game of Thrones Main Title|Ramin Djawadi|2011|v|Game of Thrones
Give Me Everything|Pitbull|2011|dxl
Glad You Came|The Wanted|2011|py
Gold on the Ceiling|The Black Keys|2011|ri
Good Feeling|Flo Rida|2011|d
Goodbye|Apparat & Soap&Skin|2011|v|Dark
Hats Off to the Bull|Chevelle|2011|m
Hold It Against Me|Britney Spears|2011|p
Holly Jolly Christmas|Michael Bublé|2011|pk
Holocene|Bon Iver|2011|i
I Follow Rivers|Lykke Li|2011|p
I sing a Liad für di|Andreas Gabalier|2011|jx
Ik heb een toeter op mijn waterscooter|Gebroeders Ko|2011|nx
Ik neem je mee|Gers Pardoel|2011|nh
In Waves|Trivium|2011|m
It's Beginning to Look a Lot Like Christmas|Michael Bublé|2011|pk
Je l'aime à mourir|Shakira|2011|ql
La Seine|Vanessa Paradis & -M-|2011|q
Last Friday Night (T.G.I.F.)|Katy Perry|2011|p
Levels|Avicii|2011|d
Lights|Ellie Goulding|2011|p
Lipstick|Jedward|2011|pe
Little Talks|Of Monsters and Men|2011|pic
Locust|Machine Head|2011|m
Lonely Boy|The Black Keys|2011|ri
Look at Me Now|Chris Brown|2011|h
Love on Top|Beyoncé|2011|p
Love You like a Love Song|Selena Gomez & the Scene|2011|p
Lowlife|Theory of a Deadman|2011|r
Mag ik dan bij jou|Claudia de Breij|2011|na
Mein Land|Rammstein|2011|m
Melatonin|Arsenal|2011|ib
Mexico|Zware Jongens|2011|njx
Midnight City|M83|2011|i
Mistletoe|Justin Bieber|2011|pk
Moves Like Jagger|Maroon 5|2011|p
On the Floor|Jennifer Lopez|2011|dxl
One Thing|One Direction|2011|py
Paradise|Coldplay|2011|pi
Party Rock Anthem|LMFAO|2011|dxh
Price Tag|Jessie J|2011|p
Princess of China|Coldplay & Rihanna|2011|p
Raggamuffin|Selah Sue|2011|hbi
Rebel Love Song|Black Veil Brides|2011|m
Rope|Foo Fighters|2011|ri
Run the World (Girls)|Beyoncé|2011|ph
Running Scared|Ell & Nikki|2011|pe
Sanctified with Dynamite|Powerwolf|2011|m
Save the World|Swedish House Mafia|2011|d
Set Fire to the Rain|Adele|2011|p
Sexy and I Know It|LMFAO|2011|dxh
Shake It Out|Florence + the Machine|2011|pi
Sinéad|Within Temptation|2011|m
Skinny Love|Birdy|2011|p
Somebody That I Used to Know|Gotye|2011|pboi
Someone Like You|Adele|2011|pa
Storytime|Nightwish|2011|m
Stronger (What Doesn't Kill You)|Kelly Clarkson|2011|p
Super Bass|Nicki Minaj|2011|h
Sweden|C418|2011|fG
Taboo|Don Omar|2011|l
The A Team|Ed Sheeran|2011|p
The Drug in Me Is You|Falling in Reverse|2011|m
The Edge of Glory|Lady Gaga|2011|p
The Lazy Song|Bruno Mars|2011|p
The Motto|Drake & Lil Wayne|2011|h
This World|Selah Sue|2011|ib
Titanium|David Guetta|2011|d
Tongue Tied|Grouplove|2011|i
Too Close|Alex Clare|2011|d
Turn Me On|David Guetta & Nicki Minaj|2011|d
Under and Over It|Five Finger Death Punch|2011|m
Vergeet mij niet|Marco Borsato|2011|n
Video Games|Lana Del Rey|2011|pi
Walk|Foo Fighters|2011|ri
Want You Gone|Jonathan Coulton|2011|pG
We Are Young|fun.|2011|pi
We Drink Your Blood|Powerwolf|2011|m
We Found Love|Rihanna|2011|dh
Welcome to St. Tropez|DJ Antoine, Timati & Kalenna|2011|d
Wet Hands|C418|2011|fG
What Makes You Beautiful|One Direction|2011|pgy
What You Want|Evanescence|2011|m
Where Them Girls At|David Guetta|2011|d
Wild Ones|Flo Rida|2011|d
Without You|David Guetta|2011|da
Young, Wild & Free|Snoop Dogg|2011|h
Zo stil|BLØF|2011|n
Best Thing I Never Had|Beyoncé|2011|p
How to Love|Lil Wayne|2011|h
Take Care|Drake & Rihanna|2011|h
Headlines|Drake|2011|h
Stereo Hearts|Gym Class Heroes & Adam Levine|2011|h
Ass Back Home|Gym Class Heroes|2011|h
Armen open|Guus Meeuwis|2011|n
Constant Now|dEUS|2011|ib
Melvin|Arsenal|2011|ib
One Day at a Time|Arsenal|2011|ib
You and Me (In My Pocket)|Milow|2011|pb
Little in the Middle|Milow|2011|pb
Crazy Vibes|Selah Sue|2011|sb
Please|Selah Sue & CeeLo Green|2011|sb
The Adventures of Rain Dance Maggie|Red Hot Chili Peppers|2011|r
Lotus Flower|Radiohead|2011|i
When We Stand Together|Nickelback|2011|r
Called Out in the Dark|Snow Patrol|2011|i
Under Cover of Darkness|The Strokes|2011|i
Dirty Paws|Of Monsters and Men|2011|i
Wait|M83|2011|i
La Terre est ronde|Orelsan|2011|qh
Blame It on the Boom Boom|Black Stone Cherry|2011|m
White Trash Millionaire|Black Stone Cherry|2011|m
Warning|Skindred|2011|m
Hunger|Amaranthe|2011|m
Pressure and Time|Rival Sons|2011|r
Loverboy|You Me at Six|2011|P
Bite My Tongue|You Me at Six|2011|P
You Only Live Once|Suicide Silence|2011|m
Blind Faith|Chase & Status|2011|d
Time|Chase & Status|2011|d
Only Love|Ben Howard|2011|i
Keep Your Head Up|Ben Howard|2011|i
AKA... What a Life!|Noel Gallagher's High Flying Birds|2011|i
The Death of You and Me|Noel Gallagher's High Flying Birds|2011|i
Shuffle|Bombay Bicycle Club|2011|i
If I Had a Gun...|Noel Gallagher's High Flying Birds|2011|i
If You Wanna|The Vaccines|2011|i
Post Break-Up Sex|The Vaccines|2011|i
No Mercy|Racoon|2011|p
Internet Friends|Knife Party|2011|d
Pop Culture|Madeon|2011|d
Yonkers|Tyler, the Creator|2011|h
Show Me a Sign|Modestep|2011|d
Sunlight|Modestep|2011|d
Future Starts Slow|The Kills|2011|r
Lady Luck|Jamie Woon|2011|s
Louder|DJ Fresh & Sian Evans|2011|d
We're All No One|NERVO, Afrojack & Steve Aoki|2011|d
Gregory's Theme|Basto|2011|d
I Rave You|Basto|2011|d
Who Is Ready to Jump|Chuckie|2011|d
Toulouse|Nicky Romero|2011|d
Turbulence|Steve Aoki, Laidback Luke & Lil Jon|2011|d
Ready to Go (Get Me Out of My Mind)|Panic! at the Disco|2011|P
Tomorrow Changed Today|Dimitri Vegas & Like Mike|2011|d
The Way We See the World|Afrojack, Dimitri Vegas & Like Mike & NERVO|2011|d
Killing Inside|Cavalera Conspiracy|2011|m
Fade into Darkness|Avicii|2011|d
Zero 76|Tiësto & Hardwell|2011|d
Maximal Crazy|Tiësto|2011|d
Sun & Moon|Above & Beyond & Richard Bedford|2011|d
Antidote|Swedish House Mafia & Knife Party|2011|d
First of the Year (Equinox)|Skrillex|2011|d
Kyoto|Skrillex & Sirah|2011|d
Stormy Weather|Basto|2011|d
Wires|Red Fang|2011|r
Lies of the Beautiful People|Sixx:A.M.|2011|m
Everyday|Rusko|2011|d
The Look|Metronomy|2011|i
The Bay|Metronomy|2011|i
No Sleep|Wiz Khalifa|2011|h
Going Out in Style|Dropkick Murphys|2011|P
Thing Called Love|Above & Beyond & Richard Bedford|2011|d
Dragonborn|Headhunterz|2011|d
Promises|Nero|2011|d
Guilt|Nero|2011|d
Me and You|Nero|2011|d
Still Life|The Horrors|2011|i
Bass Cannon|Flux Pavilion|2011|d
Come Closer|Miles Kane|2011|i
Wildfire|SBTRKT & Little Dragon|2011|d
L.I.F.E.G.O.E.S.O.N.|Noah and the Whale|2011|i
No Diggity|Chet Faker|2011|i
Pilgrim|Fink|2011|i
I Know Places|Lykke Li|2011|i
Medicine|Daughter|2011|i
Changed the Way You Kiss Me|Example|2011|d
Stay Awake|Example|2011|d
So Much Love|Fedde Le Grand|2011|d
What the Water Gave Me|Florence + the Machine|2011|i
Adorn|Miguel|2012|h
Altes Fieber|Die Toten Hosen|2012|xj
Anastasia|Slash|2012|m
Another Love|Tom Odell|2012|pT
Apollo|Hardwell|2012|d
As Long as You Love Me|Justin Bieber & Big Sean|2012|p
Avant qu'elle parte|Sexion d'Assaut|2012|qa
Beauty & de Brains|Nielson|2012|n
Beauty and a Beat|Justin Bieber & Nicki Minaj|2012|pd
Bitch, Don't Kill My Vibe|Kendrick Lamar|2012|h
Blow Me (One Last Kiss)|P!nk|2012|p
Bom Bom|Sam and the Womp|2012|dx
Boyfriend|Justin Bieber|2012|p
Breezeblocks|alt-J|2012|i
Burn It Down|Linkin Park|2012|m
Candy|Robbie Williams|2012|p
Carolus Rex|Sabaton|2012|m
Castle of Glass|Linkin Park|2012|m
Celebrate|Mika & Pharrell Williams|2012|p
Chasing the Sun|The Wanted|2012|py
Clarity|Zedd|2012|d
Clique|Kanye West, Jay-Z & Big Sean|2012|h
Cruise|Florida Georgia Line|2012|c
Cry Thunder|DragonForce|2012|m
Cups (When I'm Gone)|Anna Kendrick|2012|f|Pitch Perfect
Daylight|Maroon 5|2012|p
Demons|Imagine Dragons|2012|rip
Diamonds|Rihanna|2012|ph
Die Young|Kesha|2012|p
Dit pakt niemand ons meer af|Kraantje Pappie|2012|nh
DNA|Little Mix|2012|py
Don't You Worry Child|Swedish House Mafia|2012|d
Drive By|Train|2012|p
Euphoria|Loreen|2012|pde
Feel the Love|Rudimental|2012|d
Freak Like Me|Halestorm|2012|m
Gangnam Style|PSY|2012|pdxohT
Girl on Fire|Alicia Keys|2012|p
Good Time|Owl City|2012|p
Gravity Falls Main Title Theme|Brad Breeck|2012|Wvg|Gravity Falls
Greyhound|Swedish House Mafia|2012|d
Hall of Fame|The Script & will.i.am|2012|p
Heatwave|Wiley|2012|hz
Here's to Us|Halestorm|2012|m
Ho Hey|The Lumineers|2012|pci
Hold On|Alabama Shakes|2012|r
Home|Phillip Phillips|2012|c
I Could Be the One|Avicii & Nicky Romero|2012|d
I Cry|Flo Rida|2012|d
I Follow Rivers|Triggerfinger|2012|rbi
I Knew You Were Trouble|Taylor Swift|2012|p
I Love It|Icona Pop & Charli XCX|2012|pdx
I Miss the Misery|Halestorm|2012|m
I Will Wait|Mumford & Sons|2012|rc
I Won't Give Up|Jason Mraz|2012|p
Impossible|James Arthur|2012|pa
In My Mind (Axwell Mix)|Ivan Gough & Feenixpawl & Georgi Kay|2012|d
In the End|Black Veil Brides|2012|m
It's Time|Imagine Dragons|2012|ri
Kiss You|One Direction|2012|py
Krokobil|Yellow Claw|2012|nhd
L'Enfant Sauvage|Gojira|2012|m
Latch|Disclosure|2012|d
Let Her Go|Passenger|2012|pca
Let's Go|Calvin Harris & Ne-Yo|2012|d
Limbo|Daddy Yankee|2012|l
Little Things|One Direction|2012|pya
Live While We're Young|One Direction|2012|py
Locked Out of Heaven|Bruno Mars|2012|p
Lost in the Echo|Linkin Park|2012|m
Love Bites (So Do I)|Halestorm|2012|m
Love Somebody|Maroon 5|2012|p
Ma direction|Sexion d'Assaut|2012|q
Madness|Muse|2012|ri
Mercy|Kanye West|2012|h
Money Trees|Kendrick Lamar|2012|h
Mz. Hyde|Halestorm|2012|m
Next to Me|Emeli Sandé|2012|p
Niemand kan me stoppen|Danny Froger|2012|njx
Nooit meer slapen|Yellow Claw|2012|nhd
Nur noch Schuhe an|Mickie Krause|2012|jx
On Top of the World|Imagine Dragons|2012|ri
One Day / Reckoning Song (Wankelmut Remix)|Asaf Avidan|2012|d
One More Night|Maroon 5|2012|p
Parijs|Gers Pardoel|2012|nh
Part of Me|Katy Perry|2012|p
Party for Everybody|Buranovskiye Babushki|2012|pe
Payphone|Maroon 5|2012|p
Play Hard|David Guetta|2012|d
Pompen|Kraantje Pappie|2012|nhx
Pound the Alarm|Nicki Minaj|2012|pd
R U Mine?|Arctic Monkeys|2012|ri
Radioactive|Imagine Dragons|2012|rip
Rayos de sol|Jose de Rico & Henry Mendez|2012|lz
Read All About It, Pt. III|Emeli Sandé|2012|p
Same Love|Macklemore & Ryan Lewis|2012|h
Scream & Shout|will.i.am & Britney Spears|2012|d
She Wolf (Falling to Pieces)|David Guetta & Sia|2012|d
Shirt uit en zwaaien|Mental Theo & Gordon|2012|nx
Silhouettes|Avicii|2012|d
Sixteen Saltines|Jack White|2012|r
Skyfall|Adele|2012|pf|James Bond: Skyfall
Some Nights|fun.|2012|pi
Spaceman|Hardwell|2012|d
Spectrum|Zedd & Matthew Koma|2012|d
Spectrum (Say My Name)|Florence + the Machine|2012|d
Starships|Nicki Minaj|2012|pdh
Storm the Sorrow|Epica|2012|m
Summertime Sadness|Lana Del Rey|2012|pzi
Sweater Weather|The Neighbourhood|2012|iT
Sweet Nothing|Calvin Harris|2012|d
Swimming Pools (Drank)|Kendrick Lamar|2012|h
Tacatà|Tacabro|2012|lx
Tage wie diese|Die Toten Hosen|2012|jrx
The Avengers|Alan Silvestri|2012|f|The Avengers
The Lion from the North|Sabaton|2012|m
The Night Out|Martin Solveig|2012|d
Thinkin Bout You|Frank Ocean|2012|h
This Is Love|will.i.am & Eva Simons|2012|d
Thrift Shop|Macklemore & Ryan Lewis|2012|h
Touch the Sky|Julie Fowlis|2012|Wfg|Brave
Troublemaker|Olly Murs & Flo Rida|2012|p
Try|P!nk|2012|p
We Are Never Ever Getting Back Together|Taylor Swift|2012|p
We'll Be Coming Back|Calvin Harris & Example|2012|d
Wereld van verschil|Miss Montreal|2012|n
Where Have You Been|Rihanna|2012|dp
Whistle|Flo Rida|2012|ph
Wide Awake|Katy Perry|2012|p
Wings|Little Mix|2012|py
Would You?|Iris|2012|pbe
You and Me|Joan Franka|2012|pe
Scream|Usher|2012|d
Climax|Usher|2012|h
White Walls|Macklemore & Ryan Lewis|2012|h
Vandaag|Bakermat|2012|d
Quatre mains|dEUS|2012|ib
Do Not Claim Them Anymore|Balthazar|2012|ib
The Oldest of Sisters|Balthazar|2012|ib
Love Has Gone|Netsky|2012|db
Silenced by the Night|Keane|2012|i
Survival|Muse|2012|i
Runaways|The Killers|2012|i
Feels Like We Only Go Backwards|Tame Impala|2012|i
Elephant|Tame Impala|2012|i
Tessellate|alt-J|2012|i
Angels|The xx|2012|i
Stubborn Love|The Lumineers|2012|i
Hopeless Wanderer|Mumford & Sons|2012|i
Lover of the Light|Mumford & Sons|2012|i
Take a Walk|Passion Pit|2012|i
Blue Jeans|Lana Del Rey|2012|i
A Rose for Epona|Eluveitie|2012|m
Take My Bones Away|Baroness|2012|m
I Fink U Freeky|Die Antwoord|2012|hd
Baby's on Fire|Die Antwoord|2012|hd
All I Want|Kodaline|2012|i
Lightning Bolt|Jake Bugg|2012|i
Two Fingers|Jake Bugg|2012|i
Broken|Jake Bugg|2012|i
All Night|Parov Stelar|2012|d
45|The Gaslight Anthem|2012|r
F**kin' Problems|A$AP Rocky|2012|h
Smile|Avatar|2012|m
Tribal Dance|The Bloody Beetroots|2012|d
Down the Road|C2C|2012|d
Oceaan|Racoon|2012|p
Pelican|The Maccabees|2012|i
Centipede|Knife Party|2012|d
Bonfire|Knife Party|2012|d
The Mother We Share|CHVRCHES|2012|i
Language|Porter Robinson|2012|d
Hey Now|London Grammar|2012|i
Roadgame|Kavinsky|2012|d
Emmylou|First Aid Kit|2012|i
Losing You|Solange|2012|s
Tidal Wave|Sub Focus & Alpines|2012|d
Love Is All I Got|Feed Me & Crystal Fighters|2012|d
You Know You Like It|AlunaGeorge|2012|d
Hot Right Now|DJ Fresh & Rita Ora|2012|d
Calling (Lose My Mind)|Sebastian Ingrosso, Alesso & Ryan Tedder|2012|d
Symphonica|Nicky Romero|2012|d
Express Yourself|Diplo & Nicky Da B|2012|d
Holes|Passenger|2012|p
Simple Song|The Shins|2012|i
My Kind of Woman|Mac DeMarco|2012|i
Move in the Right Direction|Gossip|2012|i
Wakanda|Dimitri Vegas & Like Mike|2012|d
Tales of Tomorrow|Dimitri Vegas & Like Mike & Fedde Le Grand|2012|d
These Colours Don't Run|Architects|2012|m
Autre temps|Alcest|2012|m
Seven Hills|While She Sleeps|2012|m
Multicoloured Angels|Douwe Bob|2012|p
Cobra|Hardwell|2012|d
Three Triangles|Hardwell|2012|d
Make It Bun Dem|Skrillex & Damian Marley|2012|d
Professional Griefers|deadmau5 & Gerard Way|2012|d
Tear Down the Club|Basto|2012|d
Inhaler|Foals|2012|i
One Horse Town|Blackberry Smoke|2012|c
This Is Deutsch|Eisbrecher|2012|m
Verrückt|Eisbrecher|2012|m
Engine 45|The Ghost Inside|2012|m
On se connaît|Youssoupha & Ayna|2012|hq
Bill Gates|Orelsan|2012|hq
Demiurge|Meshuggah|2012|m
Time|Wintersun|2012|m
West Ruth Ave|The Night Flight Orchestra|2012|r
Disparate Youth|Santigold|2012|i
Wildest Moments|Jessie Ware|2012|s
Laura|Bat for Lashes|2012|i
Simone|De Kik|2012|n
Verliefd op een plaatje|De Kik|2012|n
Years|Alesso & Matthew Koma|2012|d
Alive|Krewella|2012|d
Kick Out the Epic Motherf**ker|Dada Life|2012|d
Every Day|Eric Prydz|2012|d
Bad Girls|M.I.A.|2012|h
Mountain Sound|Of Monsters and Men|2012|i
22|Taylor Swift|2013|p
Ain't It Fun|Paramore|2013|rP
Alcohol Is Free|Koza Mostra & Agathonas Iordanidis|2013|pe
All of Me|John Legend|2013|pa
Am I Wrong|Nico & Vinz|2013|p
Amen & Attack|Powerwolf|2013|m
Animals|Martin Garrix|2013|d
Antidote|Bring Me the Horizon|2013|m
Applause|Lady Gaga|2013|p
Arabella|Arctic Monkeys|2013|ri
Atemlos durch die Nacht|Helene Fischer|2013|xj
Bella|Maître Gims|2013|q
Best Song Ever|One Direction|2013|py
Birds|Anouk|2013|pe
Black Chandelier|Biffy Clyro|2013|r
Blurred Lines|Robin Thicke|2013|sp
Boneless|Steve Aoki|2013|d
Bound 2|Kanye West|2013|h
Brave|Sara Bareilles|2013|p
Burn|Ellie Goulding|2013|p
Can You Feel My Heart|Bring Me the Horizon|2013|m
Chocolate|The 1975|2013|i
Cigarette Daydreams|Cage the Elephant|2013|r
Clown|Emeli Sandé|2013|p
Come & Get It|Selena Gomez|2013|p
Come a Little Closer|Cage the Elephant|2013|r
Counting Stars|OneRepublic|2013|p
Dark Horse|Katy Perry|2013|p
Deceiver of the Gods|Amon Amarth|2013|m
Dernière danse|Indila|2013|q
Do I Wanna Know?|Arctic Monkeys|2013|ri
Do You Want to Build a Snowman?|Kristen Bell|2013|fgW|Frozen
Drunk in Love|Beyoncé|2013|h
Feesttent|Kraantje Pappie|2013|nhx
Finger weg von Sachen ohne Alkohol|Mickie Krause|2013|jx
Follow Your Arrow|Kacey Musgraves|2013|c
For the First Time in Forever|Kristen Bell & Idina Menzel|2013|gfW|Frozen
Formidable|Stromae|2013|pbq
Get Lucky|Daft Punk|2013|dsz
God Is Dead?|Black Sabbath|2013|m
Going to Hell|The Pretty Reckless|2013|m
Guren no Yumiya|Linked Horizon|2013|vG
Hail to the King|Avenged Sevenfold|2013|m
Happy|Pharrell Williams|2013|pfxgsz|Verschrikkelijke Ikke~Despicable Me
Harlem Shake|Baauer|2013|do
Heart Attack|Demi Lovato|2013|p
Hey Brother|Avicii|2013|dc
Hold On, We're Going Home|Drake|2013|h
Hollow|Alice in Chains|2013|m
House of the Rising Sun|Five Finger Death Punch|2013|m
I Need Your Love|Calvin Harris & Ellie Goulding|2013|d
I Sat by the Ocean|Queens of the Stone Age|2013|r
Ijime, Dame, Zettai|BABYMETAL|2013|m
In Due Time|Killswitch Engage|2013|m
In Summer|Josh Gad|2013|Wfg|Frozen
Instant Crush|Daft Punk|2013|d
Jubel|Klingande|2013|d
Julia|Nick & Simon|2013|n
Just Give Me a Reason|P!nk|2013|p
La La La|Naughty Boy|2013|p
Last Christmas|Ariana Grande|2013|pk
Let It Go|Idina Menzel|2013|fgWG|Frozen
Let It Go|Demi Lovato|2013|Wfg|Frozen
Lift Me Up|Five Finger Death Punch|2013|m
Lola Montez|Volbeat|2013|m
Lose Yourself to Dance|Daft Punk|2013|d
Love Is an Open Door|Kristen Bell|2013|fgW|Frozen
Love Kills|Roberto Bellarosa|2013|pbe
Mammoth|Dimitri Vegas & Like Mike|2013|db
Megitsune|BABYMETAL|2013|m
Mirrors|Justin Timberlake|2013|p
Monster|Imagine Dragons|2013|pi
Moving On|Asking Alexandria|2013|m
My God Is the Sun|Queens of the Stone Age|2013|r
My Number|Foals|2013|i
My Songs Know What You Did in the Dark (Light Em Up)|Fall Out Boy|2013|rP
Need U (100%)|Duke Dumont|2013|d
Never Never|Korn|2013|m
On ira|Zaz|2013|q
Only Teardrops|Emmelie de Forest|2013|pe
Papaoutai|Stromae|2013|pbq
Paradise (What About Us?)|Within Temptation & Tarja|2013|m
Paw Patrol Theme|Scott Simons|2013|gvG|Paw Patrol
Pompeii|Bastille|2013|pi
Que viva la vida|Wisin|2013|l
Raising Hell|Bullet for My Valentine|2013|m
Rap God|Eminem|2013|h
Red Lights|Tiësto|2013|d
Reload|Sebastian Ingrosso & Tommy Trash|2013|d
Riptide|Vance Joy|2013|pci
Roar|Katy Perry|2013|p
Robbers|The 1975|2013|i
Rose Tattoo|Dropkick Murphys|2013|Pr
Royals|Lorde|2013|pi
Rude|MAGIC!|2013|lpo
Rules of Nature|Jamie Christopherson|2013|mG
Safe and Sound|Capital Cities|2013|p
Shadow Moses|Bring Me the Horizon|2013|m
Shepherd of Fire|Avenged Sevenfold|2013|m
Sick of It|Skillet|2013|m
Slapeloze nachten|The Opposites|2013|nh
Sleepwalking|Bring Me the Horizon|2013|m
Snap Out of It|Arctic Monkeys|2013|ri
Started from the Bottom|Drake|2013|h
Stay|Rihanna|2013|p
Still Into You|Paramore|2013|rP
Stolen Dance|Milky Chance|2013|pi
Stone|Alice in Chains|2013|m
Story of My Life|One Direction|2013|py
Streets|Kensington|2013|r
Strife|Trivium|2013|m
Sukkel voor de liefde|The Opposites|2013|nh
Take Me to Church|Hozier|2013|ri
Talk Dirty|Jason Derulo|2013|h
Team|Lorde|2013|pi
The Death of Me|Asking Alexandria|2013|m
The Fox (What Does the Fox Say?)|Ylvis|2013|pogx
The Monster|Eminem|2013|h
This Is Love|Armin van Buuren|2013|d
This Is What It Feels Like|Armin van Buuren|2013|d
Timber|Pitbull|2013|dxlp
Tous les mêmes|Stromae|2013|pbq
Treasure|Bruno Mars|2013|ps
Trenches|Pop Evil|2013|m
Tsunami|DVBBS & Borgeous|2013|d
Turn Down for What|DJ Snake|2013|dhx
Turn the World Into a Dancefloor|Armin van Buuren|2013|d
Underneath the Tree|Kelly Clarkson|2013|pk
Ungrateful|Escape the Fate|2013|m
Up in the Air|Thirty Seconds to Mars|2013|r
Vivir mi vida|Marc Anthony|2013|l
Wagon Wheel|Darius Rucker|2013|c
Waiting All Night|Rudimental|2013|d
Wake Me Up|Avicii|2013|dcz
Waterkant|Marco Borsato|2013|n
We Can't Stop|Miley Cyrus|2013|p
When I Was Your Man|Bruno Mars|2013|pa
White Noise|Disclosure|2013|d
Why'd You Only Call Me When You're High?|Arctic Monkeys|2013|ri
Wings|Birdy|2013|p
Wrecking Ball|Miley Cyrus|2013|p
Wrong Side of Heaven|Five Finger Death Punch|2013|m
Year Zero|Ghost|2013|m
You & Me (Flume Remix)|Disclosure|2013|d
Young and Beautiful|Lana Del Rey|2013|pfi|The Great Gatsby
Youth|Daughter|2013|i
Ordinary Love|U2|2013|r
XO|Beyoncé|2013|p
Holy Grail|Jay-Z & Justin Timberlake|2013|h
Berzerk|Eminem|2013|h
Black Skinhead|Kanye West|2013|h
Amalfi|Hooverphonic|2013|ib
I'm Your Sacrifice|Ozark Henry|2013|ib
Carmen|Stromae|2013|qb
Quand c'est?|Stromae|2013|qb
A Ton of Love|Editors|2013|i
I Wanna Be Yours|Arctic Monkeys|2013|ia
Wait for Me|Kings of Leon|2013|r
Supersoaker|Kings of Leon|2013|r
Reflektor|Arcade Fire|2013|i
I Need My Girl|The National|2013|ia
Retrograde|James Blake|2013|i
Propuesta indecente|Romeo Santos|2013|l
J'me tire|Maître Gims|2013|q
Live It Up|Airbourne|2013|m
Addicted to Pain|Alter Bridge|2013|m
Biblical|Biffy Clyro|2013|ri
Bruane Brenn|Kvelertak|2013|m
High Hopes|Kodaline|2013|i
The Man|Aloe Blacc|2013|s
Watch Out for This (Bumaye)|Major Lazer|2013|d
The Wire|HAIM|2013|i
Falling|HAIM|2013|i
Gun|CHVRCHES|2013|i
Recover|CHVRCHES|2013|i
Strong|London Grammar|2013|i
Wasting My Young Years|London Grammar|2013|i
No Eyes|Claptone|2013|d
Endorphins|Sub Focus & Alex Clare|2013|d
Turn Back Time|Sub Focus|2013|d
You & I|Crystal Fighters|2013|i
Cirrus|Bonobo|2013|d
The Heat|Jungle|2013|s
Red Hands|Walk off the Earth|2013|p
Attracting Flies|AlunaGeorge|2013|d
Green Garden|Laura Mvula|2013|s
Hey Laura|Gregory Porter|2013|s
Liquid Spirit|Gregory Porter|2013|s
Electric Lady|Janelle Monáe & Solange|2013|s
As Your Friend|Afrojack & Chris Brown|2013|d
The Spark|Afrojack & Spree Wilson|2013|d
Like Home|NERVO & Nicky Romero|2013|d
Center of the Universe|Axwell|2013|d
Revolution|R3HAB, NERVO & Ummet Ozcan|2013|d
Never Say Goodbye|Hardwell & Dyro|2013|d
Things We Lost in the Fire|Bastille|2013|i
Habits (Stay High)|Tove Lo|2013|p
Grow Old with Me|Tom Odell|2013|p
Cavalier|James Vincent McMorrow|2013|i
If I Had a Tail|Queens of the Stone Age|2013|r
Recovery|Frank Turner|2013|P
Holding on to You|Twenty One Pilots|2013|i
Car Radio|Twenty One Pilots|2013|i
House of Gold|Twenty One Pilots|2013|i
One of Us Is the Killer|The Dillinger Escape Plan|2013|m
Avant Gardener|Courtney Barnett|2013|i
Addicted to You|Avicii|2013|d
Wizard|Martin Garrix & Jay Hardway|2013|d
Intense|Armin van Buuren & Miri Ben-Ari|2013|d
Bird Machine|DJ Snake & Alesia|2013|d
Love Me Again|John Newman|2013|p
Blood Like Cream|Red Fang|2013|r
Angus McFife|Gloryhammer|2013|m
Man of the Year|ScHoolboy Q|2013|h
Collard Greens|ScHoolboy Q & Kendrick Lamar|2013|h
Work|A$AP Ferg|2013|h
Shabba|A$AP Ferg & A$AP Rocky|2013|h
Says|Nils Frahm|2013|d
Zoo|Kaaris|2013|hq
Moonshine|Hardcore Superstar|2013|m
All That Matters|Kölsch & Troels Abrahamsen|2013|d
Fifteen|Blasterjaxx|2013|d
Mystica|Blasterjaxx|2013|d
Don't Forget Who You Are|Miles Kane|2013|i
Drop the Game|Flume & Chet Faker|2013|d
Pursuit|Gesaffelstein|2013|d
Hate or Glory|Gesaffelstein|2013|d
Miracle|Hurts|2013|p
Under Control|Calvin Harris, Alesso & Hurts|2013|d
If I Lose Myself (Alesso Remix)|OneRepublic|2013|d
Live for the Night|Krewella|2013|d
Atmosphere|Kaskade|2013|d
City of Dreams|Dirty South & Alesso|2013|d
Wasted Love|Steve Angello & Dougy|2013|d
#Selfie|The Chainsmokers|2014|d
A Sky Full of Stars|Coldplay|2014|pdi
All About That Bass|Meghan Trainor|2014|p
Anaconda|Nicki Minaj|2014|h
Andalouse|Kendji Girac|2014|q
Animals|Maroon 5|2014|p
Are You with Me|Lost Frequencies|2014|dbz
Auf uns|Andreas Bourani|2014|xj
Avenir|Louane|2014|q
Bad Blood|Taylor Swift|2014|p
Bailando|Enrique Iglesias|2014|pzl
Bam bam (bam)|Snollebollekes|2014|njx
Bang Bang|Jessie J|2014|p
Blame|Calvin Harris|2014|d
Blank Space|Taylor Swift|2014|p
Blow Your Trumpets Gabriel|Behemoth|2014|m
Break Free|Ariana Grande|2014|pd
Budapest|George Ezra|2014|pc
Calm After the Storm|The Common Linnets|2014|pec
Carnivore|Starset|2014|m
Centuries|Fall Out Boy|2014|rP
Chamber of Reflection|Mac DeMarco|2014|i
Chandelier|Sia|2014|p
Cheerleader|OMI|2014|pzo
Christine|Christine and the Queens|2014|q
Color Gitano|Kendji Girac|2014|q
Could Have Been Me|The Struts|2014|r
Drown|Bring Me the Horizon|2014|m
Earned It|The Weeknd|2014|pf|Fifty Shades of Grey
Ein Hoch auf uns|Andreas Bourani|2014|xj
Elastic Heart|Sia|2014|p
Electric Love|BØRNS|2014|i
En route|Tourist LeMC|2014|nbh
Everything Is Awesome|Tegan and Sara|2014|fgpG|The LEGO Movie
Fancy|Iggy Azalea & Charli XCX|2014|h
Feest|Feestteam|2014|njx
Fever|The Black Keys|2014|r
Figure It Out|Royal Blood|2014|r
Fireball|Pitbull|2014|dxl
Firestone|Kygo|2014|d
Gecko (Overdrive)|Oliver Heldens & Becky Hill|2014|d
Geronimo|Sheppard|2014|p
Ghost Rockers|Ghost Rockers|2014|gnbv|Ghost Rockers
Gimme Chocolate!!|Babymetal|2014|m
Ham kummst|Seiler und Speer|2014|xj
Heaven Knows|The Pretty Reckless|2014|m
Hemel valt|Typhoon|2014|nh
Heroes (We Could Be)|Alesso|2014|d
Hoe|Miss Montreal & Nielson|2014|n
Home|Dotan|2014|i
I'm Not the Only One|Sam Smith|2014|p
Immortals|Fall Out Boy|2014|gfWP|Big Hero 6
Interstellar: Cornfield Chase|Hans Zimmer|2014|f|Interstellar
Jij liet mij vallen|Tino Martin|2014|nj
Lazaretto|Jack White|2014|r
Left Hand Free|alt-J|2014|i
Lips Are Movin|Meghan Trainor|2014|p
Little Monster|Royal Blood|2014|r
Louise|Gers Pardoel|2014|nh
Lovers on the Sun|David Guetta|2014|d
Magic in the Air|Magic System|2014|qx
Maps|Maroon 5|2014|p
Monkeys Spinning Monkeys|Kevin MacLeod|2014|xT
Mother|Axel Hirsoux|2014|pbe
My Demons|Starset|2014|m
Night Changes|One Direction|2014|py
Night Witches|Sabaton|2014|m
Out of the Black|Royal Blood|2014|r
Outside|Calvin Harris|2014|d
Photograph|Ed Sheeran|2014|pa
Prayer in C|Lilly Wood and the Prick|2014|dz
Princes|Oscar and the Wolf|2014|ib
Problem|Ariana Grande|2014|p
Rather Be|Clean Bandit|2014|pd
Resist and Bite|Sabaton|2014|m
Rise Like a Phoenix|Conchita Wurst|2014|pe
Royal Blood|Royal Blood|2014|r
Runaway (U & I)|Galantis|2014|d
Santa Tell Me|Ariana Grande|2014|pk
Sexy als ik dans|Nielson|2014|n
Shake It Off|Taylor Swift|2014|px
Shut Up and Dance|Walk the Moon|2014|pxirz
Sing|Ed Sheeran|2014|p
Something from Nothing|Foo Fighters|2014|ri
Sorry|Arsenal|2014|ib
Stay with Me|Sam Smith|2014|pa
Strange Entity|Oscar and the Wolf|2014|pbi
Summer|Calvin Harris|2014|dz
Sur ma route|Black M|2014|q
Ta fête|Stromae|2014|pb
The Devil in I|Slipknot|2014|m
The Hanging Tree|James Newton Howard & Jennifer Lawrence|2014|f|The Hunger Games
The Negative One|Slipknot|2014|m
The Nights|Avicii|2014|d
Thinking Out Loud|Ed Sheeran|2014|pa
To Hell and Back|Sabaton|2014|m
Tourner dans le vide|Indila|2014|q
Trap Queen|Fetty Wap|2014|h
Tremor|Dimitri Vegas & Like Mike|2014|db
Un jour au mauvais endroit|Calogero|2014|q
Unchain Utopia|Epica|2014|m
Unravel|TK from Ling tosite sigure|2014|vG
Uptown Funk|Mark Ronson|2014|pdxsh
War|Kensington|2014|r
War Eternal|Arch Enemy|2014|m
Warriors|Imagine Dragons|2014|rGi
Waves|Mr Probz|2014|dzp
Words as Weapons|Seether|2014|m
Zandloper|Typhoon|2014|nh
Zo volwassen|Ronnie Flex|2014|nh
Zwart licht|Typhoon|2014|nh
Love Never Felt So Good|Michael Jackson & Justin Timberlake|2014|p
No Role Modelz|J. Cole|2014|h
No Type|Rae Sremmurd|2014|h
G.D.F.R.|Flo Rida|2014|h
Closer to You|Novastar|2014|ib
Nothing Else to Do|Admiral Freebee|2014|ib
By Absence of the Sun|Triggerfinger|2014|rb
Against the Tide|Milow|2014|pb
Alone|Selah Sue|2014|sb
You're Mine|Oscar and the Wolf|2014|ib
Magic|Coldplay|2014|p
Every Other Freckle|alt-J|2014|i
From Eden|Hozier|2014|i
Someone New|Hozier|2014|i
Hold Back the River|James Bay|2014|i
Let It Go|James Bay|2014|ia
West Coast|Lana Del Rey|2014|i
Astronomia|Vicetone & Tony Igy|2014|dT
Travesuras|Nicky Jam|2014|l
Me and Mary Jane|Black Stone Cherry|2014|m
Kill the Power|Skindred|2014|m
Drink|Alestorm|2014|mx
The Call of the Mountains|Eluveitie|2014|m
Drop Dead Cynical|Amaranthe|2014|m
Electric Man|Rival Sons|2014|r
In Between|Beartooth|2014|m
Moth|Hellyeah|2014|m
eez-eh|Kasabian|2014|i
Ugly Boy|Die Antwoord|2014|h
Desire|Years & Years|2014|pd
Iron Sky|Paolo Nutini|2014|p
Superheroes|The Script|2014|p
Red Eyes|The War on Drugs|2014|i
Under the Pressure|The War on Drugs|2014|i
In the Heat of the Moment|Noel Gallagher's High Flying Birds|2014|i
Mama Said|Lukas Graham|2014|p
Only Love Can Hurt Like This|Paloma Faith|2014|p
Hail the Apocalypse|Avatar|2014|m
My Love|Kovacs|2014|p
All My Friends|Madeon|2014|d
Sad Machine|Porter Robinson|2014|d
Ready for Your Love|Gorgon City & MNEK|2014|d
Go All Night|Gorgon City & Jennifer Hudson|2014|d
Nobody to Love|Sigma|2014|d
Changing|Sigma & Paloma Faith|2014|d
Sunlight|The Magician & Years & Years|2014|d
I Wanna Get Better|Bleachers|2014|i
Rollercoaster|Bleachers|2014|i
My Silver Lining|First Aid Kit|2014|i
Trainwreck 1979|Death from Above 1979|2014|r
Busy Earnin'|Jungle|2014|s
Time|Jungle|2014|s
Kathleen|Catfish and the Bottlemen|2014|i
Cocoon|Catfish and the Bottlemen|2014|i
That's Not Me|Skepta & Jme|2014|h
Close Your Eyes (And Count to Fuck)|Run the Jewels & Zack de la Rocha|2014|h
Ten Feet Tall|Afrojack & Wrabel|2014|d
Something New|Axwell Λ Ingrosso|2014|d
Bigfoot|W&W|2014|d
Waves|Dimitri Vegas & Like Mike & W&W|2014|d
Young Again|Hardwell & Chris Jones|2014|d
Koala|Oliver Heldens|2014|d
All the Rage Back Home|Interpol|2014|i
Talking Body|Tove Lo|2014|p
Gooey|Glass Animals|2014|i
Digital Witness|St. Vincent|2014|i
Mess Is Mine|Vance Joy|2014|i
Two Weeks|FKA twigs|2014|d
Louder|Dimitri Vegas & Like Mike & VINAI|2014|d
Naysayer|Architects|2014|m
Gravedigger|Architects|2014|m
Don't Wanna Dance|MØ|2014|p
DIY|Paul Heaton & Jacqui Abbott|2014|p
In Your Arms|Chef'Special|2014|p
Everyday Robots|Damon Albarn|2014|i
Lonely Press Play|Damon Albarn|2014|i
Easy Money|Johnny Marr|2014|i
The Days|Avicii|2014|d
Proxy|Martin Garrix|2014|d
Virus (How About Now)|Martin Garrix & MOTi|2014|d
Gold Skies|Sander van Doorn, Martin Garrix & DVBBS|2014|d
Ping Pong|Armin van Buuren|2014|d
Trip Switch|Nothing But Thieves|2014|i
Stars|Sixx:A.M.|2014|m
Studio|ScHoolboy Q & BJ the Chicago Kid|2014|h
Easy Rider|Action Bronson|2014|h
Love Letters|Metronomy|2014|i
Reservoir|Metronomy|2014|i
Dorothy|Polo & Pan|2014|d
Paper Trail$|Joey Bada$$|2014|h
We Dem Boyz|Wiz Khalifa|2014|h
Freaks|Timmy Trumpet & Savage|2014|d
We're All We Need|Above & Beyond & Zoë Johnston|2014|d
Say You Love Me|Jessie Ware|2014|s
Gold|Chet Faker|2014|i
Talk Is Cheap|Chet Faker|2014|i
Looking Too Closely|Fink|2014|i
Blank Space|I Prevail|2014|m
No Rest for the Wicked|Lykke Li|2014|i
gunshot|Lykke Li|2014|i
Crying for No Reason|Katy B|2014|p
Five Hours|Deorro|2014|d
Zombie|Jamie T|2014|i
10.000 luchtballonnen|K3|2015|nbgy
Adventure of a Lifetime|Coldplay|2015|pi
Ain't Nobody (Loves Me Better)|Felix Jaehn|2015|d
Alright|Kendrick Lamar|2015|h
Angels Fall|Breaking Benjamin|2015|m
Army of the Night|Powerwolf|2015|m
Ay vamos|J Balvin|2015|l
Battle Born|Five Finger Death Punch|2015|m
Bitch Better Have My Money|Rihanna|2015|h
Black Magic|Little Mix|2015|py
Book of Love|Felix Jaehn|2015|d
Bottom Feeder|Parkway Drive|2015|m
Brother|Racoon|2015|p
Bunker|Balthazar|2015|ib
Can't Feel My Face|The Weeknd|2015|p
Cirice|Ghost|2015|m
Confident|Demi Lovato|2015|p
Cool for the Summer|Demi Lovato|2015|pz
Crushed|Parkway Drive|2015|m
Cut the Cord|Shinedown|2015|r
Day of the Dead|Hollywood Undead|2015|m
Die a Happy Man|Thomas Rhett|2015|c
Don't Wanna Fight|Alabama Shakes|2015|r
Downtown|Macklemore & Ryan Lewis|2015|h
Drag Me Down|One Direction|2015|py
Drank & Drugs|Lil' Kleine & Ronnie Flex|2015|nh
Drank en drugs|Lil Kleine & Ronnie Flex|2015|nh
Easy Love|Sigala|2015|d
El mismo sol|Álvaro Soler|2015|l
Est-ce que tu m'aimes?|Maître Gims|2015|q
Faded|Alan Walker|2015|d
Failure|Breaking Benjamin|2015|m
Fast Car|Jonas Blue|2015|d
Fight Song|Rachel Platten|2015|p
Follow You|Bring Me the Horizon|2015|m
From the Pinnacle to the Pit|Ghost|2015|m
Ginza|J Balvin|2015|l
Golden Boy|Nadav Guedj|2015|pe
Grande amore|Il Volo|2015|pe
Hallo wereld|Kinderen voor Kinderen|2015|ng
Happy Song|Bring Me the Horizon|2015|m
He Is|Ghost|2015|m
Hello|Adele|2015|pa
Heroes|Måns Zelmerlöw|2015|pe
Hey Mama|David Guetta|2015|d
Hold On|Chef'Special|2015|p
Holland Road|Mumford & Sons|2015|ic
Hotline Bling|Drake|2015|h
How Deep Is Your Love|Calvin Harris|2015|da
Hulapalu|Andreas Gabalier|2015|jx
I Really Like You|Carly Rae Jepsen|2015|p
Intoxicated|Martin Solveig|2015|d
Jekyll and Hyde|Five Finger Death Punch|2015|m
Jour 1|Louane|2015|q
Koning Liefde|Tourist LeMC|2015|nbh
Lean On|Major Lazer|2015|dzl
Leef|André Hazes Jr.|2015|nx
Let It Happen|Tame Impala|2015|i
Lieblingsmensch|Namika|2015|xj
Light It Up|Major Lazer|2015|ld
Links rechts|Snollebollekes|2015|njx
Lose My Mind|Brennan Heart|2015|d
Lost Boy|Ruth B.|2015|p
Love Me like You|Little Mix|2015|py
Love Me Like You Do|Ellie Goulding|2015|pf|Fifty Shades of Grey
Love Myself|Hailee Steinfeld|2015|p
Love Yourself|Justin Bieber|2015|p
Lush Life|Zara Larsson|2015|p
Lydia|Highly Suspect|2015|r
Makeba|Jain|2015|pT
Marvin Gaye|Charlie Puth & Meghan Trainor|2015|p
Megalovania|Toby Fox|2015|fG
Mercy|Muse|2015|ri
Mooi|Marco Borsato|2015|n
Mountain at My Gates|Foals|2015|i
Never Forget You|Zara Larsson & MNEK|2015|p
New Americana|Halsey|2015|p
Ocean Drive|Duke Dumont|2015|d
One Call Away|Charlie Puth|2015|p
Panda|Desiigner|2015|h
Parijs|Kenny B|2015|n
Psycho|Muse|2015|ri
Reality|Lost Frequencies|2015|db
Red Cold River|Breaking Benjamin|2015|m
Repentless|Slayer|2015|m
Rhythm Inside|Loïc Nottet|2015|pbe
Ride|Twenty One Pilots|2015|rip
Rio|Netsky|2015|db
Road of Resistance|BABYMETAL|2015|m
Roses|The Chainsmokers|2015|dp
Rotten to the Core|Dove Cameron, Sofia Carson, Booboo Stewart & Cameron Boyce|2015|Wvg|Descendants
Same Old Love|Selena Gomez|2015|p
Sapés comme jamais|Maître Gims|2015|q
See You Again|Wiz Khalifa|2015|hf|Fast & Furious
Sorry|Justin Bieber|2015|p
Space Song|Beach House|2015|i
Speed of Light|Iron Maiden|2015|m
Sterrenstof|Tino Martin|2015|nj
Stitches|Shawn Mendes|2015|p
Stole the Show|Kygo|2015|d
Stossgebet|Powerwolf|2015|m
Stressed Out|Twenty One Pilots|2015|rip
Style|Taylor Swift|2015|p
Sugar|Maroon 5|2015|p
Sugar|Robin Schulz|2015|d
Summertime|Balthazar|2015|ib
Tennessee Whiskey|Chris Stapleton|2015|c
The Hills|The Weeknd|2015|h
The Hum|Dimitri Vegas & Like Mike|2015|db
The Less I Know the Better|Tame Impala|2015|i
The Sound of Silence|Disturbed|2015|mr
The Vengeful One|Disturbed|2015|m
Throne|Bring Me the Horizon|2015|m
Torn to Pieces|Pop Evil|2015|m
Trouble|Cage the Elephant|2015|r
Tuyo|Rodrigo Amarante|2015|v|Narcos
Until the World Goes Cold|Trivium|2015|m
Vice Grip|Parkway Drive|2015|m
Waiting for Love|Avicii|2015|d
Walk Along|Trijntje Oosterhuis|2015|pe
Want to Want Me|Jason Derulo|2015|p
Watch Me (Whip/Nae Nae)|Silentó|2015|hx
Way Down We Go|Kaleo|2015|r
What Do You Mean?|Justin Bieber|2015|p
When We Were Young|Adele|2015|p
Wild Eyes|Parkway Drive|2015|m
Wildest Dreams|Taylor Swift|2015|p
Without You|Breaking Benjamin|2015|ma
Worth It|Fifth Harmony|2015|py
Writing's on the Wall|Sam Smith|2015|pf|James Bond: Spectre
Zoveel te doen|Tourist LeMC|2015|nbh
Élan|Nightwish|2015|m
Lazarus|David Bowie|2015|r
King Kunta|Kendrick Lamar|2015|h
Antidote|Travis Scott|2015|h
White Iverson|Post Malone|2015|h
679|Fetty Wap|2015|h
My House|Flo Rida|2015|hx
Manon|De Jeugd van Tegenwoordig|2015|nh
Badaboum|Hooverphonic|2015|ib
Reason|Selah Sue|2015|sb
The Game|Oscar and the Wolf|2015|ib
Then What|Balthazar|2015|ib
Higher Place|Dimitri Vegas & Like Mike & Ne-Yo|2015|db
Everglow|Coldplay|2015|pa
Ship to Wreck|Florence + the Machine|2015|i
What Went Down|Foals|2015|i
Daddy Issues|The Neighbourhood|2015|i
Believe|Mumford & Sons|2015|i
High by the Beach|Lana Del Rey|2015|i
El Perdón|Nicky Jam & Enrique Iglesias|2015|l
Tilted|Christine and the Queens|2015|p
Four Walls|While She Sleeps|2015|m
Turbo Killer|Carpenter Brut|2015|md
Automatic|Don Broco|2015|r
Shock Me|Baroness|2015|m
Anaesthetist|Enter Shikari|2015|mP
King|Years & Years|2015|pd
Shine|Years & Years|2015|pd
Greek Tragedy|The Wombats|2015|i
Come and Get It|John Newman|2015|p
Shut Up|Stormzy|2015|h
Runaway|AURORA|2015|i
7 Years|Lukas Graham|2015|p
Hold My Hand|Jess Glynne|2015|p
Don't Be So Hard on Yourself|Jess Glynne|2015|p
Praise Abort|Lindemann|2015|m
Genghis Khan|Miike Snow|2015|i
Wasn't Expecting That|Jamie Lawson|2015|p
Lief zoals je bent|Racoon|2015|p
Leave a Trace|CHVRCHES|2015|i
Clearest Blue|CHVRCHES|2015|i
Worry|Jack Garratt|2015|i
Breathe Life|Jack Garratt|2015|i
Lone Digger|Caravan Palace|2015|d
Shutdown|Skepta|2015|h
Charlemagne|Blossoms|2015|i
Sun Is Shining|Axwell Λ Ingrosso|2015|d
Wildcard|KSHMR|2015|d
Secrets|Tiësto & KSHMR|2015|d
Loud Places|Jamie xx & Romy|2015|d
Gosh|Jamie xx|2015|d
I Know There's Gonna Be (Good Times)|Jamie xx, Young Thug & Popcaan|2015|d
Giant Peach|Wolf Alice|2015|i
Victorious|Panic! at the Disco|2015|P
Witch Doctor|De Staat|2015|r
Kamikaze|MØ|2015|p
Pedestrian at Best|Courtney Barnett|2015|i
On My Mind|Don Diablo|2015|d
Forbidden Voices|Martin Garrix|2015|d
Don't Look Down|Martin Garrix & Usher|2015|d
Another You|Armin van Buuren & Mr. Probz|2015|d
Middle|DJ Snake & Bipolar Sunshine|2015|d
Itch|Nothing But Thieves|2015|i
Crystals|Of Monsters and Men|2015|i
Universe on Fire|Gloryhammer|2015|m
Holy War|Thy Art Is Murder|2015|m
Puppet Master|Thy Art Is Murder|2015|m
Bonjour|Vald|2015|hq
Norf Norf|Vince Staples|2015|h
Baby Blue|Action Bronson & Chance the Rapper|2015|h
Afro Trap, Pt. 3 (Champions League)|MHD|2015|hq
92i Veyron|Booba|2015|hq
On verra|Nekfeu|2015|hq
Ma dope|Nekfeu & Spri Noir|2015|hq
Show Me Love|Sam Feldt & Kimberly Anne|2015|d
Another Heart|Tremonti|2015|m
Radical Change|Tremonti|2015|m
Headlights|Robin Schulz & Ilsey|2015|d
The Tribe|Vini Vici|2015|d
+1|Martin Solveig & Sam White|2015|d
Opus|Eric Prydz|2015|d
Generate|Eric Prydz|2015|d
1944|Jamala|2016|pe
24K Magic|Bruno Mars|2016|ps
Ain't My Fault|Zara Larsson|2016|p
Alone|Alan Walker|2016|d
Another Day of Sun|La La Land Cast|2016|f|La La Land
Atlas, Rise!|Metallica|2016|m
Avalanche|Bring Me the Horizon|2016|m
Baby|Royal Republic|2016|r
Baby Shark|Pinkfong|2016|fgG
Bad and Boujee|Migos|2016|h
Bailar|Deorro|2016|l
Beyond the Matrix|Epica|2016|m
Black Beatles|Rae Sremmurd|2016|h
Blue Ain't Your Color|Keith Urban|2016|c
Bored to Death|blink-182|2016|Pr
Can't Stop the Feeling!|Justin Timberlake|2016|pfxgsz|Trolls
Chantaje|Shakira & Maluma|2016|l
Chaos|Bazart|2016|nb
Cheap Thrills|Sia|2016|pz
Cherry Wine|Hozier|2016|i
Chöre|Mark Forster|2016|xj
City of Stars|Ryan Gosling & Emma Stone|2016|f|La La Land
Closer|The Chainsmokers|2016|dp
Cold Water|Major Lazer|2016|d
Congratulations|Post Malone|2016|h
Dangerous Woman|Ariana Grande|2016|p
Die for You|The Weeknd|2016|p
Don't Let Me Down|The Chainsmokers & Daya|2016|dp
Dystopia|Megadeth|2016|m
Faith|Stevie Wonder & Ariana Grande|2016|fgs|Sing
Feel Invincible|Skillet|2016|m
First Kill|Amon Amarth|2016|m
Formation|Beyoncé|2016|h
Get Back Up Again|Anna Kendrick|2016|gf|Trolls
Gone with the Wind|Architects|2016|m
Good as Hell|Lizzo|2016|s
Goosebumps|Travis Scott|2016|h
Goud|Bazart|2016|nb
Hallelujah|Pentatonix|2016|pk
Hardwired|Metallica|2016|m
Heathens|Twenty One Pilots|2016|rfip|Suicide Squad
How Far I'll Go|Auli'i Cravalho|2016|fgW|Vaiana~Moana
Human|Rag'n'Bone Man|2016|p
Hymn for the Weekend|Coldplay|2016|pi
I Feel It Coming|The Weeknd|2016|p
I'm Still Standing|Taron Egerton|2016|fgpG|Sing
In the Name of Love|Martin Garrix|2016|d
Into You|Ariana Grande|2016|p
Ivy|Frank Ocean|2016|i
J'ai cherché|Amir|2016|qe
Jij bent de liefde|Maan|2016|n
Johnny Däpp|Lorenz Büffel|2016|jx
Juju on That Beat|Zay Hilfigerrr & Zayion McCall|2016|h
Jungle|Broederliefde|2016|nh
La bicicleta|Carlos Vives & Shakira|2016|l
Let Me Love You|DJ Snake|2016|d
Location|Khalid|2016|h
Low Life|Future & The Weeknd|2016|h
Me Too|Meghan Trainor|2016|p
Mercy|Shawn Mendes|2016|p
Monsters|Asking Alexandria|2016|m
Moth into Flame|Metallica|2016|m
No Good|Kaleo|2016|r
No Lie|Sean Paul & Dua Lipa|2016|l
No Money|Galantis|2016|d
Ocean Eyes|Billie Eilish|2016|ipT
One Dance|Drake|2016|h
Ophelia|The Lumineers|2016|pc
Perfect Strangers|Jonas Blue|2016|d
Pink + White|Frank Ocean|2016|h
Pope Is a Rockstar|SALES|2016|iT
Raise Your Horns|Amon Amarth|2016|m
Redbone|Childish Gambino|2016|h
Rip & Tear|Mick Gordon|2016|mG
Rockabye|Clean Bandit|2016|pd
Rotting in Vain|Korn|2016|m
Samen voor altijd|Marco Borsato|2016|n
Say You Won't Let Go|James Arthur|2016|p
Seal the Deal|Volbeat|2016|m
Send My Love (To Your New Lover)|Adele|2016|p
Set It All Free|Scarlett Johansson|2016|fg|Sing
Shield Wall|Amon Amarth|2016|m
Shiny|Jemaine Clement|2016|gfW|Vaiana~Moana
Shiroyama|Sabaton|2016|m
Shout Out to My Ex|Little Mix|2016|py
Side to Side|Ariana Grande|2016|p
Silvera|Gojira|2016|m
Slow Down|Douwe Bob|2016|pe
Sofia|Álvaro Soler|2016|lz
Somebody Else|The 1975|2016|i
Sorry|Kensington|2016|r
Speeltijd|Niels Destadsbader|2016|nb
Square Hammer|Ghost|2016|m
Starboy|The Weeknd|2016|ph
Starving|Hailee Steinfeld|2016|p
Stranded|Gojira|2016|m
Stranger Things|Kyle Dixon & Michael Stein|2016|v
Stranger Things Theme|Kyle Dixon & Michael Stein|2016|v|Stranger Things
Take Me Down|The Pretty Reckless|2016|m
Tears|Clean Bandit & Louisa Johnson|2016|d
The Crown Main Title|Hans Zimmer|2016|v|The Crown
The Devil's Bleeding Crown|Volbeat|2016|m
The Last Stand|Sabaton|2016|m
The Sound|The 1975|2016|i
The Stage|Avenged Sevenfold|2016|m
This Is What You Came For|Calvin Harris|2016|d
Touch|Little Mix|2016|py
Train Wreck|James Arthur|2016|pa
Treat You Better|Shawn Mendes|2016|p
True Colors|Anna Kendrick & Justin Timberlake|2016|gf|Trolls
Try Everything|Shakira|2016|pfglW|Zootropolis~Zootopia
Unstoppable|Sia|2016|p
Vente pa' ca|Ricky Martin|2016|l
Vrouwkes|Snollebollekes|2016|njx
We Don't Talk Anymore|Charlie Puth|2016|p
We Know the Way|Opetaia Foa'i & Lin-Manuel Miranda|2016|Wfg|Vaiana~Moana
Westworld Main Title|Ramin Djawadi|2016|v
Westworld Main Title Theme|Ramin Djawadi|2016|v|Westworld
What's the Pressure|Laura Tesoro|2016|pbe
Work|Rihanna|2016|hl
Work from Home|Fifth Harmony|2016|py
You Don't Know Me|Jax Jones|2016|d
You're Welcome|Dwayne Johnson|2016|fgW|Vaiana~Moana
Zij weet het|Tino Martin|2016|nj
Zo bijzonder|Kinderen voor Kinderen|2016|ng
Hold Up|Beyoncé|2016|h
Famous|Kanye West|2016|h
Controlla|Drake|2016|h
I Fall Apart|Post Malone|2016|h
Caroline|Aminé|2016|h
Broccoli|DRAM|2016|h
Ushuaia|K3|2016|nbg
Lux|Bazart|2016|nb
Nacht|Bazart|2016|nb
Voodoo|Bazart|2016|nb
Howling at the Moon|Milow|2016|pb
Beautiful Life|Lost Frequencies|2016|db
Work It Out|Netsky|2016|db
Dark Necessities|Red Hot Chili Peppers|2016|r
Burn the Witch|Radiohead|2016|i
Waste a Moment|Kings of Leon|2016|r
On Hold|The xx|2016|i
Humble and Kind|Tim McGraw|2016|c
Hurricane|Luke Combs|2016|c
Duele el corazón|Enrique Iglesias|2016|l
Reggaetón lento (Bailemos)|CNCO|2016|l
Looking Down the Barrel of Today|Hatebreed|2016|m
Pisces|Jinjer|2016|m
T-shirt van Metallica|Fleddy Melculy|2016|mnb
Never Be Like You|Flume|2016|d
Say It|Flume|2016|d
Cold Little Heart|Michael Kiwanuka|2016|s
Love & Hate|Michael Kiwanuka|2016|s
Waves|Dean Lewis|2016|p
September Song|JP Cooper|2016|p
Shelter|Porter Robinson & Madeon|2016|d
Cranes in the Sky|Solange|2016|s
Come Down|Anderson .Paak|2016|h
Love$ick|Mura Masa & A$AP Rocky|2016|d
What If I Go?|Mura Masa|2016|d
Blue Lights|Jorja Smith|2016|s
Kerala|Bonobo|2016|d
Drinkee|Sofi Tukker|2016|d
Where's My Love|SYML|2016|i
Doing It to Death|The Kills|2016|r
7|Catfish and the Bottlemen|2016|i
I'm in Control|AlunaGeorge & Popcaan|2016|d
Glowed Up|Kaytranada & Anderson .Paak|2016|s
Holding On|Gregory Porter|2016|s
Legend Has It|Run the Jewels|2016|h
You Need Me|Black Coffee & Maphorisa & Shekhinah|2016|d
Rave After Rave|W&W|2016|d
Just Hold On|Steve Aoki & Louis Tomlinson|2016|d
Sing Me to Sleep|Alan Walker|2016|d
Hear Me Now|Alok, Bruno Martini & Zeeba|2016|d
Good Grief|Bastille|2016|i
Magnetised|Tom Odell|2016|p
Life Itself|Glass Animals|2016|i
Cleopatra|The Lumineers|2016|i
Stay a While|Dimitri Vegas & Like Mike|2016|d
Final Song|MØ|2016|p
Bad Habits|The Last Shadow Puppets|2016|i
Aviation|The Last Shadow Puppets|2016|i
Miracle Aligner|The Last Shadow Puppets|2016|i
Kodama|Alcest|2016|m
Prophets of Rage|Prophets of Rage|2016|m
Amigo|Chef'Special|2016|p
Cutting Shapes|Don Diablo|2016|d
Great Spirit|Armin van Buuren, Vini Vici & Hilight Tribe|2016|d
Winter Bane|Abbath|2016|m
THat Part|ScHoolboy Q & Kanye West|2016|h
Canopée|Polo & Pan|2016|d
Devastated|Joey Bada$$|2016|h
DKR|Booba|2016|hq
Humanoïde|Nekfeu|2016|hq
Virile|The Blaze|2016|d
Tchoin|Kaaris|2016|hq
Swang|Rae Sremmurd|2016|h
Drag Me to Hell|Lord of the Lost|2016|m
Oracle|Timmy Trumpet|2016|d
Purple Noise|Boris Brejcha|2016|d
Be Mine|Ofenbach|2016|d
Summer on You|Sam Feldt & Lucas & Steve|2016|d
UK|Dimension|2016|d
i hate u, i love u|gnash & Olivia O'Brien|2016|p
Devil Inside Me|Frank Carter & The Rattlesnakes|2016|P
Free Tibet|Vini Vici & Hilight Tribe|2016|d
This Girl|Kungs & Cookin' on 3 Burners|2016|d
Don't You Know|Kungs & Jamie N Commons|2016|d
Places|Martin Solveig & Ina Wroldsen|2016|d
A Million Dreams|Ziv Zaifman, Hugh Jackman & Michelle Williams|2017|f|The Greatest Showman
Alleen|Lil Kleine|2017|nh
Amar pelos dois|Salvador Sobral|2017|pe
Amsterdam|Nothing But Thieves|2017|r
Apocalypse|Cigarettes After Sex|2017|i
Attention|Charlie Puth|2017|p
Bad at Love|Halsey|2017|p
Bad Liar|Selena Gomez|2017|p
Basique|Orelsan|2017|q
Believer|Imagine Dragons|2017|rip
Beuk de ballen uit de boom|Snollebollekes|2017|njx
Bodak Yellow|Cardi B|2017|h
Body Like a Back Road|Sam Hunt|2017|c
Born for Greatness|Papa Roach|2017|m
Bruises|Lewis Capaldi|2017|p
Castle on the Hill|Ed Sheeran|2017|p
Chained to the Rhythm|Katy Perry|2017|p
Ciao Adios|Anne-Marie|2017|p
City Lights|Blanche|2017|pbe
Cola|CamelPhat & Elderbrook|2017|d
Despacito|Luis Fonsi|2017|pxzl
Dig Down|Muse|2017|ri
Don't Delete the Kisses|Wolf Alice|2017|i
Doomsday|Architects|2017|m
Energie|Ronnie Flex & Frenna|2017|nh
Evermore|Josh Groban|2017|Wfg|Belle en het Beest~Beauty and the Beast
Feed the Machine|Nickelback|2017|m
Feel It Still|Portugal. The Man|2017|riz
Feels|Calvin Harris|2017|d
Felices los 4|Maluma|2017|l
Galway Girl|Ed Sheeran|2017|pc
Gone Away|Five Finger Death Punch|2017|m
Green Light|Lorde|2017|pi
Habiba|Boef|2017|nh
Habibi|Tamino|2017|ib
Havana|Camila Cabello|2017|plz
Heavy|Linkin Park|2017|m
Herzbeben|Helene Fischer|2017|xj
Hey Mamma|SunStroke Project|2017|pe
Highway Tune|Greta Van Fleet|2017|r
How Does a Moment Last Forever|Céline Dion|2017|Wfg|Belle en het Beest~Beauty and the Beast
HUMBLE.|Kendrick Lamar|2017|h
Issues|Julia Michaels|2017|p
It Ain't Me|Kygo|2017|d
Jump Up, Super Star!|Kate Higgins|2017|pG
K.|Cigarettes After Sex|2017|i
Krantenwijk|Lil Kleine & Boef|2017|nh
La loi de Murphy|Angèle|2017|qb
Legends Never Die|Against the Current|2017|rG
Lights and Shadows|O'G3NE|2017|pe
Lights Out|Royal Blood|2017|r
Little Dark Age|MGMT|2017|iT
Look What You Made Me Do|Taylor Swift|2017|p
Love Tonight|Shouse|2017|d
Loving Is Easy|Rex Orange County|2017|i
Malibu|Miley Cyrus|2017|p
Mask Off|Future|2017|h
Mi Gente|J Balvin|2017|dzl
Million Eyes|Loïc Nottet|2017|pb
Monster|Starset|2017|m
Motion Sickness|Phoebe Bridgers|2017|i
Mwaka Moon|Kalash & Damso|2017|qh
New Rules|Dua Lipa|2017|p
Occidentali's Karma|Francesco Gabbani|2017|pe
Paris|The Chainsmokers|2017|p
Perfect|Ed Sheeran|2017|pa
Remember Me|Miguel|2017|fgW|Coco
Rewrite the Stars|Zac Efron & Zendaya|2017|f|The Greatest Showman
rockstar|Post Malone|2017|h
Run|Foo Fighters|2017|ri
Rx (Medicate)|Theory of a Deadman|2017|r
Safari Song|Greta Van Fleet|2017|r
Santa's Coming for Us|Sia|2017|pk
Scared to Be Lonely|Martin Garrix|2017|d
Shape of You|Ed Sheeran|2017|p
Sharp Edges|Linkin Park|2017|r
Show Yourself|Mastodon|2017|m
Sign of the Times|Harry Styles|2017|p
Slide|Calvin Harris|2017|d
Snowman|Sia|2017|pk
So Real|Oscar and the Wolf|2017|ib
Something Just Like This|The Chainsmokers|2017|pd
Sorry|Nothing But Thieves|2017|r
Sorry Not Sorry|Demi Lovato|2017|p
Springen nondeju|Snollebollekes|2017|njx
Stay|Zedd & Alessia Cara|2017|d
Steambreather|Mastodon|2017|m
Sunflower|Rex Orange County|2017|i
Symphony|Clean Bandit|2017|d
Súbeme la radio|Enrique Iglesias|2017|l
That's What I Like|Bruno Mars|2017|p
The Greatest Show|Hugh Jackman|2017|f|The Greatest Showman
The Way You Used to Do|Queens of the Stone Age|2017|r
There's Nothing Holdin' Me Back|Shawn Mendes|2017|p
This Is Me|Keala Settle|2017|f|The Greatest Showman
Thunder|Imagine Dragons|2017|rip
Too Good at Goodbyes|Sam Smith|2017|p
Truth Hurts|Lizzo|2017|p
Un Poco Loco|Anthony Gonzalez|2017|fgW|Coco
Verover mij|Niels Destadsbader|2017|nb
Walk on Water|Thirty Seconds to Mars|2017|r
Ways to Be Wicked|Dove Cameron, Cameron Boyce, Booboo Stewart & Sofia Carson|2017|Wvg|Descendants
What About Us|P!nk|2017|p
Whatever It Takes|Imagine Dragons|2017|ri
Without You|Avicii|2017|da
Wolves|Selena Gomez & Marshmello|2017|p
XO Tour Llif3|Lil Uzi Vert|2017|h
Zoutelande|BLØF|2017|nb
Échame la culpa|Luis Fonsi & Demi Lovato|2017|l
River|Eminem & Ed Sheeran|2017|h
Passionfruit|Drake|2017|h
DNA|Kendrick Lamar|2017|h
Loyalty|Kendrick Lamar & Rihanna|2017|h
Love|Kendrick Lamar|2017|h
Stir Fry|Migos|2017|h
Jocelyn Flores|XXXTentacion|2017|h
Gucci Gang|Lil Pump|2017|h
Good Old Days|Macklemore & Kesha|2017|h
Pina Colada|K3|2017|nbg
Fever|Oscar and the Wolf|2017|ib
Breathing|Oscar and the Wolf|2017|ib
Cigar|Tamino|2017|ib
Crazy|Lost Frequencies & Zonderling|2017|db
Complicated|Dimitri Vegas & Like Mike|2017|db
The Man|The Killers|2017|i
Everything Now|Arcade Fire|2017|i
Love|Lana Del Rey|2017|ia
Pretty Girl|Clairo|2017|i
Never Enough|Loren Allred|2017|f|The Greatest Showman
Macarena|Damso|2017|qbh
Song #3|Stone Sour|2017|m
Mexico|Alestorm|2017|mx
Live Outside|Enter Shikari|2017|iP
Magnificent (She Says)|Elbow|2017|i
Wall of Glass|Liam Gallagher|2017|i
For What It's Worth|Liam Gallagher|2017|i
Leave a Light On|Tom Walker|2017|p
Just You and I|Tom Walker|2017|p
Don't Kill My Vibe|Sigrid|2017|p
Strangers|Sigrid|2017|p
See You Again|Tyler, the Creator & Kali Uchis|2017|h
Don't Take the Money|Bleachers|2017|i
Fireworks|First Aid Kit|2017|i
Lemon|N.E.R.D & Rihanna|2017|h
Overnight|Parcels|2017|i
On My Mind|Jorja Smith & Preditah|2017|d
Best Friend|Sofi Tukker, NERVO, The Knocks & Alisa Ueno|2017|d
Glue|Bicep|2017|d
I Like Me Better|Lauv|2017|p
Paris in the Rain|Lauv|2017|p
The Joke|Brandi Carlile|2017|c
More Than You Know|Axwell Λ Ingrosso|2017|d
Dreamer|Axwell Λ Ingrosso & Trevor Guthrie|2017|d
The Spectre|Alan Walker|2017|d
There for You|Martin Garrix & Troye Sivan|2017|d
Skin|Rag'n'Bone Man|2017|p
Kitty Kitty|De Staat|2017|r
A Solitary Reign|Amenra|2017|mb
Unfuck the World|Prophets of Rage|2017|m
Living on the 110|Prophets of Rage|2017|m
Nicotine|Chef'Special|2017|p
How Did We Get So Dark?|Royal Blood|2017|r
Bellyache|Billie Eilish|2017|p
Paralyzed|Imminence|2017|m
Blind and Frozen|Beast in Black|2017|m
Big Fish|Vince Staples|2017|h
Plain Jane|A$AP Ferg|2017|h
Dark Knight Dummo|Trippie Redd & Travis Scott|2017|h
Shade|IAMDDB|2017|h
Tadow|FKJ & Masego|2017|s
Nanã|Polo & Pan|2017|d
Land of the Free|Joey Bada$$|2017|h
Yeux disent|Lomepal|2017|hq
Fire|Beth Ditto|2017|i
Territory|The Blaze|2017|d
Réseaux|Niska|2017|hq
Salé|Niska|2017|hq
Mosaïque solitaire|Damso|2017|hq
Tout va bien|Orelsan|2017|hq
La pluie|Orelsan & Stromae|2017|hq
Gemini|The Night Flight Orchestra|2017|r
Body|Loud Luxury & Brando|2017|d
Grey|Kölsch|2017|d
Katchi|Ofenbach & Nick Waterhouse|2017|d
Up Till Dawn (On the Move)|Lucas & Steve|2017|d
Cloud 9|Dimension|2017|d
1-800-273-8255|Logic, Alessia Cara & Khalid|2017|h
Voices|Motionless in White|2017|m
Lullaby|Frank Carter & The Rattlesnakes|2017|P
OK|Robin Schulz & James Blunt|2017|d
Mama|Jonas Blue & William Singe|2017|d
More Than Friends|James Hype & Kelli-Leigh|2017|d
Let Me Go|Hailee Steinfeld, Alesso & Florida Georgia Line|2017|p
2002|Anne-Marie|2018|p
A Matter of Time|Sennek|2018|ebp
All Out Life|Slipknot|2018|m
Alone|Whispering Sons|2018|ib
Als het avond is|Suzan & Freek|2018|na
Always Remember Us This Way|Lady Gaga|2018|f|A Star Is Born
Are You Ready|Disturbed|2018|m
Atje voor de sfeer|René Karst|2018|njx
Back to You|Selena Gomez|2018|p
Bad Liar|Imagine Dragons|2018|ri
Beautiful Crazy|Luke Combs|2018|c
Bella ciao|El Profesor|2018|lxv|La Casa de Papel
Better Now|Post Malone|2018|p
Blah Blah Blah|Armin van Buuren|2018|d
Blue on Black|Five Finger Death Punch|2018|m
Bluey Theme Tune|Joff Bush|2018|vgG|Bluey
Body Talks|The Struts|2018|r
Bulletproof|Godsmack|2018|m
Calma|Pedro Capó|2018|l
Copines|Aya Nakamura|2018|q
Cordula Grün|Josh.|2018|xj
Crab Rave|Noisestorm|2018|dG
Cut My Lip|Twenty One Pilots|2018|ri
Dance Macabre|Ghost|2018|m
Danny Nedelko|IDLES|2018|r
DDU-DU DDU-DU|BLACKPINK|2018|py
De wereld is van jou|Nielson & Ali B|2018|n
Demons Are a Girl's Best Friend|Powerwolf|2018|m
Devil|Shinedown|2018|r
Djadja|Aya Nakamura|2018|q
Dura|Daddy Yankee|2018|l
Duurt te lang|Davina Michelle|2018|n
Ellie|Regi & Jake Reese|2018|bd
Falling|Trevor Daniel|2018|pT
Feest waarvan ik morgen niks meer weet|Snollebollekes|2018|njx
Fever|Balthazar|2018|ib
Fire & Forgive|Powerwolf|2018|m
Firepower|Judas Priest|2018|m
Friends|Marshmello|2018|p
Fuego|Eleni Foureira|2018|pe
Girls like You|Maroon 5 & Cardi B|2018|p
God's Plan|Drake|2018|h
Grip|Bazart|2018|nb
Happier|Marshmello|2018|dp
Hereafter|Architects|2018|m
High Hopes|Panic! at the Disco|2018|p
High on Life|Martin Garrix|2018|d
Horizon|Tourist LeMC|2018|nbh
I Like It|Cardi B|2018|hl
IDGAF|Dua Lipa|2018|p
IJskoud|Nielson|2018|n
Ik ben een kleine zebra|Juf Roos|2018|gn
In My Blood|Shawn Mendes|2018|p
In My Feelings|Drake|2018|h
Incense & Iron|Powerwolf|2018|m
La cintura|Álvaro Soler|2018|l
La Grenade|Clara Luciani|2018|q
La Thune|Angèle|2018|pb
Later als ik groot ben|Tino Martin|2018|nj
Lente in mijn hart|Niels Destadsbader|2018|nb
Lil Craney|Kraantje Pappie|2018|nh
Losing It|Fisher|2018|d
Lovely|Billie Eilish & Khalid|2018|piT
Lucid Dreams|Juice WRLD|2018|h
Malamente|Rosalía|2018|l
Mama Laudaaa|Almklausi & Specktakel|2018|jx
Mantra|Bring Me the Horizon|2018|m
Mo Bamba|Sheck Wes|2018|h
Natural|Imagine Dragons|2018|ri
Never Be the Same|Camila Cabello|2018|pl
Never Fight a Man with a Perm|IDLES|2018|r
No Tears Left to Cry|Ariana Grande|2018|p
Old Town Road|Lil Nas X|2018|hT
One Kiss|Calvin Harris|2018|d
Outlaw in 'Em|Waylon|2018|pe
Paradise|George Ezra|2018|c
Prey|Parkway Drive|2018|m
Promises|Calvin Harris & Sam Smith|2018|d
Rainbow|Kacey Musgraves|2018|c
Ramenez la coupe à la maison|Vegedream|2018|qx
Rats|Ghost|2018|m
Remember When|Bad Wolves|2018|m
Rise|League of Legends|2018|dG
Shallow|Lady Gaga|2018|pfa|A Star Is Born
Shotgun|George Ezra|2018|pzc
SICKO MODE|Travis Scott|2018|h
Slow Burn|Kacey Musgraves|2018|c
Solo|Clean Bandit|2018|d
Someone You Loved|Lewis Capaldi|2018|p
Speechless|Dan + Shay|2018|c
Spijt|Tourist LeMC|2018|nbh
Succession (Main Title Theme)|Nicholas Britell|2018|v|Succession
Succession Main Title Theme|Nicholas Britell|2018|v
Sunflower|Post Malone|2018|hf|Spider-Man: Into the Spider-Verse
Sweet but Psycho|Ava Max|2018|p
Ta reine|Angèle|2018|pb
Taki Taki|DJ Snake|2018|dl
Tequila|Dan + Shay|2018|c
Thank U, Next|Ariana Grande|2018|p
The Middle|Zedd, Maren Morris & Grey|2018|d
The Mountain|Three Days Grace|2018|m
The Reckoning|Within Temptation|2018|m
These Days|Rudimental|2018|d
This Is America|Childish Gambino|2018|h
Tout oublier|Angèle|2018|pbq
Toy|Netta|2018|pe
Uncomfortable|Halestorm|2018|m
When the Curtain Falls|Greta Van Fleet|2018|r
Whiskey Glasses|Morgan Wallen|2018|c
Without Me|Halsey|2018|p
Zombie|Bad Wolves|2018|m
Nice for What|Drake|2018|h
Nonstop|Drake|2018|h
All the Stars|Kendrick Lamar & SZA|2018|f|Black Panther
Pray for Me|The Weeknd & Kendrick Lamar|2018|f|Black Panther
Psycho|Post Malone|2018|h
Wow|Post Malone|2018|h
All Girls Are the Same|Juice WRLD|2018|h
Sad!|XXXTentacion|2018|h
Moonlight|XXXTentacion|2018|h
Level Up|Ciara|2018|h
Luka Luna|K3|2018|nbg
Onderweg|Bazart|2018|nb
Romantic|Hooverphonic|2018|ib
Entertainment|Balthazar|2018|ib
Indigo Night|Tamino|2018|ib
On Fire|Loïc Nottet|2018|pb
Melody|Lost Frequencies & James Blunt|2018|db
Pressure|Muse|2018|i
Four Out of Five|Arctic Monkeys|2018|i
Hunger|Florence + the Machine|2018|i
Love It If We Made It|The 1975|2018|i
Nobody|Mitski|2018|i
Washing Machine Heart|Mitski|2018|i
X (Equis)|Nicky Jam & J Balvin|2018|l
Baila conmigo|Dayvi & Víctor Cárdenas|2018|l
Mía|Bad Bunny & Drake|2018|l
Monsters|Shinedown|2018|m
Do Your Worst|Rival Sons|2018|r
What It Is|Jonathan Davis|2018|m
New Light|John Mayer|2018|p
Power Over Me|Dermot Kennedy|2018|p
Be Alright|Dean Lewis|2018|p
we fell in love in october|girl in red|2018|i
Praise the Lord (Da Shine)|A$AP Rocky|2018|h
Yuve Yuve Yu|The HU|2018|m
Wolf Totem|The HU|2018|m
Drunk Drunk Drunk|Claptone|2018|d
Bubblin|Anderson .Paak|2018|h
Tieduprightnow|Parcels|2018|i
There's a Reason Why (I Never Returned Your Calls)|Blossoms|2018|i
Make Me Feel|Janelle Monáe|2018|s
Drive|Black Coffee & David Guetta|2018|d
Ocean|Martin Garrix & Khalid|2018|d
I'm a Mess|Bebe Rexha|2018|p
Quarter Past Midnight|Bastille|2018|i
SLOW DANCING IN THE DARK|Joji|2018|p
Jackie Chan|Tiësto, Dzeko, Preme & Post Malone|2018|d
when the party's over|Billie Eilish|2018|p
You Should See Me in a Crown|Billie Eilish|2018|p
Black Flame|Bury Tomorrow|2018|m
Désaccordé|Vald|2018|hq
Taking a Walk|Trippie Redd|2018|h
King's Dead|Jay Rock, Kendrick Lamar, Future & James Blake|2018|h
Win|Jay Rock|2018|h
Trop beau|Lomepal|2018|hq
1000°C|Lomepal & Roméo Elvis|2018|hq
Heaven|The Blaze|2018|d
Queens|The Blaze|2018|d
Smog|Damso|2018|hq
In My Mind|Dynoro & Gigi D'Agostino|2018|d
Throw Them to the Lions|Tremonti|2018|m
Krigsgaldr|Heilung|2018|m
Year of the Tiger|Myles Kennedy|2018|r
Crowbar|Frank Carter & The Rattlesnakes|2018|P
My Own Grave|As I Lay Dying|2018|m
Rise|Jonas Blue & Jack & Jack|2018|d
Can't Bring Me Down|Quintino|2018|d
(I'm Gonna) Love Me Again|Elton John & Taron Egerton|2019|f|Rocketman
10,000 Hours|Dan + Shay & Justin Bieber|2019|c
7 Rings|Ariana Grande|2019|p
A Whole New World|ZAYN & Zhavia Ward|2019|Wfg|Aladdin
Adore You|Harry Styles|2019|p
All for Us|Labrinth & Zendaya|2019|v|Euphoria
Arcade|Duncan Laurence|2019|pe
Astronaut in the Ocean|Masked Wolf|2019|hT
Ausländer|Rammstein|2019|m
Bad Guy|Billie Eilish|2019|piT
Balance ton quoi|Angèle|2019|pbq
Banana|Conkarah & Shaggy|2019|lT
Before You Go|Lewis Capaldi|2019|p
Bismarck|Sabaton|2019|m
Blauwe dag|Suzan & Freek|2019|n
Blinding Lights|The Weeknd|2019|ptT
Boy with Luv|BTS & Halsey|2019|py
Breaking Me|Topic|2019|d
Callaíta|Bad Bunny|2019|l
Car's Outside|James Arthur|2019|pa
Changes|Balthazar|2019|ib
Christmas Tree Farm|Taylor Swift|2019|pk
Circles|Post Malone|2019|ph
Colors|Black Pumas|2019|s
Con altura|Rosalía & J Balvin|2019|l
Con Calma|Daddy Yankee|2019|dzl
Cruel Summer|Taylor Swift|2019|pz
Dance Monkey|Tones and I|2019|pozT
Dancing with a Stranger|Sam Smith|2019|p
Deutschland|Rammstein|2019|m
Devil Trigger|Casey Edwards|2019|mG
Don't Start Now|Dua Lipa|2019|pd
everything i wanted|Billie Eilish|2019|pi
Father of All...|Green Day|2019|Pri
Fear Inoculum|Tool|2019|m
Fields of Verdun|Sabaton|2019|m
Flou|Angèle|2019|qb
Golden|Harry Styles|2019|p
Graveyard|Halsey|2019|p
Gurenge|LiSA|2019|vG
Hatrið mun sigra|Hatari|2019|me
Higher Love|Kygo|2019|d
Hij is van mij|Kris Kross Amsterdam & Maan & Tabitha|2019|n
Hoe het danst|Marco Borsato|2019|nd
Hou vast|Tabitha|2019|n
Hypersonic Missiles|Sam Fender|2019|i
I Don't Care|Ed Sheeran|2019|p
ily (i love you baby)|Surf Mesa & Emilee|2019|d
Into the Unknown|Idina Menzel|2019|fgW|Frozen 2
Jerusalema|Master KG|2019|lx
Juice|Lizzo|2019|s
Kill This Love|BLACKPINK|2019|py
Killing Me Slowly|Bad Wolves|2019|m
Kiss the Go-Goat|Ghost|2019|m
Last Day Under the Sun|Volbeat|2019|m
Lay-la|Hamza|2019|qbh
Legendary|Skillet|2019|m
Like-Me|#LikeMe|2019|gnb
Lose You to Love Me|Selena Gomez|2019|p
Losing My Mind|Falling in Reverse|2019|m
Lost in the Woods|Jonathan Groff|2019|Wfg|Frozen 2
Lottery (Renegade)|K CAMP|2019|hT
Love Nwantiti (Ah Ah Ah)|CKay|2019|lhT
Lover|Taylor Swift|2019|pa
Malade|Roméo Elvis|2019|qbh
Maniac|Conan Gray|2019|pT
Mary on a Cross|Ghost|2019|m
ME!|Taylor Swift|2019|p
Memories|Maroon 5|2019|p
Numb|Dotan|2019|i
Old Town Road|Lil Nas X & Billy Ray Cyrus|2019|ch
Onder ons|Bazart & Eefje de Visser|2019|nb
Oui ou non|Angèle|2019|qb
PA PA YA!!|BABYMETAL|2019|m
Parents|Yungblud|2019|Pr
Piece of Your Heart|Meduza|2019|d
Pneuma|Tool|2019|m
Pookie|Aya Nakamura|2019|q
Popular Monster|Falling in Reverse|2019|m
Puppe|Rammstein|2019|m
Radio|Rammstein|2019|m
Reünie|Snelle|2019|nh
Ride It|Regard|2019|d
Roller|Apache 207|2019|xj
Roses (Imanbek Remix)|SAINt JHN|2019|d
Roxanne|Arizona Zervas|2019|hT
Running with the Wolves|AURORA|2019|f|Wolfwalkers
Señorita|Shawn Mendes|2019|plz
Show Yourself|Idina Menzel & Evan Rachel Wood|2019|gfW|Frozen 2
Sofia|Clairo|2019|i
Soldi|Mahmood|2019|pel
Solway Firth|Slipknot|2019|m
Some Say|Nea|2019|p
Some Things Never Change|Kristen Bell|2019|Wfg|Frozen 2
Sorry|Joel Corry|2019|d
SOS|Avicii|2019|d
Speechless|Naomi Scott|2019|Wfg|Aladdin
Spirit|Beyoncé|2019|Wfg|De Leeuwenkoning~The Lion King
Spirit in the Sky|KEiiNO|2019|pe
Sterrenstof|Niels Destadsbader|2019|nb
Sucker|Jonas Brothers|2019|py
Supalonely|BENEE|2019|pT
Supernova|Within Temptation|2019|m
Talk|Khalid|2019|h
The Attack of the Dead Men|Sabaton|2019|m
The Bones|Maren Morris|2019|c
The Box|Roddy Ricch|2019|h
The Mandalorian|Ludwig Göransson|2019|v|The Mandalorian
The Red Baron|Sabaton|2019|m
Toss a Coin to Your Witcher|Joey Batey|2019|v|The Witcher
Tusa|Karol G & Nicki Minaj|2019|l
Under the Influence|Chris Brown|2019|hT
Unsainted|Slipknot|2019|m
Vroeger|Kris Kross Amsterdam|2019|nx
Watermelon Sugar|Harry Styles|2019|pzT
You Need to Calm Down|Taylor Swift|2019|p
Zo kan het dus ook|Maan|2019|n
Zo ver weg|Regi & Milo Meskens|2019|nbd
Middle Child|J. Cole|2019|h
Highest in the Room|Travis Scott|2019|h
Goodbyes|Post Malone|2019|h
Bandit|Juice WRLD|2019|h
Robbery|Juice WRLD|2019|h
Suge|DaBaby|2019|h
Ransom|Lil Tecca|2019|h
Instagram|Dimitri Vegas & Like Mike, David Guetta & Daddy Yankee|2019|db
Orphans|Coldplay|2019|p
Borderline|Tame Impala|2019|i
Doin' Time|Lana Del Rey|2019|i
Bags|Clairo|2019|i
Heartless|The Weeknd|2019|p
The Man|Taylor Swift|2019|p
Falling|Harry Styles|2019|pa
Lights Up|Harry Styles|2019|p
Treat People with Kindness|Harry Styles|2019|p
Hold Me While You Wait|Lewis Capaldi|2019|pa
Those Eyes|New West|2019|ia
Heading South|Zach Bryan|2019|c
Tutu|Camilo & Pedro Capó|2019|l
Mistakes Like Fractures|Knocked Loose|2019|m
War|Brutus|2019|mb
Once|Liam Gallagher|2019|i
Outnumbered|Dermot Kennedy|2019|p
Vossi Bop|Stormzy|2019|h
EARFQUAKE|Tyler, the Creator|2019|h
Ottolenghi|Loyle Carner & Jordan Rakei|2019|h
Be Honest|Jorja Smith & Burna Boy|2019|s
Purple Hat|Sofi Tukker|2019|d
Sugar|BROCKHAMPTON|2019|h
Mean It|Lauv & LANY|2019|p
Longshot|Catfish and the Bottlemen|2019|i
Venom|Little Simz|2019|h
Strange|Celeste|2019|s
All Around the World (La La La)|R3HAB & A Touch of Class|2019|d
On My Way|Alan Walker, Sabrina Carpenter & Farruko|2019|d
Turn Me On|Riton & Oliver Heldens|2019|d
Boys in the Better Land|Fontaines D.C.|2019|i
Harmony Hall|Vampire Weekend|2019|i
Rave on Time|Charlotte de Witte|2019|d
My Honest Face|Inhaler|2019|i
Bury a Friend|Billie Eilish|2019|p
Hootsforce|Gloryhammer|2019|m
Diggy Diggy Hole|Wind Rose|2019|mxT
From Hell with Love|Beast in Black|2019|m
Salted Caramel Ice Cream|Metronomy|2019|i
Médicament|Niska & Booba|2019|hq
On the Top|Jinjer|2019|m
Gravity|Boris Brejcha & Laura Korinth|2019|d
Post Malone|Sam Feldt & RANI|2019|d
Homicide|Logic & Eminem|2019|h
Another Life|Motionless in White|2019|m
Bow Down|I Prevail|2019|m
Hurricane|I Prevail|2019|m
Norupo|Heilung|2019|m
Lose Control|Meduza, Becky Hill & Goodboys|2019|d
17 miljoen mensen|Davina Michelle & Snelle|2020|n
34+35|Ariana Grande|2020|p
A Hero's Death|Fontaines D.C.|2020|r
Alone in a Room|Asking Alexandria|2020|m
Als ik je weer zie|Thomas Acda & Paul de Munnik & Maan & Typhoon|2020|n
Angels Like You|Miley Cyrus|2020|p
Animals|Architects|2020|m
August|Taylor Swift|2020|pc
Bande organisée|Jul & SCH & Naps|2020|qh
Bang!|AJR|2020|pi
Bloody Valentine|Machine Gun Kelly|2020|Pr
Blueberry Faygo|Lil Mosey|2020|h
Break My Heart|Dua Lipa|2020|p
Break Up Song|Little Mix|2020|py
Bury the Light|Casey Edwards|2020|mG
cardigan|Taylor Swift|2020|p
Catastrophist|Trivium|2020|m
Come & Go|Juice WRLD & Marshmello|2020|h
Control|Zoe Wees|2020|p
Daisies|Katy Perry|2020|p
De overkant|Suzan & Freek & Snelle|2020|n
Death Bed (Coffee for Your Head)|Powfu & beabadoobee|2020|hT
Death by Rock and Roll|The Pretty Reckless|2020|m
Diamonds|Sam Smith|2020|p
Dit is wat mijn mama zei|Metejoor|2020|nb
Door de wind|Miss Montreal|2020|n
Dynamite|BTS|2020|py
Dákiti|Bad Bunny & Jhay Cortez|2020|l
Entertain You|Within Temptation|2020|m
Exile|Taylor Swift & Bon Iver|2020|pc
Fever|Dua Lipa & Angèle|2020|pb
For the Night|Pop Smoke, Lil Baby & DaBaby|2020|h
Genesis|Deftones|2020|m
Giants|Dermot Kennedy|2020|p
Godzilla|Eminem|2020|h
Good Days|SZA|2020|hT
Goud|Suzan & Freek|2020|n
Hawái|Maluma|2020|l
Head & Heart|Joel Corry|2020|d
Heat Waves|Glass Animals|2020|piT
Heather|Conan Gray|2020|pT
Holy|Justin Bieber & Chance the Rapper|2020|p
Holy Roller|Spiritbox|2020|m
How You Like That|BLACKPINK|2020|py
Hypa Hypa|Electric Callboy|2020|mx
Hypnotized|Purple Disco Machine|2020|d
Ice Cream|BLACKPINK & Selena Gomez|2020|py
In Your Eyes|The Weeknd|2020|p
Intentions|Justin Bieber & Quavo|2020|p
Is Everybody Going Crazy?|Nothing But Thieves|2020|r
Kings & Queens|Ava Max|2020|p
Kingslayer|Bring Me the Horizon & BABYMETAL|2020|m
Kom wat dichterbij|Regi & Jake Reese & OT|2020|nbd
Kyoto|Phoebe Bridgers|2020|i
Lasting Lover|Sigala & James Arthur|2020|d
Laugh Now Cry Later|Drake|2020|h
Laxed (Siren Beat)|Jawsh 685|2020|hT
Lemonade|Internet Money, Gunna, Don Toliver & NAV|2020|h
Let's Love|David Guetta & Sia|2020|d
Levitating|Dua Lipa|2020|pdzT
Life Goes On|BTS|2020|py
Lighter|Nathan Dawe & KSI|2020|d
Lonely|Justin Bieber & benny blanco|2020|p
Lonely|Joel Corry|2020|d
Looking for Me|Paul Woolford, Diplo & Kareen Lomax|2020|d
Loyal Brave True|Christina Aguilera|2020|Wfg|Mulan
Mad at Disney|salem ilese|2020|pT
Medication|Yungblud|2020|r
Mee naar boven|Niels Destadsbader & Regi|2020|nb
Midnight|Alesso & Liam Payne|2020|d
Midnight Sky|Miley Cyrus|2020|p
Miss Wanna Be|Regi & Jake Reese & OT|2020|bd
Monster|Shawn Mendes & Justin Bieber|2020|p
Monsters|All Time Low|2020|Pr
Mood|24kGoldn|2020|hp
My Ex's Best Friend|Machine Gun Kelly & blackbear|2020|Pr
My Head & My Heart|Ava Max|2020|pd
Más más más|Rolf Sanchez|2020|nl
No Time to Die|Billie Eilish|2020|pfi|James Bond: No Time to Die
Noise|Nightwish|2020|m
Nu wij niet meer praten|Jaap Reesema & Pommelien Thijs|2020|nb
Obey|Bring Me the Horizon|2020|m
ON|BTS|2020|py
Ordinary Man|Ozzy Osbourne|2020|m
Paradise|Meduza & Dermot Kennedy|2020|d
Parasite Eve|Bring Me the Horizon|2020|m
Physical|Dua Lipa|2020|p
Pink Pony Club|Chappell Roan|2020|pT
positions|Ariana Grande|2020|p
Prisoner|Miley Cyrus & Dua Lipa|2020|pr
Rain on Me|Lady Gaga|2020|pd
Rare|Selena Gomez|2020|p
Rockstar|DaBaby|2020|h
Savage|Megan Thee Stallion|2020|h
Savage Love (Laxed – Siren Beat)|Jawsh 685|2020|pT
Save Your Tears|The Weeknd|2020|p
Say So|Doja Cat|2020|phT
Secrets|Regard & RAYE|2020|d
Shame Shame|Foo Fighters|2020|ri
Shot in the Dark|AC/DC|2020|m
Smoorverliefd|Snelle|2020|nh
Sour Candy|Lady Gaga & BLACKPINK|2020|p
Stupid Love|Lady Gaga|2020|p
Sweet Melody|Little Mix|2020|py
Take You Dancing|Jason Derulo|2020|pd
Ted Lasso Theme|Marcus Mumford|2020|v|Ted Lasso
The Business|Tiësto|2020|d
The Only Thing They Fear Is You|Mick Gordon|2020|mG
Therefore I Am|Billie Eilish|2020|pi
Think About Things|Daði Freyr|2020|pe
Tick Tock|Clean Bandit & Mabel|2020|pd
Toosie Slide|Drake|2020|hT
Un Día (One Day)|J Balvin, Dua Lipa, Bad Bunny & Tainy|2020|l
Use My Voice|Evanescence|2020|m
WAP|Cardi B & Megan Thee Stallion|2020|h
What You Know Bout Love|Pop Smoke|2020|hT
Whats Poppin|Jack Harlow|2020|h
Willow|Taylor Swift|2020|pc
Wishing Well|Juice WRLD|2020|h
Without You|The Kid LAROI|2020|pT
Wonder|Shawn Mendes|2020|p
Yummy|Justin Bieber|2020|p
Losers|Balthazar|2020|ib
The Adults Are Talking|The Strokes|2020|i
Caution|The Killers|2020|i
Lost in Yesterday|Tame Impala|2020|i
My Future|Billie Eilish|2020|p
Betty|Taylor Swift|2020|c
Champagne Problems|Taylor Swift|2020|c
Afterglow|Ed Sheeran|2020|p
Lay All Your Love on Me|Purple Disco Machine|2020|d
Fly Away|Tones and I|2020|p
Goosebumps (Remix)|HVME|2020|d
You Broke Me First|Tate McRae|2020|p
Starting Over|Chris Stapleton|2020|c
You Should Probably Leave|Chris Stapleton|2020|c
Bebé|Camilo & El Alfa|2020|l
Vida de rico|Camilo|2020|l
Bichota|Karol G|2020|l
Black Eyes Blue|Corey Taylor|2020|m
Stop This Flame|Celeste|2020|s
Mr. Motivator|IDLES|2020|P
Sgadi Li Mi|Charlotte de Witte|2020|d
Impossible|Nothing But Thieves|2020|i
Demolisher|Slaughter to Prevail|2020|m
Aftermath|The Ghost Inside|2020|m
Paul Is Dead|Scooter & Timmy Trumpet|2020|d
It Is What It Is|Vintage Culture & Elise LeGrow|2020|d
Head Shoulders Knees & Toes|Ofenbach & Quarterhead|2020|d
In Your Eyes|Robin Schulz & Alida|2020|d
Alane|Robin Schulz & Wes|2020|d
Juliet|Martin Solveig & Alma|2020|d
1 op een miljoen|Metejoor & Babet|2021|nb
10 Years|Daði og Gagnamagnið|2021|pe
abcdefu|GAYLE|2021|pT
Abyss of Time|Epica|2021|m
Aloha!|Cristobal Tapia de Veer|2021|v
Amazonia|Gojira|2021|m
Bad Habits|Ed Sheeran|2021|p
Beast of Gévaudan|Powerwolf|2021|m
Bed|Joel Corry, RAYE & David Guetta|2021|d
Beggin'|Måneskin|2021|r
Blijven slapen|Snelle & Maan|2021|n
Body|Russ Millions & Tion Wayne|2021|h
Born for One Thing|Gojira|2021|m
Bruxelles je t'aime|Angèle|2021|pbq
Butter|BTS|2021|py
Chaise Longue|Wet Leg|2021|i
Chemtrails over the Country Club|Lana Del Rey|2021|i
Circle with Me|Spiritbox|2021|m
Cold Heart|Elton John|2021|pd
Constellation of Tears|Spiritbox|2021|m
Cover Me Up|Morgan Wallen|2021|c
Dad Vibes|Limp Bizkit|2021|m
Daisy|Ashnikko|2021|pT
Dancing with the Dead|Powerwolf|2021|m
Dark Side|Blind Channel|2021|me
Dat heb jij gedaan|MEAU|2021|n
Denk maar niet aan morgen|Bazart|2021|nb
Discoteque|The Roop|2021|pe
Don't Go Yet|Camila Cabello|2021|pl
Don't Shut Me Down|ABBA|2021|p
Dos Oruguitas|Sebastián Yatra|2021|Wfg|Encanto
drivers license|Olivia Rodrigo|2021|pT
Déjà Vu|Olivia Rodrigo|2021|p
Easy On Me|Adele|2021|pa
El Diablo|Elena Tsagrinou|2021|pe
Enemy|Imagine Dragons|2021|rvipG|Arcane
Fade Up|Hamza & SCH & Zeg P|2021|qbh
Follow You|Imagine Dragons|2021|r
Friday|Riton & Nightcrawlers|2021|d
Ghost|Justin Bieber|2021|pT
good 4 u|Olivia Rodrigo|2021|prP
Grow|Jeangu Macrooy|2021|pe
Happier Than Ever|Billie Eilish|2021|pi
Heartbreak Anthem|Galantis, David Guetta & Little Mix|2021|d
Heat Above|Greta Van Fleet|2021|r
Higher Power|Coldplay|2021|pi
Holiday|Turnstile|2021|r
I Wanna Be Your Slave|Måneskin|2021|r
Industry Baby|Lil Nas X|2021|hp
Industry Baby|Lil Nas X & Jack Harlow|2021|hT
Kiss Me More|Doja Cat|2021|p
Knives|Bullet for My Valentine|2021|m
La kiffance|Naps|2021|qh
Le reste|Clara Luciani|2021|q
Leave the Door Open|Silk Sonic|2021|hsp
Liefde voor muziek|Jaap Reesema & Pommelien Thijs|2021|nb
Mammamia|Måneskin|2021|r
Meisje|Bazart|2021|nb
Merry Christmas|Ed Sheeran|2021|pk
Montero (Call Me by Your Name)|Lil Nas X|2021|hp
My Universe|Coldplay|2021|pi
Mystery|Turnstile|2021|r
Need to Know|Doja Cat|2021|h
Noodgeval|Goldband|2021|nx
Oh My God|Adele|2021|p
Onderweg naar later|Suzan & Freek|2021|n
Overpass Graffiti|Ed Sheeran|2021|p
Peaches|Justin Bieber|2021|phT
Pepas|Farruko|2021|dxl
Permission to Dance|BTS|2021|py
Peru|Fireboy DML & Ed Sheeran|2021|p
Petrouchka|Soso Maness & PLK|2021|qh
Remember|Becky Hill|2021|d
Santé|Stromae|2021|pbq
Seventeen Going Under|Sam Fender|2021|i
Shivers|Ed Sheeran|2021|p
Shotgun Blues|Volbeat|2021|m
Shum|Go_A|2021|re
Skate|Silk Sonic|2021|s
Smile|Wolf Alice|2021|i
Stay|The Kid LAROI|2021|pT
Surface Pressure|Jessica Darrow|2021|fgW|Encanto
Take My Breath|The Weeknd|2021|p
Thats What I Want|Lil Nas X|2021|p
The Chant|Gojira|2021|m
The Chapeltown Rag|Slipknot|2021|m
The Family Madrigal|Stephanie Beatriz|2021|Wfg|Encanto
The Motto|Tiësto & Ava Max|2021|d
The Writing on the Wall|Iron Maiden|2021|m
The Wrong Place|Hooverphonic|2021|ebip
To the Hellfire|Lorna Shore|2021|m
Todo de ti|Rauw Alejandro|2021|l
Tout l'univers|Gjon's Tears|2021|qe
Tout va bien|Alonzo, Ninho & Naps|2021|q
Traitor|Olivia Rodrigo|2021|p
Tranen|Pommelien Thijs|2021|nb
Transparentsoul|WILLOW|2021|Pr
Trouble's Coming|Royal Blood|2021|r
Typhoons|Royal Blood|2021|r
Until I Found You|Stephen Sanchez|2021|pa
Up|Laura Tesoro|2021|b
Vechter|Laura Tesoro|2021|nb
Vergeet de tijd|Regi & Camille|2021|nbd
Voilà|Barbara Pravi|2021|qe
Vuurwerk|Camille|2021|nb
Waiting on a Miracle|Stephanie Beatriz|2021|Wfg|Encanto
Way Back Then|Jung Jae Il|2021|v
We Don't Talk About Bruno|Carolina Gaitán|2021|fgW|Encanto
Wellerman|Nathan Evans|2021|pxocT
What Else Can I Do?|Diane Guerrero & Stephanie Beatriz|2021|Wfg|Encanto
Where Are You Now|Lost Frequencies|2021|db
Woman|Doja Cat|2021|p
Your Love (9PM)|ATB, Topic & A7S|2021|d
Zitti e buoni|Måneskin|2021|re
Waterval|K3|2021|nbg
Rise|Lost Frequencies|2021|db
We're Good|Dua Lipa|2021|p
Your Power|Billie Eilish|2021|p
Lost Cause|Billie Eilish|2021|p
Brutal|Olivia Rodrigo|2021|P
All Too Well (10 Minute Version)|Taylor Swift|2021|c
Visiting Hours|Ed Sheeran|2021|p
2step|Ed Sheeran|2021|p
Beautiful Mistakes|Maroon 5|2021|p
I Drink Wine|Adele|2021|pa
To Be Loved|Adele|2021|pa
Blow Your Mind|Tom Grennan|2021|p
Little Bit of Love|Tom Grennan|2021|p
By Your Side|Calvin Harris & Tom Grennan|2021|d
Dopamine|Purple Disco Machine|2021|d
Fireworks|Purple Disco Machine|2021|d
Never Going Home|Kungs|2021|d
Rampampam|Minelli|2021|d
Wasted on You|Morgan Wallen|2021|c
Buy Dirt|Jordan Davis & Luke Bryan|2021|c
Son of a Sinner|Jelly Roll|2021|c
Yonaguni|Bad Bunny|2021|l
La fama|Rosalía & The Weeknd|2021|l
Démons|Angèle & Damso|2021|qb
Libre|Angèle|2021|qb
Respire encore|Clara Luciani|2021|q
La Quête|Orelsan|2021|qh
Blackout|Turnstile|2021|P
I Don't Live Here Anymore|The War on Drugs|2021|i
Marea (We've Lost Dancing)|Fred again..|2021|d
Cure for Me|AURORA|2021|i
Serotonin|girl in red|2021|i
Psycho|Maisie Peters|2021|p
Introvert|Little Simz|2021|h
Bloody Samaritan|Ayra Starr|2021|s
The Age of Love|Charlotte de Witte & Enrico Sangiuliano|2021|d
Cheer Up Baby|Inhaler|2021|i
De Evenmens|Amenra|2021|mb
Psychopath|Goldband|2021|n
Wake Me Up|Foals|2021|i
Sermons of the Sinner|KK's Priest|2021|m
Hellfire Thunderbolt|KK's Priest|2021|m
One Night in Tokyo|Beast in Black|2021|m
Ani Kuni|Polo & Pan|2021|d
L'odeur de l'essence|Orelsan|2021|hq
Du propre|Orelsan|2021|hq
Do It to It|Acraze & Cherish|2021|d
Devotion|Dimension & Cameron Hayes|2021|d
In Stride|Myles Kennedy|2021|r
Tell It to My Heart|Meduza & Hozier|2021|d
About Damn Time|Lizzo|2022|ps
Afraid to Feel|LF System|2022|d
Afterlife|Five Finger Death Punch|2022|m
Als ik jou zie|Camille|2022|nb
Anti-Hero|Taylor Swift|2022|p
Anyone for You (Tiger Lily)|George Ezra|2022|p
Artificial Suicide|Bad Omens|2022|m
As It Was|Harry Styles|2022|p
B.O.T.A. (Baddest of Them All)|Eliza Rose & Interplanetary Criminal|2022|d
Back from the Dead|Halestorm|2022|m
Bad Decisions|benny blanco, BTS & Snoop Dogg|2022|p
Bad Habit|Steve Lacy|2022|hpT
Bad Memories|MEDUZA & James Carter|2022|d
Bam Bam|Camila Cabello & Ed Sheeran|2022|pl
Body Paint|Arctic Monkeys|2022|ri
Bones|Imagine Dragons|2022|rip
Break My Soul|Beyoncé|2022|d
Brividi|Mahmood & Blanco|2022|lep
Call Me Little Sunshine|Ghost|2022|m
Calm Down|Rema|2022|phlT
Celestial|Ed Sheeran|2022|p
Christmas Truce|Sabaton|2022|m
Creepin'|Metro Boomin|2022|h
Cuff It|Beyoncé|2022|h
Darkness at the Heart of My Love|Ghost|2022|m
De diepte|S10|2022|ne
Deceiver, Deceiver|Arch Enemy|2022|m
Despechá|Rosalía|2022|pzl
Diamant|Camille|2022|nb
Dromen in kleur|Suzan & Freek|2022|n
Edging|blink-182|2022|Pr
End of Beginning|Djo|2022|i
Engelbewaarder|Marco Schuitmaker|2022|nx
Escapism.|RAYE|2022|pT
Ferrari|James Hype & Miggy Dela Rosa|2022|d
First Class|Jack Harlow|2022|h
Forget Me|Lewis Capaldi|2022|p
Glimpse of Us|Joji|2022|piT
Glitch|Parkway Drive|2022|m
Golden Hour|JVKE|2022|pT
Granite|Sleep Token|2022|m
Green Green Grass|George Ezra|2022|pc
Hail to the Hordes|Kreator|2022|m
Heidrun|Amon Amarth|2022|m
Hold Me Closer|Elton John|2022|pd
Hold Me Closer|Cornelia Jakobs|2022|pe
Hold My Hand|Lady Gaga|2022|pf|Top Gun
Hope for the Hopeless|Bad Omens|2022|m
House of the Dragon|Ramin Djawadi|2022|v
Hurrikan|Electric Callboy|2022|m
I Ain't Worried|OneRepublic|2022|pf|Top Gun
I Like You (A Happier Song)|Post Malone & Doja Cat|2022|h
I Really Want to Stay at Your House|Rosa Walton|2022|pG
I'm Good (Blue)|David Guetta|2022|d
In the Dark|Purple Disco Machine & Sophie and the Giants|2022|d
In the Kitchen|Reneé Rapp|2022|p
Jiggle Jiggle|Duke & Jones & Louis Theroux|2022|hT
Jimmy Cooks|Drake & 21 Savage|2022|h
Just Pretend|Bad Omens|2022|m
Karma|Taylor Swift|2022|p
Kick Back|Kenshi Yonezu|2022|vG
Kill Bill|SZA|2022|hpT
L'enfer|Stromae|2022|pbq
Ladada (Mon dernier mot)|Claude|2022|nq
Late Night Talking|Harry Styles|2022|p
Lavender Haze|Taylor Swift|2022|p
Layla|DJ Robin & Schürze|2022|xj
Left and Right|Charlie Puth & Jung Kook|2022|p
Lift Me Up|Rihanna|2022|pf|Black Panther
Light Switch|Charlie Puth|2022|p
Like a Villain|Bad Omens|2022|m
Lux Æterna|Metallica|2022|m
Made You Look|Meghan Trainor|2022|p
Me Porto Bonito|Bad Bunny & Chencho Corleone|2022|l
Meisjes blijven meisjes|Pommelien Thijs|2022|nb
Miss You|Jérémie Makiese|2022|ebp
Miss You|Oliver Tree & Robin Schulz|2022|dT
Nonsense|Sabrina Carpenter|2022|p
Ongewoon|Pommelien Thijs|2022|nb
Pain Remains I: Dancing Like Flames|Lorna Shore|2022|m
People|Libianca|2022|hT
Pink Venom|BLACKPINK|2022|py
Planet Zero|Shinedown|2022|r
Players|Coi Leray|2022|h
Provenza|Karol G|2022|l
Pump It|Electric Callboy|2022|mx
Quevedo: Bzrp Music Sessions, Vol. 52|Bizarrap & Quevedo|2022|l
Rich Flex|Drake & 21 Savage|2022|h
Sentimentai|Monika Liu|2022|pe
Shut Down|BLACKPINK|2022|py
SloMo|Chanel|2022|pe
Snap|Rosa Linn|2022|pe
Snooze|SZA|2022|h
Something in the Orange|Zach Bryan|2022|c
Space Man|Sam Ryder|2022|pe
Spaceman|Electric Callboy & FiNCH|2022|mx
Spillways|Ghost|2022|m
Stapelgek|Bankzitters|2022|nx
Stefania|Kalush Orchestra|2022|pe
Stick Season|Noah Kahan|2022|cp
Stiekem|Maan & Goldband|2022|n
Stormtroopers|Sabaton|2022|m
Sun//Eater|Lorna Shore|2022|m
Sunroof|Nicky Youre|2022|pzoT
Super Freaky Girl|Nicki Minaj|2022|hp
Supermodel|Måneskin|2022|r
Taking Off|Jack White|2022|r
Te felicito|Shakira & Rauw Alejandro|2022|l
Tekkno Train|Electric Callboy|2022|m
The Death of Peace of Mind|Bad Omens|2022|m
The Loneliest|Måneskin|2022|r
There'd Better Be a Mirrorball|Arctic Monkeys|2022|ri
Tití Me Preguntó|Bad Bunny|2022|hzl
Unholy|Sam Smith|2022|pT
Vegas|Doja Cat|2022|hf|Elvis
Voices in My Head|Falling in Reverse|2022|m
We Got the Moves|Electric Callboy|2022|mx
Wet Dream|Wet Leg|2022|i
Where Did You Go?|Jax Jones & MNEK|2022|d
Wild Child|The Black Keys|2022|r
Won't Stand Down|Muse|2022|ri
Zeit|Rammstein|2022|m
Zick Zack|Rammstein|2022|m
Zo is 't leven|Laura Tesoro|2022|nb
Zombified|Falling in Reverse|2022|m
Zotteke|Metejoor|2022|nb
Zukunft Pink|Peter Fox & Inéz|2022|xj
Fils de joie|Stromae|2022|qb
The First Disciple|Tamino|2022|ib
Questions|Lost Frequencies & James Arthur|2022|db
Black Summer|Red Hot Chili Peppers|2022|r
King|Florence + the Machine|2022|i
About You|The 1975|2022|ia
Out of Time|The Weeknd|2022|s
Sacrifice|The Weeknd|2022|p
Bejeweled|Taylor Swift|2022|p
Midnight Rain|Taylor Swift|2022|p
Remind Me|Tom Grennan|2022|p
Potion|Calvin Harris, Dua Lipa & Young Thug|2022|d
Clap Your Hands|Kungs|2022|d
Belly Dancer|Imanbek & BYOR|2022|d
Deep Down|Alok, Ella Eyre & Kenny Dope|2022|d
She's All I Wanna Be|Tate McRae|2022|p
Numb Little Bug|Em Beihold|2022|p
Ceilings|Lizzy McAlpine|2022|ia
Here with Me|d4vd|2022|ia
Romantic Homicide|d4vd|2022|i
Everything I Know About Love|Laufey|2022|pa
Need a Favor|Jelly Roll|2022|c
Heart Like a Truck|Lainey Wilson|2022|c
Ojitos lindos|Bad Bunny & Bomba Estéreo|2022|l
Gimme That Boom|Skindred|2022|m
Riptide|Beartooth|2022|m
Delilah (pull me out of this)|Fred again..|2022|d
Gorilla|Little Simz|2022|h
Rush|Ayra Starr|2022|s
Love Will Get You There|Inhaler|2022|i
Jungle|Fred again..|2022|d
Danielle (smile on my face)|Fred again..|2022|d
Zeg me dat het niet zo is|Goldband|2022|n
De Langste Nacht|Goldband & Maan|2022|n
Les dormantes|Zaho de Sagazan|2022|q
In Ha Mood|Ice Spice|2022|h
Munch (Feelin' U)|Ice Spice|2022|h
Consciousness|Anyma & Chris Avantgarde|2022|d
Eternity|Anyma & Chris Avantgarde|2022|d
Free Yourself|Jessie Ware|2022|s
Masterpiece|Motionless in White|2022|m
Words|Alesso & Zara Larsson|2022|d
(It Goes Like) Nanana|Peggy Gou|2023|dz
Agora Hills|Doja Cat|2023|h
Aqua Regia|Sleep Token|2023|m
Austin|Dasha|2023|c
Baby Don't Hurt Me|David Guetta|2023|d
Bad Idea Right?|Olivia Rodrigo|2023|pr
Barbie World|Nicki Minaj & Ice Spice|2023|f|Barbie
Because of You|Gustaph|2023|ebp
Bleed Out|Within Temptation|2023|m
Blood & Glitter|Lord of the Lost|2023|me
Bogus Operandi|The Hives|2023|r
Boy's a Liar Pt. 2|PinkPantheress|2023|pT
Burning Daylight|Mia Nicolai & Dion Cooper|2023|pe
Bzrp Music Sessions, Vol. 53|Bizarrap & Shakira|2023|l
Calling|Metro Boomin, Swae Lee, NAV & A Boogie wit da Hoodie|2023|f|Spider-Man: Across the Spider-Verse
Can You Hear the Music|Ludwig Göransson|2023|f|Oppenheimer
Can't Catch Me Now|Olivia Rodrigo|2023|pf|The Hunger Games: The Ballad of Songbirds & Snakes
Cha Cha Cha|Käärijä|2023|pxe
Cupid|FIFTY FIFTY|2023|pyT
Dance the Night|Dua Lipa|2023|pf|Barbie
DArkSide|Bring Me the Horizon|2023|m
Daylight|David Kushner|2023|piT
Desire|Calvin Harris & Sam Smith|2023|d
Dethrone|Bad Omens|2023|m
Dial Drunk|Noah Kahan|2023|c
Ella Baila Sola|Eslabon Armado & Peso Pluma|2023|l
Erop of eronder|Pommelien Thijs|2023|nb
Exes|Tate McRae|2023|p
Eyes Closed|Ed Sheeran|2023|p
Fast Car|Luke Combs|2023|pc
Feather|Sabrina Carpenter|2023|p
Feel Good|Charlotte Cardin|2023|p
Fire Again|Delain|2023|m
Flowers|Miley Cyrus|2023|pT
Get Him Back!|Olivia Rodrigo|2023|p
Gossip|Måneskin & Tom Morello|2023|r
Greedy|Tate McRae|2023|p
Hot To Go!|Chappell Roan|2023|px
Houdini|Dua Lipa|2023|pd
I Remember Everything|Zach Bryan & Kacey Musgraves|2023|c
I'm Just Ken|Ryan Gosling|2023|f|Barbie
Idol|YOASOBI|2023|vG
Is It Over Now?|Taylor Swift|2023|p
Ja!|Bankzitters|2023|nx
Jaded|Spiritbox|2023|m
Je blik richting mij|Bankzitters|2023|nx
Kiss the Girl|Daveed Diggs|2023|Wfg|De Kleine Zeemeermin~The Little Mermaid
Komet|Udo Lindenberg & Apache 207|2023|xj
La Bebe|Yng Lvcas & Peso Pluma|2023|l
Last Night|Morgan Wallen|2023|pc
Lay Low|Tiësto|2023|d
Lil Boo Thang|Paul Russell|2023|pT
Lose Control|Teddy Swims|2023|ps
Lost|Linkin Park|2023|m
Lovin On Me|Jack Harlow|2023|hT
Miracle|Calvin Harris|2023|d
Miracle Maker|Dom Dolla|2023|d
Mwaki|Zerb & Sofiya Nzau|2023|d
Nobody|Avenged Sevenfold|2023|m
Not Strong Enough|boygenius|2023|i
One of the Girls|The Weeknd, JENNIE & Lily-Rose Depp|2023|p
Pa' mí|Rauw Alejandro|2023|l
Padam Padam|Kylie Minogue|2023|pd
Paint The Town Red|Doja Cat|2023|hpT
Paralyzed|Falling in Reverse|2023|m
Part of Your World|Halle Bailey|2023|Wfg|De Kleine Zeemeermin~The Little Mermaid
Peaches|Jack Black|2023|gf|The Super Mario Bros. Movie
Pointless|Lewis Capaldi|2023|p
Popular|The Weeknd, Playboi Carti & Madonna|2023|p
Prada|Cassö|2023|d
Psycho|Anne-Marie & Aitch|2023|p
Pure Imagination|Timothée Chalamet|2023|fg|Wonka
Queen of Kings|Alessandra|2023|pe
Red Wine Supernova|Chappell Roan|2023|p
Rescued|Foo Fighters|2023|ri
Rhyme Dust|MK & Dom Dolla|2023|d
Rich Men North of Richmond|Oliver Anthony Music|2023|c
Rush|Troye Sivan|2023|pd
Screaming Suicide|Metallica|2023|m
Seven|Jung Kook|2023|py
Shakira: Bzrp Music Sessions, Vol. 53|Bizarrap & Shakira|2023|l
Si No Estás|Iñigo Quintero|2023|lT
Single Soon|Selena Gomez|2023|p
Speelvogel|Pommelien Thijs|2023|nb
Sprinter|Dave|2023|hT
Standing Next to You|Jung Kook|2023|p
Strangers|Kenya Grace|2023|d
Stumblin' In|Cyril|2023|d
Super Shy|NewJeans|2023|py
Tattoo|Loreen|2023|peT
The Door|Teddy Swims|2023|ps
The Last of Us|Gustavo Santaolalla|2023|vfG
The Summoning|Sleep Token|2023|m
Thinkin' Bout Me|Morgan Wallen|2023|c
This Wish|Ariana DeBose|2023|Wfg|Wish
TQG|Karol G & Shakira|2023|l
Un x100to|Grupo Frontera & Bad Bunny|2023|l
Under the Sea|Daveed Diggs|2023|Wfg|De Kleine Zeemeermin~The Little Mermaid
Used to Be Young|Miley Cyrus|2023|p
Vampire|Olivia Rodrigo|2023|pr
Vore|Sleep Token|2023|m
Wat wil je van mij|Metejoor & Hannah Mae|2023|nb
Watch the World Burn|Falling in Reverse|2023|m
Water|Tyla|2023|hld
Welcome to the DCC|Nothing But Thieves|2023|r
What Was I Made For?|Billie Eilish|2023|pfi|Barbie
Wish You the Best|Lewis Capaldi|2023|p
Fein|Travis Scott|2023|h
How to Replace It|dEUS|2023|ib
The Feeling|Lost Frequencies|2023|db
Say Yes to Heaven|Lana Del Rey|2023|ia
My Love Mine All Mine|Mitski|2023|ia
Speed Drive|Charli xcx|2023|f|Barbie
Lacy|Olivia Rodrigo|2023|p
All-American Bitch|Olivia Rodrigo|2023|P
I Can See You|Taylor Swift|2023|p
Boat|Ed Sheeran|2023|p
Substitution|Purple Disco Machine & Kungs|2023|d
From the Start|Laufey|2023|p
Bewitched|Laufey|2023|pa
Oscar Winning Tears|Raye|2023|s
Baddadan|Chase & Status|2023|d
Back on 74|Jungle|2023|s
Lost the Breakup|Maisie Peters|2023|p
Dancer|IDLES|2023|P
Dive|Olivia Dean|2023|s
Rumble|Skrillex, Fred again.. & Flowdan|2023|d
adore u|Fred again.. & Obongjayar|2023|d
leavemealone|Fred again.. & Baby Keem|2023|d
Overcome|Nothing But Thieves|2023|i
Bonebreaker|Slaughter to Prevail|2023|m
Vultures of North|Orbit Culture|2023|m
La symphonie des éclairs|Zaho de Sagazan|2023|q
Tristesse|Zaho de Sagazan|2023|q
Rise|Extreme|2023|r
Syren|Anyma & Rebūke|2023|d
30 for 30|SZA & Kendrick Lamar|2024|h
360|Charli xcx|2024|pd
A Bar Song (Tipsy)|Shaboozey|2024|pxc
Angel of My Dreams|JADE|2024|p
Apple|Charli xcx|2024|pdT
APT.|ROSÉ|2024|pxT
back to friends|sombr|2024|piT
Bad Dreams|Teddy Swims|2024|ps
Beautiful Things|Benson Boone|2024|pT
Bed Chem|Sabrina Carpenter|2024|p
Before the Party's Over|Mustii|2024|ebp
Belong Together|Mark Ambor|2024|pT
Beyond|Auliʻi Cravalho|2024|Wfg|Vaiana 2~Moana 2
Birds of a Feather|Billie Eilish|2024|piT
Born with a Broken Heart|Damiano David|2024|p
Carnival|Kanye West & Ty Dolla Sign|2024|h
Carry You Home|Alex Warren|2024|p
Chihiro|Billie Eilish|2024|pi
Crackdown|Electric Callboy|2024|m
Dancing in the Flames|The Weeknd|2024|p
Defying Gravity|Cynthia Erivo & Ariana Grande|2024|fp|Wicked
Denial Is a River|Doechii|2024|h
Die With A Smile|Lady Gaga|2024|paT
Diet Pepsi|Addison Rae|2024|p
Disease|Lady Gaga|2024|p
Dizzy|Olly Alexander|2024|pe
Eat Your Man|Dom Dolla & Nelly Furtado|2024|d
Espresso|Sabrina Carpenter|2024|pT
Europapa|Joost|2024|ndxe
Europapa|Joost Klein|2024|pe
Feelslikeimfallinginlove|Coldplay|2024|pi
Fortnight|Taylor Swift|2024|p
Gaan we weg?|Roxy Dekker & Ronnie Flex|2024|n
Gata Only|FloyyMenor & Cris MJ|2024|l
Good Luck, Babe!|Chappell Roan|2024|pT
Good News|Shaboozey|2024|c
Guess|Charli xcx & Billie Eilish|2024|pd
Heavy Is the Crown|Linkin Park|2024|m
Het midden|Pommelien Thijs|2024|nb
Houdini|Eminem|2024|h
I Adore You|HUGEL, Topic & Arash|2024|d
I Don't Wanna Wait|David Guetta & OneRepublic|2024|d
I Had Some Help|Post Malone|2024|pc
I Like the Way You Kiss Me|Artemas|2024|p
Ik wil dat je liegt|MAKSIM & Hannah Mae|2024|nbz
Illusion|Dua Lipa|2024|p
It's OK I'm OK|Tate McRae|2024|p
Kisses|BL3SS & CamrinWatsin|2024|d
Kool-Aid|Bring Me the Horizon|2024|m
Lighter|Galantis, David Guetta & 5 Seconds of Summer|2024|d
Like That|Future, Metro Boomin & Kendrick Lamar|2024|h
Lose My Breath|Stray Kids & Charlie Puth|2024|py
Love Me Not|Ravyn Lenae|2024|h
Love Somebody|Morgan Wallen|2024|c
Lunch|Billie Eilish|2024|pi
Luther|Kendrick Lamar|2024|h
Ma meilleure ennemie|Stromae & Pomme|2024|qGv
Mamushi|Megan Thee Stallion|2024|h
Mea culpa (Ah! Ça ira!)|Gojira|2024|m
Messy|Lola Young|2024|p
Miles on It|Marshmello & Kane Brown|2024|cd
Million Dollar Baby|Tommy Richman|2024|hT
Mon amour|Slimane|2024|qe
Move|Adam Port & Stryv|2024|d
Mutt|Leon Thomas|2024|hs
Nasty|Tinashe|2024|hT
No One Noticed|The Marías|2024|i
Not Like Us|Kendrick Lamar|2024|h
Obsessed|Olivia Rodrigo|2024|pr
Paint the Town Blue|Ashnikko|2024|pGv
Pedro|Jaxomy, Agatino Romero & Raffaella Carrà|2024|dT
People Watching|Sam Fender|2024|i
Please Please Please|Sabrina Carpenter|2024|p
Popular|Ariana Grande|2024|f|Wicked
Pour Me a Drink|Post Malone & Blake Shelton|2024|c
Rim Tim Tagi Dim|Baby Lasagna|2024|exp
Ronald|Falling in Reverse|2024|m
Sailor Song|Gigi Perez|2024|pi
Saturn|SZA|2024|h
Scared to Start|Michael Marcagi|2024|ci
Si antes te hubiera conocido|Karol G|2024|l
Slow It Down|Benson Boone|2024|p
Sois pas timide|Gims|2024|q
Somedays|Sonny Fodera, Jazzy & D.O.D|2024|d
Spider|Gims & Dystinct|2024|q
Squabble Up|Kendrick Lamar|2024|h
Starburster|Fontaines D.C.|2024|r
Stargazing|Myles Smith|2024|pT
Sugardaddy|Roxy Dekker|2024|n
Sympathy Is a Knife|Charli xcx|2024|p
Taste|Sabrina Carpenter|2024|p
Terug in de tijd|Yves Berendse|2024|nj
Texas Hold 'Em|Beyoncé|2024|pc
That's So True|Gracie Abrams|2024|p
The American Dream Is Killing Me|Green Day|2024|Pri
The Code|Nemo|2024|pe
The Emptiness Machine|Linkin Park|2024|m
Timeless|The Weeknd & Playboi Carti|2024|h
Too Sweet|Hozier|2024|rip
Tough|Quavo & Lana Del Rey|2024|c
Toxic Till the End|ROSÉ|2024|p
Training Season|Dua Lipa|2024|p
Tuta gold|Mahmood|2024|l
TV Off|Kendrick Lamar|2024|h
V.A.N|Bad Omens|2024|m
Von dutch|Charli XCX|2024|d
We Can't Be Friends (Wait for Your Love)|Ariana Grande|2024|p
Whatever|Kygo & Ava Max|2024|d
Who|Jimin|2024|py
Wildflower|Billie Eilish|2024|pi
yes, and?|Ariana Grande|2024|p
Zorra|Nebulossa|2024|pe
L'amour de ma vie|Billie Eilish|2024|p
I Can Do It with a Broken Heart|Taylor Swift|2024|p
Down Bad|Taylor Swift|2024|p
Free|Calvin Harris & Ellie Goulding|2024|d
Beat of Your Heart|Purple Disco Machine & ASDIS|2024|d
Genesis|Raye|2024|s
Pink Skies|Zach Bryan|2024|c
Suffocate|Knocked Loose & Poppy|2024|m
All You Children|Jamie xx & The Avalanches|2024|d
Favourite|Fontaines D.C.|2024|i
God Fearing Man|Imminence|2024|m
Idle Hands|Kerry King|2024|m
Finsterwacht|Saltatio Mortis & Blind Guardian|2024|m
12 to 12|sombr|2025|pi
Abracadabra|Lady Gaga|2025|pd
Als het weer zomer wordt|Gert Verhulst & James Cooke|2025|nbxz
Anxiety|Doechii|2025|h
Atlas|Pommelien Thijs|2025|nb
Azizam|Ed Sheeran|2025|p
Baile Inolvidable|Bad Bunny|2025|l
Bara bada bastu|KAJ|2025|exp
Beautiful People|David Guetta & Sia|2025|d
Begin opnieuw|Bazart|2025|nbi
Ben je klaar?|Pommelien Thijs|2025|nb
Berghain|Rosalía|2025|p
Blessings|Calvin Harris & Clementine Douglas|2025|d
Bloodline|Alex Warren & Jelly Roll|2025|pc
Blue Strips|Jessie Murph|2025|h
C'est la vie|Claude|2025|qe
Choosin' Texas|Ella Langley|2025|c
Ciel|Gims|2025|q
Cry for Me|The Weeknd|2025|p
Daisies|Justin Bieber|2025|p
Die on This Hill|Sienna Spiro|2025|pa
Dracula|Tame Impala|2025|id
DtMF|Bad Bunny|2025|l
Emergence|Sleep Token|2025|m
End of the World|Miley Cyrus|2025|p
Espresso Macchiato|Tommy Cash|2025|exp
Eternity|Alex Warren|2025|pa
Folded|Kehlani|2025|h
Gabriela|KATSEYE|2025|py
Gnarly|KATSEYE|2025|pyT
Goden|K3|2025|nbg
Golden|HUNTR/X|2025|pfg|KPop Demon Hunters
Headphones On|Addison Rae|2025|p
Hoe zit het met ons?|Aaron Blommaert|2025|nb
How It's Done|HUNTR/X|2025|pfg|KPop Demon Hunters
I'm the Problem|Morgan Wallen|2025|c
Ik moet gaan|Pommelien Thijs|2025|nb
Illegal|PinkPantheress|2025|pdT
Just in Case|Morgan Wallen|2025|c
Kyky2bondy|Hamza|2025|qbh
Like Jennie|JENNIE|2025|hy
Man I Need|Olivia Dean|2025|ps
Manchild|Sabrina Carpenter|2025|p
Melodrama|Disiz & Theodora|2025|q
Midnight Sun|Zara Larsson|2025|pd
Mystical Magical|Benson Boone|2025|p
Nachtregen|Metejoor|2025|nb
Nice to Each Other|Olivia Dean|2025|ps
Nice to Meet You|Myles Smith|2025|p
Niemand|Suzan & Freek|2025|na
No Broke Boys|Disco Lines & Tinashe|2025|dT
Nokia|Drake|2025|h
Nuevayol|Bad Bunny|2025|l
Old Phone|Ed Sheeran|2025|pc
One Thing|Lola Young|2025|p
Opalite|Taylor Swift|2025|p
Ordinary|Alex Warren|2025|p
Raindance|Dave & Tems|2025|h
Rein Me In|Sam Fender & Olivia Dean|2025|i
Revolving Door|Tate McRae|2025|p
Sally, When the Wine Runs Out|Role Model|2025|pi
Sapphire|Ed Sheeran|2025|p
Satanized|Ghost|2025|m
Show Me Love|WizTheMc & bees & honey|2025|p
So Easy (To Fall in Love)|Olivia Dean|2025|ps
Soda Pop|Saja Boys|2025|gf|KPop Demon Hunters
Soleil bleu|Bleu Soleil & Luiza|2025|q
Sorry I'm Here for Someone Else|Benson Boone|2025|p
Sparen voor de nacht|MAKSIM & Guus Meeuwis|2025|nb
Sports Car|Tate McRae|2025|p
Stateside|PinkPantheress|2025|pdT
Stay (If You Wanna Dance)|Myles Smith|2025|p
Strobe Lights|Red Sebastian|2025|ebp
Stuk|Metejoor & LUNA|2025|nb
Takedown|HUNTR/X|2025|pfg|KPop Demon Hunters
Tears|Sabrina Carpenter|2025|p
Tegenwoordige tijd|Pommelien Thijs|2025|nb
The Dead Dance|Lady Gaga|2025|pv|Wednesday
The Fate of Ophelia|Taylor Swift|2025|p
The Giver|Chappell Roan|2025|pc
The Subway|Chappell Roan|2025|p
Undressed|sombr|2025|pi
Wasted Love|JJ|2025|pe
What I Want|Morgan Wallen & Tate McRae|2025|c
What It Sounds Like|HUNTR/X|2025|pfg|KPop Demon Hunters
What Was That|Lorde|2025|pi
Where Is My Husband!|RAYE|2025|ps
Your Idol|Saja Boys|2025|pfg|KPop Demon Hunters
Survive|Lewis Capaldi|2025|pa
Never Enough|Turnstile|2025|P
American Girls|Harry Styles|2026|p
Aperture|Harry Styles|2026|p
Babydoll|Jamie Miller|2026|pT
Be Her|Ella Langley|2026|c
Boston|Stella Lefty|2026|cpT
Bound to Be|Regi & Laura Tesoro|2026|db
Dai Dai|Shakira & Burna Boy|2026|plz
De zomer van Oya Lélé|K3|2026|nbgz
Des fleurs|Stromae & Tove Lo|2026|qb
Drop Dead|Olivia Rodrigo|2026|p
Emerald Eyes|Alex Warren|2026|p
Fever Dream|Alex Warren|2026|p
Fine Place to Die|Alex Warren|2026|p
Forever Young|DJ Licious & Milow|2026|db
Great Expectation|Sienna Spiro|2026|pa
Hate That I Made You Love Me|Ariana Grande|2026|p
Homewrecker|sombr|2026|pi
Housewife|Tate McRae|2026|p
I Can't Love You Anymore|Ella Langley & Morgan Wallen|2026|c
I Just Might|Bruno Mars|2026|ps
I Knew It, I Knew You|Taylor Swift|2026|p
I'm Good|Jelly Roll|2026|cf|GOAT
In mijn hart (& in mijn ziel)|Bart Peeters|2026|nb
Janice STFU|Drake|2026|h
Madiwodo|Gert Verhulst & James Cooke|2026|nbx
Medicine|Milk Inc.|2026|dub
Mi Chico|DJ Goja|2026|dlzT
Mr. Know It All|Teddy Swims|2026|ps
My Body Isn't Ready|sombr|2026|pi
New Religion|Bebe Rexha & Faithless|2026|d
Nicole Kidman|ADÉLA|2026|p
Nooduitgang|Metejoor|2026|nb
On My Soul|Bruno Mars|2026|ps
Onomatopee|Pommelien Thijs|2026|nb
Patient Zero|Taylor Swift|2026|p
Pauze|LUNA|2026|nb
Pijnstiller|Suzan & Freek|2026|n
Rak!!|Sam Gooris|2026|nbx
Risk It All|Bruno Mars|2026|pa
So Much Beauty (Around Us)|Lost Frequencies & Nathan Nicholson|2026|db
Sorry Papi|Topic & Becky G|2026|dl
Stop the Wedding!|Ashe|2026|p
Stupid Song|Olivia Rodrigo|2026|p
Swim|BTS|2026|py
The Cure|Olivia Rodrigo|2026|p
The Great Divide|Noah Kahan|2026|c
Tranen van goud|Aaron Blommaert & Zoë Livay|2026|nb
Turn the Lights Off|Justė, Jaxstyle & Jon|2026|d
Une seule vie|Angèle|2026|qb
What You Want|Angèle & Justice|2026|pbd
`;
const ESC_RAW=`
Refrain|Lys Assia|1956|CH|W
Net als toen|Corry Brokken|1957|NL|W
Dors, mon amour|André Claveau|1958|FR|W
Nel blu dipinto di blu|Domenico Modugno|1958|IT|
Een beetje|Teddy Scholten|1959|NL|W
Tom Pillibi|Jacqueline Boyer|1960|FR|W
Nous les amoureux|Jean-Claude Pascal|1961|LU|W
Un premier amour|Isabelle Aubret|1962|FR|W
Dansevise|Grethe & Jørgen Ingmann|1963|DK|W
Non ho l'età|Gigliola Cinquetti|1964|IT|W
Poupée de cire, poupée de son|France Gall|1965|LU|W
Merci, Chérie|Udo Jürgens|1966|AT|W
Puppet on a String|Sandie Shaw|1967|GB|W
La, la, la|Massiel|1968|ES|W
Congratulations|Cliff Richard|1968|GB|
Boom Bang-a-Bang|Lulu|1969|GB|W
De troubadour|Lenny Kuhr|1969|NL|W
Vivo cantando|Salomé|1969|ES|W
Un jour, un enfant|Frida Boccara|1969|FR|W
All Kinds of Everything|Dana|1970|IE|W
Gwendolyne|Julio Iglesias|1970|ES|
Un banc, un arbre, une rue|Séverine|1971|MC|W
Après toi|Vicky Leandros|1972|LU|W
Tu te reconnaîtras|Anne-Marie David|1973|LU|W
Eres tú|Mocedades|1973|ES|
Waterloo|ABBA|1974|SE|W
I See a Star|Mouth & MacNeal|1974|NL|
Ding-a-dong|Teach-In|1975|NL|W
Save Your Kisses for Me|Brotherhood of Man|1976|GB|W
L'oiseau et l'enfant|Marie Myriam|1977|FR|W
A-Ba-Ni-Bi|Izhar Cohen & Alphabeta|1978|IL|W
Hallelujah|Milk and Honey|1979|IL|W
Dschinghis Khan|Dschinghis Khan|1979|DE|
What's Another Year|Johnny Logan|1980|IE|W
Theater|Katja Ebstein|1980|DE|
Making Your Mind Up|Bucks Fizz|1981|GB|W
Ein bißchen Frieden|Nicole|1982|DE|W
Si la vie est cadeau|Corinne Hermès|1983|LU|W
Diggi-Loo Diggi-Ley|Herreys|1984|SE|W
La det swinge|Bobbysocks!|1985|NO|W
J'aime la vie|Sandra Kim|1986|BE|W
Hold Me Now|Johnny Logan|1987|IE|W
Ne partez pas sans moi|Céline Dion|1988|CH|W
Rock Me|Riva|1989|YU|W
Insieme: 1992|Toto Cutugno|1990|IT|W
Fångad av en stormvind|Carola|1991|SE|W
Why Me?|Linda Martin|1992|IE|W
In Your Eyes|Niamh Kavanagh|1993|IE|W
Rock 'n' Roll Kids|Paul Harrington & Charlie McGettigan|1994|IE|W
Nocturne|Secret Garden|1995|NO|W
The Voice|Eimear Quinn|1996|IE|W
Ooh Aah... Just a Little Bit|Gina G|1996|GB|
Liefde is een kaartspel|Lisa del Bo|1996|BE|
Love Shine a Light|Katrina and the Waves|1997|GB|W
Diva|Dana International|1998|IL|W
Hemel en aarde|Edsilia Rombley|1998|NL|
Dis oui|Mélanie Cohl|1998|BE|
Take Me to Your Heaven|Charlotte Nilsson|1999|SE|W
Like the Wind|Vanessa Chinitor|1999|BE|
Fly on the Wings of Love|Olsen Brothers|2000|DK|W
Wadde hadde dudde da?|Stefan Raab|2000|DE|
Everybody|Tanel Padar, Dave Benton & 2XL|2001|EE|W
I Wanna|Marie N|2002|LV|W
Sister|Sergio & the Ladies|2002|BE|
Everyway That I Can|Sertab Erener|2003|TR|W
Sanomi|Urban Trad|2003|BE|
Wild Dances|Ruslana|2004|UA|W
My Number One|Helena Paparizou|2005|GR|W
Hard Rock Hallelujah|Lordi|2006|FI|W
Je t'adore|Kate Ryan|2006|BE|
Amambanda|Treble|2006|NL|
Molitva|Marija Šerifović|2007|RS|W
Dancing Lasha Tumbai|Verka Serduchka|2007|UA|
Flying the Flag (For You)|Scooch|2007|GB|
Believe|Dima Bilan|2008|RU|W
Shady Lady|Ani Lorak|2008|UA|
O Julissi|Ishtar|2008|BE|
Fairytale|Alexander Rybak|2009|NO|W
Copycat|Patrick Ouchène|2009|BE|
Satellite|Lena|2010|DE|W
Me and My Guitar|Tom Dice|2010|BE|
Run Away|SunStroke Project & Olia Tira|2010|MD|
Running Scared|Ell & Nikki|2011|AZ|W
Lipstick|Jedward|2011|IE|
Euphoria|Loreen|2012|SE|W
Party for Everybody|Buranovskiye Babushki|2012|RU|
You and Me|Joan Franka|2012|NL|
Would You?|Iris|2012|BE|
Only Teardrops|Emmelie de Forest|2013|DK|W
Birds|Anouk|2013|NL|
Love Kills|Roberto Bellarosa|2013|BE|
Alcohol Is Free|Koza Mostra & Agathonas Iordanidis|2013|GR|
Rise Like a Phoenix|Conchita Wurst|2014|AT|W
Calm After the Storm|The Common Linnets|2014|NL|
Mother|Axel Hirsoux|2014|BE|
Heroes|Måns Zelmerlöw|2015|SE|W
Rhythm Inside|Loïc Nottet|2015|BE|
Grande amore|Il Volo|2015|IT|
Golden Boy|Nadav Guedj|2015|IL|
Walk Along|Trijntje Oosterhuis|2015|NL|
1944|Jamala|2016|UA|W
What's the Pressure|Laura Tesoro|2016|BE|
Slow Down|Douwe Bob|2016|NL|
Amar pelos dois|Salvador Sobral|2017|PT|W
City Lights|Blanche|2017|BE|
Occidentali's Karma|Francesco Gabbani|2017|IT|
Hey Mamma|SunStroke Project|2017|MD|
Lights and Shadows|O'G3NE|2017|NL|
Toy|Netta|2018|IL|W
Fuego|Eleni Foureira|2018|CY|
Outlaw in 'Em|Waylon|2018|NL|
A Matter of Time|Sennek|2018|BE|
Arcade|Duncan Laurence|2019|NL|W
Soldi|Mahmood|2019|IT|
Hatrið mun sigra|Hatari|2019|IS|
Spirit in the Sky|KEiiNO|2019|NO|
Zitti e buoni|Måneskin|2021|IT|W
Voilà|Barbara Pravi|2021|FR|
Tout l'univers|Gjon's Tears|2021|CH|
Shum|Go_A|2021|UA|
Dark Side|Blind Channel|2021|FI|
10 Years|Daði og Gagnamagnið|2021|IS|
Discoteque|The Roop|2021|LT|
El Diablo|Elena Tsagrinou|2021|CY|
The Wrong Place|Hooverphonic|2021|BE|
Grow|Jeangu Macrooy|2021|NL|
Stefania|Kalush Orchestra|2022|UA|W
Space Man|Sam Ryder|2022|GB|
SloMo|Chanel|2022|ES|
Brividi|Mahmood & Blanco|2022|IT|
Hold Me Closer|Cornelia Jakobs|2022|SE|
Snap|Rosa Linn|2022|AM|
Sentimentai|Monika Liu|2022|LT|
Miss You|Jérémie Makiese|2022|BE|
De diepte|S10|2022|NL|
Tattoo|Loreen|2023|SE|W
Cha Cha Cha|Käärijä|2023|FI|
Queen of Kings|Alessandra|2023|NO|
Because of You|Gustaph|2023|BE|
Blood & Glitter|Lord of the Lost|2023|DE|
Burning Daylight|Mia Nicolai & Dion Cooper|2023|NL|
The Code|Nemo|2024|CH|W
Rim Tim Tagi Dim|Baby Lasagna|2024|HR|
Europapa|Joost Klein|2024|NL|
Mon amour|Slimane|2024|FR|
Zorra|Nebulossa|2024|ES|
Dizzy|Olly Alexander|2024|GB|
Before the Party's Over|Mustii|2024|BE|
Wasted Love|JJ|2025|AT|W
Bara bada bastu|KAJ|2025|SE|
Espresso Macchiato|Tommy Cash|2025|EE|
C'est la vie|Claude|2025|NL|
Strobe Lights|Red Sebastian|2025|BE|
`;
