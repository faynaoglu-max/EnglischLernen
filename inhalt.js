// Kursinhalt. Aufbau:
// # Einheit          ## Lektion          > Grammatiktitel :: Erklärung
// Bild|Englisch|Deutsch      [richtig|falsch|falsch] = Lücke
// @ Dialog   A|Satz   B|richtige Antwort|falsch|falsch
// % Lesetext   Absatz   ? Frage|richtig|falsch|falsch
const KURS = String.raw`
# Erste Wörter
## Menschen
> Ein und viele :: Vor ein einzelnes Ding kommt a. Die Mehrzahl hat meist ein s: boy, boys. Ausnahmen lernst du mit: man, men – woman, women – child, children.
👦|a boy|ein Junge
👧|a girl|ein Mädchen
👨|a man|ein Mann
👩|a woman|eine Frau
👶|a baby|ein Baby
👨👨|two [men|man|mans]|zwei Männer
👩👩|two [women|woman|womans]|zwei Frauen
👦👧👦|three [children|child|childs]|drei Kinder
## Was machen sie?
> Gerade jetzt :: Was jemand gerade tut, sagst du mit is oder are und der Form auf -ing: The boy is eating. The children are eating.
👦🍎|The boy [is|are|am] eating an apple.|Der Junge isst einen Apfel.
👧🥛|The girl is [drinking|eating|reading] milk.|Das Mädchen trinkt Milch.
👨📖|The man is [reading|drinking|eating] a book.|Der Mann liest ein Buch.
👩‍🍳|The woman is [cooking|cook|cooks].|Die Frau kocht.
🏃‍♂️|The man is [running|swimming|sleeping].|Der Mann läuft.
🏊‍♀️|The woman is [swimming|running|sleeping].|Die Frau schwimmt.
👶💤|The baby is [sleeping|running|reading].|Das Baby schläft.
👧👦🍕|The children [are|is|am] eating pizza.|Die Kinder essen Pizza.
## Hallo und tschüss
> Höflich sein :: Please sagst du bei einer Bitte. Auf thank you antwortest du mit you’re welcome, nicht mit please.
👋😀|Hello!|Hallo!
🌅☕|Good morning!|Guten Morgen!
🌆👋|Good evening!|Guten Abend!
🌙🛏️|Good night!|Gute Nacht!
🚶‍♂️👋|Goodbye!|Auf Wiedersehen!
🎁😊|Thank you!|Danke!
😬🥛💦|I’m sorry!|Es tut mir leid!
👨🤝👩|Nice to meet you!|Schön, dich kennenzulernen!
## Er, sie und Berufe
> Das Verb be :: I am, you are, he is, she is, it is, we are, they are. Vor Berufen steht im Englischen a: She is a doctor.
👨‍🏫|He [is|are|am] a teacher.|Er ist Lehrer.
👩‍⚕️|She is a doctor.|Sie ist Ärztin.
👨‍🍳|[He|She|They] is a cook.|Er ist Koch.
👩‍🎓|[She|He|They] is a student.|Sie ist Studentin.
👮‍♂️|He is a police officer.|Er ist Polizist.
👩‍🌾|She [is|are|am] a farmer.|Sie ist Landwirtin.
👨‍🎓👩‍🎓|They [are|is|am] students.|Sie sind Studenten.
👨‍🍳👩‍🍳|[They|He|She] are cooks.|Sie sind Köche.
@ Im Sprachkurs
A|Hello! My name is Emma. What’s your name?
B|Hi Emma! My name is Ben.|I’m fine, thanks.|Goodbye, Emma!
A|Nice to meet you, Ben. How are you?
B|I’m fine, thank you. And you?|I’m a student.|My name is Ben.
A|I’m fine too. Are you a student?
B|Yes, I am.|Yes, I are.|Yes, she is.
A|Great! See you tomorrow!
B|See you! Bye!|Good morning!|You’re welcome.
% Emma stellt sich vor
Hello! My name is Emma. I am a student. This is Paul. He is a teacher. He is reading a book. This is Lisa. She is a doctor. She is drinking coffee.
? Who is a student?|Emma|Paul|Lisa
? What is Paul doing?|He is reading.|He is cooking.|He is sleeping.
? What is Lisa drinking?|Coffee|Milk|Water
# Zahlen und Farben
## Von eins bis zehn
> Zahlen :: Achte auf die Aussprache von three: Die Zunge liegt zwischen den Zähnen. Eight klingt wie das Wort ate.
n:1|one|eins
n:2|two|zwei
n:3|three|drei
n:4|four|vier
n:5|five|fünf
n:6|six|sechs
n:7|seven|sieben
n:8|eight|acht
n:9|nine|neun
n:10|ten|zehn
## Größere Zahlen
> Teen oder ty :: Dreizehn ist thirteen mit Betonung hinten, dreißig ist thirty mit Betonung vorn. Zusammengesetzt wird von links nach rechts: twenty-five.
n:11|eleven|elf
n:12|twelve|zwölf
n:13|thirteen|dreizehn
n:15|fifteen|fünfzehn
n:20|twenty|zwanzig
n:25|twenty-five|fünfundzwanzig
n:30|thirty|dreißig
n:50|fifty|fünfzig
n:100|a hundred|hundert
## Farben
> Farben :: Farben bleiben immer gleich, egal ob ein Ding oder viele: a red car, two red cars.
c:#e02b20|red|rot
c:#1f5fe0|blue|blau
c:#ffd21f|yellow|gelb
c:#1f9d4d|green|grün
c:#15161a|black|schwarz
c:#ffffff|white|weiß
c:#f07c12|orange|orange
c:#7b4a21|brown|braun
c:#f58ab8|pink|rosa
## Bunte Dinge
> A oder an :: Vor einem gesprochenen Vokal steht an: an apple, an orange. Entscheidend ist das nächste Wort: a red apple.
🍎|a [red|blue|black] apple|ein roter Apfel
🍏|a [green|red|brown] apple|ein grüner Apfel
🍌|a [yellow|blue|pink] banana|eine gelbe Banane
🚙|a [blue|green|yellow] car|ein blaues Auto
🐈‍⬛|a [black|white|green] cat|eine schwarze Katze
🐻|a [brown|blue|pink] bear|ein brauner Bär
🐷|a [pink|green|blue] pig|ein rosa Schwein
🍊|[an|a|two] orange|eine Orange
🍎🍎🍎|three red [apples|apple|an apple]|drei rote Äpfel
@ Die Telefonnummer
A|Hi! What’s your phone number?
B|It’s five, two, nine, four, one.|It’s red.|I’m twenty.
A|Five, two, nine, five, one?
B|No. Five, two, nine, four, one.|Yes, I am.|No, it’s blue.
A|OK, thank you. How old are you?
B|I’m twenty-five.|I have twenty-five.|It’s five o’clock.
A|And what’s your favourite colour?
B|My favourite colour is green.|My favourite number is ten.|I’m green.
% Toms Autos
Tom is thirty. He has three cars. One car is red and two cars are blue. His favourite colour is blue. His cat is black and his dog is brown.
? How old is Tom?|Thirty|Thirteen|Three
? How many cars are blue?|Two|One|Three
? What colour is the dog?|Brown|Black|Red
# Familie
## Meine Familie
> Familie :: Parents sind nur die Eltern. Verwandte heißen relatives. Brothers and sisters heißt Geschwister.
👩👧|mother and daughter|Mutter und Tochter
👨👦|father and son|Vater und Sohn
👦👧|brother and sister|Bruder und Schwester
👵|a grandmother|eine Großmutter
👴|a grandfather|ein Großvater
🤵‍♂️👰‍♀️|husband and wife|Ehemann und Ehefrau
👨👩👧👦|a family|eine Familie
👦👦|two brothers|zwei Brüder
👧👧|two sisters|zwei Schwestern
## Haben
> Have und has :: I have, you have, we have, they have – aber he has, she has, it has.
👩🐈|She [has|have|is] a cat.|Sie hat eine Katze.
👨🐕|He [has|have|is] a dog.|Er hat einen Hund.
👨👩🏠|They [have|has|are] a house.|Sie haben ein Haus.
👦🚲|The boy [has|have|are] a bike.|Der Junge hat ein Fahrrad.
👧📱|The girl has a phone.|Das Mädchen hat ein Handy.
👴🎩|The old man has a hat.|Der alte Mann hat einen Hut.
👩👦👦|She has two [sons|daughters|son].|Sie hat zwei Söhne.
👨👧👧|He has two [daughters|sons|daughter].|Er hat zwei Töchter.
## Sein, ihr, unser
> Wem gehört es? :: his für einen Mann, her für eine Frau, their für mehrere. Außerdem: my, your, our. Gehört etwas einer Person mit Namen, hängst du ’s an: Tom’s car.
👨🚗|[his|her|their] car|sein Auto
👩🚗|[her|his|their] car|ihr Auto (einer Frau)
👨👩🚗|[their|his|her] car|ihr Auto (von beiden)
👦⚽|[his|her|their] ball|sein Ball
👧⚽|[her|his|their] ball|ihr Ball (eines Mädchens)
👦👧⚽|[their|her|his] ball|ihr Ball (von beiden)
👵☂️|[her|his|their] umbrella|ihr Regenschirm
👴👓|[his|her|their] glasses|seine Brille
## Wie geht es ihnen?
> Fragen mit be :: Verb und Person tauschen den Platz: She is tired. – Is she tired? Kurzantwort: Yes, she is. No, she isn’t.
😀|He is happy.|Er ist glücklich.
😢|He is sad.|Er ist traurig.
😴|He is tired.|Er ist müde.
🤒|He is ill.|Er ist krank.
🥵|He is hot.|Ihm ist heiß.
🥶|He is cold.|Ihm ist kalt.
😡|He is angry.|Er ist wütend.
😋🍽️|He is hungry.|Er hat Hunger.
👵|She is old.|Sie ist alt.
@ Ein Familienfoto
A|Is this your family?
B|Yes, it is. This is my mother.|Yes, I am.|No, thank you.
A|And who is the boy?
B|He’s my brother.|She’s my sister.|It’s a dog.
A|How old is he?
B|He’s twelve.|He has twelve.|They’re twelve.
A|Do you have a sister?
B|No, I don’t.|No, I’m not.|No, she isn’t.
% Annas Familie
Anna has a big family. She has two brothers and one sister. Her father is a cook and her mother is a teacher. They have a small dog. His name is Max. Anna’s grandmother is eighty. She is old, but she is happy.
? How many brothers does Anna have?|Two|One|Three
? What is her mother’s job?|She is a teacher.|She is a cook.|She is a doctor.
? Who is Max?|The dog|The brother|The father
# Essen und Trinken
## Lebensmittel
> Zählbar oder nicht :: Eggs kannst du zählen: two eggs. Bread, cheese, rice und meat haben normalerweise keine Mehrzahl und kein a: some bread.
🍞|bread|Brot
🧀|cheese|Käse
🥚|an egg|ein Ei
🍚|rice|Reis
🥩|meat|Fleisch
🐟|fish|Fisch
🥔|a potato|eine Kartoffel
🍅|a tomato|eine Tomate
🍰|cake|Kuchen
🥕|a carrot|eine Karotte
## Getränke
> A cup of :: Mit cup, glass und bottle kannst du Getränke zählen: a cup of tea, two cups of tea.
🫖|a pot of [tea|coffee|water]|eine Kanne Tee
☕|a cup of [coffee|milk|juice]|eine Tasse Kaffee
🥛|a glass of [milk|wine|tea]|ein Glas Milch
🍷|a glass of [wine|milk|water]|ein Glas Wein
🧃|a carton of [juice|coffee|tea]|eine Packung Saft
🍺|a [beer|wine|milk]|ein Bier
🍾|a [bottle|cup|glass] of champagne|eine Flasche Champagner
☕☕|two [cups|cup|glasses] of coffee|zwei Tassen Kaffee
## Mögen und nicht mögen
> Do und does :: Verneinst du ein normales Verb, brauchst du don’t oder doesn’t: I don’t like fish. He doesn’t like fish. Nach doesn’t steht das Verb ohne s.
👦❤️🍕|The boy [likes|like|liking] pizza.|Der Junge mag Pizza.
👦🚫🐟|The boy [doesn’t|don’t|isn’t] like fish.|Der Junge mag keinen Fisch.
👧❤️🍓|The girl [likes|like|is] strawberries.|Das Mädchen mag Erdbeeren.
👧🚫🧅|The girl doesn’t [like|likes|liking] onions.|Das Mädchen mag keine Zwiebeln.
👨👩❤️🍝|They [like|likes|liking] pasta.|Sie mögen Nudeln.
👨👩🚫🍄|They [don’t|doesn’t|aren’t] like mushrooms.|Sie mögen keine Pilze.
👵❤️🍰|My grandmother [likes|like|do like] cake.|Meine Großmutter mag Kuchen.
👴🚫🍵|My grandfather [doesn’t|don’t|isn’t] like tea.|Mein Großvater mag keinen Tee.
## Im Restaurant
> Höflich bestellen :: I’d like ist die höfliche Form von I want. I’d ist kurz für I would: I’d like a coffee, please.
🙋‍♂️🍲|I’d like the soup, please.|Ich hätte gern die Suppe.
🙋‍♂️🍔🍟|I’d like a burger and chips, please.|Ich hätte gern einen Burger mit Pommes.
🙋‍♂️🥗|I’d like a salad, please.|Ich hätte gern einen Salat.
🙋‍♂️🧾|Can I have the bill, please?|Kann ich bitte die Rechnung haben?
🙋‍♂️📋|Can I have the menu, please?|Kann ich bitte die Speisekarte haben?
👨👩🍽️❓|A table for two, please.|Einen Tisch für zwei, bitte.
🤵‍♂️🍽️|The waiter has two plates.|Der Kellner hat zwei Teller.
😋👍|It’s delicious!|Es ist köstlich!
@ Im Café
A|Good afternoon! What would you like?
B|I’d like a cup of tea, please.|I’m a cup of tea.|I like the waiter.
A|With milk?
B|Yes, please.|Yes, I am.|Yes, it’s blue.
A|Would you like some cake too?
B|No, thank you.|No, I’m not.|No, she doesn’t.
A|Here you are. That’s four pounds.
B|Here you are. Thank you!|I’m four.|You’re hungry.
% Frühstück
Mark is hungry. It is eight o’clock and he is in the kitchen. For breakfast he has two eggs, bread and cheese. He drinks a cup of coffee. His daughter Mia doesn’t like eggs. She eats a banana and drinks a glass of milk.
? What does Mark drink?|Coffee|Tea|Milk
? What doesn’t Mia like?|Eggs|Bananas|Milk
? How many eggs does Mark have?|Two|One|Eight
# Zu Hause
## Zimmer
> The :: The heißt der, die und das. Es bleibt immer gleich, auch in der Mehrzahl: the house, the houses.
🍳🧊|the kitchen|die Küche
🛏️🌙|the bedroom|das Schlafzimmer
🛁🧼|the bathroom|das Badezimmer
🛋️📺|the living room|das Wohnzimmer
🌳🌷|the garden|der Garten
🚗🔧|the garage|die Garage
🏠|a house|ein Haus
🏢|a block of flats|ein Wohnblock
## Möbel und Dinge
> This is und these are :: Bei einem Ding: This is a chair. Bei mehreren: These are chairs.
🪑|a chair|ein Stuhl
🛏️|a bed|ein Bett
🛋️|a sofa|ein Sofa
🚪|a door|eine Tür
🪟|a window|ein Fenster
🪞|a mirror|ein Spiegel
🔑|a key|ein Schlüssel
📺|a TV|ein Fernseher
🚿|a shower|eine Dusche
💡|a light|ein Licht
## Wo ist die Katze?
> Kleine Ortswörter :: in = in, on = auf, under = unter, next to = neben, behind = hinter, in front of = vor, between = zwischen.
p:on|The cat is [on|under|in] the box.|Die Katze ist auf der Kiste.
p:under|The cat is [under|on|next to] the box.|Die Katze ist unter der Kiste.
p:in|The cat is [in|on|behind] the box.|Die Katze ist in der Kiste.
p:next|The cat is [next to|on|under] the box.|Die Katze ist neben der Kiste.
p:behind|The cat is [behind|in|on] the box.|Die Katze ist hinter der Kiste.
p:front|The cat is [in front of|behind|under] the box.|Die Katze ist vor der Kiste.
p:between|The cat is [between|behind|under] the boxes.|Die Katze ist zwischen den Kisten.
## Es gibt
> There is, there are :: Bei einem Ding: There is a bed. Bei mehreren: There are two beds. Frage: Is there a garden?
🛏️🛏️|There [are|is|am] two beds.|Es gibt zwei Betten.
🪑🪑🪑|There [are|is|have] three chairs.|Es gibt drei Stühle.
🪟🌳|There [is|are|has] a tree in front of the window.|Vor dem Fenster steht ein Baum.
🛋️🐈|There [is|are|am] a cat on the sofa.|Auf dem Sofa ist eine Katze.
🍽️🍎🍎|There [are|is|has] two apples on the plate.|Auf dem Teller liegen zwei Äpfel.
🛁🦆|There [is|are|have] a duck in the bath.|In der Badewanne ist eine Ente.
📚📚|There are a lot of books.|Es gibt viele Bücher.
📦🚫|There [isn’t|aren’t|don’t] a box.|Es gibt keine Kiste.
@ Wohnungsbesichtigung
A|Welcome! This is the flat.
B|Thank you. How many rooms are there?|How old are you?|What’s the time?
A|There are three rooms.
B|Is there a garden?|Are there a garden?|Is he a garden?
A|No, there isn’t. But there is a balcony.
B|Great! Where is the bathroom?|Who is the bathroom?|When is the bathroom?
A|It’s next to the bedroom.
B|I like it! Thank you.|I’m next to it.|It’s ill.
% Das neue Haus
Sara and Leo have a new house. There are two bedrooms, a big kitchen and a small bathroom. There isn’t a garage, but there is a garden. In the living room there is a green sofa. Their cat is under the sofa.
? How many bedrooms are there?|Two|One|Three
? What isn’t there?|A garage|A garden|A kitchen
? Where is the cat?|Under the sofa|On the sofa|In the garden
# Zeit und Alltag
## Wie spät ist es?
> Uhrzeit :: Achtung: half past seven ist halb acht. Quarter past heißt Viertel nach, quarter to heißt Viertel vor.
t:3:00|It’s three o’clock.|Es ist drei Uhr.
t:7:00|It’s seven o’clock.|Es ist sieben Uhr.
t:7:30|It’s [half past|half to|quarter to] seven.|Es ist halb acht.
t:9:15|It’s quarter [past|to|half] nine.|Es ist Viertel nach neun.
t:9:45|It’s quarter [to|past|half] ten.|Es ist Viertel vor zehn.
t:12:00|It’s twelve o’clock.|Es ist zwölf Uhr.
t:5:10|It’s ten [past|to|half] five.|Es ist zehn nach fünf.
t:4:50|It’s ten [to|past|half] five.|Es ist zehn vor fünf.
## Wochentage
> Tage :: Wochentage schreibst du groß. Am Montag heißt on Monday. Am Wochenende heißt at the weekend.
d:Mo|Monday|Montag
d:Di|Tuesday|Dienstag
d:Mi|Wednesday|Mittwoch
d:Do|Thursday|Donnerstag
d:Fr|Friday|Freitag
d:Sa|Saturday|Samstag
d:So|Sunday|Sonntag
d:Sa + So|the weekend|das Wochenende
## Mein Tag
> He, she, it: das s muss mit :: Was regelmäßig passiert, steht im Simple Present: I get up, he gets up. Bei he, she und it bekommt das Verb ein s.
⏰🛏️|She [gets|get|getting] up at seven.|Sie steht um sieben auf.
🚿👩|She [has|have|having] a shower.|Sie duscht.
🥣👩|She [eats|eat|eating] breakfast.|Sie frühstückt.
👩🚌|She [goes|go|going] to work by bus.|Sie fährt mit dem Bus zur Arbeit.
👩💻|She [works|work|working] in an office.|Sie arbeitet in einem Büro.
🥪👩|She has a sandwich for lunch.|Zum Mittagessen isst sie ein Sandwich.
👩📺|She [watches|watch|watchs] TV in the evening.|Abends sieht sie fern.
👩🛏️🌙|She [goes|go|gos] to bed at eleven.|Sie geht um elf ins Bett.
## Tageszeiten und wie oft
> Immer, manchmal, nie :: Always, usually, often, sometimes und never stehen vor dem Verb: I always drink coffee. Nach be stehen sie dahinter: He is never late.
🌅|in the morning|am Morgen
☀️🕑|in the afternoon|am Nachmittag
🌆|in the evening|am Abend
🌙⭐|at night|in der Nacht
✅✅✅|always|immer
✅❌✅|sometimes|manchmal
❌❌❌|never|nie
⏰😱|He is late!|Er ist zu spät!
@ Einen Termin machen
A|Hello, Dr Hill’s office.
B|Hello! I’d like an appointment, please.|Goodbye, Dr Hill!|I’m Dr Hill’s office.
A|Is Tuesday OK?
B|No, sorry. I work on Tuesday.|No, I’m not Tuesday.|Yes, at Monday.
A|What about Friday at half past ten?
B|Yes, that’s fine.|Yes, I do Friday.|Yes, it’s twenty.
A|What’s your name, please?
B|My name is Jan Weber.|My name is Friday.|It’s ten o’clock.
% Ein Tag mit Lukas
Lukas is a bus driver. He gets up at five o’clock. He always drinks coffee, but he never eats breakfast. He starts work at six and finishes at two. In the afternoon he sometimes plays football. He goes to bed at ten.
? When does Lukas get up?|At five|At six|At ten
? What does he never do?|Eat breakfast|Drink coffee|Play football
? When does he finish work?|At two|At six|At five
# Kleidung und Einkaufen
## Kleidung
> Immer Mehrzahl :: Trousers, jeans und glasses stehen im Englischen immer in der Mehrzahl: These trousers are blue.
👕|a T-shirt|ein T-Shirt
👖|jeans|eine Jeans
👗|a dress|ein Kleid
🧥|a coat|ein Mantel
👟|a trainer|ein Turnschuh
🧦|socks|Socken
🧣|a scarf|ein Schal
👒|a hat|ein Hut
🧤|gloves|Handschuhe
👔|a shirt and tie|Hemd und Krawatte
## Was tragen sie?
> Wearing :: Kleidung, die jemand gerade anhat: She is wearing a dress. Frage: What is she wearing?
👩👗|She is [wearing|wears|wear] a dress.|Sie trägt ein Kleid.
👨👔|He [is|are|am] wearing a tie.|Er trägt eine Krawatte.
👦🧢|The boy is wearing a cap.|Der Junge trägt eine Kappe.
👧🧣🧤|The girl is wearing a scarf and gloves.|Das Mädchen trägt einen Schal und Handschuhe.
👨👓|He is wearing glasses.|Er trägt eine Brille.
👩👢|She is wearing boots.|Sie trägt Stiefel.
👨👩🧥|They [are|is|am] wearing coats.|Sie tragen Mäntel.
👶🧦|The baby is wearing socks.|Das Baby trägt Socken.
## Im Geschäft
> Was kostet das? :: Ein Ding: How much is it? Mehrere Dinge: How much are they?
👗❓💷|How much [is|are|does] the dress?|Was kostet das Kleid?
👖❓💷|How much [are|is|do] the jeans?|Was kosten die Jeans?
💎💰💰💰|It’s expensive.|Es ist teuer.
🪙👍|It’s cheap.|Es ist billig.
💳|I’d like to pay by card.|Ich möchte mit Karte zahlen.
💵|I’d like to pay in cash.|Ich möchte bar zahlen.
🛒|a shopping trolley|ein Einkaufswagen
🏬|a department store|ein Kaufhaus
## Gegensätze
> Eigenschaften :: Eigenschaftswörter stehen vor dem Ding und ändern sich nie: a big dog, two big dogs.
b:🐘|a [big|small|cheap] elephant|ein großer Elefant
l:🐘|a [small|big|long] elephant|ein kleiner Elefant
🐇💨|It’s [fast|slow|old].|Es ist schnell.
🐢|It’s [slow|fast|hot].|Es ist langsam.
🔥|It’s [hot|cold|small].|Es ist heiß.
🧊|It’s [cold|hot|fast].|Es ist kalt.
🎁✨|It’s new.|Es ist neu.
🏚️|It’s an old house.|Es ist ein altes Haus.
@ Im Kleidergeschäft
A|Hello! Can I help you?
B|Yes, please. I’d like a blue shirt.|Yes, I’m a blue shirt.|No, I can.
A|What size are you?
B|Medium, please.|I’m thirty.|It’s Monday.
A|Here you are. Do you like it?
B|Yes! How much is it?|Yes! How much are you?|Yes! What time is it?
A|It’s twenty pounds.
B|OK, I’ll take it.|OK, I’m twenty.|OK, it’s cold.
% Einkaufen am Samstag
It is Saturday. Nina is in a department store. She is wearing a red coat. She would like a new dress for a party. The black dress is ninety pounds. It is very expensive. The green dress is thirty pounds. Nina buys the green dress and pays by card.
? What is Nina wearing?|A red coat|A green dress|A black dress
? How much is the black dress?|Ninety pounds|Nineteen pounds|Thirty pounds
? How does she pay?|By card|In cash|She doesn’t pay.
# In der Stadt
## Orte
> At, in, to :: Du bist at the station oder in the park. Du gehst to the station. Zu Hause heißt at home, nach Hause gehen heißt go home.
🏦|a bank|eine Bank
🏥|a hospital|ein Krankenhaus
🏫|a school|eine Schule
💊🏪|a pharmacy|eine Apotheke
🎬🍿|a cinema|ein Kino
📮|a post box|ein Briefkasten
⛪|a church|eine Kirche
🏨|a hotel|ein Hotel
📚🏛️|a library|eine Bücherei
🥖🥐|a bakery|eine Bäckerei
## Unterwegs
> By bus, on foot :: Das Verkehrsmittel steht mit by: by car, by train. Nur zu Fuß heißt on foot.
🚌|by bus|mit dem Bus
🚆|by train|mit dem Zug
🚗|by car|mit dem Auto
🚲|by bike|mit dem Fahrrad
✈️|by plane|mit dem Flugzeug
⛴️|by ferry|mit der Fähre
🚕|by taxi|mit dem Taxi
🚶‍♂️|[on|by|with] foot|zu Fuß
## Der Weg
> Anweisungen :: Für Anweisungen reicht das Verb allein: Turn left. Stop! Verneint: Don’t turn left.
⬅️|Turn left.|Biegen Sie links ab.
➡️|Turn right.|Biegen Sie rechts ab.
⬆️|Go straight on.|Gehen Sie geradeaus.
🛑|Stop!|Halt!
🚦|at the traffic lights|an der Ampel
🌉|Go over the bridge.|Gehen Sie über die Brücke.
🗺️😕|I’m lost.|Ich habe mich verlaufen.
🚻❓|Where are the toilets, please?|Wo sind die Toiletten, bitte?
## Wohin gehen sie?
> Going to :: Bewegung zu einem Ort: She is going to the bank. Ohne the: go to school, go to work, go to bed, go home.
👦🏫|The boy is going [to|at|in] school.|Der Junge geht zur Schule.
👩🏦|The woman is going to the bank.|Die Frau geht zur Bank.
👨🏥|The man is going to the hospital.|Der Mann geht ins Krankenhaus.
👨👩🎬|They [are|is|am] going to the cinema.|Sie gehen ins Kino.
👧👦🏞️|The children are going to the park.|Die Kinder gehen in den Park.
👵⛪|The old woman is going to church.|Die alte Frau geht in die Kirche.
👨✈️|The man is going to the airport.|Der Mann fährt zum Flughafen.
👩🏠|The woman is going [home|to home|at home].|Die Frau geht nach Hause.
@ Nach dem Weg fragen
A|You look lost. Can I help you?
B|Yes, please. Where is the station?|Yes, I’m the station.|No, it’s a station.
A|Go straight on and turn left at the bank.
B|Turn left at the bank. Is it far?|Turn right at the school. Are you far?|The bank is left-handed.
A|No, it’s five minutes on foot.
B|Great, thank you very much!|Five feet, please.|Please, please.
A|You’re welcome. Have a nice day!
B|You too! Goodbye!|I’m two. Hello!|It’s Tuesday.
% Die kleine Stadt
Oakby is a small town. There is a school, a church and a library, but there isn’t a cinema. The bakery is next to the library. The station is behind the church. Mr Green lives in Oakby. He goes to work by train. On Saturday he goes to the bakery on foot.
? Where is the bakery?|Next to the library|Behind the church|Next to the station
? What isn’t there in Oakby?|A cinema|A school|A church
? How does Mr Green go to work?|By train|By bus|On foot
# Arbeit und Schule
## Mehr Berufe
> What do you do? :: So fragst du nach dem Beruf. Antwort: I’m a nurse. Oder: I work in a hospital.
👨‍🚒|a firefighter|ein Feuerwehrmann
👨‍🔧|a mechanic|ein Mechaniker
👩‍✈️|a pilot|eine Pilotin
👩‍🎨|an artist|eine Künstlerin
👷‍♂️|a builder|ein Bauarbeiter
💇‍♀️|a hairdresser’s|ein Friseursalon
👩‍🔬|a scientist|eine Wissenschaftlerin
👨‍💼|an office worker|ein Büroangestellter
## Im Klassenzimmer
> Plural auf -es und -ies :: Nach s, x, ch und sh folgt -es: boxes. Aus y nach einem Mitlaut wird -ies: dictionary, dictionaries.
✏️|a pencil|ein Bleistift
🖊️|a pen|ein Kugelschreiber
📖|a book|ein Buch
✂️|scissors|eine Schere
💻|a laptop|ein Laptop
🎒|a school bag|eine Schultasche
📏|a ruler|ein Lineal
📝|a test|ein Test
🗑️|a bin|ein Mülleimer
## Können
> Can und can’t :: Can bleibt bei allen Personen gleich und hat nie ein s: She can swim. Danach steht das Verb in der Grundform. Verneint: can’t.
🐦|A bird can [fly|flies|flying].|Ein Vogel kann fliegen.
🐟🌊|A fish can [swim|fly|walk].|Ein Fisch kann schwimmen.
🐘🚫✈️|An elephant [can’t|can|doesn’t] fly.|Ein Elefant kann nicht fliegen.
👶🚫📖|A baby [can’t|can|isn’t] read.|Ein Baby kann nicht lesen.
👩🎸|She can [play|plays|playing] the guitar.|Sie kann Gitarre spielen.
👨🎤|He can [sing|sings|singing].|Er kann singen.
👧🚲|The girl can ride a bike.|Das Mädchen kann Fahrrad fahren.
👨🚫🚗|He [can’t|can|isn’t] drive.|Er kann nicht Auto fahren.
## Im Büro und am Telefon
> Bitten mit can :: Can you help me? ist eine Bitte. Can I …? fragt um Erlaubnis: Can I open the window?
📧|I’m writing an email.|Ich schreibe eine E-Mail.
📞🙂|Can I speak to Mr Hill, please?|Kann ich bitte mit Herrn Hill sprechen?
👥📊|We’re in a meeting.|Wir sind in einer Besprechung.
🖨️❌|The printer is broken.|Der Drucker ist kaputt.
☕🕚|Let’s have a break.|Machen wir eine Pause.
🆘🙋‍♂️|Can you help me, please?|Können Sie mir bitte helfen?
🪟🙋‍♀️❓|Can I open the window?|Kann ich das Fenster öffnen?
🐌🗣️|Can you speak slowly, please?|Können Sie bitte langsam sprechen?
@ Der erste Arbeitstag
A|Good morning! Are you the new colleague?
B|Yes, I am. My name is Nora.|Yes, I do. Nora.|Yes, it’s new.
A|Hi Nora! Where are you from?
B|I’m from Germany.|I’m to Germany.|I’m at work.
A|Can you speak French?
B|No, I can’t. But I can speak English.|No, I don’t can.|Yes, I’m French fries.
A|OK! Your desk is next to the window.
B|Thank you. And where is the printer?|Thank you. Who is the window?|Thank you. When are you?
% Tims Arbeit
Tim is a mechanic. He works in a garage from Monday to Friday. He can repair cars and bikes, but he can’t repair computers. His sister Kate is a scientist. She works in a laboratory and speaks three languages. Tim speaks only English.
? Where does Tim work?|In a garage|In a laboratory|In an office
? What can’t he repair?|Computers|Cars|Bikes
? How many languages does Kate speak?|Three|One|Two
# Freizeit
## Hobbys
> Like und -ing :: Nach like steht oft die Form auf -ing: I like dancing. She likes reading.
💃|She likes [dancing|dances|dance].|Sie tanzt gern.
👩‍🎨|She likes [painting|paints|paint].|Sie malt gern.
📷👨|He likes [taking|takes|take] photos.|Er fotografiert gern.
🎣👨|He likes [fishing|fishes|fish].|Er angelt gern.
🎧👧|She likes listening to music.|Sie hört gern Musik.
🎮👦|He likes playing computer games.|Er spielt gern Computerspiele.
👵🧶|She likes knitting.|Sie strickt gern.
👨👩⛺|They [like|likes|liking] camping.|Sie zelten gern.
## Sport
> Play, go, do :: Ballspiele mit play: play tennis. Sport auf -ing mit go: go swimming. Anderes mit do: do yoga.
⚽|[play|go|do] football|Fußball spielen
🎾|[play|go|do] tennis|Tennis spielen
🏀|[play|go|do] basketball|Basketball spielen
🏊‍♂️|[go|play|do] swimming|schwimmen gehen
⛷️|[go|play|do] skiing|Ski fahren gehen
🧘‍♀️|[do|play|go] yoga|Yoga machen
🚴‍♂️|[go|play|do] cycling|Rad fahren gehen
🥾⛰️|[go|play|do] hiking|wandern gehen
## Fragen stellen
> Fragewörter :: who = wer, what = was, where = wo, when = wann, why = warum, how = wie. Achtung: who heißt wer und where heißt wo!
👤❓|[Who|Where|When] is he?|Wer ist er?
📍❓|[Where|Who|What] is it?|Wo ist es?
🕒❓|What [time|day|colour] is it?|Wie spät ist es?
🎂🔢❓|How [old|much|many] are you?|Wie alt bist du?
💷❓|How [much|many|old] is it?|Wie viel kostet es?
🌍❓|Where are you [from|to|at]?|Woher kommst du?
😢❓|[Why|Who|Where] are you sad?|Warum bist du traurig?
🎨❓|What [colour|time|day] is it?|Welche Farbe hat es?
## Einladen und feiern
> Vorschläge machen :: Let’s heißt Lass uns: Let’s dance! Would you like to …? ist eine höfliche Einladung.
🎂🎉|Happy birthday!|Alles Gute zum Geburtstag!
🎄🎅|Merry Christmas!|Frohe Weihnachten!
🎆🥂|Happy New Year!|Ein gutes neues Jahr!
🎬🍿👫|Let’s go to the cinema!|Lass uns ins Kino gehen!
💃🕺|Let’s dance!|Lass uns tanzen!
🎟️🎵❓|Would you like to go to the concert?|Möchtest du ins Konzert gehen?
👍😃|Yes, I’d love to!|Ja, sehr gern!
😔🙅‍♂️|Sorry, I can’t.|Tut mir leid, ich kann nicht.
@ Pläne fürs Wochenende
A|What do you do in your free time?
B|I like hiking and reading.|I’m free, thanks.|It’s half past two.
A|Me too! Would you like to go hiking on Sunday?
B|Yes, I’d love to! When?|Yes, I’m Sunday.|No, I like.
A|At nine o’clock?
B|That’s early! What about ten?|That’s nine years old!|I’m ten o’clock.
A|OK, ten o’clock. See you on Sunday!
B|See you on Sunday!|See you yesterday!|Good night, Sunday!
% Zwei Freunde
Ella and Sam are friends. Ella likes sport. She plays tennis on Tuesday and goes swimming on Friday. Sam doesn’t like sport. He likes painting and taking photos. At the weekend they often go to the cinema. On Sunday it is Sam’s birthday, and Ella has a new camera for him.
? When does Ella play tennis?|On Tuesday|On Friday|On Sunday
? What does Sam like?|Painting|Tennis|Swimming
? What is Sam’s present?|A camera|A cinema|A book
# Wetter und Reisen
## Das Wetter
> It’s raining :: Beim Wetter steht immer it: It’s sunny. It’s raining. What’s the weather like? heißt: Wie ist das Wetter?
☀️😎|It’s sunny.|Es ist sonnig.
🌧️|It’s raining.|Es regnet.
❄️🌨️|It’s snowing.|Es schneit.
💨🍃|It’s windy.|Es ist windig.
☁️|It’s cloudy.|Es ist bewölkt.
⛈️|There’s a storm.|Es gibt ein Gewitter.
🌫️|It’s foggy.|Es ist neblig.
🌈|There’s a rainbow.|Da ist ein Regenbogen.
## Monate und Jahreszeiten
> In, on, at :: In bei Monaten und Jahreszeiten: in July. On bei Tagen: on Monday. At bei Uhrzeiten: at six.
🌷🐣|spring|Frühling
🏖️☀️|summer|Sommer
🍂🍁|autumn|Herbst
⛄❄️|winter|Winter
d:Januar|January|Januar
d:März|March|März
d:Mai|May|Mai
d:Juli|July|Juli
d:Oktober|October|Oktober
d:Dezember|December|Dezember
## Länder und Sprachen
> Groß geschrieben :: Länder, Sprachen und Nationalitäten schreibst du immer groß: I’m German. I speak English.
🇩🇪|I’m from Germany.|Ich komme aus Deutschland.
🇬🇧|I’m from Great Britain.|Ich komme aus Großbritannien.
🇫🇷|I’m from France.|Ich komme aus Frankreich.
🇪🇸|I’m from Spain.|Ich komme aus Spanien.
🇮🇹|I’m from Italy.|Ich komme aus Italien.
🇹🇷|I’m from Turkey.|Ich komme aus der Türkei.
🇺🇸|I’m from the USA.|Ich komme aus den USA.
🇯🇵|I’m from Japan.|Ich komme aus Japan.
## Auf Reisen
> Going to für Pläne :: Was du vorhast, sagst du mit be going to: We’re going to visit London. I’m going to buy a ticket.
🛂|a passport|ein Reisepass
🧳|a suitcase|ein Koffer
🎫|a ticket|eine Fahrkarte
🏖️|the beach|der Strand
🏔️|the mountains|die Berge
🛎️🏨|I have a reservation.|Ich habe eine Reservierung.
🚆🕙❓|When does the train leave?|Wann fährt der Zug ab?
🎫🎫🙏|Two tickets to London, please.|Zwei Fahrkarten nach London, bitte.
@ Im Hotel
A|Good evening! Welcome to the Park Hotel.
B|Good evening. I have a reservation.|Good night. I am a reservation.|Goodbye. I have a hotel.
A|What’s your name, please?
B|Weber. W, E, B, E, R.|Two nights.|Yes, please.
A|Thank you. How many nights?
B|Three nights, please.|Three o’clock, please.|At night, please.
A|Here’s your key. Breakfast is from seven to ten.
B|Thank you. Is there Wi-Fi?|Thank you. I’m from seven.|Thank you. Are you breakfast?
% Urlaub in Schottland
In August the Bauer family is going to visit Scotland. They are going to go by car and ferry. In Scotland it often rains, so they have umbrellas and warm coats. They would like to see the mountains and the sea. Their son Finn would like to see an old castle.
? When are they going to visit Scotland?|In August|In autumn|In April
? How are they going to travel?|By car and ferry|By plane|By train
? What would Finn like to see?|A castle|A mountain|A football game
# Körper und Vergangenheit
## Der Körper
> Unregelmäßige Mehrzahl :: foot, feet – tooth, teeth. Bei Körperteilen steht my, your, his oder her: My leg hurts.
👁️|an eye|ein Auge
👂|an ear|ein Ohr
👃|a nose|eine Nase
👄|a mouth|ein Mund
✋|a hand|eine Hand
🦶|a foot|ein Fuß
🦵|a leg|ein Bein
💪|an arm|ein Arm
🦷|a tooth|ein Zahn
## Beim Arzt
> Schmerzen :: Mit have: I have a headache. Oder mit hurt: My back hurts, my feet hurt. Ein Rat: You should drink a lot of water.
🤕|I have a headache.|Ich habe Kopfschmerzen.
🦷😖|I have toothache.|Ich habe Zahnschmerzen.
🤧|I have a cold.|Ich bin erkältet.
🤒🌡️|I have a temperature.|Ich habe Fieber.
🦵😖|My leg [hurts|hurt|is hurt].|Mein Bein tut weh.
🦶🦶😖|My feet [hurt|hurts|hurting].|Meine Füße tun weh.
🚑📞|Call an ambulance!|Rufen Sie einen Krankenwagen!
👩‍⚕️📅|I need an appointment.|Ich brauche einen Termin.
## Gestern war
> Was und were :: Die Vergangenheit von be: I was, he was, she was, it was – you were, we were, they were. Verneint: wasn’t, weren’t.
👨🏖️|He [was|were|is] at the beach yesterday.|Er war gestern am Strand.
👨👩🏖️|They [were|was|are] at the beach yesterday.|Sie waren gestern am Strand.
👩🤒🛏️|She [was|were|are] ill last week.|Sie war letzte Woche krank.
👧👦🏫|The children [were|was|is] at school.|Die Kinder waren in der Schule.
👴📷👦|He [was|were|are] young then.|Damals war er jung.
🌧️🗓️|It [was|were|are] rainy yesterday.|Gestern war es regnerisch.
🎉😃|The party [was|were|are] great!|Die Party war toll!
🏪🔒|The shop [wasn’t|weren’t|don’t] open.|Das Geschäft war nicht geöffnet.
## Was ist passiert?
> Simple Past :: Regelmäßige Verben bekommen -ed: play, played. Viele häufige sind unregelmäßig: go, went – eat, ate – see, saw – buy, bought. Verneint: I didn’t go.
👨⚽|He [played|plays|play] football yesterday.|Er hat gestern Fußball gespielt.
👩🎬|She [went|goes|go] to the cinema last night.|Sie ist gestern Abend ins Kino gegangen.
👦🍰|The boy [ate|eats|eat] a cake yesterday.|Der Junge hat gestern einen Kuchen gegessen.
👧👗🛍️|The girl [bought|buys|buy] a dress yesterday.|Das Mädchen hat gestern ein Kleid gekauft.
👨👩🐘|They [saw|see|sees] an elephant yesterday.|Sie haben gestern einen Elefanten gesehen.
👵📞|My grandmother [called|calls|call] yesterday.|Meine Großmutter hat gestern angerufen.
👨🚌🚫|He [didn’t|doesn’t|wasn’t] go by bus yesterday.|Er ist gestern nicht mit dem Bus gefahren.
👩🏠🧹|She [cleaned|cleans|clean] the house yesterday.|Sie hat gestern das Haus geputzt.
@ Wie war dein Wochenende?
A|Hi! How was your weekend?
B|It was great! I went to the beach.|It is great! I go tomorrow.|It were a weekend.
A|Lucky you! Was it sunny?
B|Yes, it was.|Yes, it were.|Yes, I did.
A|What did you eat?
B|I ate fish and chips.|I eated fish.|I eat yesterday.
A|Nice! I was ill. I stayed in bed.
B|Oh no! Are you OK now?|Great! Happy birthday!|How much is it?
% Ein schöner Tag
Yesterday was Sunday. Marie got up at nine and had breakfast with her brother. Then they went to the zoo by bus. They saw elephants, bears and a very old turtle. For lunch they ate pizza. In the evening Marie was tired but happy.
? Where did they go?|To the zoo|To the beach|To the cinema
? What did they eat for lunch?|Pizza|Fish|Breakfast
? How was Marie in the evening?|Tired but happy|Sad and ill|Angry
`;
