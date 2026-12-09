const S=[
{id:"math",n:"Matematica",e:"➗",c:"#3478df",t:"#edf4ff",d:"Numeri e problemi"},
{id:"science",n:"Scienze",e:"🔬",c:"#1b9b69",t:"#eaf8f0",d:"Natura e corpo umano"},
{id:"italian",n:"Italiano",e:"📚",c:"#e58a35",t:"#fff3e8",d:"Parole e grammatica"},
{id:"geo",n:"Geografia",e:"🌍",c:"#8660d8",t:"#f2edff",d:"Italia e mondo"},
{id:"geometry",n:"Geometria",e:"📐",c:"#d45b9c",t:"#fff0f7",d:"Figure e misure"},{id:"english",n:"Inglese",e:"🇬🇧",c:"#3979c9",t:"#edf4ff",d:"Words and simple sentences"},{id:"music",n:"Musica",e:"🎵",c:"#b35acb",t:"#f8edff",d:"Suoni, ritmo e strumenti"}];
const Q=[];
function add(g,s,p,a,w,x){Q.push({g,s,p,a,w,x,level:'medio'})}
const data={
1:{
math:[
["Quanto fa 3 + 2?","5",["4","6","7"],"3 più 2 fa 5."],["Quanto fa 8 − 3?","5",["4","6","3"],"8 meno 3 fa 5."],["Quale numero viene dopo 19?","20",["18","21","29"],"Dopo 19 viene 20."],["Quante unità ci sono in una decina?","10",["5","9","12"],"Una decina è formata da dieci unità."],["Hai 4 mele e ne ricevi 3. Quante sono?","7",["6","8","9"],"4 più 3 fa 7."]
],
science:[
["Quale animale fa le uova?","Gallina",["Gatto","Cane","Mucca"],"La gallina è un uccello oviparo."],["Di che cosa ha bisogno una pianta per crescere?","Acqua e luce",["Solo buio","Plastica","Caramelle"],"Acqua e luce aiutano la pianta a vivere."],["Quale parte del corpo usiamo per vedere?","Occhi",["Orecchie","Mani","Piedi"],"Gli occhi sono gli organi della vista."],["Quale animale vive nell'acqua?","Pesce",["Leone","Cavallo","Gallina"],"I pesci vivono nell'acqua e respirano con le branchie."],["Quante zampe ha normalmente un insetto?","Sei",["Quattro","Otto","Dieci"],"Gli insetti hanno sei zampe."]
],
italian:[
["Quale parola inizia con la lettera M?","Mela",["Sole","Casa","Luna"],"Mela inizia con M."],["Qual è il plurale di gatto?","Gatti",["Gatto","Gatte","Gattino"],"Il plurale di gatto è gatti."],["Quale parola è un nome di persona?","Bambina",["Correre","Alto","Velocemente"],"Bambina indica una persona."],["Completa: Il sole _____.","brilla",["brillano","brilliamo","brillate"],"Il soggetto singolare richiede brilla."],["Quale parola fa rima con pane?","Cane",["Mare","Sole","Fiore"],"Pane e cane terminano con lo stesso suono."]
],
geo:[
["Come si chiama il luogo in cui abitiamo?","Terra",["Luna","Sole","Marte"],"Viviamo sul pianeta Terra."],["Quale elemento troviamo in una città?","Strade",["Ghiacciai soltanto","Crateri","Vulcani sempre"],"Le città hanno strade ed edifici."],["Dove si trova il mare?","Sulla superficie terrestre",["Nel cielo","Sotto il centro della Terra","Sulla Luna"],"I mari ricoprono parte della superficie terrestre."],["Quale mezzo viaggia sull'acqua?","Nave",["Treno","Bicicletta","Automobile"],"La nave naviga sull'acqua."],["Quale paesaggio ha molta sabbia e poche piogge?","Deserto",["Foresta pluviale","Ghiacciaio","Prato alpino"],"Il deserto è molto arido."]
],
geometry:[
["Quanti lati ha un triangolo?","3",["2","4","5"],"Il triangolo ha tre lati."],["Quale figura è rotonda?","Cerchio",["Quadrato","Triangolo","Rettangolo"],"Il cerchio è una figura rotonda."],["Quanti lati ha un quadrato?","4",["3","5","6"],"Il quadrato ha quattro lati."],["Quale oggetto assomiglia a una sfera?","Palla",["Libro","Scatola","Finestra"],"La palla ha forma sferica."],["Quanti vertici ha un triangolo?","3",["2","4","5"],"Un triangolo ha tre vertici."]
]},
2:{
math:[
["Quanto fa 24 + 15?","39",["38","40","41"],"24 più 15 fa 39."],["Quanto fa 50 − 18?","32",["28","38","42"],"50 meno 18 fa 32."],["Quanto fa 5 × 2?","10",["7","8","12"],"Cinque gruppi da due fanno dieci."],["Qual è la metà di 18?","9",["8","10","12"],"La metà di 18 è 9."],["Hai 3 sacchetti con 4 biglie ciascuno. Quante biglie?","12",["7","9","16"],"3 gruppi da 4 fanno 12."]
],
science:[
["Quale organo usiamo per ascoltare?","Orecchie",["Occhi","Naso","Mani"],"Le orecchie permettono l'udito."],["Quale animale è un mammifero?","Delfino",["Trota","Rana","Lucertola"],"Il delfino è un mammifero."],["Quale parte della pianta assorbe acqua?","Radice",["Fiore","Frutto","Petalo"],"Le radici assorbono acqua dal terreno."],["L'acqua può diventare ghiaccio quando...","si raffredda molto",["si scalda","si mescola alla sabbia","si illumina"],"L'acqua solidifica quando si raffredda fino al punto di congelamento."],["Quale alimento deriva dal latte?","Formaggio",["Pane","Riso","Mela"],"Il formaggio si produce con il latte."]
],
italian:[
["Qual è il contrario di alto?","Basso",["Largo","Lungo","Grande"],"Basso è il contrario di alto."],["Qual è il verbo nella frase 'Marta canta'?","Canta",["Marta","La","Nessuno"],"Canta indica l'azione."],["Qual è il plurale di amico?","Amici",["Amiche","Amico","Amicii"],"Il plurale maschile di amico è amici."],["Quale parola è un aggettivo?","Rosso",["Tavolo","Saltare","Ieri"],"Rosso descrive una qualità."],["Completa: Noi _____ a scuola.","andiamo",["vai","vanno","andate"],"Con noi si usa andiamo."]
],
geo:[
["Qual è la capitale d'Italia?","Roma",["Milano","Torino","Napoli"],"Roma è la capitale d'Italia."],["Quale paesaggio ha alte montagne?","Montagna",["Pianura","Costa","Deserto"],"La montagna presenta rilievi elevati."],["Dove sfocia un fiume?","Nel mare o in un lago",["Sulla cima di un monte","Nel cielo","Nel deserto sempre"],"La foce è il punto in cui il fiume termina."],["Quale punto cardinale indica il sorgere del Sole?","Est",["Ovest","Nord","Sud"],"Il Sole sorge a est."],["Quale regione italiana ha Venezia come capoluogo?","Veneto",["Lombardia","Toscana","Liguria"],"Venezia è il capoluogo del Veneto."]
],
geometry:[
["Quanti angoli ha un rettangolo?","4",["3","5","6"],"Il rettangolo ha quattro angoli."],["Quale figura ha tre lati?","Triangolo",["Quadrato","Pentagono","Cerchio"],"Il triangolo ha tre lati."],["Quanti centimetri formano un metro?","100",["10","50","1000"],"Un metro corrisponde a 100 centimetri."],["Quale solido assomiglia a una scatola da scarpe?","Parallelepipedo",["Sfera","Cono","Cilindro"],"Una scatola ha forma di parallelepipedo."],["Quanti lati uguali ha un quadrato?","4",["2","3","Nessuno"],"I quattro lati del quadrato sono uguali."]
]},
3:{
math:[
["Quanto fa 7 × 8?","56",["54","48","64"],"7 per 8 fa 56."],["Quanto fa 144 ÷ 12?","12",["10","11","14"],"144 diviso 12 fa 12."],["Quanto fa 235 + 148?","383",["373","393","483"],"235 più 148 fa 383."],["Qual è il triplo di 24?","72",["48","68","84"],"24 per 3 fa 72."],["Un libro costa 8 euro. Quanto costano 4 libri?","32 euro",["24 euro","28 euro","36 euro"],"8 per 4 fa 32 euro."]
],
science:[
["Quale organo pompa il sangue?","Cuore",["Polmone","Stomaco","Cervello"],"Il cuore pompa il sangue."],["Quale processo permette alle piante di usare la luce per produrre nutrimento?","Fotosintesi",["Digestione","Evaporazione","Germinazione"],"La fotosintesi usa la luce per produrre zuccheri."],["A quale temperatura ghiaccia l'acqua pura normalmente?","0 °C",["10 °C","50 °C","100 °C"],"A pressione normale l'acqua ghiaccia a 0 °C."],["Quale animale è un anfibio?","Rana",["Serpente","Aquila","Delfino"],"La rana è un anfibio."],["Quale gas è necessario alla respirazione umana?","Ossigeno",["Elio","Metano","Idrogeno"],"Le cellule utilizzano ossigeno."]
],
italian:[
["Qual è il soggetto in 'Il cane corre nel prato'?","Il cane",["Corre","Nel prato","Il"],"Il cane compie l'azione."],["Qual è il passato prossimo di mangiare, prima persona singolare?","Ho mangiato",["Mangiai","Mangerò","Mangiavo"],"La forma è ho mangiato."],["Quale parola è un avverbio?","Lentamente",["Lento","Lentezza","Lente"],"Lentamente modifica il verbo."],["Qual è il sinonimo di felice?","Contento",["Triste","Arrabbiato","Stanco"],"Contento ha significato simile a felice."],["Quale frase è corretta?","Qual è il tuo nome?",["Qual'è il tuo nome?","Quale il tuo nome?","Quale'è il tuo nome?"],"Qual è si scrive senza apostrofo."]
],
geo:[
["Qual è il fiume più lungo d'Italia?","Po",["Tevere","Arno","Adige"],"Il Po è il fiume più lungo d'Italia."],["Quale mare bagna la costa orientale italiana?","Adriatico",["Tirreno","Ligure","Ionio"],"Il Mar Adriatico bagna la costa orientale."],["Qual è il continente più esteso?","Asia",["Africa","Europa","Oceania"],"L'Asia è il continente più esteso."],["Come si chiama la rappresentazione ridotta della Terra?","Mappamondo",["Termometro","Plastico","Grafico"],"Il mappamondo rappresenta il globo."],["Quale regione ha Palermo come capoluogo?","Sicilia",["Sardegna","Puglia","Calabria"],"Palermo è il capoluogo siciliano."]
],
geometry:[
["Un rettangolo misura 5 cm e 3 cm. Qual è il perimetro?","16 cm",["8 cm","15 cm","20 cm"],"5+3+5+3 = 16 cm."],["Quanti gradi misura un angolo retto?","90°",["45°","180°","360°"],"Un angolo retto misura 90 gradi."],["Come si chiama un poligono con 5 lati?","Pentagono",["Esagono","Ottagono","Triangolo"],"Il pentagono ha cinque lati."],["Qual è l'area di un quadrato con lato 4 cm?","16 cm²",["8 cm²","12 cm²","20 cm²"],"4 per 4 fa 16 cm²."],["Quante facce ha un cubo?","6",["4","8","12"],"Il cubo ha sei facce."]
]},
4:{
math:[
["Quanto fa 3.456 + 2.789?","6.245",["6.145","6.235","6.345"],"La somma è 6.245."],["Quanto fa 936 ÷ 9?","104",["106","94","114"],"9 per 104 fa 936."],["Quanto fa 25 × 16?","400",["350","390","420"],"25 per 16 fa 400."],["Quanto vale 3/4 di 20?","15",["10","12","16"],"20 diviso 4 per 3 fa 15."],["Un treno percorre 60 km in un'ora. Quanti km in 3 ore alla stessa velocità?","180 km",["120 km","160 km","200 km"],"60 per 3 fa 180 km."]
],
science:[
["Quale apparato trasporta il sangue?","Circolatorio",["Digerente","Respiratorio","Scheletrico"],"Il sistema circolatorio trasporta il sangue."],["Qual è il pianeta chiamato Pianeta Rosso?","Marte",["Venere","Giove","Saturno"],"Marte appare rossastro per gli ossidi di ferro."],["Come si chiama il passaggio da liquido a gas?","Evaporazione",["Condensazione","Solidificazione","Fusione"],"L'evaporazione trasforma il liquido in vapore."],["Quale fonte energetica è rinnovabile?","Solare",["Carbone","Petrolio","Gas naturale"],"L'energia solare è rinnovabile."],["Quale organo coordina molte attività del corpo?","Cervello",["Milza","Stomaco","Polmone"],"Il cervello coordina il sistema nervoso."]
],
italian:[
["Quale parola è un pronome personale?","Noi",["Bello","Sotto","Casa"],"Noi è un pronome personale."],["Qual è il participio passato di scrivere?","Scritto",["Scrivuto","Scrivendo","Scrisse"],"Il participio passato è scritto."],["Quale frase contiene un complemento di luogo?","Vado in palestra",["Mangio una mela","Leggo bene","Sono felice"],"In palestra indica il luogo."],["Quale parola è un nome astratto?","Coraggio",["Sedia","Matita","Finestra"],"Il coraggio è un concetto astratto."],["Quale tempo indica un'azione futura?","Partirò",["Partivo","Partii","Parto"],"Partirò indica il futuro."]
],
geo:[
["Quale catena montuosa separa l'Italia dalla Francia in parte?","Alpi",["Appennini","Pirenei","Carpazi"],"Le Alpi segnano parte del confine."],["Qual è la capitale della Spagna?","Madrid",["Barcellona","Siviglia","Valencia"],"Madrid è la capitale spagnola."],["Quale oceano è il più vasto?","Pacifico",["Atlantico","Indiano","Artico"],"Il Pacifico è il più esteso."],["Che cosa indica la scala di una carta?","Il rapporto tra distanze sulla carta e reali",["I punti cardinali","Le temperature","Le altezze delle nuvole"],"La scala esprime la riduzione delle distanze."],["Quale città è capoluogo della Lombardia?","Milano",["Brescia","Bergamo","Como"],"Milano è il capoluogo lombardo."]
],
geometry:[
["Un quadrato ha lato 7 cm. Qual è il perimetro?","28 cm",["14 cm","21 cm","49 cm"],"4 per 7 fa 28 cm."],["Qual è l'area di un rettangolo 8 × 5 cm?","40 cm²",["26 cm²","13 cm²","80 cm²"],"8 per 5 fa 40 cm²."],["Come si chiama un triangolo con due lati uguali?","Isoscele",["Equilatero","Scaleno","Ottusangolo"],"Il triangolo isoscele ha due lati uguali."],["Quanti vertici ha un cubo?","8",["6","10","12"],"Il cubo ha otto vertici."],["Qual è la somma degli angoli interni di un triangolo?","180°",["90°","270°","360°"],"La somma è sempre 180 gradi."]
]},
5:{
math:[
["Quanto fa 2,5 × 4?","10",["8","9","12"],"2,5 per 4 fa 10."],["Quanto fa 3/5 di 40?","24",["18","20","30"],"40 diviso 5 per 3 fa 24."],["Un prodotto costa 80 euro e ha uno sconto del 25%. Quanto costa dopo lo sconto?","60 euro",["55 euro","65 euro","75 euro"],"Il 25% di 80 è 20; 80 meno 20 fa 60."],["Quanto fa 1.250 ÷ 25?","50",["25","40","60"],"25 per 50 fa 1.250."],["Un'auto percorre 150 km in 2 ore. Qual è la velocità media?","75 km/h",["60 km/h","70 km/h","80 km/h"],"150 diviso 2 fa 75 km/h."]
],
science:[
["Quale gas assorbono le piante durante la fotosintesi?","Anidride carbonica",["Ossigeno","Elio","Azoto puro"],"Le piante usano anidride carbonica e acqua."],["Quale forza ci mantiene sulla superficie terrestre?","Gravità",["Attrito soltanto","Magnetismo terrestre","Elettricità"],"La gravità attrae i corpi verso la Terra."],["Quale organo filtra il sangue producendo urina?","Reni",["Polmoni","Stomaco","Cuore"],"I reni filtrano il sangue."],["Che cosa studia l'ecologia?","Le relazioni tra organismi e ambiente",["Solo le rocce","Solo i pianeti","Le regole grammaticali"],"L'ecologia studia gli ecosistemi."],["Quale pianeta è il più grande del Sistema Solare?","Giove",["Terra","Marte","Mercurio"],"Giove è il pianeta più grande."]
],
italian:[
["In quale frase il verbo è al congiuntivo?","Spero che tu venga",["Tu vieni oggi","Tu verrai domani","Tu venisti ieri"],"Venga è congiuntivo presente."],["Qual è il complemento oggetto in 'Sara legge un romanzo'?","Un romanzo",["Sara","Legge","Nessuno"],"Un romanzo risponde a che cosa legge?"],["Quale parola è un avverbio di tempo?","Domani",["Rapidamente","Qui","Molto"],"Domani indica quando."],["Qual è la forma corretta?","Ce l'ho",["C'è l'ho","Celo","Ce lo ho"],"Ce l'ho è la grafia corretta."],["Quale figura retorica attribuisce qualità umane a un oggetto?","Personificazione",["Similitudine","Rima","Allitterazione"],"La personificazione attribuisce caratteristiche umane."]
],
geo:[
["Qual è la capitale del Canada?","Ottawa",["Toronto","Vancouver","Montreal"],"Ottawa è la capitale canadese."],["Quale linea è a 0° di longitudine?","Meridiano di Greenwich",["Equatore","Tropico del Cancro","Circolo polare"],"Greenwich è il meridiano fondamentale."],["Quale Stato è attraversato dal Nilo?","Egitto",["Norvegia","Cile","Giappone"],"Il Nilo attraversa l'Egitto."],["Quale fascia climatica si trova intorno all'Equatore?","Tropicale",["Polare","Temperata fredda","Subartica"],"La fascia equatoriale è calda e spesso umida."],["Che cosa rappresentano le curve di livello?","Punti alla stessa altitudine",["Stesse temperature","Confini politici","Distanze stradali"],"Le curve di livello uniscono punti di uguale quota."]
],
geometry:[
["Un triangolo ha base 10 cm e altezza 6 cm. Qual è l'area?","30 cm²",["60 cm²","16 cm²","36 cm²"],"10 per 6 diviso 2 fa 30 cm²."],["Qual è il volume di un cubo con lato 3 cm?","27 cm³",["9 cm³","18 cm³","36 cm³"],"3 per 3 per 3 fa 27 cm³."],["Quanto misura un angolo giro?","360°",["180°","270°","90°"],"Un angolo giro misura 360 gradi."],["Qual è la formula della circonferenza?","2 × π × r",["π × r²","lato × 4","base × altezza"],"La circonferenza è due pi greco per il raggio."],["Un parallelepipedo ha dimensioni 2, 3 e 4 cm. Qual è il volume?","24 cm³",["9 cm³","12 cm³","20 cm³"],"2 per 3 per 4 fa 24 cm³."]
]}
};
for(let g=1;g<=5;g++)for(const sid of Object.keys(data[g]))for(const row of data[g][sid])add(g,sid,row[0],row[1],row[2],row[3]);

// SUPER QUIZ 3.0: seconda serie di quesiti, tre per materia e classe.
const extraData={
1:{math:[
["Quale numero è maggiore tra 6 e 9?","9",["6","5","8"],"9 viene dopo 6 sulla linea dei numeri."],["Quanto fa 2 + 6?","8",["7","9","10"],"Due più sei fa otto."],["Quale numero è pari?","4",["3","5","7"],"4 si può dividere in due gruppi uguali da 2."]],science:[
["Quale animale miagola?","Gatto",["Cane","Mucca","Anatra"],"Il gatto comunica spesso con il miagolio."],["Quale parte della pianta è spesso colorata e profumata?","Fiore",["Radice","Tronco","Terreno"],"Il fiore partecipa alla riproduzione della pianta."],["Quale senso usiamo per sentire un profumo?","Olfatto",["Vista","Udito","Tatto"],"Il naso ci permette di percepire gli odori."]],italian:[
["Quale parola è un animale?","Cavallo",["Tavolo","Matita","Finestra"],"Cavallo è il nome di un animale."],["Quale lettera viene dopo la B?","C",["A","D","E"],"Nell'alfabeto, dopo B viene C."],["Qual è il singolare di libri?","Libro",["Libra","Libri","Libretto"],"Libro è la forma singolare di libri."]],geo:[
["Dove si trova una spiaggia?","Vicino al mare",["Sulla cima di un vulcano","Nel cielo","Al centro di un bosco"],"La spiaggia è una zona di costa, spesso sabbiosa."],["Quale elemento indica un fiume su una carta?","Una linea blu",["Un triangolo rosso","Una stella gialla","Un quadrato nero"],"Sulle carte i corsi d'acqua sono spesso rappresentati in blu."],["Quale luogo è più alto?","Montagna",["Pianura","Spiaggia","Valle"],"La montagna è un rilievo elevato."]],geometry:[
["Quanti lati ha un rettangolo?","4",["3","5","6"],"Il rettangolo ha quattro lati."],["Quale figura ha quattro lati uguali e quattro angoli retti?","Quadrato",["Triangolo","Cerchio","Ovale"],"Il quadrato ha quattro lati uguali e quattro angoli retti."],["Quale oggetto ha forma di cilindro?","Lattina",["Palla","Dado","Piramide"],"Una lattina ha due basi circolari e una superficie curva."]]}
,2:{math:[
["Quanto fa 7 + 8?","15",["14","16","17"],"7 più 8 fa 15."],["Quanto fa 4 × 3?","12",["7","10","14"],"Quattro gruppi da tre fanno dodici."],["Quale numero viene prima di 100?","99",["98","101","90"],"Il numero che precede 100 è 99."]],science:[
["Quale animale depone uova?","Tartaruga",["Gatto","Cane","Cavallo"],"La tartaruga è un rettile oviparo."],["In quale stato si trova il vapore acqueo?","Aeriforme",["Solido","Liquido","Ghiacciato"],"Il vapore è acqua allo stato aeriforme."],["Quale organo ci permette di respirare?","Polmoni",["Stomaco","Cuore","Fegato"],"I polmoni fanno parte dell'apparato respiratorio."]],italian:[
["Qual è il contrario di caldo?","Freddo",["Tiepido","Bollente","Arso"],"Freddo è il contrario di caldo."],["Quale parola indica un'azione?","Saltare",["Sedia","Blu","Albero"],"Saltare è un verbo e indica un'azione."],["Quale segno conclude una domanda?","?",[".","!",","] ,"Il punto interrogativo conclude una frase interrogativa."]],geo:[
["Come si chiama il punto in cui nasce un fiume?","Sorgente",["Foce","Delta","Costa"],"La sorgente è il luogo in cui il fiume ha origine."],["Quale strumento indica il Nord?","Bussola",["Termometro","Orologio","Bilancia"],"La bussola permette di orientarsi indicando il Nord magnetico."],["Quale paesaggio è generalmente pianeggiante?","Pianura",["Montagna","Gola","Vetta"],"La pianura è un territorio prevalentemente piano."]],geometry:[
["Quanti millimetri ci sono in un centimetro?","10",["1","100","1000"],"Un centimetro corrisponde a dieci millimetri."],["Quale figura ha cinque lati?","Pentagono",["Esagono","Quadrato","Triangolo"],"Il pentagono è un poligono di cinque lati."],["Quante facce ha un cubo?","6",["4","8","12"],"Il cubo ha sei facce quadrate."]]}
,3:{math:[
["Quanto fa 9 × 6?","54",["45","56","63"],"Nove per sei fa cinquantaquattro."],["Quanto fa 350 − 125?","225",["215","235","250"],"350 meno 100 è 250; meno altri 25 è 225."],["Qual è un quarto di 20?","5",["4","10","15"],"20 diviso 4 fa 5."]],science:[
["Quale apparato trasforma il cibo in sostanze utilizzabili?","Digerente",["Scheletrico","Nervoso","Locomotore"],"L'apparato digerente scompone gli alimenti."],["Come si chiama il passaggio dell'acqua liquida in vapore?","Evaporazione",["Condensazione","Solidificazione","Fusione"],"Con l'evaporazione l'acqua passa allo stato aeriforme."],["Quale fonte di energia è rinnovabile?","Sole",["Carbone","Petrolio","Gas naturale"],"L'energia solare si rinnova continuamente."]],italian:[
["Quale parola è un nome astratto?","Coraggio",["Sedia","Gatto","Matita"],"Coraggio indica un'idea o una qualità, non un oggetto concreto."],["Qual è il soggetto in 'Le rondini volano'?","Le rondini",["Volano","Le","Nessuno"],"Le rondini compiono l'azione di volare."],["Quale parola è un aggettivo qualificativo?","Generoso",["Correre","Domani","Tavolo"],"Generoso esprime una qualità."]],geo:[
["Quale linea immaginaria divide la Terra in emisfero Nord e Sud?","Equatore",["Meridiano di Greenwich","Tropico del Cancro","Circolo polare"],"L'Equatore è il parallelo principale a metà tra i poli."],["Quale continente ospita il deserto del Sahara?","Africa",["Europa","Asia","Oceania"],"Il Sahara si trova nell'Africa settentrionale."],["Che cosa rappresenta la scala di una carta?","Il rapporto tra distanze sulla carta e sul territorio",["L'altezza delle montagne","La temperatura","La popolazione"],"La scala indica quanto le distanze reali sono state ridotte."]],geometry:[
["Quanti lati ha un esagono?","6",["5","7","8"],"Es significa sei: l'esagono ha sei lati."],["Qual è il perimetro di un quadrato con lato 5 cm?","20 cm",["10 cm","15 cm","25 cm"],"Il perimetro è 4 × 5 = 20 cm."],["Quale unità si usa per misurare una superficie?","Metro quadrato",["Metro","Litro","Chilogrammo"],"Le superfici si misurano in unità quadrate, come il metro quadrato."]]}
,4:{math:[
["Quanto fa 125 × 4?","500",["450","400","550"],"125 per 4 fa 500."],["Quanto fa 2,5 + 1,5?","4",["3","3,5","4,5"],"Due virgola cinque più uno virgola cinque fa quattro."],["Quale frazione è equivalente a 1/2?","2/4",["1/3","3/4","2/3"],"Due quarti rappresentano la stessa parte di un mezzo."]],science:[
["Quale organo controlla molte attività del corpo?","Cervello",["Stomaco","Rene","Polmone"],"Il cervello coordina e controlla molte funzioni dell'organismo."],["Come si chiamano gli animali che si nutrono sia di vegetali sia di animali?","Onnivori",["Erbivori","Carnivori","Produttori"],"Gli onnivori hanno un'alimentazione sia vegetale sia animale."],["Quale fenomeno causa l'alternarsi del giorno e della notte?","Rotazione terrestre",["Rivoluzione lunare","Pioggia","Vento"],"La Terra ruota su se stessa circa ogni 24 ore."]],italian:[
["Quale frase contiene un complemento oggetto?","Luca legge un libro",["Luca dorme","Piove molto","Il cielo è sereno"],"Un libro è ciò che Luca legge: è il complemento oggetto."],["Qual è il participio passato di scrivere?","Scritto",["Scrivuto","Scrivendo","Scriverò"],"Il participio passato del verbo scrivere è scritto."],["Quale parola è un pronome personale?","Loro",["Quaderno","Allegro","Correre"],"Loro è un pronome personale."]],geo:[
["Qual è la capitale della Francia?","Parigi",["Lione","Marsiglia","Nizza"],"Parigi è la capitale della Francia."],["Come si chiama la linea che unisce punti con la stessa altitudine?","Curva di livello",["Equatore","Confine","Meridiano"],"Le curve di livello rappresentano quote altimetriche uguali."],["Quale catena montuosa separa in parte Italia e Francia?","Alpi",["Appennini","Pirenei","Carpazi"],"Le Alpi segnano un ampio tratto del confine tra Italia e Francia."]],geometry:[
["Qual è l'area di un rettangolo di 6 cm per 4 cm?","24 cm²",["10 cm²","20 cm²","28 cm²"],"L'area del rettangolo è base per altezza: 6 × 4 = 24."],["Quanti gradi misura un angolo piatto?","180°",["90°","120°","360°"],"Un angolo piatto misura 180 gradi."],["Come si chiama un triangolo con tre lati uguali?","Equilatero",["Isoscele","Scaleno","Rettangolo"],"Il triangolo equilatero ha tutti e tre i lati congruenti."]]}
,5:{math:[
["Quanto fa 3/5 di 40?","24",["20","Eight","30"],"40 diviso 5 fa 8; 8 per 3 fa 24."],["Quanto fa 15% di 200?","30",["15","20","40"],"Il 10% di 200 è 20 e il 5% è 10: in tutto 30."],["Quanto fa 2,4 × 10?","24",["2,4","240","0,24"],"Moltiplicando per 10, la virgola si sposta di una posizione a destra."]],science:[
["Quale pianeta è noto per i suoi anelli più evidenti?","Saturno",["Marte","Mercurio","Venere"],"Saturno è famoso per il suo sistema di anelli."],["Quale parte della cellula contiene gran parte del materiale genetico?","Nucleo",["Membrana","Citoplasma","Parete"],"Nelle cellule eucariotiche il nucleo contiene la maggior parte del DNA."],["Quale passaggio del ciclo dell'acqua forma le nuvole?","Condensazione",["Fusione","Combustione","Solidificazione"],"Il vapore si raffredda e condensa in minuscole gocce formando le nuvole."]],italian:[
["Quale frase è al futuro semplice?","Domani partirò",["Ieri partii","Ora parto","Sono partito"],"Partirò indica un'azione che avverrà nel futuro."],["Quale congiunzione esprime una causa?","Perché",["Oppure","Eppure","Mentre"],"Perché può introdurre la ragione di un fatto."],["Quale parola è un sinonimo di 'rapido'?","Veloce",["Lento","Debole","Lontano"],"Rapido e veloce hanno significato simile."]],geo:[
["Quale oceano è il più vasto?","Pacifico",["Atlantico","Indiano","Artico"],"L'Oceano Pacifico è il più esteso della Terra."],["Quale parallelo è il più lungo?","Equatore",["Tropico del Cancro","Circolo polare artico","Tropico del Capricorno"],"L'Equatore è il parallelo massimo."],["Quale organo dell'Unione Europea è eletto direttamente dai cittadini?","Parlamento europeo",["Commissione europea","Corte di giustizia","Consiglio europeo"],"I cittadini dell'UE eleggono i membri del Parlamento europeo."]],geometry:[
["Qual è il volume di un parallelepipedo 5 × 3 × 2 cm?","30 cm³",["10 cm³","20 cm³","25 cm³"],"Il volume è lunghezza per larghezza per altezza: 5 × 3 × 2 = 30."],["Qual è la somma degli angoli interni di un triangolo?","180°",["90°","270°","360°"],"In ogni triangolo la somma degli angoli interni è 180 gradi."],["Quale trasformazione ribalta una figura rispetto a una retta?","Simmetria assiale",["Traslazione","Rotazione","Dilatazione"],"La simmetria assiale riflette la figura rispetto a un asse."]]}
};
for(let g=1;g<=5;g++)for(const sid of Object.keys(extraData[g]))for(const row of extraData[g][sid])add(g,sid,row[0],row[1],row[2],row[3]);
// Nuove materie: 5 domande per classe per Inglese e Musica.
add(1,"english","Come si dice \"ciao\" in inglese?","Hello",["Goodbye", "Please", "Thank you"],"Hello si usa per salutare quando si incontra qualcuno.");
add(1,"english","Quale parola significa \"gatto\"?","Cat",["Dog", "Sun", "Book"],"Cat significa gatto.");
add(1,"english","Come si dice \"rosso\" in inglese?","Red",["Blue", "Green", "Yellow"],"Red è il colore rosso.");
add(1,"english","Quale numero è \"three\"?","3",["2", "4", "5"],"Three significa tre.");
add(1,"english","Come si dice \"mamma\" in inglese?","Mum",["Dad", "Sister", "Brother"],"Mum è un modo comune per dire mamma.");
add(1,"music","Quale oggetto si usa per suonare la musica?","Uno strumento",["Una scarpa", "Un quaderno", "Un cucchiaio"],"Gli strumenti musicali producono suoni.");
add(1,"music","Quale strumento ha tasti bianchi e neri?","Pianoforte",["Tamburo", "Triangolo", "Maracas"],"Il pianoforte si suona premendo i tasti.");
add(1,"music","Quale suono è più lungo?","Una nota tenuta",["Un battito breve", "Uno schiocco", "Un colpetto"],"Una nota tenuta dura più a lungo di un suono breve.");
add(1,"music","Con quale parte del corpo battiamo le mani a tempo?","Le mani",["Le orecchie", "Il naso", "I gomiti"],"Battere le mani può seguire il ritmo.");
add(1,"music","Quale strumento si scuote per fare rumore?","Maracas",["Flauto", "Pianoforte", "Violino"],"Le maracas producono suono quando vengono scosse.");
add(2,"english","Qual è il plurale di \"cat\"?","Cats",["Cates", "Caties", "Catted"],"Per formare il plurale regolare di cat si aggiunge -s.");
add(2,"english","Che cosa significa \"Good morning\"?","Buongiorno",["Buonanotte", "Arrivederci", "Per favore"],"Good morning è un saluto usato al mattino.");
add(2,"english","Completa: \"I ___ happy.\"","am",["is", "are", "be"],"Con il pronome I si usa am.");
add(2,"english","Quale parola significa \"libro\"?","Book",["Pen", "Desk", "Bag"],"Book significa libro.");
add(2,"english","Quale colore è \"blue\"?","Blu",["Verde", "Giallo", "Nero"],"Blue significa blu.");
add(2,"music","Quale strumento si suona soffiando?","Flauto",["Tamburo", "Chitarra", "Triangolo"],"Nel flauto il suono nasce dall’aria soffiata.");
add(2,"music","Che cosa indica il ritmo?","L’organizzazione dei battiti",["Il colore dello strumento", "Il titolo del brano", "Il volume del libro"],"Il ritmo organizza i suoni nel tempo.");
add(2,"music","Quale strumento ha corde?","Chitarra",["Tamburello", "Flauto", "Maracas"],"La chitarra produce suoni facendo vibrare le corde.");
add(2,"music","Quale termine indica un suono piano e delicato?","Piano",["Forte", "Fortissimo", "Acuto"],"In musica piano indica un’intensità bassa.");
add(2,"music","Quale strumento si percuote?","Tamburo",["Flauto", "Arpa", "Clarinetto"],"Il tamburo si suona colpendone la membrana.");
add(3,"english","Che cosa significa \"How are you?\"?","Come stai?",["Come ti chiami?", "Quanti anni hai?", "Dove abiti?"],"How are you? chiede come si sente una persona.");
add(3,"english","Completa: \"She ___ a girl.\"","is",["am", "are", "be"],"Con she si usa is.");
add(3,"english","Qual è il contrario di \"big\"?","Small",["Tall", "Long", "Fast"],"Small significa piccolo ed è il contrario di big.");
add(3,"english","Come si dice \"Mi chiamo Anna\"?","My name is Anna",["I am fine Anna", "I have Anna", "My age Anna"],"My name is si usa per dire il proprio nome.");
add(3,"english","Quale parola significa \"scuola\"?","School",["Kitchen", "Garden", "Window"],"School significa scuola.");
add(3,"music","Quante linee ha il pentagramma?","Cinque",["Quattro", "Sei", "Sette"],"Il pentagramma è formato da cinque linee e quattro spazi.");
add(3,"music","Quale chiave si usa comunemente per le note acute?","Chiave di violino",["Pausa", "Diesis", "Doppia stanghetta"],"La chiave di violino stabilisce il riferimento delle note.");
add(3,"music","Quale famiglia comprende violino e violoncello?","Archi",["Fiati", "Percussioni", "Tastiere"],"Violino e violoncello sono strumenti ad arco.");
add(3,"music","Che cosa indica il tempo musicale?","La scansione regolare dei battiti",["Il nome del compositore", "Il colore delle note", "La grandezza dello strumento"],"Il tempo organizza i battiti in modo regolare.");
add(3,"music","Quale strumento appartiene alle percussioni?","Xilofono",["Oboe", "Violino", "Arpa"],"Lo xilofono produce suoni per percussione delle sue barre.");
add(4,"english","Completa: \"They ___ playing.\"","are",["is", "am", "be"],"Con they si usa are.");
add(4,"english","Qual è il passato di \"play\"?","Played",["Playing", "Plays", "Playes"],"Il passato regolare di play si forma aggiungendo -ed.");
add(4,"english","Che cosa significa \"There are two apples\"?","Ci sono due mele",["C’è una mela", "Voglio due mele", "Le mele sono rosse"],"There are indica la presenza di più elementi.");
add(4,"english","Quale parola significa \"sempre\"?","Always",["Never", "Sometimes", "Yesterday"],"Always significa sempre.");
add(4,"english","Come si dice \"Dov’è la stazione?\"?","Where is the station?",["Who is the station?", "When are station?", "What station is?"],"Where si usa per chiedere dove si trova qualcosa.");
add(4,"music","Quale figura musicale dura normalmente due semiminime?","Minima",["Semiminima", "Croma", "Semicroma"],"La minima vale normalmente due semiminime.");
add(4,"music","Che cosa indica il forte (f)?","Suonare con intensità elevata",["Suonare piano", "Aumentare la velocità", "Fermarsi"],"Forte è un’indicazione di dinamica.");
add(4,"music","Quale strumento a fiato ha un’ancia semplice?","Clarinetto",["Flauto dolce", "Violoncello", "Timpano"],"Il clarinetto è uno strumento a fiato con ancia semplice.");
add(4,"music","Come si chiama la velocità di esecuzione?","Tempo",["Timbro", "Altezza", "Intensità"],"Il tempo indica la velocità di esecuzione.");
add(4,"music","Quale segno alza una nota di un semitono?","Diesis",["Bemolle", "Bequadro", "Pausa"],"Il diesis alza la nota di un semitono.");
add(5,"english","Completa: \"Yesterday I ___ to school.\"","went",["go", "goes", "going"],"Went è il passato irregolare del verbo go.");
add(5,"english","Quale frase è al present continuous?","She is reading",["She reads every day", "She read yesterday", "She will read"],"Il present continuous si forma con be più verbo in -ing.");
add(5,"english","Che cosa significa \"How much does it cost?\"?","Quanto costa?",["Quanto pesa?", "Che ore sono?", "Dove si compra?"],"La domanda chiede il prezzo di qualcosa.");
add(5,"english","Qual è il comparativo di \"tall\"?","Taller",["Tallest", "More tall", "Tall"],"Il comparativo regolare di tall è taller.");
add(5,"english","Completa: \"There isn’t ___ milk.\"","any",["many", "a few", "some"],"Nelle frasi negative any si usa comunemente con nomi non numerabili.");
add(5,"music","Quale intervallo collega due note con lo stesso nome a diversa altezza?","Ottava",["Quinta", "Terza", "Sesta"],"L’ottava collega due note con lo stesso nome.");
add(5,"music","Che cosa indica il bemolle?","Abbassa una nota di un semitono",["Alza una nota di un semitono", "Annulla una pausa", "Raddoppia la durata"],"Il bemolle abbassa l’altezza di un semitono.");
add(5,"music","Quale forma musicale fa ritornare un tema principale?","Rondò",["Scala", "Accordo", "Cadenza"],"Nel rondò il tema principale ritorna alternandosi a episodi.");
add(5,"music","Quale elemento distingue la qualità caratteristica di un suono?","Timbro",["Durata soltanto", "Velocità soltanto", "Numero di battute"],"Il timbro distingue sorgenti sonore diverse.");
add(5,"music","Quale indicazione significa diminuire gradualmente l’intensità?","Diminuendo",["Crescendo", "Allegro", "Adagio"],"Diminuendo indica una diminuzione graduale del volume.");


// SUPER QUIZ 6.3 — archivio ampliato e progressione locale
const extraFacts={
 science:[
  ['Quale organo permette principalmente gli scambi di ossigeno e anidride carbonica?','Polmoni',['Cuore','Stomaco','Reni'],'Nei polmoni l’ossigeno passa nel sangue e l’anidride carbonica viene eliminata.'],
  ['Quale materiale è attirato da una calamita?','Ferro',['Legno','Vetro','Carta'],'Il ferro è un materiale ferromagnetico.'],
  ['Quale parte della Terra è composta da acqua salata?','Oceani',['Deserti','Foreste','Montagne'],'Gli oceani sono grandi masse di acqua salata.'],
  ['Quale animale è un invertebrato?','Farfalla',['Gatto','Rana','Aquila'],'Gli insetti non possiedono una colonna vertebrale.'],
  ['Quale stato ha forma e volume propri?','Solido',['Liquido','Gas','Vapore'],'Un solido mantiene forma e volume, se non viene deformato.'],
  ['Quale organo coordina molte attività del corpo?','Cervello',['Polmone','Intestino','Pelle'],'Il cervello elabora informazioni e coordina molte funzioni.'],
  ['Quale fonte produce energia usando il vento?','Eolica',['Geotermica','Petrolifera','Nucleare'],'Le pale eoliche trasformano l’energia del vento in elettricità.'],
  ['Come si chiama l’insieme degli esseri viventi e dell’ambiente?','Ecosistema',['Continente','Minerale','Clima'],'Un ecosistema comprende organismi viventi e ambiente fisico.'],
  ['Quale astro illumina la Terra durante il giorno?','Sole',['Luna','Venere','Marte'],'Il Sole è la stella più vicina alla Terra.'],
  ['Quale vitamina può essere prodotta dalla pelle grazie alla luce solare?','Vitamina D',['Vitamina C','Vitamina B12','Vitamina K'],'La luce UVB contribuisce alla produzione di vitamina D nella pelle.']
 ],
 italian:[
  ['Quale tra queste parole è un nome comune?','città',['correre','veloce','ieri'],'Città indica un luogo in modo generale.'],
  ['Quale segno conclude normalmente una domanda?','Punto interrogativo',['Punto fermo','Virgola','Due punti'],'Il punto interrogativo chiude una frase interrogativa diretta.'],
  ['Qual è il femminile di attore?','Attrice',['Attora','Attorina','Attori'],'Il femminile di attore è attrice.'],
  ['Quale parola è un sinonimo di iniziare?','Cominciare',['Terminare','Dimenticare','Dividere'],'Iniziare e cominciare hanno significato simile.'],
  ['Quale parola contiene un dittongo?','Fiore',['Casa','Tavolo','Penna'],'In fiore, i e o appartengono alla stessa sillaba.'],
  ['Quale tempo verbale indica un’azione futura?','Futuro semplice',['Passato remoto','Presente','Imperfetto'],'Il futuro semplice indica un’azione che avverrà.'],
  ['Quale parola è un aggettivo qualificativo?','Generoso',['Generosità','Generosamente','Generare'],'Generoso esprime una qualità.'],
  ['Quale elemento è indispensabile in una frase minima?','Predicato',['Complemento di luogo','Attributo','Apposizione'],'La frase minima contiene almeno soggetto e predicato, oppure il solo predicato con soggetto sottinteso.'],
  ['Qual è il plurale di ciliegia?','Ciliegie',['Ciliegiee','Ciliegia','Ciliegias'],'I nomi in -cia preceduti da consonante formano normalmente il plurale in -cie.'],
  ['Quale parola è un pronome personale?','Loro',['Libro','Bello','Correre'],'Loro può sostituire un nome e indicare persone.']
 ],
 geo:[
  ['Quale linea immaginaria divide la Terra in emisfero nord e sud?','Equatore',['Meridiano di Greenwich','Tropico del Cancro','Circolo polare artico'],'L’Equatore è il parallelo fondamentale a latitudine zero.'],
  ['Quale strumento indica i punti cardinali?','Bussola',['Barometro','Termometro','Bilancia'],'La bussola indica il nord magnetico e aiuta a orientarsi.'],
  ['Quale catena montuosa attraversa il nord Italia?','Alpi',['Appennini','Carpazi','Pirenei'],'Le Alpi formano un arco montuoso lungo il confine settentrionale italiano.'],
  ['Quale mare si trova a sud della Sicilia?','Mediterraneo',['Baltico','Nero',' del Nord'],'La Sicilia è circondata dal Mar Mediterraneo.'],
  ['Come si chiama il punto più alto di una montagna?','Vetta',['Valle','Pianura','Foce'],'La vetta è la cima di un rilievo.'],
  ['Quale elemento rappresenta l’altezza dei rilievi su una carta fisica?','Colori altimetrici',['Simboli stradali','Fusi orari','Coordinate orarie'],'Le carte fisiche usano colori convenzionali per rappresentare le altitudini.'],
  ['Quale continente è attraversato dal fiume Nilo?','Africa',['Europa','Oceania','Antartide'],'Il Nilo scorre nell’Africa nord-orientale.'],
  ['Quale regione italiana è un’isola?','Sardegna',['Umbria','Lombardia','Piemonte'],'La Sardegna è una delle due grandi isole italiane.'],
  ['Che cosa indica la scala di una carta?','Il rapporto tra distanze sulla carta e sul territorio',['La temperatura media','La popolazione','L’altitudine del mare'],'La scala permette di convertire le distanze rappresentate in distanze reali.'],
  ['Quale paesaggio è caratterizzato da terreno pianeggiante e pochi dislivelli?','Pianura',['Altopiano','Montagna','Gola'],'La pianura ha quote generalmente basse e superfici poco inclinate.']
 ],
 english:[
  ['Come si traduce “apple”?','Mela',['Pera','Pane','Latte'],'Apple significa mela.'],
  ['Qual è il plurale di “child”?','Children',['Childs','Childes','Childrens'],'Children è il plurale irregolare di child.'],
  ['Completa: “I ___ from Italy.”','am',['is','are','be'],'Con I si usa am.'],
  ['Che cosa significa “Wednesday”?','Mercoledì',['Lunedì','Venerdì','Domenica'],'Wednesday è il giorno di mercoledì.'],
  ['Quale parola indica un colore?','Purple',['Table','Window','Brother'],'Purple significa viola.'],
  ['Completa: “She has ___ orange.”','an',['a','thee','some of'],'Davanti al suono vocalico di orange si usa an.'],
  ['Che cosa significa “How old are you?”?','Quanti anni hai?',['Dove sei?','Come ti chiami?','Che ore sono?'],'La domanda chiede l’età.'],
  ['Qual è il contrario di “cold”?','Hot',['Warmly','Small','Slow'],'Hot significa caldo ed è il contrario di cold.'],
  ['Completa: “We ___ football every Saturday.”','play',['plays','playing','played yesterday'],'Con we al present simple si usa la forma base play.'],
  ['Che cosa significa “library”?','Biblioteca',['Libreria commerciale','Laboratorio','Cucina'],'Library significa biblioteca.']
 ],
 music:[
  ['Quale strumento ha tasti bianchi e neri?','Pianoforte',['Violino','Flauto','Tamburo'],'Il pianoforte si suona premendo i tasti.'],
  ['Come si chiama una pausa breve nella musica?','Pausa',['Ritornello','Strofa','Accordo'],'La pausa indica un momento di silenzio misurato.'],
  ['Quale famiglia comprende tromba e trombone?','Ottoni',['Archi','Percussioni','Tastiere'],'Tromba e trombone sono strumenti a fiato della famiglia degli ottoni.'],
  ['Che cosa indica il termine “adagio”?','Lentamente',['Molto forte','Velocemente','In silenzio'],'Adagio è un’indicazione di tempo lento.'],
  ['Quante note diverse ha la scala musicale diatonica?','Sette',['Cinque','Sei','Otto'],'La scala diatonica usa sette nomi di nota.'],
  ['Quale strumento si suona strofinando un archetto sulle corde?','Violino',['Chitarra','Flauto','Piatti'],'Il violino appartiene agli strumenti ad arco.'],
  ['Che cosa forma l’unione simultanea di più note?','Accordo',['Ritmo','Pausa','Battuta'],'Un accordo è formato da più suoni simultanei.'],
  ['Quale parametro descrive quanto un suono è grave o acuto?','Altezza',['Timbro','Durata','Intensità'],'L’altezza distingue suoni gravi e acuti.'],
  ['Quale strumento appartiene ai legni?','Flauto',['Tromba','Timpano','Violoncello'],'Il flauto è classificato nella famiglia dei legni.'],
  ['Come si chiama una sequenza regolare di pulsazioni?','Battito',['Timbro','Melodia','Armonia'],'Il battito è la pulsazione regolare che sostiene il ritmo.']
 ],
 geometry:[
  ['Quanti lati ha un esagono?','6',['5','7','8'],'Un esagono è un poligono con sei lati.'],
  ['Quanti gradi misura un angolo piatto?','180°',['90°','120°','360°'],'Un angolo piatto misura 180 gradi.'],
  ['Quale solido ha due basi circolari parallele?','Cilindro',['Cono','Piramide','Cubo'],'Il cilindro ha due basi circolari congruenti e parallele.'],
  ['Come si chiama il segmento che unisce il centro a un punto della circonferenza?','Raggio',['Diametro','Perimetro','Diagonale'],'Il raggio collega il centro alla circonferenza.'],
  ['Quanti vertici ha un cubo?','8',['6','10','12'],'Un cubo ha otto vertici, dodici spigoli e sei facce.'],
  ['Quale figura ha una coppia di lati paralleli?','Trapezio',['Triangolo equilatero','Cerchio','Pentagono regolare'],'Il trapezio ha almeno una coppia di lati paralleli.'],
  ['Qual è il perimetro di un quadrato con lato 7 cm?','28 cm',['14 cm','21 cm','49 cm'],'Il perimetro è 4 × 7 = 28 cm.'],
  ['Quanti millimetri ci sono in un centimetro?','10',['100','1','1000'],'Un centimetro equivale a dieci millimetri.'],
  ['Quale figura non è un poligono?','Cerchio',['Triangolo','Rettangolo','Esagono'],'Un poligono è delimitato da segmenti; il cerchio ha una linea curva.'],
  ['Come si chiama la linea che divide un angolo in due angoli uguali?','Bisettrice',['Mediana','Altezza','Diagonale'],'La bisettrice divide un angolo in due parti congruenti.']
 ],
 math:[
  ['Quanto fa 125 + 275?','400',['390','410','500'],'125 + 275 = 400.'],
  ['Quanto fa 900 − 365?','535',['545','525','565'],'900 − 365 = 535.'],
  ['Quanto fa 12 × 12?','144',['124','132','154'],'12 moltiplicato per 12 fa 144.'],
  ['Quanto fa 144 ÷ 12?','12',['10','11','14'],'144 diviso 12 fa 12.'],
  ['Quale frazione è equivalente a 1/2?','2/4',['1/3','3/5','2/3'],'Moltiplicando numeratore e denominatore di 1/2 per 2 si ottiene 2/4.'],
  ['Quanto fa 2,5 + 1,5?','4',['3','3,5','4,5'],'2,5 + 1,5 = 4.'],
  ['Qual è il 10% di 80?','8',['4','10','18'],'Il 10% è un decimo: 80 ÷ 10 = 8.'],
  ['Quanti minuti ci sono in 2 ore?','120',['60','100','180'],'Ogni ora ha 60 minuti: 2 × 60 = 120.'],
  ['Quale numero è divisibile per 5?','245',['242','248','251'],'Un numero è divisibile per 5 se termina in 0 o 5.'],
  ['Quanto fa 3³?','27',['9','18','36'],'3³ significa 3 × 3 × 3 = 27.']
 ]
};
// Archivio 4.1: 200 domande per classe, distribuite tra le 7 materie.
// Le operazioni sono generate entro limiti progressivi della primaria.
(function buildGradeBalancedBank(){
 const targets={1:200,2:200,3:200,4:200,5:200};
 const subjectTargets={math:29,science:29,italian:29,geo:29,geometry:28,english:28,music:28};
 const levels=['facile','medio','difficile'];
 const count=(g,s)=>Q.filter(q=>q.g===g&&q.s===s).length;
 const addGenerated=(g,s,p,a,w,x,level)=>Q.push({g,s,p,a,w,x,level});
 const makeMath=(g,i,level)=>{
  const pick=(n)=>((i*17+n*23+g*11)%n)+1;
  let a,b,op,val,question,answer,wrong,explanation;
  if(g===1){op=i%2?'−':'+';a=(i%10)+1;b=(Math.floor(i/10)%10)+1;if(op==='−'&&b>a)[a,b]=[b,a];val=op==='+'?a+b:a-b;}
  else if(g===2){op=['+','−','×'][i%3];a=(i*7)%80+10;b=op==='×'?(i%10)+1:(i*3)%50+5;if(op==='−'&&b>a)[a,b]=[b,a];val=op==='+'?a+b:op==='−'?a-b:a*b;}
  else if(g===3){op=['+','−','×','÷'][i%4];if(op==='+'){a=(i*37)%700+100;b=(i*19)%200+10;val=a+b;}else if(op==='−'){a=(i*41)%800+150;b=(i*13)%Math.min(a,300)+1;val=a-b;}else if(op==='×'){a=(i%9)+2;b=(i*3)%10+2;val=a*b;}else{b=(i%9)+2;val=(i*7)%10+2;a=b*val;}}
  else if(g===4){op=['+','−','×','÷'][i%4];if(op==='+'){a=(i*137)%8000+1000;b=(i*53)%1500+100;val=a+b;}else if(op==='−'){a=(i*149)%9000+1500;b=(i*47)%1000+100;val=a-b;}else if(op==='×'){a=(i%18)+12;b=(i%8)+2;val=a*b;}else{b=(i%9)+2;val=(i*11)%20+5;a=b*val;}}
  else {op=['+','−','×','÷'][i%4];if(op==='+'){a=(i*137)%90000+10000;b=(i*53)%9000+1000;val=a+b;}else if(op==='−'){a=(i*149)%95000+15000;b=(i*47)%9000+1000;val=a-b;}else if(op==='×'){a=(i%80)+20;b=(i%9)+2;val=a*b;}else{b=(i%9)+2;val=(i*13)%40+10;a=b*val;}}
  question=`Quanto fa ${a} ${op} ${b}?`;answer=String(val);
  // Distrattori sempre distinti dalla soluzione e tra loro, anche quando il risultato è 0 o 1.
  wrong=[val+1,val+2,val+10].map(String);
  explanation=`${a} ${op} ${b} = ${val}. ${op==='×'?'Puoi controllare con una divisione.':op==='÷'?'Verifica moltiplicando il quoziente per il divisore.':op==='−'?'Controlla aggiungendo la differenza al numero più piccolo.':'Controlla la somma scomponendo i numeri.'}`;
  return [question,answer,wrong,explanation];
 };
 const geoQuestion=(g,i)=>{
  const base=g===1?2:g===2?3:g===3?4:g===4?5:6;
  const n=base+i;
  if(i%4===0){const v=4*n;return [`Un quadrato ha il lato di ${n} cm. Quanto misura il perimetro?`,`${v} cm`,[`${v+2} cm`,`${v+4} cm`,`${v+6} cm`],`Il quadrato ha quattro lati uguali: ${n} × 4 = ${v} cm.`]}
  if(i%4===1){const v=n*n;return [`Un quadrato ha il lato di ${n} cm. Qual è la sua area?`,`${v} cm²`,[`${v+3} cm²`,`${v+5} cm²`,`${v+7} cm²`],`L'area del quadrato è lato × lato: ${n} × ${n} = ${v} cm².`]}
  const a=n,b=n+2;
  if(i%4===2){const v=2*(a+b);return [`Un rettangolo misura ${a} cm per ${b} cm. Qual è il perimetro?`,`${v} cm`,[`${a+b} cm`,`${v+2} cm`,`${a*b} cm`],`Il perimetro è 2 × (${a} + ${b}) = ${v} cm.`]}
  const v=a*b;return [`Un rettangolo misura ${a} cm per ${b} cm. Qual è l'area?`,`${v} cm²`,[`${2*(a+b)} cm²`,`${v+a} cm²`,`${v+b} cm²`],`L'area è base × altezza: ${a} × ${b} = ${v} cm².`]
};
 const englishSafe={1:[['Come si dice “gatto” in inglese?','Cat',['Dog','Sun','Book'],'Cat significa gatto.'],['Quale saluto significa “ciao”?','Hello',['Goodbye','Please','Thanks'],'Hello è un saluto.']],2:[['Che cosa significa “book”?','Libro',['Penna','Casa','Acqua'],'Book significa libro.'],['Completa: “I ___ happy.”','am',['is','are','be'],'Con I si usa am.']],3:[['Che cosa significa “school”?','Scuola',['Casa','Acqua','Amico'],'School significa scuola.'],['Completa: “She ___ my friend.”','is',['am','are','be'],'Con she si usa is.']],4:[['Che cosa significa “yesterday”?','Ieri',['Domani','Oggi','Sempre'],'Yesterday significa ieri.'],['Completa: “They ___ playing.”','are',['is','am','be'],'Con they si usa are.']],5:[['Qual è il passato di “go”?','Went',['Goed','Going','Goes'],'Went è il passato irregolare di go.'],['Quale frase è al present continuous?','She is reading',['She reads','She read','She will read'],'Il present continuous usa essere più verbo in -ing.']]};
 const safeFacts={
 science:[['Quale parte della pianta assorbe acqua?','Radice',['Foglia','Fiore','Frutto'],'Le radici assorbono acqua dal terreno.'],['Quale animale è un mammifero?','Cane',['Trota','Farfalla','Lucertola'],'Il cane è un mammifero.']],
 italian:[['Quale parola indica un’azione?','Correre',['Tavolo','Blu','Ieri'],'Correre è un verbo all’infinito.'],['Quale segno conclude una domanda?','Punto interrogativo',['Punto fermo','Virgola','Due punti'],'Il punto interrogativo chiude una domanda.']],
 geo:[['Su quale pianeta viviamo?','Terra',['Marte','Venere','Giove'],'La Terra è il pianeta su cui viviamo.'],['Quale mezzo viaggia sull’acqua?','Nave',['Treno','Bicicletta','Aereo'],'La nave naviga sull’acqua.']],
 music:[['Quale strumento si suona con i tasti?','Pianoforte',['Violino','Flauto','Tamburo'],'Il pianoforte si suona premendo i tasti.'],['Quale elemento organizza i battiti?','Ritmo',['Colore','Disegno','Silenzio'],'Il ritmo organizza la successione dei suoni e delle pause.']]
 };
 for(let g=1;g<=5;g++){
  for(const sub of S.filter(x=>['math','science','italian','geo','geometry','english','music'].includes(x.id))){
   let i=0;
   if(sub.id==='math'){
    while(count(g,sub.id)<subjectTargets[sub.id] && i<300){const f=makeMath(g,i,levels[i%3]);if(!Q.some(q=>q.g===g&&q.s===sub.id&&q.p===f[0]))addGenerated(g,sub.id,f[0],f[1],f[2],f[3],levels[i%3]);i++;}
   } else if(sub.id==='geometry'){
    while(count(g,sub.id)<subjectTargets[sub.id] && i<200){const f=geoQuestion(g,i);if(!Q.some(q=>q.g===g&&q.s===sub.id&&q.p===f[0]))addGenerated(g,sub.id,f[0],f[1],f[2],f[3],levels[i%3]);i++;}
   } else {
    // Aggiunge soltanto quesiti realmente presenti negli archivi: niente suffissi artificiali
    // come "(domanda 27)" per far apparire diversa la stessa domanda.
    const pool=[...(extraFacts[sub.id]||[]),...(safeFacts[sub.id]||[]),...(sub.id==='english'?(englishSafe[g]||[]):[])];
    const seen=new Set(Q.filter(q=>q.g===g&&q.s===sub.id).map(q=>q.p.toLocaleLowerCase('it-IT').trim()));
    for(const f of pool){
     const key=f[0].toLocaleLowerCase('it-IT').trim();
     if(!seen.has(key)){addGenerated(g,sub.id,f[0],f[1],[...f[2]],f[3],levels[i%3]);seen.add(key);i++;}
    }
   }
  }
 }
})();

// SUPER QUIZ 6.3 — cinque nuove materie, 300 quesiti per classe ciascuna.
const addedSubjects=[
{id:'history',n:'Storia',e:'🏛️',c:'#b87942',t:'#fff4e8',d:'Dal passato alle civiltà'},
{id:'technology',n:'Tecnologia e informatica',e:'💻',c:'#397d9e',t:'#eaf6fb',d:'Strumenti, digitale e coding'},
{id:'art',n:'Arte e immagine',e:'🎨',c:'#c45c83',t:'#fff0f5',d:'Colori, forme e opere'},
{id:'pe',n:'Educazione fisica',e:'⚽',c:'#29966c',t:'#eaf8f0',d:'Sport, movimento e salute'},
{id:'civics',n:'Educazione civica',e:'🤝',c:'#6684bd',t:'#eef3ff',d:'Regole, ambiente e convivenza'}
];
S.push(...addedSubjects);
const newBank={
 history:[
  [
   ['A cosa serve una fonte storica?','A conoscere il passato',['A prevedere il tempo','A misurare la temperatura','A calcolare le distanze'],'Le fonti forniscono informazioni sul passato.'],
   ['Quale oggetto è una fonte materiale?','Un vaso antico',['Un racconto inventato','Una previsione','Una regola di gioco'],'Un reperto è una testimonianza materiale.'],
   ['Chi studia i reperti del passato?','L’archeologo',['Il meteorologo','Il veterinario','Il musicista'],'L’archeologo studia le tracce materiali delle civiltà.'],
   ['Che cosa indica una linea del tempo?','L’ordine degli eventi',['La distanza tra città','Le fasi della Luna','Le temperature'],'La linea del tempo ordina gli eventi in successione.'],
   ['Quale evento viene prima nella vita di una persona?','La nascita',['La pensione','Il diploma','Il primo lavoro'],'La nascita precede le altre fasi elencate.']
  ],
  [
   ['Quale invenzione aiutò a conservare il cibo a lungo?','La refrigerazione',['La bussola','La stampa','La ruota'],'Il freddo rallenta il deterioramento di molti alimenti.'],
   ['A cosa serviva la ruota nelle società antiche?','A facilitare il trasporto',['A scrivere libri','A illuminare le case','A misurare il tempo'],'La ruota rese più agevoli diversi trasporti.'],
   ['Quale civiltà viveva lungo il Nilo?','Gli Egizi',['I Maya','I Vichinghi','I Romani soltanto'],'La civiltà egizia si sviluppò lungo il Nilo.'],
   ['Che cosa costruivano i Romani per portare acqua?','Acquedotti',['Piramidi a gradoni','Mulini a vento','Grattacieli'],'Gli acquedotti trasportavano acqua verso le città.'],
   ['Quale materiale usavano spesso gli scribi mesopotamici?','Argilla',['Plastica','Alluminio','Vetroresina'],'Scrivevano spesso su tavolette d’argilla.']
  ],
  [
   ['Quale periodo precede la storia scritta?','Preistoria',['Età moderna','Medioevo','Età contemporanea'],'La preistoria precede la comparsa della scrittura.'],
   ['Quale cambiamento favorì la nascita dei villaggi stabili?','Agricoltura e allevamento',['Invenzione della televisione','Uso delle automobili','Navigazione spaziale'],'Agricoltura e allevamento favorirono insediamenti stabili.'],
   ['Quale popolo è associato alla democrazia nell’antica Atene?','I cittadini ateniesi',['I faraoni egizi','I legionari romani','I samurai giapponesi'],'Ad Atene si sviluppò una forma antica di democrazia.'],
   ['Quale edificio romano ospitava combattimenti tra gladiatori?','Anfiteatro',['Acquedotto','Terme private','Biblioteca moderna'],'Gli anfiteatri ospitavano spettacoli pubblici.'],
   ['Quale invenzione è tradizionalmente associata a Gutenberg in Europa?','La stampa a caratteri mobili',['Il telegrafo','Il motore a scoppio','Il telefono'],'La stampa a caratteri mobili favorì la diffusione dei libri.']
  ],
  [
   ['Quale evento segna convenzionalmente la fine dell’Impero romano d’Occidente?','476 d.C.',['1492','1789','1914'],'La deposizione di Romolo Augustolo avvenne nel 476 d.C.'],
   ['Quale istituzione caratterizzò molti regni medievali europei?','Il sistema feudale',['Il parlamento digitale','La fabbrica automatizzata','La banca centrale moderna'],'Il feudalesimo organizzava rapporti di potere e possesso della terra.'],
   ['Quale viaggio è associato a Cristoforo Colombo nel 1492?','L’arrivo europeo nei Caraibi',['La circumnavigazione di Magellano','La scoperta del Polo Sud','La conquista della Luna'],'Nel 1492 Colombo raggiunse le isole dei Caraibi.'],
   ['Quale movimento culturale valorizzò arte e cultura classica tra Trecento e Cinquecento?','Rinascimento',['Romanticismo','Futurismo','Impressionismo'],'Il Rinascimento riscoprì modelli classici e nuove conoscenze.'],
   ['Quale rivoluzione iniziò in Francia nel 1789?','Rivoluzione francese',['Rivoluzione industriale inglese','Rivoluzione americana','Rivoluzione russa'],'La Rivoluzione francese iniziò nel 1789.']
  ],
  [
   ['Quale trasformazione caratterizza la Rivoluzione industriale?','La diffusione delle fabbriche e delle macchine',['La scomparsa delle città','Il ritorno generalizzato alla caccia','La fine dei trasporti'],'La produzione meccanizzata trasformò economia e società.'],
   ['In quale anno iniziò la Prima guerra mondiale?','1914',['1905','1929','1939'],'La Prima guerra mondiale iniziò nel 1914.'],
   ['In quale anno terminò la Seconda guerra mondiale in Europa?','1945',['1918','1933','1961'],'La guerra in Europa terminò nel 1945.'],
   ['Che cosa indica il termine “Resistenza” in Italia durante la Seconda guerra mondiale?','La lotta contro nazifascismo e occupazione',['La ricostruzione delle strade romane','Una spedizione oceanica','Una riforma agricola medievale'],'La Resistenza fu un movimento di opposizione armata e civile.'],
   ['In quale anno entrò in vigore la Costituzione italiana?','1948',['1861','1918','1955'],'La Costituzione italiana entrò in vigore il 1º gennaio 1948.']
  ],
 ],
 technology:[
  [
   ['Quale oggetto serve per scrivere su un foglio?','Matita',['Forchetta','Pettine','Spugna da bagno'],'La matita lascia un segno sul foglio.'],
   ['Quale materiale è adatto a costruire un oggetto trasparente?','Vetro',['Cartone','Legno grezzo','Tessuto'],'Il vetro comune lascia passare la luce.'],
   ['Quale strumento misura la lunghezza?','Righello',['Bussola','Termometro','Bilancia'],'Il righello misura lunghezze.'],
   ['Quale oggetto protegge le mani dal calore durante una presa calda?','Presina',['Forchetta','Gomma','Righello'],'La presina isola dal calore quando si maneggiano recipienti caldi.'],
   ['Quale azione aiuta a usare meno carta?','Scrivere su entrambi i lati',['Buttare fogli ancora bianchi','Stampare più copie','Strappare le pagine'],'Usare fronte e retro riduce il consumo di carta.']
  ],
  [
   ['Quale parte del computer mostra immagini e testi?','Schermo',['Mouse','Tastiera','Altoparlante'],'Lo schermo visualizza le informazioni.'],
   ['A cosa serve la tastiera?','A inserire lettere e numeri',['A stampare fogli','A fotografare','A diffondere il Wi-Fi'],'La tastiera è un dispositivo di input.'],
   ['Quale dispositivo permette di spostare il puntatore?','Mouse',['Monitor','Stampante','Microfono'],'Il mouse controlla il puntatore sullo schermo.'],
   ['Quale comportamento protegge un dispositivo?',' tenerlo lontano dai liquidi',['Versarci sopra acqua','Bloccare le prese d’aria','Tirare i cavi'],'Liquidi e cavi tirati possono danneggiare i dispositivi.'],
   ['Quale programma si usa per scrivere un testo?','Editor di testo',['Calcolatrice tascabile','Lettore musicale','Orologio'],'Un editor di testo serve a creare e modificare testi.']
  ],
  [
   ['Che cos’è un algoritmo?','Una sequenza ordinata di istruzioni',['Un tipo di schermo','Un cavo di alimentazione','Un’immagine casuale'],'Un algoritmo descrive passi per svolgere un compito.'],
   ['Quale tra questi è un dispositivo di output?','Stampante',['Tastiera','Mouse','Scanner'],'La stampante restituisce informazioni su carta.'],
   ['A cosa serve una password?','A proteggere l’accesso a un account',['Ad aumentare la luminosità','A stampare più velocemente','A pulire la memoria'],'Una password verifica l’accesso a un servizio.'],
   ['Quale unità si usa comunemente per indicare la memoria dei file?','Byte',['Metro','Litro','Grado Celsius'],'Byte e suoi multipli indicano quantità di dati.'],
   ['Che cosa significa fare una copia di sicurezza?','Salvare una copia dei dati per recuperarli',['Cancellare tutti i file','Cambiare il colore dello schermo','Spegnere il router'],'Il backup permette di recuperare dati in caso di perdita.']
  ],
  [
   ['Che cosa rappresenta un’icona in un’interfaccia?','Un simbolo che avvia o identifica una funzione',['Un componente del processore','Un cavo di rete','Una password segreta'],'Le icone rappresentano funzioni o applicazioni.'],
   ['Quale rete collega dispositivi in un’area limitata, come una casa?','LAN',['GPS','HTML','PDF'],'Una LAN è una rete locale.'],
   ['Quale linguaggio usa blocchi visuali per insegnare programmazione?','Scratch',['JPEG','MP3','PDF'],'Scratch usa blocchi visuali per creare programmi.'],
   ['Quale comportamento è corretto quando si riceve un link sospetto?','Non aprirlo e chiedere a un adulto o verificare la fonte',['Inserire subito la password','Inoltrarlo a tutti','Scaricare ogni allegato'],'I link sospetti possono portare a truffe o malware.'],
   ['A cosa serve un foglio di calcolo?','A organizzare dati e fare calcoli',['A registrare solo suoni','A disegnare mappe stradali','A proteggere fisicamente il computer'],'I fogli di calcolo organizzano dati in celle e permettono formule.']
  ],
  [
   ['Che cosa indica il termine “phishing”?','Un tentativo fraudolento di ottenere dati personali',['Un sistema per raffreddare il PC','Una tecnica di disegno','Un formato audio'],'Il phishing usa messaggi ingannevoli per rubare informazioni.'],
   ['Quale password è generalmente più robusta?','Una frase lunga e unica',['123456','nome proprio','password'],'Una password lunga e non riutilizzata è più difficile da indovinare.'],
   ['Che cosa fa un sistema operativo?','Gestisce le risorse del dispositivo e le applicazioni',['Disegna automaticamente ogni immagine','Fornisce energia elettrica','Sostituisce la connessione Internet'],'Il sistema operativo coordina hardware e software.'],
   ['Che cosa significa “open source”?','Codice sorgente disponibile secondo una licenza aperta',['Software che funziona solo offline','Programma senza interfaccia','File che non si può modificare'],'Le licenze open source consentono accesso e riuso secondo condizioni definite.'],
   ['Quale pratica riduce il rischio di perdere dati?','Backup regolari su supporti separati',['Usare un solo dispositivo senza copie','Condividere la password','Disattivare gli aggiornamenti'],'Copie aggiornate e separate aiutano a recuperare i dati.']
  ]
 ],
 art:[
  [
   ['Quali sono i colori primari nella pittura tradizionale?','Rosso, giallo e blu',['Verde, viola e arancione','Bianco, nero e grigio','Rosa, marrone e oro'],'Nel modello tradizionale RYB i primari sono rosso, giallo e blu.'],
   ['Quale strumento si usa per dipingere?','Pennello',['Forbici da cucina','Cacciavite','Righello da sarta'],'Il pennello stende il colore sulla superficie.'],
   ['Che cosa si ottiene mescolando blu e giallo nella pittura?','Verde',['Arancione','Viola','Rosso'],'Blu e giallo producono verde nel modello tradizionale.'],
   ['Quale materiale si usa spesso per modellare?','Argilla',['Carta velina soltanto','Acqua','Vetro liquido'],'L’argilla è modellabile e può essere cotta.'],
   ['Che cosa indica una linea curva?','Un segno che cambia direzione gradualmente',['Una linea sempre a squadra','Un punto isolato','Una superficie trasparente'],'Una linea curva non è composta da soli segmenti rettilinei.']
  ],
  [
   ['Quale coppia forma i colori secondari?','Arancione, verde e viola',['Rosso, giallo e blu','Bianco, nero e grigio','Oro, argento e rame'],'I secondari si ottengono mescolando coppie di primari.'],
   ['Quale tecnica usa piccoli pezzi colorati accostati?','Mosaico',['Acquerello','Incisione','Frottage'],'Il mosaico compone immagini con tessere.'],
   ['Quale materiale assorbe bene l’acquerello?','Carta adatta alla pittura ad acqua',['Pellicola plastica liscia','Metallo unto','Vetro asciutto'],'La carta per acquerello assorbe l’acqua e sostiene il pigmento.'],
   ['Che cosa indica la simmetria?','Una corrispondenza tra parti rispetto a un asse o centro',['L’uso di un solo colore','Una figura senza contorni','Un’immagine sempre in movimento'],'La simmetria mette in relazione parti corrispondenti.'],
   ['Quale elemento crea la sensazione di profondità in un disegno?','La prospettiva',['La sola ripetizione del titolo','La cornice','La firma'],'La prospettiva rappresenta lo spazio tridimensionale sul piano.']
  ],
  [
   ['Quale artista dipinse la Gioconda?','Leonardo da Vinci',['Michelangelo','Raffaello','Caravaggio'],'La Gioconda è un dipinto di Leonardo da Vinci.'],
   ['Quale tecnica usa pigmenti diluiti in acqua?','Acquerello',['Affresco a secco','Scultura in bronzo','Collage di legno'],'L’acquerello usa colori diluibili in acqua.'],
   ['Che cosa sono i colori caldi?','Colori associati a sensazioni di calore, come rosso e arancione',['Solo blu e verde','Solo bianco e nero','Colori senza tonalità'],'Rosso, arancione e giallo sono comunemente detti caldi.'],
   ['Che cosa si intende per natura morta?','Una rappresentazione di oggetti inanimati',['Un paesaggio marino','Un ritratto di gruppo','Una scena sportiva'],'La natura morta raffigura oggetti, frutti o fiori.'],
   ['Quale forma d’arte crea immagini con tessere?','Mosaico',['Danza','Fotografia analogica','Poesia'],'Il mosaico è composto da piccole tessere.']
  ],
  [
   ['Quale movimento artistico è associato a Claude Monet?','Impressionismo',['Cubismo','Futurismo','Surrealismo'],'Monet è uno dei principali pittori impressionisti.'],
   ['Quale caratteristica è tipica del Cubismo?','Scomposizione delle forme in geometrie',['Uso esclusivo di paesaggi realistici','Assenza di forme','Solo sculture in legno'],'Il Cubismo rappresenta soggetti da più punti di vista e con forme geometriche.'],
   ['Che cosa si intende per contrasto cromatico?','Differenza evidente tra colori',['Uso di un solo tono','Una linea senza colore','La dimensione della tela'],'Il contrasto nasce da differenze tra tonalità, luminosità o saturazione.'],
   ['Quale tecnica trasferisce un’immagine tramite una matrice incisa?','Stampa calcografica',['Acquerello',' modellazione a mano','Disegno a carboncino'],'Nella calcografia l’inchiostro è trattenuto nei solchi della matrice.'],
   ['Che cosa descrive la composizione di un’opera?','La disposizione degli elementi nello spazio',['Il prezzo dei materiali','La biografia del proprietario','La data di acquisto'],'La composizione organizza forme, colori e pesi visivi.']
  ],
  [
   ['Quale artista è noto per la Cappella Sistina?','Michelangelo',['Van Gogh','Monet','Andy Warhol'],'Michelangelo realizzò la volta della Cappella Sistina.'],
   ['Quale tecnica consiste nell’applicare colore su intonaco fresco?','Affresco',['Acquerello su carta','Collage','Incisione su metallo'],'Nell’affresco il pigmento si lega all’intonaco mentre asciuga.'],
   ['Che cosa significa “installazione” nell’arte contemporanea?','Un’opera organizzata nello spazio, spesso coinvolgendo l’ambiente',['Un quadro sempre piccolo','Un disegno tecnico','Una scultura esclusivamente in marmo'],'L’installazione crea una relazione tra opera e spazio.'],
   ['Quale principio organizza elementi visivi attorno a un centro?','Equilibrio compositivo',['Prospettiva atmosferica','Chiaroscuro','Puntinismo'],'L’equilibrio compositivo distribuisce i pesi visivi.'],
   ['Che cosa studia la storia dell’arte?','Opere, artisti e contesti culturali nel tempo',['Solo le tecniche sportive','La composizione chimica dei colori soltanto','La manutenzione degli edifici'],'La storia dell’arte interpreta opere e contesti storici.']
  ]
 ],
 pe:[
  [
   ['Perché è importante fare un riscaldamento leggero?','Per preparare il corpo al movimento',['Per stancarsi prima','Per evitare di bere','Per saltare le regole'],'Il riscaldamento prepara gradualmente muscoli e articolazioni.'],
   ['Quale attività è un movimento?','Saltare',['Dormire','Leggere seduti','Ascoltare in silenzio'],'Saltare coinvolge il movimento del corpo.'],
   ['Che cosa si usa per proteggere la testa andando in bicicletta?','Casco',['Sciarpa','Ginocchiere da tavolo','Guanti da forno'],'Il casco riduce il rischio di lesioni alla testa.'],
   ['Quale comportamento aiuta a giocare in sicurezza?','Rispettare le regole e lo spazio degli altri',['Spingere gli altri','Correre guardando altrove','Ignorare i segnali'],'Regole e attenzione riducono il rischio di incidenti.'],
   ['Perché bisogna bere acqua durante l’attività fisica?','Per reintegrare i liquidi persi',['Per aumentare la velocità subito','Per sostituire ogni pasto','Per evitare il riscaldamento'],'L’acqua aiuta a mantenere l’idratazione.']
  ],
  [
   ['Quale capacità permette di mantenere una posizione senza cadere?','Equilibrio',['Velocità di lettura','Memoria visiva','Forza della voce'],'L’equilibrio controlla la stabilità del corpo.'],
   ['Quale sport si pratica con una racchetta e una rete?','Tennis',['Nuoto','Corsa','Ginnastica artistica'],'Nel tennis si usa una racchetta per colpire la palla oltre la rete.'],
   ['Che cosa indica il fair play?','Giocare con rispetto e correttezza',['Vincere a ogni costo','Ignorare l’arbitro','Cambiare le regole di nascosto'],'Il fair play valorizza rispetto e lealtà.'],
   ['Quale attività sviluppa soprattutto la resistenza?','Corsa continua a ritmo moderato',['Un singolo salto','Un lancio isolato','Un esercizio di disegno'],'La corsa prolungata allena la capacità di sostenere lo sforzo.'],
   ['Quale parte del corpo consente la flessione del braccio?','Gomito',['Caviglia','Polso soltanto','Ginocchio'],'Il gomito è un’articolazione del braccio.']
  ],
  [
   ['Quale capacità coordina movimenti diversi in modo preciso?','Coordinazione',['Altezza','Udito','Digestione'],'La coordinazione organizza movimenti del corpo.'],
   ['Quale apparato fornisce ossigeno al corpo durante lo sforzo?','Apparato respiratorio',['Apparato digerente','Sistema tegumentario','Apparato escretore soltanto'],'La respirazione introduce ossigeno necessario alle cellule.'],
   ['Quale sport è principalmente uno sport di squadra?','Pallavolo',['Salto in lungo individuale','Corsa dei 100 metri','Nuoto libero individuale'],'La pallavolo si gioca in squadre contrapposte.'],
   ['Che cosa si misura con il cronometro in una gara?','Il tempo impiegato',['La massa del corpo','La lunghezza del piede','La temperatura dell’aria'],'Il cronometro misura intervalli di tempo.'],
   ['Perché è utile rispettare i tempi di recupero?','Per permettere al corpo di recuperare',['Per rendere inutile l’allenamento','Per evitare ogni movimento','Per sostituire il sonno'],'Il recupero contribuisce all’adattamento allo sforzo.']
  ],
  [
   ['Quale qualità fisica indica la capacità di compiere un movimento in poco tempo?','Velocità',['Flessibilità','Equilibrio statico','Resistenza mentale'],'La velocità riguarda il tempo di esecuzione del movimento.'],
   ['Quale esercizio sviluppa la flessibilità?','Allungamento controllato',['Sollevamento massimale senza tecnica','Sprint breve','Lancio di una palla pesante'],'Gli esercizi di mobilità e allungamento favoriscono la flessibilità.'],
   ['Quale sistema trasporta ossigeno e nutrienti ai muscoli?','Sistema circolatorio',['Sistema nervoso soltanto','Sistema scheletrico','Sistema digerente soltanto'],'Il sangue trasporta ossigeno e sostanze nutritive.'],
   ['Che cosa indica la frequenza cardiaca?','Il numero di battiti del cuore in un minuto',['Il numero di respiri in un’ora','La temperatura corporea','La distanza percorsa'],'La frequenza cardiaca si esprime in battiti al minuto.'],
   ['Quale comportamento previene gli infortuni durante l’esercizio?','Tecnica corretta e carico adeguato',['Aumentare sempre il carico rapidamente','Ignorare il dolore','Saltare il riscaldamento'],'Tecnica e progressione adeguata riducono il rischio di infortunio.']
  ],
  [
   ['Che cosa descrive la capacità aerobica?','Sostenere uno sforzo prolungato usando l’ossigeno',['Compiere solo un gesto esplosivo','Mantenere una posa immobile','Aumentare la massa ossea in un minuto'],'L’attività aerobica sostiene sforzi di durata con uso di ossigeno.'],
   ['Quale principio guida un allenamento sicuro?','Progressione graduale del carico',['Aumenti improvvisi senza recupero','Allenarsi sempre con dolore','Ignorare la tecnica'],'La progressione graduale permette adattamenti più sicuri.'],
   ['Quale nutriente è una fonte energetica importante durante l’attività?','Carboidrati',['Vitamine come unica fonte energetica','Acqua come fonte calorica','Sali minerali come unico combustibile'],'I carboidrati forniscono energia utilizzabile dall’organismo.'],
   ['Che cosa si intende per postura?','Posizione e allineamento del corpo',['Solo la velocità di corsa','Il numero di passi','La forza della presa'],'La postura riguarda l’organizzazione del corpo nello spazio.'],
   ['Perché l’attività fisica regolare favorisce la salute?','Sostiene funzioni cardiovascolari, muscolari e metaboliche',['Elimina la necessità di dormire','Sostituisce ogni cura medica','Garantisce di non ammalarsi mai'],'Il movimento regolare contribuisce a diversi aspetti della salute.']
  ]
 ],
 civics:[
  [
   ['Che cosa significa rispettare gli altri?','Ascoltare e trattare tutti con gentilezza',['Prendere sempre i loro oggetti','Interrompere quando parlano','Escludere chi è diverso'],'Il rispetto richiede attenzione e gentilezza verso le persone.'],
   ['Dove si getta una bottiglia di plastica vuota, se prevista la raccolta?','Nel contenitore della plastica',['Nel prato','Nel lavandino','Nel contenitore dell’organico'],'La raccolta differenziata separa i materiali riciclabili.'],
   ['Che cosa si fa prima di attraversare la strada?','Ci si ferma e si controlla in entrambe le direzioni',['Si corre senza guardare','Si usa il telefono','Si attraversa tra le auto ferme senza controllare'],'Fermarsi e osservare il traffico è una regola di sicurezza.'],
   ['Perché si rispettano le regole comuni?','Per vivere e collaborare in sicurezza',['Per impedire ogni gioco','Per favorire solo una persona','Per evitare di ascoltare gli altri'],'Le regole aiutano la convivenza.'],
   ['Quale gesto aiuta a mantenere pulito un luogo pubblico?','Usare i cestini',['Lasciare rifiuti a terra','Scrivere sui muri','Rompere gli arredi'],'I cestini permettono di raccogliere correttamente i rifiuti.']
  ],
  [
   ['Che cosa significa collaborare?','Lavorare insieme per un obiettivo',['Fare tutto da soli senza ascoltare','Impedire agli altri di partecipare','Ignorare il gruppo'],'La collaborazione richiede contributo e ascolto reciproci.'],
   ['Quale comportamento tutela l’acqua?','Chiudere il rubinetto mentre ci si insapona',['Lasciarlo aperto inutilmente','Giocare con l’acqua potabile','Gettare olio nello scarico'],'Chiudere il rubinetto evita sprechi.'],
   ['A cosa serve un semaforo?','A regolare il traffico e gli attraversamenti',['A indicare il meteo','A misurare la velocità del vento','A illuminare le case'],'Il semaforo assegna tempi di passaggio ai diversi utenti della strada.'],
   ['Che cosa significa inclusione?','Permettere a tutti di partecipare',['Scegliere sempre gli stessi compagni','Escludere chi ha difficoltà','Non ascoltare punti di vista diversi'],'L’inclusione rimuove ostacoli alla partecipazione.'],
   ['Quale scelta riduce i rifiuti?','Usare una borraccia riutilizzabile',['Comprare ogni volta una bottiglia usa e getta','Usare più imballaggi','Buttare oggetti ancora utili'],'Gli oggetti riutilizzabili riducono i rifiuti.']
  ],
  [
   ['Che cosa protegge la raccolta differenziata?','Il recupero dei materiali e le risorse',['La produzione di rifiuti misti','Lo spreco di energia','L’abbandono dei rifiuti'],'Separare i materiali facilita riciclo e recupero.'],
   ['Quale istituzione amministra un comune?','Il Comune',['La scuola primaria','La biblioteca privata','La squadra sportiva'],'Il Comune è l’ente locale che amministra il territorio comunale.'],
   ['Che cosa significa essere un cittadino digitale responsabile?','Comunicare online con rispetto e proteggere i dati',['Condividere ogni password','Pubblicare dati altrui senza permesso','Inoltrare notizie senza verificarle'],'La cittadinanza digitale richiede rispetto, sicurezza e verifica.'],
   ['Perché è importante verificare una notizia prima di condividerla?','Per evitare di diffondere informazioni false',['Per aumentare il numero di messaggi','Per rendere anonima ogni fonte','Per eliminare le opinioni'],'La verifica riduce la diffusione di disinformazione.'],
   ['Quale diritto è riconosciuto ai bambini?','Il diritto all’istruzione',['Il diritto di non rispettare nessuno','Il diritto di danneggiare beni comuni','Il diritto di escludere altri'],'La Convenzione ONU riconosce il diritto all’istruzione.']
  ],
  [
   ['Quale principio è alla base della convivenza democratica?','Uguaglianza e rispetto dei diritti',['Privilegi senza regole','Esclusione delle minoranze','Obbedienza senza diritti'],'La democrazia si fonda su diritti, partecipazione e uguaglianza.'],
   ['Quale documento contiene i principi fondamentali dello Stato italiano?','Costituzione',['Carta dei servizi di un negozio','Regolamento di un gioco','Calendario scolastico'],'La Costituzione è la legge fondamentale della Repubblica.'],
   ['Che cosa significa sostenibilità?','Usare risorse considerando anche le generazioni future',['Consumare tutto subito','Sostituire ogni risorsa naturale','Ignorare gli effetti ambientali'],'La sostenibilità considera ambiente, società ed economia nel tempo.'],
   ['Quale comportamento rispetta la privacy altrui?','Chiedere consenso prima di pubblicare una foto riconoscibile',['Pubblicare ogni immagine senza permesso','Condividere dati personali in chat pubbliche','Diffondere password di amici'],'Le immagini e i dati personali vanno trattati con rispetto e consenso.'],
   ['Che cosa significa partecipazione civica?','Contribuire alla vita della comunità in modo responsabile',['Ignorare i problemi comuni','Danneggiare gli spazi pubblici','Impedire il dialogo'],'La partecipazione contribuisce alle decisioni e al bene comune.']
  ],
  [
   ['Quale principio costituzionale afferma che tutti i cittadini hanno pari dignità sociale?','Articolo 3',['Articolo 1','Articolo 9','Articolo 12'],'L’articolo 3 riconosce pari dignità sociale e uguaglianza davanti alla legge.'],
   ['Che cosa significa separazione dei poteri?','Distribuire funzioni legislative, esecutive e giudiziarie',['Concentrare ogni potere in un solo organo','Eliminare i tribunali','Affidare le leggi alle imprese'],'La separazione dei poteri limita la concentrazione dell’autorità.'],
   ['Quale obiettivo esprime lo sviluppo sostenibile?','Conciliare benessere, equità e tutela ambientale',['Massimizzare il consumo senza limiti','Usare solo risorse non rinnovabili','Ignorare le conseguenze sociali'],'Lo sviluppo sostenibile integra dimensioni ambientali, sociali ed economiche.'],
   ['Quale pratica è coerente con la cittadinanza digitale?','Verificare le fonti e proteggere i dati personali',['Diffondere contenuti senza controlli','Usare la stessa password ovunque','Condividere dati altrui senza consenso'],'La cittadinanza digitale comprende informazione critica e tutela dei dati.'],
   ['Che cosa indica il principio di legalità?','Poteri pubblici e cittadini agiscono nel rispetto della legge',['La legge vale solo per alcuni','Le regole possono essere ignorate dai governanti','Ogni decisione è arbitraria'],'Il principio di legalità vincola l’esercizio del potere alle norme.']
  ]
 ]
};
(function buildAddedSubjects(){
 const variants=['Nel laboratorio scolastico','Durante una visita guidata','Nel lavoro di gruppo','Osservando un esempio','In una piccola attività pratica','Durante il ripasso','Nel progetto della classe','In una situazione quotidiana','Nel percorso di studio','Per controllare ciò che hai imparato'];
 for(let g=1;g<=5;g++) for(const sub of addedSubjects){
  const facts=newBank[sub.id][g-1];
  const seen=new Set();
  for(let i=0;i<facts.length;i++){
   const f=facts[i],key=f[0].toLocaleLowerCase('it-IT').trim();
   if(seen.has(key)) continue;
   seen.add(key);
   const level=i%3===0?'facile':i%3===1?'medio':'difficile';
   Q.push({g,s:sub.id,p:f[0],a:f[1],w:[...f[2]],x:f[3],level});
  }
 }
})();


// SUPER QUIZ 6.3 — ampliamento editoriale verificato delle cinque materie aggiunte.
// Ogni voce è un quesito autonomo, con risposta e spiegazione; nessuna ripetizione con suffissi.
const expansion62 = {"history": [[["Quale materiale usavano spesso gli uomini preistorici per costruire utensili?", "Pietra", ["Vetro", "Plastica", "Alluminio"], "La pietra scheggiata fu usata per realizzare strumenti resistenti."], ["Come si chiama il periodo in cui gli esseri umani impararono a coltivare e allevare?", "Neolitico", ["Età contemporanea", "Medioevo", "Età del ferro"], "Nel Neolitico si diffusero agricoltura e allevamento."], ["Dove vivevano spesso i gruppi di cacciatori-raccoglitori?", "In ripari naturali e accampamenti", ["In grattacieli", "In castelli medievali", "In fabbriche"], "I gruppi si spostavano e usavano grotte o ripari temporanei."], ["Che cosa indica la parola nomade?", "Una persona che si sposta da un luogo all'altro", ["Una persona che vive sempre nello stesso palazzo", "Un artigiano del vetro", "Un sovrano"], "I gruppi nomadi si spostavano per trovare cibo e risorse."], ["Quale invenzione permise di conservare informazioni con segni?", "La scrittura", ["La bussola", "La stampa fotografica", "Il motore"], "La scrittura rese possibile registrare messaggi e avvenimenti."]], [["Quale civiltà antica si sviluppò lungo il fiume Nilo?", "Egizia", ["Romana", "Vichinga", "Inca"], "La civiltà egizia si sviluppò nella valle del Nilo."], ["Come si chiamava il sovrano dell'antico Egitto?", "Faraone", ["Console", "Senatore", "Doge"], "Il faraone era il re dell'antico Egitto."], ["A che cosa servivano le piramidi egizie?", "A ospitare tombe dei faraoni", ["A conservare le navi", "A fare spettacoli", "A coltivare cereali"], "Le piramidi erano monumenti funerari."], ["Quale materiale usavano gli Egizi per scrivere?", "Papiro", ["Carta di plastica", "Ardesia sintetica", "Alluminio"], "Il papiro era ricavato da una pianta che cresceva lungo il Nilo."], ["Che cosa studiavano gli storici attraverso le mummie?", "Le pratiche funerarie e la vita nell'antico Egitto", ["Le rotte spaziali", "Le invenzioni moderne", "Il clima del futuro"], "Le mummie sono fonti materiali utili per conoscere l'antico Egitto."]], [["Quale città era il centro della democrazia nell'antica Grecia?", "Atene", ["Cartagine", "Pompei", "Babilonia"], "Atene è nota per lo sviluppo di forme di democrazia nell'antichità."], ["Come si chiamavano le città-stato greche?", "Poleis", ["Province", "Contee", "Regni feudali"], "Le poleis erano città indipendenti con proprie istituzioni."], ["Quale popolo fondò Roma secondo la tradizione?", "I Romani", ["I Fenici", "I Maya", "I Celti d'Irlanda"], "La tradizione colloca la fondazione di Roma nell'VIII secolo a.C."], ["Che cosa era il Foro nell'antica Roma?", "Una piazza pubblica", ["Un tempio egizio", "Una nave da guerra", "Una scuola moderna"], "Nel Foro si svolgevano attività politiche, commerciali e sociali."], ["Quale lingua si parlava nell'antica Roma?", "Latino", ["Greco moderno", "Arabo", "Cinese"], "Il latino era la lingua dei Romani."]], [["Quale popolo costruì un vasto impero nelle Ande?", "Inca", ["Egizi", "Sumeri", "Fenici"], "Gli Inca svilupparono un impero nella regione andina del Sud America."], ["Che cosa collegava molte città dell'Impero romano?", "Una rete di strade", ["Linee ferroviarie", "Autostrade moderne", "Canali spaziali"], "Le strade favorivano spostamenti, commerci e comunicazioni."], ["Quale edificio romano era usato per spettacoli pubblici?", "Anfiteatro", ["Ziggurat", "Piramide a gradoni", "Castello"], "Negli anfiteatri si svolgevano spettacoli come i combattimenti dei gladiatori."], ["Chi erano i patrizi nella società romana?", "Membri delle famiglie aristocratiche", ["Schiavi liberati soltanto", "Soldati stranieri", "Artigiani medievali"], "I patrizi appartenevano ai gruppi sociali più ricchi e influenti."], ["Che cosa favorì la caduta dell'Impero romano d'Occidente?", "Una combinazione di crisi interne e pressioni esterne", ["Un solo terremoto", "La scoperta dell'America", "La rivoluzione industriale"], "La fine dell'impero fu un processo con più cause."]], [["In quale periodo si diffusero in Europa castelli e società feudale?", "Medioevo", ["Preistoria", "Età antica", "Età contemporanea"], "Il feudalesimo caratterizzò parte dell'Europa medievale."], ["Che cosa era un monastero medievale?", "Un luogo abitato da comunità religiose", ["Un mercato coperto", "Una nave commerciale", "Una fabbrica moderna"], "Nei monasteri si pregava, si studiavano testi e si svolgevano attività agricole."], ["Quale invenzione contribuì alla diffusione dei libri in Europa?", "La stampa a caratteri mobili", ["Il telegrafo", "Il telefono", "Il computer"], "La stampa di Gutenberg rese più rapida la produzione dei libri."], ["Quale evento è tradizionalmente associato all'inizio dell'Età moderna?", "La scoperta europea dell'America nel 1492", ["La costruzione del Colosseo", "La caduta dell'Impero romano d'Occidente", "L'invenzione della ruota"], "Il 1492 è spesso usato come data convenzionale per l'inizio dell'Età moderna."], ["Che cosa studia la storia contemporanea?", "Gli avvenimenti dell'età più vicina a noi", ["Solo la Preistoria", "Solo l'antico Egitto", "La formazione delle rocce"], "La storia contemporanea analizza il passato recente e il mondo attuale."]]], "technology": [[["Quale oggetto serve per tagliare un foglio di carta?", "Forbici", ["Cucchiaio", "Pennello", "Righello"], "Le forbici sono uno strumento da taglio: si usano con attenzione."], ["Quale materiale è trasparente e fragile?", "Vetro", ["Legno", "Cartone", "Lana"], "Il vetro lascia passare la luce, ma può rompersi."], ["A che cosa serve un righello?", "A misurare e tracciare linee dritte", ["A pesare gli oggetti", "A cuocere il cibo", "A registrare suoni"], "Il righello permette di misurare lunghezze e disegnare linee."], ["Quale dispositivo permette di telefonare senza fili?", "Telefono cellulare", ["Stampante", "Lampada", "Bilancia"], "Il cellulare comunica attraverso reti senza fili."], ["Che cosa indica il simbolo di accensione su un dispositivo?", "Il comando per accendere o spegnere", ["Il livello dell'acqua", "La temperatura esterna", "La velocità del vento"], "Il simbolo di accensione identifica il comando di alimentazione."]], [["Quale dispositivo mostra le immagini di un computer?", "Monitor", ["Tastiera", "Mouse", "Microfono"], "Il monitor è lo schermo del computer."], ["Quale componente usiamo per scrivere al computer?", "Tastiera", ["Altoparlante", "Webcam", "Stampante"], "La tastiera permette di inserire lettere, numeri e comandi."], ["Che cosa significa salvare un file?", "Conservare il lavoro nella memoria", ["Cancellarlo subito", "Spegnere lo schermo", "Stampare ogni pagina"], "Salvare evita di perdere il lavoro svolto."], ["Quale tra questi è un materiale riciclabile nella raccolta della carta?", "Cartone pulito", ["Bottiglia di vetro", "Lattina", "Bucce di frutta"], "Il cartone pulito va conferito nella raccolta della carta, secondo le regole locali."], ["A cosa serve una password?", "A proteggere l'accesso a un account", ["Ad aumentare il volume", "A colorare lo schermo", "A caricare la batteria"], "Una password aiuta a impedire accessi non autorizzati."]], [["Quale programma permette di scrivere e modificare testi?", "Elaboratore di testi", ["Calcolatrice tascabile", "Lettore musicale", "Orologio"], "Un elaboratore di testi serve a creare e modificare documenti."], ["Che cos'è un algoritmo?", "Una sequenza ordinata di istruzioni", ["Un tipo di schermo", "Un cavo elettrico", "Un materiale da costruzione"], "Un algoritmo descrive i passaggi per svolgere un compito."], ["Quale unità si usa comunemente per indicare la memoria digitale?", "Gigabyte", ["Litro", "Metro", "Grado"], "Il gigabyte è un'unità usata per misurare quantità di dati."], ["Perché è utile aggiornare un'applicazione?", "Per correggere errori e migliorare sicurezza e funzioni", ["Per cancellare sempre i dati", "Per rendere il dispositivo più pesante", "Per disattivare la rete"], "Gli aggiornamenti possono correggere vulnerabilità e problemi."], ["Che cosa fa un sensore di temperatura?", "Rileva quanto è caldo o freddo", ["Misura la distanza dal Sole", "Registra solo immagini", "Trasforma il suono in testo"], "Il sensore rileva la temperatura e la comunica al dispositivo."]], [["Che cosa rappresenta un diagramma di flusso?", "I passaggi di un processo con simboli e frecce", ["Una fotografia satellitare", "Un elenco di password", "Una tabella di moltiplicazioni soltanto"], "Il diagramma di flusso rappresenta visivamente le fasi di un procedimento."], ["Quale estensione identifica spesso un'immagine JPEG?", ".jpg", [".mp3", ".txt", ".exe"], "JPG è un formato comune per immagini fotografiche."], ["Che cosa significa fare una copia di backup?", "Creare una copia di sicurezza dei dati", ["Eliminare i file originali", "Condividere la password", "Cambiare il colore del monitor"], "Il backup permette di recuperare i dati in caso di perdita."], ["Quale comportamento riduce il rischio di phishing?", "Controllare mittente e indirizzo prima di aprire link", ["Inserire password in ogni pagina", "Aprire tutti gli allegati", "Condividere i codici ricevuti"], "Verificare mittente e collegamenti aiuta a riconoscere messaggi ingannevoli."], ["A cosa serve un foglio elettronico?", "A organizzare dati e fare calcoli in celle", ["A montare mobili", "A registrare soltanto video", "A disegnare mappe stradali"], "Un foglio elettronico usa righe, colonne e formule."]], [["Che cosa indica il termine open source?", "Software il cui codice sorgente è disponibile secondo una licenza", ["Software senza nessuna regola", "Un dispositivo sempre gratuito", "Un programma che funziona solo offline"], "L'open source consente di consultare e, secondo la licenza, modificare e ridistribuire il codice."], ["Quale protocollo protegge la comunicazione web tramite cifratura?", "HTTPS", ["HTTP senza cifratura", "FTP anonimo", "SMTP in chiaro"], "HTTPS usa TLS per proteggere la comunicazione tra browser e sito."], ["Che cosa fa un sistema operativo?", "Gestisce le risorse del dispositivo e permette di usare le applicazioni", ["Crea energia elettrica", "Ripara lo schermo fisicamente", "Aumenta la memoria senza hardware"], "Il sistema operativo coordina hardware, file e programmi."], ["Perché è importante verificare la fonte di un'informazione online?", "Per valutarne attendibilità e contesto", ["Per condividerla più velocemente", "Per evitare di leggere il testo", "Per aumentare la risoluzione"], "Autore, data, prove e altre fonti aiutano a valutare un'informazione."], ["Che cosa significa comprimere un file?", "Ridurne la dimensione occupata", ["Cambiarne sempre il contenuto", "Cancellare le immagini", "Aumentare la risoluzione"], "La compressione riduce lo spazio necessario per memorizzare o inviare i dati."]]], "art": [[["Quali sono i colori primari nella pittura tradizionale?", "Rosso, giallo e blu", ["Verde, arancione e viola", "Bianco, nero e grigio", "Rosa, marrone e oro"], "Nella teoria tradizionale dei pigmenti si indicano rosso, giallo e blu come primari."], ["Che cosa si usa per stendere il colore su un foglio?", "Pennello", ["Forchetta", "Compasso", "Gomma"], "Il pennello permette di applicare il colore."], ["Quale forma ha tre lati?", "Triangolo", ["Quadrato", "Cerchio", "Rettangolo"], "Il triangolo è un poligono con tre lati."], ["Che cosa significa collage?", "Composizione ottenuta incollando materiali", ["Disegno fatto solo a matita", "Scultura in marmo", "Pittura ad acqua senza supporto"], "Nel collage si combinano ritagli e materiali diversi."], ["Quale colore si ottiene mescolando blu e giallo?", "Verde", ["Viola", "Arancione", "Rosa"], "Blu e giallo, mescolati come pigmenti, producono verde."]], [["Quale coppia contiene due colori caldi?", "Rosso e arancione", ["Blu e verde", "Blu e viola", "Verde e azzurro"], "Rosso e arancione sono generalmente percepiti come colori caldi."], ["Che cosa indica la parola paesaggio in un disegno?", "Una rappresentazione di un ambiente", ["Il ritratto di un volto soltanto", "Una sequenza di numeri", "Un oggetto senza sfondo"], "Un paesaggio rappresenta elementi naturali o urbani di un luogo."], ["Quale materiale si può modellare facilmente con le mani?", "Argilla", ["Vetro piano", "Acciaio duro", "Carta lucida"], "L'argilla è plastica e può essere modellata."], ["Che cos'è un ritratto?", "La rappresentazione di una persona", ["La rappresentazione di una montagna soltanto", "Una carta geografica", "Un disegno tecnico di una macchina"], "Il ritratto raffigura una persona, spesso mettendone in evidenza il volto."], ["Quale tecnica usa piccoli punti di colore?", "Puntinismo", ["Frottage", "Collage", "Incisione"], "Il puntinismo costruisce le immagini attraverso punti di colore."]], [["Che cosa si intende per simmetria in un'immagine?", "Una corrispondenza tra parti rispetto a un asse", ["L'uso di un solo colore", "L'assenza di forme", "Una figura sempre circolare"], "Nella simmetria le parti corrispondono rispetto a un asse o centro."], ["Quale elemento visivo può suggerire movimento?", "Linee diagonali", ["Solo linee orizzontali parallele", "Una superficie uniforme", "Un punto isolato"], "Le diagonali possono dare dinamismo alla composizione."], ["Che cosa rappresenta una natura morta?", "Oggetti inanimati disposti per essere raffigurati", ["Una gara sportiva", "Una scena di battaglia", "Una mappa del cielo"], "La natura morta raffigura oggetti come frutta, vasi e strumenti."], ["Quale tecnica consiste nello strofinare una matita su un foglio appoggiato a una superficie in rilievo?", "Frottage", ["Acquerello", "Puntinismo", "Mosaico"], "Il frottage raccoglie la texture di una superficie tramite sfregamento."], ["Che cosa si chiama prospettiva in un disegno?", "Un modo per rappresentare profondità e distanza", ["Una tecnica per mescolare colori", "Una decorazione con punti", "Una cornice intorno al foglio"], "La prospettiva crea l'illusione dello spazio su una superficie piana."]], [["Che cosa indica la tonalità di un colore?", "La sua famiglia o qualità cromatica", ["La grandezza del foglio", "Il peso del pennello", "La forma del supporto"], "La tonalità distingue, per esempio, il rosso dal blu."], ["Quale tecnica usa pigmenti diluiti in acqua e spesso lascia trasparire la carta?", "Acquerello", ["Affresco", "Scultura", "Incisione su legno"], "L'acquerello usa colori diluiti in acqua e velature trasparenti."], ["Che cos'è un mosaico?", "Un'immagine composta da piccole tessere", ["Un disegno fatto solo con una linea", "Un dipinto su tela bagnata", "Una fotografia in bianco e nero"], "Il mosaico si realizza accostando tessere di materiali diversi."], ["A cosa serve il contrasto tra chiaro e scuro?", "A evidenziare forme e volumi", ["A eliminare ogni ombra", "A rendere invisibili gli oggetti", "A cambiare la dimensione del foglio"], "Il chiaroscuro aiuta a suggerire volume e profondità."], ["Che cosa distingue un'opera astratta da una figurativa?", "Non rappresenta necessariamente oggetti riconoscibili", ["È sempre una fotografia", "Usa soltanto il colore nero", "Deve essere tridimensionale"], "L'arte astratta può usare forme e colori senza raffigurare soggetti riconoscibili."]], [["Che cosa si intende per composizione in un'opera visiva?", "L'organizzazione degli elementi nello spazio", ["Il prezzo dei materiali", "La cornice scelta dal museo", "La firma dell'autore soltanto"], "La composizione organizza forme, colori, linee e spazi."], ["Quale movimento artistico è associato a Claude Monet?", "Impressionismo", ["Cubismo", "Futurismo", "Surrealismo"], "Monet è uno dei principali pittori impressionisti."], ["Che cosa significa restaurare un'opera d'arte?", "Intervenire per conservarla e recuperarla", ["Ridipingerla liberamente", "Cambiare sempre autore", "Spostarla senza protezione"], "Il restauro mira a conservare l'opera rispettandone materiali e storia."], ["Quale elemento è tipico dell'architettura gotica?", "Arco a sesto acuto", ["Colonna dorica soltanto", "Cupola geodetica", "Tetto piano industriale"], "L'arco a sesto acuto è una caratteristica frequente dell'architettura gotica."], ["Perché nei musei si usano didascalie accanto alle opere?", "Per fornire autore, titolo, data e informazioni", ["Per sostituire l'opera", "Per impedire l'osservazione", "Per indicare il prezzo di vendita sempre"], "Le didascalie aiutano il pubblico a contestualizzare l'opera."]]], "pe": [[["Perché è importante fare riscaldamento prima di correre?", "Per preparare gradualmente il corpo al movimento", ["Per stancarsi prima", "Per evitare di respirare", "Per correre senza scarpe"], "Il riscaldamento prepara muscoli e articolazioni all'attività."], ["Quale comportamento è corretto durante un gioco di squadra?", "Rispettare compagni e regole", ["Spingere gli avversari", "Ignorare l'arbitro", "Trattenere sempre la palla"], "Il rispetto rende il gioco sicuro e corretto."], ["Quale parte del corpo usiamo principalmente per calciare un pallone?", "Piede", ["Gomito", "Spalla", "Orecchio"], "Nel calcio il pallone viene colpito soprattutto con il piede."], ["Che cosa è utile bere dopo l'attività fisica?", "Acqua", ["Bibita energetica sempre", "Solo succo concentrato", "Nessun liquido"], "L'acqua aiuta a reintegrare i liquidi persi con il sudore."], ["Quale attività aiuta a sviluppare l'equilibrio?", "Camminare su una linea tracciata a terra", ["Restare sempre seduti", "Guardare la televisione", "Scrivere al computer"], "Camminare seguendo una linea allena il controllo dell'equilibrio."]], [["Quale capacità permette di cambiare direzione rapidamente?", "Agilità", ["Forza massima", "Memoria", "Udito"], "L'agilità consente movimenti rapidi e controllati."], ["Perché bisogna allacciare le scarpe prima di giocare?", "Per ridurre il rischio di inciampare", ["Per correre più lentamente", "Per evitare il riscaldamento", "Per aumentare il peso"], "Lacci ben chiusi aiutano a mantenere stabile la calzatura."], ["Quale sport si pratica con una racchetta e una rete?", "Tennis", ["Nuoto", "Corsa", "Ginnastica artistica"], "Nel tennis si usa una racchetta per colpire la palla oltre la rete."], ["Che cosa indica la coordinazione motoria?", "La capacità di organizzare movimenti del corpo", ["La capacità di ricordare poesie", "La forza della voce", "La velocità di lettura"], "La coordinazione combina movimenti in modo efficace."], ["Quale regola è importante in palestra?", "Usare gli attrezzi solo secondo le indicazioni dell'insegnante", ["Lanciare gli attrezzi senza avvisare", "Correre tra chi sta saltando", "Spostare i materassi durante un esercizio"], "Le indicazioni dell'insegnante aiutano a prevenire incidenti."]], [["Quale apparato trasporta ossigeno e sostanze nutritive nel corpo?", "Apparato circolatorio", ["Apparato digerente", "Apparato scheletrico", "Sistema tegumentario"], "Il sangue trasporta ossigeno e sostanze nutritive attraverso i vasi."], ["Che cosa accade normalmente alla frequenza cardiaca durante una corsa?", "Aumenta", ["Si azzera", "Rimane sempre identica", "Scompare"], "Durante lo sforzo il cuore batte più rapidamente per fornire sangue ai muscoli."], ["Quale esercizio sviluppa soprattutto la resistenza?", "Correre a ritmo moderato per un tempo adeguato", ["Un solo salto", "Un lancio isolato", "Restare immobili"], "La resistenza permette di sostenere uno sforzo nel tempo."], ["Che cosa significa fair play?", "Comportamento leale e rispettoso nello sport", ["Vincere a ogni costo", "Nascondere le regole", "Impedire agli altri di giocare"], "Il fair play valorizza rispetto, correttezza e lealtà."], ["Perché è importante alternare attività e recupero?", "Per permettere al corpo di recuperare", ["Per evitare ogni movimento", "Per aumentare sempre la fatica", "Per non bere acqua"], "Il recupero aiuta l'organismo ad adattarsi allo sforzo."]], [["Quale sistema coordina i movimenti volontari?", "Sistema nervoso", ["Sistema digerente", "Sistema urinario", "Sistema respiratorio soltanto"], "Il sistema nervoso invia e riceve segnali che coordinano i movimenti."], ["Che cosa si intende per mobilità articolare?", "La possibilità di movimento delle articolazioni", ["La forza del cuore", "La capacità di trattenere il respiro", "La velocità di reazione soltanto"], "La mobilità riguarda l'ampiezza dei movimenti articolari."], ["Quale attività è prevalentemente aerobica se svolta a intensità moderata e continuativa?", "Corsa lenta", ["Sollevamento massimale singolo", "Salto isolato", "Scatto di pochi secondi"], "La corsa lenta prolungata utilizza in modo importante il metabolismo aerobico."], ["Perché la postura è importante quando si solleva un oggetto?", "Per distribuire meglio il carico e ridurre il rischio di infortuni", ["Per trattenere il respiro", "Per aumentare la distanza", "Per bloccare le ginocchia sempre"], "Una tecnica corretta aiuta a proteggere schiena e articolazioni."], ["Che cosa misura il tempo di reazione?", "Il tempo tra uno stimolo e la risposta", ["La distanza percorsa in un'ora", "La massa del corpo", "La capacità polmonare massima"], "Il tempo di reazione è l'intervallo tra percezione dello stimolo e risposta."]], [["Quale principio dell'allenamento prevede un aumento graduale del carico?", "Progressività", ["Casualità", "Immobilità", "Improvvisazione"], "La progressività consente adattamenti graduali e più sicuri."], ["Che cosa si intende per frequenza cardiaca a riposo?", "Numero di battiti del cuore in un minuto in condizioni di riposo", ["Numero di passi durante una gara", "Quantità di aria inspirata", "Temperatura dei muscoli"], "La frequenza cardiaca a riposo è espressa in battiti al minuto."], ["Quale componente della forma fisica è legata alla capacità di mantenere uno sforzo prolungato?", "Resistenza", ["Precisione grafica", "Memoria visiva", "Flessibilità mentale"], "La resistenza consente di sostenere un'attività nel tempo."], ["Perché è importante rispettare i segnali di dolore durante l'attività?", "Per interrompere o modificare l'esercizio e prevenire peggioramenti", ["Per ignorarli e aumentare il carico", "Per nasconderli ai compagni", "Per continuare senza pause"], "Il dolore può segnalare un problema: è importante fermarsi e chiedere supporto."], ["Che cosa significa allenamento specifico?", "Esercitare capacità e gesti legati all'attività scelta", ["Ripetere sempre un esercizio casuale", "Allenarsi senza obiettivi", "Evitare ogni tecnica"], "L'allenamento specifico sviluppa abilità utili per una disciplina."]]], "civics": [[["Che cosa facciamo per attraversare la strada in sicurezza?", "Usiamo le strisce pedonali e guardiamo prima di attraversare", ["Corriamo senza guardare", "Giochiamo sulla carreggiata", "Attraversiamo tra le auto ferme senza controllare"], "Le strisce e l'attenzione al traffico aiutano i pedoni a essere visibili e sicuri."], ["Perché è importante ascoltare chi parla?", "Per rispettare e comprendere gli altri", ["Per interrompere sempre", "Per ignorare le idee diverse", "Per parlare più forte"], "Ascoltare favorisce dialogo e rispetto reciproco."], ["Dove si getta una bottiglia di plastica vuota?", "Nella raccolta della plastica prevista dal Comune", ["Nell'organico", "Nel vetro", "Nel cestino dell'indifferenziato sempre"], "La raccolta corretta dipende dalle regole locali: la bottiglia va nel contenitore indicato per la plastica."], ["Che cosa significa condividere?", "Usare insieme qualcosa rispettando gli altri", ["Prendere tutto per sé", "Rompere gli oggetti comuni", "Escludere i compagni"], "La condivisione richiede rispetto e collaborazione."], ["Che cosa si fa se un compagno viene escluso dal gioco?", "Lo si invita a partecipare", ["Si continua a escluderlo", "Si ride di lui", "Si nasconde il materiale"], "Includere gli altri favorisce un ambiente accogliente."]], [["A che cosa servono le regole della classe?", "A vivere e lavorare insieme con rispetto", ["A impedire di imparare", "A favorire solo alcuni alunni", "A creare litigi"], "Le regole condivise aiutano a organizzare la vita della classe."], ["Quale comportamento protegge l'ambiente?", "Chiudere il rubinetto mentre ci si lava i denti", ["Lasciare l'acqua scorrere inutilmente", "Gettare rifiuti a terra", "Tenere le luci accese senza motivo"], "Ridurre gli sprechi aiuta a usare responsabilmente le risorse."], ["Che cosa significa essere responsabili?", "Riconoscere le conseguenze delle proprie azioni", ["Dare sempre la colpa agli altri", "Ignorare gli impegni", "Non rispettare gli accordi"], "La responsabilità comporta attenzione alle proprie scelte."], ["Quale dato personale è meglio non pubblicare in rete?", "Indirizzo di casa", ["Il nome di un animale inventato", "Una parola generica", "Il titolo di un libro pubblico"], "L'indirizzo è un dato personale che può mettere a rischio la sicurezza."], ["Come si risolve un disaccordo in modo rispettoso?", "Parlando e ascoltando le diverse opinioni", ["Insultando", "Minacciando", "Impedendo agli altri di parlare"], "Il dialogo aiuta a trovare soluzioni condivise."]], [["Che cosa tutela la Costituzione italiana?", "Diritti, doveri e principi fondamentali della Repubblica", ["Solo le regole dei giochi", "Soltanto i prezzi dei prodotti", "Solo gli orari dei negozi"], "La Costituzione definisce principi, diritti e doveri fondamentali."], ["Che cosa significa partecipare alla vita della comunità?", "Contribuire e rispettare le decisioni condivise", ["Disinteressarsi sempre", "Imporre la propria volontà", "Danneggiare gli spazi comuni"], "La partecipazione comprende collaborazione e responsabilità."], ["Quale comportamento è un esempio di cittadinanza digitale?", "Verificare una notizia prima di condividerla", ["Diffondere voci senza controlli", "Pubblicare dati altrui", "Aprire link sospetti"], "La cittadinanza digitale richiede attenzione e spirito critico."], ["Perché i beni comuni vanno rispettati?", "Perché sono risorse a disposizione della collettività", ["Perché appartengono a una sola persona", "Perché non servono a nessuno", "Perché possono essere danneggiati liberamente"], "Parchi, scuole e monumenti sono beni da tutelare."], ["Che cosa significa inclusione?", "Garantire a tutti la possibilità di partecipare", ["Separare chi è diverso", "Dare opportunità solo ad alcuni", "Ignorare i bisogni degli altri"], "L'inclusione rimuove ostacoli alla partecipazione."]], [["Quale principio costituzionale afferma che tutti hanno pari dignità sociale?", "Uguaglianza", ["Privilegio ereditario", "Discriminazione", "Arbitrio"], "L'articolo 3 della Costituzione afferma il principio di uguaglianza."], ["Che cosa distingue un diritto da un dovere?", "Il diritto è una facoltà tutelata; il dovere è un obbligo o responsabilità", ["Sono sempre sinonimi", "Il diritto è una punizione", "Il dovere è sempre facoltativo"], "Diritti e doveri sono concetti diversi e complementari."], ["Quale istituzione approva le leggi dello Stato italiano?", "Il Parlamento", ["La squadra nazionale", "La singola scuola", "Un'impresa privata"], "Il Parlamento esercita la funzione legislativa, secondo la Costituzione."], ["Che cosa si intende per sostenibilità?", "Soddisfare i bisogni presenti senza compromettere quelli futuri", ["Consumare tutte le risorse subito", "Ignorare l'impatto ambientale", "Produrre rifiuti senza limiti"], "La sostenibilità considera ambiente, società ed economia nel lungo periodo."], ["Perché la libertà di espressione comporta anche responsabilità?", "Perché va esercitata rispettando diritti e dignità altrui", ["Perché consente di minacciare chiunque", "Perché elimina ogni regola", "Perché rende vere tutte le opinioni"], "La libertà di espressione convive con la tutela degli altri diritti."]], [["Quale organo è al vertice della magistratura ordinaria per le impugnazioni?", "Corte di cassazione", ["Corte dei conti", "Consiglio comunale", "Senato accademico"], "La Corte di cassazione è il giudice di legittimità al vertice della giurisdizione ordinaria."], ["Che cosa indica il principio di separazione dei poteri?", "La distinzione tra funzioni legislativa, esecutiva e giudiziaria", ["Il potere concentrato in una sola persona", "L'assenza di istituzioni", "La divisione dei cittadini in gruppi"], "La separazione dei poteri limita la concentrazione dell'autorità."], ["Che cosa significa informazione pluralista?", "Presenza di voci e punti di vista differenti", ["Un'unica fonte obbligatoria", "Notizie senza autore", "Messaggi non verificabili"], "Il pluralismo favorisce la conoscenza di prospettive diverse."], ["Quale azione contribuisce alla tutela del patrimonio culturale?", "Rispettare monumenti e segnalare eventuali danni", ["Incidere il proprio nome sui muri storici", "Rimuovere reperti", "Abbandonare rifiuti nei siti archeologici"], "La tutela del patrimonio richiede rispetto e cura dei beni culturali."], ["Che cosa significa uso consapevole dei dati personali?", "Condividere solo i dati necessari e conoscere le finalità del trattamento", ["Pubblicare ogni informazione senza limiti", "Usare credenziali altrui", "Inviare documenti a sconosciuti"], "La protezione dei dati richiede attenzione a necessità, finalità e sicurezza."]]]};
(function addCuratedQuestions62(){
 const names=['history','technology','art','pe','civics'];
 for(let g=1;g<=5;g++) for(const id of names){
  const rows=expansion62[id][g-1];
  for(const f of rows){
   const key=f[0].toLocaleLowerCase('it-IT').trim();
   if(!Q.some(q=>q.g===g&&q.s===id&&q.p.toLocaleLowerCase('it-IT').trim()===key)){
    Q.push({g,s:id,p:f[0],a:f[1],w:[...f[2]],x:f[3],level:g<=2?'facile':g===3?'medio':'difficile'});
   }
  }
 }
})();


// SUPER QUIZ 6.4 — ulteriori quesiti originali per le cinque materie aggiunte.
const expansion64 = {"history": [[["Che cosa potevano lasciare gli uomini preistorici sulle pareti delle grotte?", "Dipinti e incisioni", ["Mappe stampate", "Fotografie", "Libri rilegati"], "Le pitture rupestri rappresentano animali, segni e scene della vita preistorica."], ["Perché la scoperta del fuoco fu importante?", "Permise di scaldarsi e cuocere il cibo", ["Permise di costruire automobili", "Creò la scrittura", "Fece nascere la plastica"], "Il fuoco offrì calore, protezione e nuove possibilità per preparare gli alimenti."], ["Quale attività consiste nel raccogliere frutti e semi spontanei?", "Raccolta", ["Allevamento industriale", "Commercio marittimo", "Metallurgia"], "La raccolta era una delle attività dei gruppi di cacciatori-raccoglitori."]], [["Quale popolo antico usava la scrittura cuneiforme?", "I Sumeri", ["I Romani", "I Vichinghi", "Gli Inca"], "I Sumeri della Mesopotamia utilizzavano segni impressi su tavolette d'argilla."], ["Che cosa era una ziggurat?", "Un grande edificio a terrazze della Mesopotamia", ["Una nave greca", "Una strada romana", "Una tomba vichinga"], "Le ziggurat erano edifici monumentali legati alla vita religiosa mesopotamica."], ["Perché i fiumi erano importanti per le prime civiltà?", "Fornivano acqua e rendevano fertili i terreni", ["Impedivano ogni coltivazione", "Servivano solo per costruire case", "Sostituivano la scrittura"], "Le acque dei fiumi favorivano agricoltura, trasporti e insediamenti."]], [["Quale popolo antico sviluppò la navigazione e il commercio nel Mediterraneo?", "I Fenici", ["Gli Aztechi", "I Mongoli", "I Sumeri soltanto"], "I Fenici furono abili navigatori e commercianti del Mediterraneo."], ["Che cosa erano i giochi olimpici nell'antica Grecia?", "Competizioni sportive e feste religiose", ["Elezioni dei senatori", "Riti funerari egizi", "Mercati romani"], "I giochi si svolgevano a Olimpia in onore di Zeus."], ["Chi era Pericle?", "Un importante politico ateniese", ["Un imperatore romano", "Un faraone egizio", "Un esploratore vichingo"], "Pericle guidò Atene durante una fase di grande sviluppo nel V secolo a.C."]], [["Quale popolo attraversò le Alpi e combatté contro Roma guidato da Annibale?", "I Cartaginesi", ["Gli Egizi", "I Persiani", "I Maya"], "Annibale guidò l'esercito cartaginese durante la seconda guerra punica."], ["Che cosa era una legione romana?", "Un'unità dell'esercito romano", ["Un gruppo di senatori", "Un tipo di tempio", "Una moneta greca"], "La legione era una grande unità organizzativa dell'esercito romano."], ["Quale lingua si diffuse in molte regioni dell'Impero romano?", "Il latino", ["Il sanscrito", "Il norreno", "Il giapponese"], "Il latino si diffuse con l'amministrazione, l'esercito e la vita romana."]], [["Quale evento è associato alla fine dell'Impero romano d'Occidente?", "La deposizione di Romolo Augustolo nel 476", ["La fondazione di Atene", "La scoperta della stampa", "La rivoluzione francese"], "Il 476 è una data convenzionale per la fine dell'Impero romano d'Occidente."], ["Che cosa fu il Rinascimento?", "Un periodo di rinnovato interesse per arte e cultura classica", ["Una guerra tra città greche", "Una fase della Preistoria", "Un sistema di scrittura egizio"], "Il Rinascimento si sviluppò in Europa tra XIV e XVI secolo."], ["Chi realizzò la Gioconda?", "Leonardo da Vinci", ["Michelangelo", "Raffaello", "Donatello"], "La Gioconda è un celebre dipinto di Leonardo da Vinci."]]], "technology": [[["Quale strumento serve per incollare due fogli?", "Colla", ["Forbici", "Righello", "Temperino"], "La colla unisce materiali facendo aderire le superfici."], ["Quale oggetto protegge le mani quando si svolge un lavoro adatto?", "Guanti", ["Occhiali da sole", "Cuffie musicali", "Sciarpa"], "I guanti adatti proteggono le mani durante alcune attività."], ["Quale materiale si ottiene dagli alberi e si usa per fare carta?", "Legno", ["Vetro", "Rame", "Gomma"], "La carta comune è prodotta principalmente da fibre di cellulosa."]], [["Quale dispositivo permette di stampare un documento su carta?", "Stampante", ["Scanner", "Microfono", "Router"], "La stampante trasferisce testi e immagini su un supporto cartaceo."], ["Che cosa fa un mouse del computer?", "Muove il puntatore e permette di selezionare", ["Registra la voce", "Stampa documenti", "Ricarica la batteria"], "Il mouse è un dispositivo di puntamento."], ["Perché bisogna fare pause quando si usa a lungo uno schermo?", "Per riposare occhi e corpo", ["Per aumentare la luminosità", "Per consumare più batteria", "Per cancellare i file"], "Le pause aiutano a ridurre affaticamento visivo e sedentarietà."]], [["Che cos'è una rete informatica?", "Un insieme di dispositivi collegati per scambiare dati", ["Un tipo di tastiera", "Un programma per disegnare", "Un cavo di alimentazione soltanto"], "Una rete permette ai dispositivi di comunicare e condividere risorse."], ["Quale tra questi è un browser?", "Un programma per visitare siti web", ["Un foglio elettronico", "Un sistema di stampa", "Un antivirus hardware"], "Il browser visualizza e permette di navigare le pagine web."], ["Che cosa indica il termine pixel?", "Un piccolo elemento di un'immagine digitale", ["Una cartella di file", "Una password", "Un tipo di batteria"], "Le immagini digitali sono composte da pixel."]], [["Che cosa si intende per programmazione?", "Scrivere istruzioni che un computer può eseguire", ["Riparare un monitor con colla", "Disegnare soltanto a mano", "Ordinare libri sugli scaffali"], "La programmazione descrive operazioni che il computer deve svolgere."], ["A cosa serve un database?", "A organizzare e conservare dati", ["A raffreddare il processore", "A stampare fotografie", "A misurare la temperatura"], "Un database consente di memorizzare e interrogare informazioni organizzate."], ["Che cosa rappresenta un indirizzo IP?", "Un identificativo di rete assegnato a un dispositivo o interfaccia", ["Il nome di un'applicazione", "Il numero di serie della tastiera", "La password del Wi-Fi"], "Gli indirizzi IP permettono di identificare interfacce nelle comunicazioni di rete."]], [["Che cosa significa autenticazione a due fattori?", "Usare due prove diverse per verificare l'identità", ["Usare due nomi uguali", "Avere due account pubblici", "Cambiare password ogni minuto"], "L'autenticazione a due fattori aggiunge una seconda verifica oltre alla password."], ["Quale caratteristica rende una password più robusta?", "Lunghezza e varietà di caratteri, senza informazioni prevedibili", ["Il solo nome proprio", "La data di nascita", "La parola password"], "Una password lunga e non prevedibile è più difficile da indovinare."], ["Che cosa indica il termine cloud computing?", "Uso di risorse informatiche tramite servizi remoti in rete", ["Un computer costruito con nuvole", "Un archivio solo cartaceo", "Un programma che non usa memoria"], "Il cloud permette di usare archiviazione o elaborazione su infrastrutture remote."]]], "art": [[["Che cosa si usa per cancellare un segno di matita?", "Gomma", ["Pennello", "Forbici", "Colla"], "La gomma rimuove i segni della matita dalla carta."], ["Quale forma geometrica non ha lati né vertici?", "Cerchio", ["Triangolo", "Quadrato", "Rettangolo"], "Il cerchio è una linea curva chiusa senza lati e vertici."], ["Che cosa si può creare piegando e incollando la carta?", "Un collage o un semplice modello", ["Un vetro temperato", "Una scultura di ferro", "Un mosaico di pietra naturale"], "La carta è un materiale versatile per composizioni e modelli."]], [["Quale colore si ottiene mescolando rosso e giallo?", "Arancione", ["Verde", "Viola", "Azzurro"], "Rosso e giallo sono colori primari nella pittura tradizionale e formano l'arancione."], ["Che cosa indica la linea dell'orizzonte in un paesaggio?", "La linea apparente in cui cielo e terra sembrano incontrarsi", ["Il bordo del foglio", "La sagoma di una persona", "La cornice del quadro"], "La linea dell'orizzonte aiuta a organizzare lo spazio del paesaggio."], ["Quale materiale si usa spesso per modellare una piccola figura?", "Pasta modellabile", ["Acqua liquida", "Vetro rotto", "Carta fotografica"], "Le paste modellabili permettono di dare forma a figure tridimensionali."]], [["Che cosa si intende per texture in un'opera?", "L'aspetto della superficie, reale o rappresentato", ["La grandezza della cornice", "Il nome dell'artista", "Il prezzo dei colori"], "La texture può suggerire superfici lisce, ruvide, morbide o granulose."], ["Quale tecnica consiste nel dipingere su intonaco ancora fresco?", "Affresco", ["Acquerello", "Collage", "Frottage"], "Nell'affresco i pigmenti vengono applicati sull'intonaco fresco."], ["Che cosa è una vignetta?", "Un'immagine che può raccontare un momento di una storia", ["Un tipo di cornice", "Una tavolozza", "Una statua"], "Le vignette sono usate nei fumetti per rappresentare scene in sequenza."]], [["Che cosa indica il punto di fuga nella prospettiva lineare?", "Il punto verso cui convergono le linee parallele in profondità", ["Il centro esatto del foglio sempre", "Il punto più scuro", "Il bordo della cornice"], "Il punto di fuga aiuta a rappresentare la profondità nello spazio."], ["Quale artista dipinse la Cappella Sistina?", "Michelangelo", ["Caravaggio", "Giotto", "Canaletto"], "Michelangelo realizzò la volta e il Giudizio universale della Cappella Sistina."], ["Che cosa si intende per arte figurativa?", "Arte che rappresenta soggetti riconoscibili", ["Arte composta solo da formule", "Arte senza immagini", "Solo architettura industriale"], "L'arte figurativa raffigura persone, oggetti, animali o paesaggi riconoscibili."]], [["Che cosa caratterizza il Cubismo?", "La rappresentazione dei soggetti attraverso forme geometriche e punti di vista diversi", ["L'uso esclusivo di fotografie", "La pittura solo di paesaggi realistici", "L'assenza totale di forme"], "Il Cubismo scompone e ricompone le forme mostrando più punti di vista."], ["Chi è associato al movimento artistico del Futurismo italiano?", "Umberto Boccioni", ["Sandro Botticelli", "Giotto", "Claude Monet"], "Boccioni fu uno dei principali artisti del Futurismo italiano."], ["Perché la conservazione preventiva è importante nei musei?", "Riduce i rischi di danno prima che si verifichino", ["Serve a cambiare il soggetto dell'opera", "Elimina la necessità di studiare l'opera", "Consiste nel vendere i dipinti"], "Controllare luce, umidità, temperatura e manipolazione aiuta a proteggere le opere."]]], "pe": [[["Quale movimento consiste nel saltare a piedi uniti?", "Salto", ["Lancio", "Rotolamento", "Palleggio"], "Il salto è un movimento in cui il corpo si stacca da terra."], ["Perché si rispettano i turni durante un gioco?", "Per permettere a tutti di partecipare", ["Per escludere alcuni compagni", "Per fermare il gioco", "Per cambiare le regole da soli"], "Rispettare i turni rende l'attività ordinata e inclusiva."], ["Che cosa si deve fare se ci si sente molto stanchi durante un esercizio?", "Fermarsi e avvisare l'insegnante", ["Continuare a ogni costo", "Nascondere il malessere", "Aumentare la velocità"], "Ascoltare il proprio corpo e chiedere aiuto è importante per la sicurezza."]], [["Quale capacità permette di mantenere una posizione senza cadere?", "Equilibrio", ["Velocità di lettura", "Memoria", "Forza della voce"], "L'equilibrio consente di mantenere o recuperare una posizione stabile."], ["Quale sport si pratica in piscina?", "Nuoto", ["Pallavolo", "Ciclismo", "Atletica su pista"], "Il nuoto è uno sport acquatico."], ["Perché è importante indossare abbigliamento adatto all'attività?", "Per muoversi comodamente e in sicurezza", ["Per rendere difficile il movimento", "Per evitare di seguire le regole", "Per sostituire il riscaldamento"], "Abiti e scarpe adeguati favoriscono libertà di movimento e sicurezza."]], [["Quale articolazione collega la coscia alla gamba?", "Ginocchio", ["Polso", "Spalla", "Collo"], "Il ginocchio collega femore e tibia e permette flessione ed estensione."], ["Che cosa si intende per velocità di movimento?", "La capacità di eseguire un gesto in poco tempo", ["La capacità di stare fermi", "La quantità di acqua bevuta", "La memoria di una sequenza"], "La velocità riguarda il tempo necessario per compiere un movimento."], ["Quale attività sviluppa la coordinazione occhio-mano?", "Lanciare e afferrare una palla", ["Ascoltare una canzone", "Camminare a occhi chiusi", "Restare seduti"], "Lanciare e afferrare richiede di coordinare ciò che si vede con i movimenti delle mani."]], [["Quale nutriente è una fonte importante di energia per l'attività fisica?", "Carboidrati", ["Vitamine soltanto", "Acqua soltanto", "Sali minerali soltanto"], "I carboidrati forniscono energia utilizzabile durante l'attività."], ["Che cosa indica la flessibilità muscolare?", "La capacità dei muscoli di allungarsi", ["La forza di presa", "La velocità di corsa", "Il numero di battiti"], "La flessibilità riguarda l'ampiezza di allungamento dei muscoli e dei tessuti."], ["Perché si esegue il defaticamento dopo uno sforzo?", "Per ridurre gradualmente l'intensità dell'attività", ["Per iniziare uno sprint", "Per evitare di respirare", "Per aumentare bruscamente il carico"], "Il defaticamento accompagna il corpo verso condizioni di riposo."]], [["Che cosa significa sovraccarico progressivo nell'allenamento?", "Aumentare gradualmente lo stimolo quando il corpo si adatta", ["Aumentare il carico tutto in una volta", "Allenarsi sempre al massimo", "Non modificare mai l'attività"], "La progressione graduale favorisce adattamento e riduce i rischi."], ["Quale parametro può aiutare a monitorare l'intensità dello sforzo?", "Frequenza cardiaca", ["Colore degli occhi", "Lunghezza dei capelli", "Numero di scarpe"], "La frequenza cardiaca è uno dei parametri usati per valutare l'intensità."], ["Che cosa si intende per recupero attivo?", "Attività leggera svolta durante una fase di recupero", ["Riposo senza alcun movimento sempre", "Un esercizio massimale", "Una gara contro il tempo"], "Il recupero attivo usa movimenti leggeri per accompagnare il recupero."]]], "civics": [[["Come possiamo prenderci cura del parco del quartiere?", "Usando i cestini e rispettando piante e giochi", ["Scrivendo sui giochi", "Lasciando rifiuti a terra", "Rompendo i rami"], "Gli spazi pubblici sono beni comuni da rispettare."], ["Che cosa significa chiedere scusa?", "Riconoscere un errore e mostrare rispetto", ["Dare la colpa a un altro", "Ignorare chi è stato ferito", "Ripetere volontariamente l'errore"], "Le scuse possono aiutare a ricostruire un rapporto rispettoso."], ["Quale comportamento aiuta a risparmiare energia a scuola?", "Spegnere le luci quando non servono", ["Lasciare tutti gli schermi accesi", "Tenere le finestre aperte con il riscaldamento acceso", "Accendere luci inutili"], "Ridurre gli sprechi energetici è una buona pratica quotidiana."]], [["Che cosa si fa quando si trova un oggetto smarrito a scuola?", "Lo si consegna a un insegnante o al personale", ["Lo si tiene senza chiedere", "Lo si nasconde", "Lo si rompe"], "Consegnare gli oggetti smarriti aiuta a restituirli al proprietario."], ["Perché è importante rispettare le differenze tra le persone?", "Perché ogni persona ha pari dignità", ["Perché tutti devono essere uguali nei gusti", "Per evitare nuove amicizie", "Per scegliere chi può partecipare"], "Il rispetto delle differenze è alla base della convivenza."], ["Quale informazione è opportuno verificare prima di condividere una notizia?", "La fonte e la data", ["Il numero di colori della pagina", "La lunghezza del titolo soltanto", "Il numero di immagini"], "Fonte e data aiutano a capire provenienza e attualità della notizia."]], [["Quale istituzione rappresenta il Comune?", "Il Consiglio comunale e gli organi comunali eletti", ["Il Parlamento europeo soltanto", "La direzione di una scuola", "Una società sportiva"], "Il Comune è l'ente locale che amministra il territorio comunale."], ["Che cosa significa solidarietà?", "Aiutare gli altri e sostenersi reciprocamente", ["Pensare soltanto al proprio vantaggio", "Escludere chi ha difficoltà", "Non rispettare gli impegni"], "La solidarietà promuove aiuto reciproco e attenzione ai bisogni altrui."], ["Perché i dati personali dei compagni non vanno condivisi senza permesso?", "Per rispettare la loro privacy", ["Per aumentare i follower", "Per rendere pubbliche tutte le informazioni", "Per evitare di usare internet"], "I dati personali devono essere trattati con rispetto e attenzione."]], [["Qual è il compito principale della Protezione Civile?", "Prevenire e gestire emergenze e calamità", ["Organizzare soltanto gare sportive", "Scrivere le leggi", "Gestire i musei"], "La Protezione Civile coordina attività di previsione, prevenzione e gestione delle emergenze."], ["Che cosa significa voto democratico?", "Esprimere una scelta secondo regole che garantiscono partecipazione", ["Imporre la scelta di una sola persona", "Scegliere senza conoscere le opzioni", "Votare al posto degli altri"], "Il voto è uno strumento di partecipazione democratica."], ["Quale azione sostiene la mobilità sostenibile?", "Usare la bicicletta o il trasporto pubblico quando possibile", ["Usare sempre l'auto anche per tragitti brevi", "Lasciare il motore acceso da fermo", "Parcheggiare sui marciapiedi"], "Mezzi attivi e trasporto pubblico possono ridurre traffico ed emissioni."]], [["Che cosa tutela il Regolamento generale sulla protezione dei dati (GDPR)?", "La protezione dei dati personali nell'Unione europea", ["La sicurezza degli edifici scolastici soltanto", "Le regole del traffico", "La conservazione dei monumenti"], "Il GDPR stabilisce regole per il trattamento dei dati personali nell'UE."], ["Qual è la funzione della Corte costituzionale italiana?", "Verificare la conformità delle leggi alla Costituzione", ["Approvare il bilancio di ogni Comune", "Eleggere il Presidente della Repubblica", "Dirigere le scuole"], "La Corte costituzionale giudica, tra l'altro, la legittimità costituzionale delle leggi."], ["Che cosa significa sviluppo sostenibile?", "Conciliare ambiente, società ed economia nel lungo periodo", ["Consumare risorse senza limiti", "Considerare soltanto il profitto immediato", "Bloccare ogni innovazione"], "Lo sviluppo sostenibile mira a soddisfare i bisogni presenti senza compromettere quelli futuri."]]]};
(function addQuestions64(){ for(let g=1;g<=5;g++){ for(const id of ['history','technology','art','pe','civics']){ for(const f of expansion64[id][g-1]){ Q.push({g,s:id,p:f[0],a:f[1],w:[...f[2]],x:f[3],level:g<=2?'facile':g===3?'medio':'difficile'}); } } } })();

// SUPER QUIZ 6.6 — ampliamento trasversale: un nuovo quesito per materia e classe.
const editorial65 = {
math:[
['Quale numero è maggiore tra 14 e 9?','14',['9','4','1'],'14 è maggiore di 9.'],
['Quanto fa 36 + 27?','63',['53','62','64'],'36 + 27 = 63.'],
['Quanto fa 7 × 8?','56',['48','54','64'],'7 moltiplicato per 8 dà 56.'],
['Quanto fa 144 : 12?','12',['10','11','14'],'144 diviso 12 dà 12.'],
['Quanto vale 3² + 4²?','25',['7','12','49'],'3² vale 9 e 4² vale 16; 9 + 16 = 25.']
],
science:[
['Quale parte della pianta assorbe soprattutto l’acqua dal terreno?','Radici',['Foglie','Fiori','Frutti'],'Le radici assorbono acqua e sali minerali dal terreno.'],
['Quale stato dell’acqua è il ghiaccio?','Solido',['Liquido','Gassoso','Plasma'],'Il ghiaccio è acqua allo stato solido.'],
['Quale organo pompa il sangue nel corpo?','Cuore',['Polmone','Stomaco','Rene'],'Il cuore spinge il sangue attraverso i vasi sanguigni.'],
['Come si chiama il passaggio da liquido a gas?','Evaporazione',['Condensazione','Solidificazione','Fusione'],'Durante l’evaporazione un liquido passa allo stato gassoso.'],
['Quale gas assorbono le piante durante la fotosintesi?','Anidride carbonica',['Ossigeno','Azoto','Elio'],'La fotosintesi utilizza anidride carbonica e acqua per produrre sostanze nutritive.']
],
italian:[
['Quale parola è un verbo?','Saltare',['Tavolo','Verde','Allegria'],'Saltare indica un’azione ed è un verbo.'],
['Qual è il contrario di “rumoroso”?','Silenzioso',['Vivace','Forte','Allegro'],'Silenzioso indica assenza o poca presenza di rumore.'],
['Nella frase “Luca legge”, qual è il soggetto?','Luca',['Legge','La frase','Nessuno'],'Luca è chi compie l’azione di leggere.'],
['Qual è il passato remoto di “io vedo”?','Io vidi',['Io vedevo','Io vedrò','Io ho visto'],'La forma di passato remoto è “io vidi”.'],
['Quale proposizione è subordinata causale?','Resto a casa perché piove.',['Resto a casa e leggo.','Resto a casa oppure esco.','Resto a casa, poi dormo.'],'“Perché piove” esprime la causa del restare a casa.']
],
geo:[
['Quale elemento troviamo in montagna?','Una vetta',['Un porto marittimo','Una barriera corallina','Una spiaggia tropicale'],'La vetta è la parte più alta di una montagna.'],
['Quale linea immaginaria divide la Terra in emisfero nord e sud?','Equatore',['Meridiano di Greenwich','Tropico del Cancro','Circolo polare artico'],'L’Equatore divide la Terra in emisfero settentrionale e meridionale.'],
['Quale mare bagna la costa orientale dell’Italia?','Mar Adriatico',['Mar Ligure','Mar Tirreno','Mar di Sardegna'],'Il Mar Adriatico si trova a est della penisola italiana.'],
['Che cosa rappresenta la scala di una carta geografica?','Il rapporto tra distanze sulla carta e distanze reali',['L’altezza delle montagne','La quantità di abitanti','La direzione del vento'],'La scala indica quanto le distanze reali sono state ridotte.'],
['Quale fascia climatica si trova intorno all’Equatore?','Fascia intertropicale',['Fascia polare','Fascia subartica','Fascia temperata fredda'],'La fascia intertropicale si estende tra i due tropici.']
],
geometry:[
['Quanti lati ha un rettangolo?','4',['3','5','6'],'Un rettangolo ha quattro lati.'],
['Quanti gradi misura un angolo retto?','90°',['45°','180°','360°'],'L’angolo retto misura 90 gradi.'],
['Qual è il perimetro di un quadrato con lato 5 cm?','20 cm',['10 cm','15 cm','25 cm'],'Il perimetro è 4 × 5 = 20 cm.'],
['Qual è l’area di un rettangolo di 8 cm per 3 cm?','24 cm²',['11 cm²','22 cm²','48 cm²'],'L’area del rettangolo è base per altezza: 8 × 3 = 24 cm².'],
['Quante diagonali ha un esagono?','9',['6','12','15'],'Un poligono con n lati ha n(n−3)/2 diagonali: 6×3/2 = 9.']
],
english:[
['Come si dice “gatto” in inglese?','Cat',['Dog','Bird','Fish'],'“Cat” significa gatto.'],
['Completa: “She ___ my sister.”','is',['are','am','be'],'Con “she” si usa il verbo “to be” nella forma “is”.'],
['Qual è il plurale di “child”?','Children',['Childs','Childes','Childrens'],'Il plurale irregolare di child è children.'],
['Come si traduce “I went to school yesterday”?','Sono andato a scuola ieri',['Vado a scuola ogni giorno','Andrò a scuola domani','Sono a scuola adesso'],'“Went” è il passato di “go”.'],
['Quale forma è corretta?','If I were you, I would study.',['If I am you, I will studied.','If I was you, I study yesterday.','If I be you, I would studied.'],'Nel periodo ipotetico di secondo tipo si usa “if” + past simple e “would” + forma base.']
],
music:[
['Quale strumento ha tasti bianchi e neri?','Pianoforte',['Tamburo','Flauto','Triangolo'],'Il pianoforte si suona premendo una tastiera.'],
['Quante corde ha normalmente una chitarra classica?','Sei',['Quattro','Cinque','Otto'],'La chitarra classica standard ha sei corde.'],
['Come si chiama la velocità di esecuzione di un brano?','Tempo',['Timbro','Altezza','Intensità'],'Il tempo musicale indica la velocità del brano.'],
['Quale simbolo indica il silenzio in musica?','Pausa',['Diesis','Bemolle','Chiave di violino'],'Le pause indicano durate di silenzio.'],
['Quale intervallo separa due note con frequenze in rapporto 2:1?','Ottava',['Terza','Quinta','Seconda'],'L’ottava corrisponde al raddoppio o dimezzamento della frequenza.']
],
history:[
['Come si chiamano i disegni preistorici sulle rocce?','Pitture rupestri',['Mosaici digitali','Miniature stampate','Manifesti'],'Le pitture rupestri sono immagini realizzate su pareti rocciose.'],
['Quale civiltà costruì le piramidi di Giza?','Gli Egizi',['I Romani','I Fenici','I Greci'],'Le piramidi di Giza furono costruite nell’antico Egitto.'],
['Quale città è considerata la culla della democrazia antica?','Atene',['Sparta','Cartagine','Pompei'],'Ad Atene si sviluppò una forma antica di democrazia.'],
['In quale anno cadde l’Impero romano d’Occidente?','476 d.C.',['1492','753 a.C.','1789'],'Il 476 d.C. è la data convenzionale della deposizione di Romolo Augustolo.'],
['Quale invenzione di Gutenberg favorì la diffusione dei libri in Europa?','La stampa a caratteri mobili',['La bussola','Il telescopio','La macchina a vapore'],'La stampa a caratteri mobili rese più rapida la produzione dei libri.']
],
technology:[
['Quale strumento serve per misurare una lunghezza?','Righello',['Forchetta','Pennello','Tazza'],'Il righello misura lunghezze e traccia linee dritte.'],
['Quale componente usiamo per digitare al computer?','Tastiera',['Monitor','Altoparlante','Webcam'],'La tastiera permette di inserire lettere, numeri e comandi.'],
['Che cos’è un algoritmo?','Una sequenza ordinata di istruzioni',['Un tipo di schermo','Un cavo elettrico','Un programma per disegnare soltanto'],'Un algoritmo descrive i passaggi per risolvere un problema o svolgere un compito.'],
['A cosa serve un backup?','A creare una copia di sicurezza dei dati',['A cancellare i file','A cambiare lo sfondo','A spegnere il computer'],'Una copia di backup aiuta a recuperare i dati in caso di perdita.'],
['Che cosa protegge HTTPS durante la navigazione?','La comunicazione tra browser e sito tramite cifratura',['La tastiera da eventuali guasti','La batteria del dispositivo','La qualità delle immagini'],'HTTPS usa TLS per cifrare la comunicazione tra browser e server.']
],
art:[
['Quale materiale si usa per modellare una statuina?','Argilla',['Acqua','Vapore','Carta vetrata'],'L’argilla è un materiale plastico che può essere modellato.'],
['Quali sono i colori primari nella pittura tradizionale?','Rosso, giallo e blu',['Verde, arancione e viola','Bianco, nero e grigio','Rosa, marrone e oro'],'Nel modello tradizionale RYB i colori primari sono rosso, giallo e blu.'],
['Che cosa indica la prospettiva in un disegno?','La rappresentazione della profondità',['La scelta della cornice','Il tipo di carta','La firma dell’artista'],'La prospettiva crea l’impressione dello spazio e della profondità su una superficie.'],
['Quale tecnica consiste nell’accostare piccoli pezzi di materiale per creare un’immagine?','Mosaico',['Acquerello','Incisione','Frottage'],'Il mosaico è composto da tessere accostate.'],
['A quale movimento artistico è associato Claude Monet?','Impressionismo',['Cubismo','Futurismo','Surrealismo'],'Monet è uno dei principali pittori impressionisti.']
],
pe:[
['Quale attività aiuta a sviluppare la coordinazione?','Lanciare e afferrare una palla',['Restare immobili','Guardare un libro','Ascoltare una voce'],'Lanciare e afferrare richiede coordinazione tra vista e movimento.'],
['Perché si fa riscaldamento prima dello sport?','Per preparare gradualmente il corpo allo sforzo',['Per stancarsi prima della gara','Per evitare di bere','Per sostituire ogni allenamento'],'Il riscaldamento prepara muscoli e apparato cardiocircolatorio all’attività.'],
['Quale capacità permette di cambiare direzione rapidamente?','Agilità',['Flessibilità soltanto','Memoria','Resistenza passiva'],'L’agilità combina rapidità, coordinazione e controllo del movimento.'],
['Quale nutriente è una fonte importante di energia durante l’attività?','Carboidrati',['Vitamine soltanto','Acqua soltanto','Sali minerali soltanto'],'I carboidrati forniscono energia utilizzabile dall’organismo.'],
['Che cosa si intende per recupero attivo?','Svolgere un’attività leggera durante il recupero',['Eseguire sempre uno sforzo massimale','Non fermarsi mai','Aumentare bruscamente il carico'],'Il recupero attivo prevede movimenti leggeri e controllati.']
],
civics:[
['Dove si getta una carta usata, se è pulita e riciclabile?','Nella raccolta della carta',['Nell’organico','Nel vetro','Nell’indifferenziato sempre'],'La carta pulita e riciclabile va conferita nella raccolta dedicata, seguendo le regole locali.'],
['Che cosa significa rispettare il turno di parola?','Aspettare che gli altri finiscano prima di parlare',['Interrompere sempre','Parlare più forte','Non ascoltare'],'Rispettare i turni permette a tutti di partecipare.'],
['Che cosa sono i beni comuni?','Risorse e spazi condivisi dalla comunità',['Oggetti di una sola persona','Materiali sempre privati','Solo prodotti in vendita'],'I beni comuni sono utilizzati o tutelati nell’interesse della collettività.'],
['Quale dato è meglio non pubblicare apertamente online?','Indirizzo di casa',['Il nome di un colore','Il titolo di un libro','Il nome di un animale'],'L’indirizzo è un dato personale che può esporre a rischi.'],
['Quale principio fondamentale è affermato dall’articolo 3 della Costituzione italiana?','La pari dignità sociale e l’uguaglianza davanti alla legge',['Il diritto di ignorare le leggi','L’obbligo di avere tutti la stessa opinione','L’abolizione dei Comuni'],'L’articolo 3 riconosce pari dignità sociale e uguaglianza senza distinzioni.']
]};
(function addEditorial65(){
 for(let g=1;g<=5;g++) for(const [s,rows] of Object.entries(editorial65)){
  const [p,a,w,x]=rows[g-1];
  Q.push({g,s,p,a,w:[...w],x,level:g<=2?'facile':g===3?'medio':'difficile'});
 }
})();


// SUPER QUIZ 6.6 — nuova espansione editoriale: 5 quesiti per ciascuna materia.
(function addEditorial66(){
 const bank={
 math:[
 ['Quale numero è maggiore tra 14 e 9?','14',['9','4','11'],'14 è maggiore di 9.'],
 ['Quanto fa 36 + 27?','63',['53','62','64'],'36 + 27 = 63.'],
 ['Quanto fa 8 × 7?','56',['54','48','64'],'Otto gruppi da sette fanno 56.'],
 ['Quanto fa 144 ÷ 12?','12',['10','11','14'],'144 diviso 12 è 12.'],
 ['Un libro costa 12 euro. Quanto costano 3 libri uguali?','36 euro',['24 euro','30 euro','42 euro'],'12 × 3 = 36 euro.']],
 science:[
 ['Quale parte della pianta assorbe l’acqua dal terreno?','Radici',['Foglie','Fiori','Frutti'],'Le radici assorbono acqua e sali minerali.'],
 ['Quale organo pompa il sangue?','Cuore',['Polmoni','Stomaco','Cervello'],'Il cuore spinge il sangue in tutto il corpo.'],
 ['Come si chiama il passaggio dell’acqua liquida in vapore?','Evaporazione',['Congelamento','Fusione','Condensazione'],'Con il calore l’acqua può evaporare.'],
 ['Quale gas assorbono le piante durante la fotosintesi?','Anidride carbonica',['Ossigeno soltanto','Azoto','Elio'],'La fotosintesi utilizza acqua e anidride carbonica grazie alla luce.'],
 ['Quale sistema del corpo coordina movimenti e sensazioni?','Sistema nervoso',['Sistema digerente','Sistema scheletrico','Sistema urinario'],'Il sistema nervoso riceve informazioni e coordina le risposte.']],
 italian:[
 ['Quale parola è un nome di animale?','Coniglio',['Correre','Allegro','Lentamente'],'Coniglio è un nome comune di animale.'],
 ['Qual è il contrario di “silenzioso”?','Rumoroso',['Calmo','Muto','Quieto'],'Rumoroso ha significato opposto a silenzioso.'],
 ['Nella frase “Luca corre”, qual è il verbo?','Corre',['Luca','La','Nessuna'],'Corre indica l’azione compiuta da Luca.'],
 ['Quale tra queste è una congiunzione?','Perché',['Casa','Verde','Saltare'],'Perché può collegare due parti di una frase.'],
 ['Quale forma è corretta?','Qual è il tuo libro?',['Qual’è il tuo libro?','Quale il tuo libro?','Quale è tuo libro?'],'Davanti a è, quale non si apostrofa.']],
 geo:[
 ['Quale elemento si trova su una carta geografica?','Legenda',['Ricetta','Indice dei prezzi','Partitura'],'La legenda spiega il significato dei simboli della carta.'],
 ['Quale paesaggio è caratterizzato da cime elevate?','Montagna',['Pianura','Costa sabbiosa','Delta'],'Le montagne hanno rilievi e cime elevate.'],
 ['Quale linea immaginaria divide la Terra in emisfero nord e sud?','Equatore',['Meridiano di Greenwich','Tropico del Cancro','Circolo polare artico'],'L’Equatore è il parallelo principale.'],
 ['Quale mare bagna la costa occidentale dell’Italia?','Mar Ligure e Mar Tirreno',['Mar Baltico','Mar Nero','Mar Caspio'],'A ovest della penisola si trovano il Mar Ligure e il Tirreno.'],
 ['Che cosa indica la scala di una carta?','Il rapporto tra distanze sulla carta e distanze reali',['L’altezza delle montagne soltanto','Il numero di abitanti','La temperatura media'],'La scala permette di rapportare le misure rappresentate alla realtà.']],
 geometry:[
 ['Quanti lati ha un rettangolo?','4',['3','5','6'],'Il rettangolo è un quadrilatero.'],
 ['Quale figura ha quattro lati tutti uguali e angoli retti?','Quadrato',['Romboide','Trapezio','Triangolo'],'Il quadrato ha quattro lati congruenti e quattro angoli retti.'],
 ['Quanti gradi misura un angolo retto?','90°',['45°','180°','360°'],'L’angolo retto misura 90 gradi.'],
 ['Come si chiama il segmento che unisce il centro di un cerchio alla circonferenza?','Raggio',['Diametro','Lato','Perimetro'],'Il raggio va dal centro a un punto della circonferenza.'],
 ['Qual è il perimetro di un quadrato con lato di 6 cm?','24 cm',['12 cm','18 cm','36 cm'],'Il perimetro è 4 × 6 = 24 cm.']],
 english:[
 ['Come si dice “gatto” in inglese?','Cat',['Dog','Bird','Fish'],'Cat significa gatto.'],
 ['Quale parola significa “finestra”?','Window',['Door','Table','Chair'],'Window significa finestra.'],
 ['Completa: She ___ my friend.','is',['are','am','be'],'Con she si usa is.'],
 ['Qual è il plurale di “child”?','Children',['Childs','Childes','Childrens'],'Il plurale irregolare di child è children.'],
 ['Come si traduce “I have been to London”?','Sono stato a Londra',['Andrò a Londra','Vivo a Londra','Vado a Londra ogni giorno'],'Have been indica un’esperienza compiuta.']],
 music:[
 ['Quale strumento ha i tasti bianchi e neri?','Pianoforte',['Flauto','Tamburo','Triangolo'],'Il pianoforte si suona premendo i tasti.'],
 ['Quale strumento si suona con l’archetto?','Violino',['Chitarra','Flauto','Tromba'],'L’archetto mette in vibrazione le corde del violino.'],
 ['Come si chiama la velocità della musica?','Tempo',['Timbro','Altezza','Dinamica'],'Il tempo indica quanto velocemente procede la musica.'],
 ['Quante linee ha il pentagramma?','Cinque',['Quattro','Sei','Sette'],'Il pentagramma è formato da cinque linee e quattro spazi.'],
 ['Quale famiglia comprende tromba e trombone?','Ottoni',['Archi','Legni','Percussioni'],'Tromba e trombone sono strumenti a fiato della famiglia degli ottoni.']],
 history:[
 ['Quale fonte può raccontare direttamente un fatto del passato?','Una lettera dell’epoca',['Un videogioco moderno','Una previsione del tempo','Una pubblicità attuale'],'Una lettera contemporanea al fatto è una fonte scritta.'],
 ['Come si chiamano gli studiosi che scavano per trovare resti antichi?','Archeologi',['Astronomi','Botanici','Meteorologi'],'Gli archeologi studiano le tracce materiali delle società passate.'],
 ['Quale civiltà costruì il Partenone?','Greca',['Egizia','Inca','Fenicia'],'Il Partenone è un tempio dell’antica Atene.'],
 ['In quale anno cadde l’Impero romano d’Occidente?','476 d.C.',['1492','753 a.C.','1789'],'Il 476 d.C. è la data convenzionale della caduta dell’Impero romano d’Occidente.'],
 ['Quale invenzione favorì la produzione industriale su larga scala?','Macchina a vapore',['Bussola antica','Clessidra','Aratro di legno'],'La macchina a vapore ebbe un ruolo importante nella rivoluzione industriale.']],
 technology:[
 ['Quale strumento protegge le mani durante alcuni lavori manuali?','Guanti adatti',['Occhiali da sole','Sciarpa','Cuffie musicali'],'I guanti adatti riducono il rischio di ferite.'],
 ['Quale materiale si ottiene dalla lavorazione della sabbia silicea?','Vetro',['Carta','Cotone','Sughero'],'Il vetro si produce fondendo materie prime ricche di silice.'],
 ['Quale componente permette al computer di elaborare istruzioni?','Processore',['Monitor','Altoparlante','Mousepad'],'La CPU esegue le istruzioni dei programmi.'],
 ['Che cosa rappresenta un algoritmo?','Una sequenza ordinata di istruzioni',['Un tipo di schermo','Un cavo di alimentazione','Un archivio di fotografie soltanto'],'Un algoritmo descrive i passaggi per risolvere un problema.'],
 ['Quale comportamento aiuta a proteggere un account?','Usare una password lunga e diversa per ogni servizio',['Condividere la password con tutti','Usare sempre 123456','Scriverla in un commento pubblico'],'Password robuste e uniche riducono il rischio di accessi non autorizzati.']],
 art:[
 ['Quali sono i colori primari nella pittura tradizionale?','Rosso, giallo e blu',['Verde, viola e arancione','Bianco, nero e grigio','Rosa, marrone e turchese'],'Nella teoria tradizionale dei pigmenti si indicano rosso, giallo e blu.'],
 ['Quale materiale si usa spesso per modellare una scultura?','Argilla',['Acqua','Vapore','Carta da forno'],'L’argilla è modellabile e può essere cotta.'],
 ['Che cosa indica la prospettiva in un disegno?','La rappresentazione della profondità',['La scelta del soggetto soltanto','La firma dell’artista','Il tipo di cornice'],'La prospettiva crea l’illusione dello spazio su una superficie piana.'],
 ['Quale tecnica usa piccoli pezzi colorati per comporre un’immagine?','Mosaico',['Acquerello','Incisione','Collage fotografico'],'Il mosaico è composto da tessere accostate.'],
 ['Che cosa si intende per chiaroscuro?','Il contrasto tra zone illuminate e in ombra',['L’uso esclusivo dei colori primari','La ripetizione di forme geometriche','La decorazione della cornice'],'Il chiaroscuro modella forme e volumi attraverso luci e ombre.']],
 pe:[
 ['Perché è importante fare riscaldamento prima dello sport?','Per preparare gradualmente il corpo allo sforzo',['Per stancarsi prima','Per evitare di bere','Per sostituire l’allenamento'],'Il riscaldamento prepara muscoli e articolazioni all’attività.'],
 ['Quale attività sviluppa soprattutto la resistenza?','Correre a ritmo moderato per un tempo prolungato',['Un solo salto','Sollevare un oggetto una volta','Restare seduti'],'La corsa prolungata allena la capacità di sostenere uno sforzo.'],
 ['Che cosa indica la coordinazione motoria?','La capacità di organizzare movimenti efficaci',['La forza delle sole braccia','La velocità di lettura','La capacità di trattenere il respiro'],'La coordinazione integra movimenti e informazioni sensoriali.'],
 ['Perché bisogna rispettare le regole durante una partita?','Per giocare in sicurezza e correttezza',['Per impedire agli altri di partecipare','Per cambiare il risultato a piacere','Per evitare il gioco di squadra'],'Le regole tutelano sicurezza, rispetto e correttezza.'],
 ['Quale abitudine aiuta il recupero dopo l’attività fisica?','Idratarsi e riposare adeguatamente',['Saltare sempre il riposo','Non bere mai','Allenarsi senza pause'],'Acqua e recupero sono importanti dopo lo sforzo.']],
 civics:[
 ['Che cosa significa collaborare?','Lavorare insieme per un obiettivo comune',['Impedire agli altri di parlare','Agire sempre da soli','Ignorare gli accordi'],'Collaborare significa contribuire insieme a un risultato.'],
 ['A chi si può chiedere aiuto a scuola in caso di difficoltà?','A un insegnante o a un adulto di fiducia',['A uno sconosciuto online','A nessuno','A chi prende in giro'],'Un adulto di fiducia può ascoltare e aiutare.'],
 ['Che cosa significa essere cittadini digitali responsabili?','Usare la rete con rispetto e attenzione',['Condividere ogni dato personale','Insultare chi la pensa diversamente','Diffondere notizie senza verificarle'],'La cittadinanza digitale richiede rispetto, sicurezza e senso critico.'],
 ['Qual è una funzione del Comune?','Gestire servizi e attività del territorio',['Scrivere le leggi di tutti gli Stati','Comandare le scuole di ogni Paese','Decidere il clima'],'Il Comune amministra servizi locali e territorio.'],
 ['Che cosa tutela la Costituzione italiana?','Diritti, doveri e principi fondamentali della Repubblica',['Solo le regole dei giochi','Soltanto gli orari dei negozi','Le previsioni meteorologiche'],'La Costituzione stabilisce i principi fondamentali e l’organizzazione della Repubblica.']]
 };
 for(const [sid,rows] of Object.entries(bank)) rows.forEach((r,i)=>Q.push({g:i+1,s:sid,p:r[0],a:r[1],w:r[2],x:r[3],level:i<2?'facile':i===2?'medio':'difficile'}));
})();

// SUPER QUIZ 6.6: rimuove duplicati esatti per classe, materia e testo.
(function removeExactDuplicates(){
 const seen=new Set();
 for(let i=Q.length-1;i>=0;i--){
  const q=Q[i],key=[q.g,q.s,q.p.trim().toLocaleLowerCase('it-IT')].join('|');
  if(seen.has(key)) Q.splice(i,1); else seen.add(key);
 }
})();

const avatarSet=['🦉','🦊','🐼','🐯','🐸','🦄','🐧','🐨'];
let playerData=storageSafe('playerData',{avatar:'🦉',coins:0,purchased:[],missions:{},lastMissionDay:'',correctTotal:0,streak:0,mode:'classico'});
let errorNotebook=storageSafe('errorNotebook',[]);
// Migrazione sicura delle voci 4.1: recupera le tre alternative originali dalla banca dati.
function canonicalQuestion(record){return Q.find(q=>q.g===record.g&&q.s===record.s&&q.p===record.p&&q.a===record.a)}
function normalizeErrorRecord(record){
 const source=canonicalQuestion(record)||{};
 const options=Array.isArray(record.w)&&record.w.length===3?record.w:(Array.isArray(source.w)?source.w:[]);
 return {...record,w:options,attempts:Number.isInteger(record.attempts)?record.attempts:0,correctStreak:Number.isInteger(record.correctStreak)?record.correctStreak:0,status:record.status==='imparata'?'imparata':'da_ripassare'};
}
errorNotebook=errorNotebook.filter(q=>q&&Number.isInteger(q.g)&&q.p&&q.a).map(normalizeErrorRecord);
localStorage.setItem('sq4_errorNotebook',JSON.stringify(errorNotebook));
function storageSafe(k,d){try{return JSON.parse(localStorage.getItem('sq4_'+k))??d}catch{return d}}
function savePlayer(){localStorage.setItem('sq4_playerData',JSON.stringify(playerData))}
function dayKey(){return new Date().toISOString().slice(0,10)}
function refreshMissions(){if(playerData.lastMissionDay!==dayKey()){playerData.lastMissionDay=dayKey();playerData.missions={played:0,correct:0,subjects:[]};savePlayer()}}


const state={screen:"home",grade:3,subject:"mixed",difficulty:"standard",name:"",questions:[],index:0,score:0,answered:false,chosen:null,players:[],turn:0,sound:true,gameMode:"classico",reviewMode:false};
const $=s=>document.querySelector(s);
const storage={get(k,d){try{return JSON.parse(localStorage.getItem("sq2_"+k))??d}catch{return d}},set(k,v){localStorage.setItem("sq2_"+k,JSON.stringify(v))}};
let stats=storage.get("stats",{}),scores=storage.get("scores",[]),earned=storage.get("badges",[]);
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function shuffle(a){const out=[...a];for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function subject(id){return S.find(s=>s.id===id)}
function go(screen){state.screen=screen;render()}
function worlds(){return `<button class="chip" id="home">← Home</button><section class="panel"><div class="title">🗺️ I dodici mondi dell’apprendimento</div><p class="muted">Scegli un mondo, allenati con le domande della tua classe e controlla i tuoi progressi. I dati restano su questo dispositivo.</p>${S.map(s=>{let x=stats[s.id]||{games:0,correct:0,total:0};let pct=x.total?Math.round(x.correct/x.total*100):0;return `<div class="worldrow"><div class="worldicon" style="background:${s.t}">${s.e}</div><div class="worldinfo"><b>${s.n}</b><small>${x.games||0} partite · ${pct}% risposte esatte</small><div class="worldbar"><span style="width:${pct}%"></span></div></div><button class="worldgo" data-world="${s.id}">ENTRA</button></div>`}).join("")}</section><section class="panel"><b>🌟 Consiglio del gufo</b><p class="muted">Prova tutti e dodici i mondi: ogni materia allena un modo diverso di ragionare.</p></section>`}
function home(){refreshMissions();return `<section class="hero"><div class="mascot">${playerData.avatar}</div><h1>SUPER QUIZ 6.6</h1><p>Dodici materie: allenati con domande e percorsi per la tua classe!</p><div class="chips" style="justify-content:center"><span class="chip">12 materie</span><span class="chip">5 classi</span><span class="chip">${Q.length.toLocaleString('it-IT')} domande</span></div></section>
<section class="panel"><div class="profileline"><div><div class="label">IL TUO PROFILO</div><b style="font-size:23px">${playerData.avatar} ${esc(state.name||'Esploratore')}</b><div class="muted">🪙 ${playerData.coins} monete · 🔥 ${playerData.streak} risposte corrette di fila</div></div><button class="chip" id="avatarPage">Cambia avatar</button></div><label class="label">NOME DEL GIOCATORE</label><input id="name" class="field" maxlength="20" placeholder="Scrivi il tuo nome" value="${esc(state.name)}"><div style="height:14px"></div><label class="label">CLASSE</label><div class="gradegrid">${[1,2,3,4,5].map(g=>`<button class="grade ${state.grade===g?'active':''}" data-grade="${g}">${g}ª</button>`).join('')}</div></section>
<section class="panel"><div class="title">Scegli la materia</div><div class="subjectgrid"><button class="subject ${state.subject==='mixed'?'active':''}" data-subject="mixed" style="--tint:#f0efff;--color:#6757df"><span class="emoji">🎲</span><span><b>Tutte</b><small>Modalità mista</small></span></button>${S.map(x=>`<button class="subject ${state.subject===x.id?'active':''}" data-subject="${x.id}" style="--tint:${x.t};--color:${x.c}"><span class="emoji">${x.e}</span><span><b>${x.n}</b><small>${x.d}</small></span></button>`).join('')}</div></section>
<section class="panel"><div class="title">Modalità di gioco</div><div class="modegrid">${[['classico','🎯','Classico'],['tempo','⏱️','Contro il tempo'],['sopravvivenza','❤️','Sopravvivenza'],['boss','👑','Sfida Boss'],['blitz','⚡','Blitz'],['adattiva','🧠','Allenamento adattivo']].map(m=>`<button class="modecard ${playerData.mode===m[0]?'active':''}" data-mode="${m[0]}"><span>${m[1]}</span><b>${m[2]}</b></button>`).join('')}</div><div class="title" style="margin-top:15px">Difficoltà</div><div class="chips">${['facile','standard','sfida'].map((d,i)=>`<button class="pill ${state.difficulty===d?'active':''}" data-diff="${d}">${['🌱 Facile','⭐ Standard','🔥 Sfida'][i]}</button>`).join('')}</div></section>
<button class="btn" id="start">🚀 INIZIA L’AVVENTURA</button>
<section class="panel mission"><div class="title">📅 Missioni di oggi</div><div class="muted">Si rinnovano ogni giorno. Le monete vengono assegnate al completamento.</div><div class="missionrow">🎮 Completa 1 partita <b>${Math.min(1,playerData.missions.played||0)}/1</b></div><div class="missionrow">✅ Dai 5 risposte corrette <b>${Math.min(5,playerData.missions.correct||0)}/5</b></div><div class="missionrow">🌈 Prova 2 materie <b>${Math.min(2,(playerData.missions.subjects||[]).length)}/2</b></div></section>
<div class="actions"><button class="btn alt" id="shop">🛍️ Negozio premi</button><button class="btn alt" id="rank">🏆 Classifica</button></div><div class="actions"><button class="btn alt" id="stats">📊 Progressi</button><button class="btn alt" id="badges">🎖️ Trofei</button></div><div class="actions"><button class="btn alt" id="worlds">🗺️ I 12 mondi</button><button class="btn alt" id="multi">👥 Sfida a turni</button></div><div class="actions"><button class="btn alt" id="errorReview">📘 Quaderno degli errori (${errorNotebook.length})</button></div>
<section class="panel backup-panel"><div class="title">💾 Proteggi i tuoi progressi</div><p class="muted">I salvataggi sono conservati sul dispositivo e non vengono sincronizzati automaticamente con GitHub. Esporta periodicamente un backup JSON e conservalo in File o iCloud Drive. Prima di cambiare versione o dispositivo, crea una copia.</p><p class="muted">Ultimo backup esportato: ${localStorage.getItem("sq4_lastBackupAt")?new Date(localStorage.getItem("sq4_lastBackupAt")).toLocaleString("it-IT"):"Nessun backup registrato su questo dispositivo"}.</p><div class="actions"><button class="btn alt" id="exportData">⬇️ Esporta</button><button class="btn alt" id="importData">⬆️ Importa</button></div><input id="backupFile" type="file" accept=".json,application/json" hidden></section>`}
function errorNotebookPage(){
 const items=errorNotebook.filter(q=>q.g===state.grade);
 return `<button class="chip" id="home">← Home</button><section class="panel"><div class="title">📘 Quaderno degli errori</div><p class="muted">Riprova le domande sbagliate. Dopo tre risposte corrette consecutive, una domanda viene contrassegnata come imparata e rimossa dal quaderno.</p>${items.length?items.map((q)=>{const key=encodeURIComponent(JSON.stringify([q.g,q.s,q.p]));return `<div class="missionrow" style="align-items:flex-start;gap:12px"><div style="flex:1"><b>${subject(q.s)?.n||q.s} · Classe ${q.g}ª</b><div>${esc(q.p)}</div><small>Risposta corretta: ${esc(q.a)} · Tentativi: ${q.attempts} · Corrette di fila: ${q.correctStreak}/3</small><div><small>${q.status==='imparata'?'✅ Imparata':'📘 Da ripassare'}</small></div></div><button class="chip" data-retry-one="${key}">RIPROVA</button></div>`}).join(''):'<p class="muted">Non ci sono errori da ripassare per questa classe. Continua a giocare!</p>'}<button class="btn" id="retryErrors" ${items.length?'':'disabled'}>RIPROVA TUTTE</button><button class="btn alt" id="clearErrors" ${items.length?'':'disabled'}>SVUOTA IL QUADERNO</button></section>`
}
function buildReviewQuestion(record){
 const source=canonicalQuestion(record);
 const wrong=record.w?.length===3?record.w:source?.w;
 if(!source||!Array.isArray(wrong)||wrong.length!==3) return null;
 return {...source,reviewKey:[record.g,record.s,record.p].join('::'),opts:shuffle([source.a,...wrong])};
}
function launchReview(records){
 const questions=records.map(buildReviewQuestion).filter(Boolean);
 if(!questions.length){alert('Non è stato possibile recuperare le alternative originali. Le domande sono rimaste nel quaderno.');return}
 state.questions=shuffle(questions);state.subject='mixed';state.score=0;state.index=0;state.answered=false;state.chosen=null;state.players=[];state.modeStart=Date.now();state.reviewMode=true;go('quiz');
}
function retryErrors(){launchReview(errorNotebook.filter(q=>q.g===state.grade&&q.status!=='imparata'))}
function retryOne(encoded){let key;try{key=JSON.parse(decodeURIComponent(encoded))}catch{return}const record=errorNotebook.find(q=>q.g===key[0]&&q.s===key[1]&&q.p===key[2]);if(record)launchReview([record])}
function studyTip(q){
 const tips={
  math:"Leggi con calma i dati, individua l'operazione necessaria e controlla il risultato con una stima o con l'operazione inversa.",
  science:"Collega la risposta alla caratteristica osservabile o alla funzione dell'organismo, del fenomeno o dell'ambiente descritto.",
  italian:"Osserva il significato della frase e il ruolo della parola: chiediti che cosa indica e quale funzione svolge.",
  geo:"Prova a collegare il nome al luogo sulla carta geografica e ricorda le caratteristiche che distinguono quel territorio.",
  geometry:"Immagina o disegna la figura, conta lati e vertici e scegli la proprietà o la formula adatta.",
  english:"Leggi tutta la frase, cerca le parole che danno indizi e controlla il soggetto e il tempo verbale.",
  music:"Ascolta o immagina il suono: pensa a ritmo, altezza, intensità, timbro e caratteristiche degli strumenti."
 };
 return tips[q.s]||"Rileggi la domanda, individua le informazioni importanti e prova a spiegare a parole perché la risposta è corretta.";
}
function practiceTip(q){
 const tips={
  math:"Riprova con numeri più piccoli o scomponi il calcolo in passaggi. Alla fine verifica se il risultato è plausibile.",
  science:"Ripeti la domanda usando le parole 'perché' e 'come': spiegare il fenomeno aiuta a ricordarlo.",
  italian:"Leggi la frase ad alta voce e sostituisci la parola con un'altra: verifica se il significato e la grammatica restano corretti.",
  geo:"Pensa a una carta dell'Italia o del mondo e prova a indicare la posizione prima di scegliere.",
  geometry:"Fai un piccolo disegno e segna le misure. Se serve, scrivi prima la formula e poi sostituisci i numeri."
 };
 return tips[q.s]||"Rileggi la spiegazione e prova a rispondere di nuovo senza guardare la soluzione.";
}
function listenStudyItem(q){
 if(q.s==="english"){
  const match=q.p.match(/[“"]([^”"]+)[”"]/);const phrase=match?match[1]:q.a;
  if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){alert('La lettura vocale non è disponibile in questo browser.');return}
  window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(phrase);u.lang='en-GB';u.rate=.82;window.speechSynthesis.speak(u);return;
 }
 if(q.s==="music"){
  const ctx=getAudioContext();if(!ctx)return;const notes=[523.25,587.33,659.25,783.99,659.25,587.33,523.25];
  notes.forEach((hz,i)=>{const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+i*.24;osc.type='sine';osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(.12,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+.20);osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+.22)});
 }
}
function quiz(){let q=state.questions[state.index],s=subject(q.s);return `<div class="quizhead"><button class="chip" id="quit">← Esci</button><span>${state.index+1} / ${state.questions.length}</span><span>⭐ ${state.players.length?state.players[state.turn].score:state.score}</span><span>${playerData.mode==='sopravvivenza'?'❤️ '+state.lives:(playerData.mode==='tempo'||playerData.mode==='blitz'?'⏱️ '+Math.max(0,(playerData.mode==='blitz'?30:90)-Math.floor((Date.now()-state.modeStart)/1000))+'s':'⚔️ '+({boss:'Boss',adattiva:'Adattiva'}[playerData.mode]||'Avventura'))}</span></div><div class="bar"><span style="width:${(state.index+1)/state.questions.length*100}%"></span></div><section class="panel qbox"><div class="qemoji">${s.e}</div><div class="qmeta">${s.n.toUpperCase()} · CLASSE ${q.g}ª</div><div class="question">${q.p}</div>${q.s==='english'?'<button class="chip listenbtn" id="listen">🔊 Ascolta la pronuncia inglese</button>':q.s==='music'?'<button class="chip listenbtn" id="listen">🎵 Ascolta un esempio sonoro</button>':''}<div class="answers">${q.opts.map((o,i)=>`<button class="answer ${state.answered&&o===q.a?'correct':''} ${state.answered&&o===state.chosen&&o!==q.a?'wrong':''}" data-answer="${esc(o)}" ${state.answered?'disabled':''}>${String.fromCharCode(65+i)}. ${esc(o)} ${state.answered&&o===q.a?'✓':state.answered&&o===state.chosen?'✕':''}</button>`).join("")}</div>${state.answered?`<div class="feedback ${state.chosen===q.a?'good':'bad'}">${state.chosen===q.a?`🎉 Esatto! Il gufo è fiero di te!<br><strong>Perché è giusta?</strong> ${esc(q.x)}`:`💡 La risposta corretta è: <strong>${esc(q.a)}</strong><div class="explain"><strong>🦉 Vediamo insieme</strong><p>${esc(q.x)}</p><strong>📘 Da ricordare</strong><p>${esc(studyTip(q))}</p><strong>💪 Prova a fare così</strong><p>${esc(practiceTip(q))}</p></div>`}</div><button class="btn" id="next">${state.index===state.questions.length-1?'🏆 VEDI IL RISULTATO':'CONTINUA →'}</button>`:''}</section><div class="muted" style="text-align:center">🦉 Un passo alla volta: imparare è una vittoria!</div>`}
function result(){let unit=state.difficulty==="sfida"?15:10;let pct=Math.round(state.score/(state.questions.length*unit)*100),cup=pct>=90?"🏆":pct>=70?"🥇":pct>=50?"🌟":"💪";return `<section class="panel result"><div class="cup">${cup}</div><h2>Partita completata!</h2><div class="big">${state.score} punti</div><p class="muted">${pct>=90?"Incredibile! Sei un campione!":pct>=70?"Ottimo lavoro!":pct>=50?"Bravo, continua ad allenarti!":"Non mollare: ogni tentativo ti fa migliorare!"}</p><div class="chips" style="justify-content:center"><span class="chip">${esc(state.name)}</span><span class="chip">${state.grade}ª elementare</span><span class="chip">${pct}% corrette</span></div><div style="height:15px"></div><button class="btn" id="again">🔄 GIOCA ANCORA</button><div style="height:9px"></div><button class="btn alt" id="rank">🏆 CLASSIFICA</button><div style="height:9px"></div><button class="btn alt" id="home">⌂ HOME</button></section>`}
function leaderboard(){let list=scores.filter(x=>x.grade===state.grade).sort((a,b)=>b.score-a.score).slice(0,40);return `<div class="row" style="display:flex;justify-content:space-between;align-items:center"><button class="chip" id="home">← Home</button><div class="title">🏆 Classifica ${state.grade}ª</div><button class="chip" id="reset">Reset</button></div><section class="panel">${list.length?list.map((x,i)=>`<div class="rankrow"><div class="ranknum">${i===0?'🥇':i===1?'🥈':i===2?'🥉':i+1+'.'}</div><div><div class="rankname">${esc(x.name)}</div><div class="rankmeta">${new Date(x.date).toLocaleDateString("it-IT")} · ${x.subject==="mixed"?"Tutte le materie":subject(x.subject)?.n}</div></div><div class="pts">${x.score} pt</div></div>`).join(""):`<div class="muted" style="text-align:center;padding:25px">Ancora nessun punteggio per questa classe. Inizia a giocare!</div>`}</section>`}
function progress(){let all=Object.values(stats),total=all.reduce((a,b)=>a+b.games,0),correct=all.reduce((a,b)=>a+b.correct,0);return `<button class="chip" id="home">← Home</button><section class="panel"><div class="title">📊 I tuoi progressi</div><div class="statgrid"><div class="stat"><strong>${total}</strong><small>Partite giocate</small></div><div class="stat"><strong>${correct}</strong><small>Risposte esatte</small></div><div class="stat"><strong>${all.length?Math.round(correct/Math.max(1,all.reduce((a,b)=>a+b.total,0))*100):0}%</strong><small>Precisione generale</small></div><div class="stat"><strong>${earned.length}</strong><small>Premi conquistati</small></div></div><div class="title" style="margin-top:18px">Risultati per materia</div>${S.map(s=>{let x=stats[s.id]||{games:0,correct:0,total:0};return `<div class="rankrow"><span style="font-size:23px">${s.e}</span><div class="rankname">${s.n}<div class="rankmeta">${x.correct||0} risposte corrette · ${x.games||0} partite</div></div><div class="pts">${x.total?Math.round(x.correct/x.total*100):0}%</div></div>`}).join("")}</section>`}
const badgeDefs=[["first","🌟","Prima stella","Completa la prima partita",()=>scores.length>=1],["ten","🎯","Occhio di falco","Ottieni almeno 70 punti",()=>scores.some(x=>x.score>=70)],["perfect","💎","Partita perfetta","Ottieni 100 punti",()=>scores.some(x=>x.score===100)],["all5","🌈","Esploratore","Gioca tutte le materie",()=>S.every(s=>(stats[s.id]?.games||0)>0)],["champ","🏆","Campione","Ottieni almeno 90 punti",()=>scores.some(x=>x.score>=90)],["streak","🔥","Sempre meglio","Completa 5 partite",()=>scores.length>=5]];
function badgePage(){return `<button class="chip" id="home">← Home</button><section class="panel"><div class="title">🎖️ La tua collezione</div><div class="badgegrid">${badgeDefs.map(b=>{let got=earned.includes(b[0]);return `<div class="badgeitem" style="opacity:${got?1:.4}"><div class="ico">${b[1]}</div><b>${b[2]}</b><small>${got?"Conquistato":b[3]}</small></div>`}).join("")}</div></section>`}
function multiPage(){return `<button class="chip" id="home">← Home</button><section class="panel"><div class="title">👥 Sfida a turni</div><p class="muted">Due giocatori usano lo stesso dispositivo. Ogni giocatore risponde alle stesse 5 domande, a turno. Passate il dispositivo quando compare il messaggio.</p><label class="label">GIOCATORE 1</label><input class="field" id="p1" maxlength="20" placeholder="Nome giocatore 1"><div style="height:12px"></div><label class="label">GIOCATORE 2</label><input class="field" id="p2" maxlength="20" placeholder="Nome giocatore 2"><div style="height:14px"></div><button class="btn" id="startMulti">INIZIA LA SFIDA</button></section>`}

function avatarPage(){return `<button class="chip" id="home">← Home</button><section class="panel"><div class="title">Scegli il tuo compagno di avventura</div><div class="avatargrid">${avatarSet.map(a=>`<button class="avatarpick ${playerData.avatar===a?'active':''}" data-avatar="${a}">${a}</button>`).join('')}</div><p class="muted">Il tuo avatar viene salvato solo su questo dispositivo.</p></section>`}
const shopItems=[{id:'owl_gold',name:'Gufo dorato',icon:'🦉',price:40},{id:'star',name:'Stella brillante',icon:'🌟',price:25},{id:'crown',name:'Corona',icon:'👑',price:60},{id:'rocket',name:'Razzo spaziale',icon:'🚀',price:35}];
function shopPage(){return `<button class="chip" id="home">← Home</button><section class="panel"><div class="title">🛍️ Negozio delle ricompense</div><p class="muted">Monete disponibili: 🪙 ${playerData.coins}</p>${shopItems.map(i=>`<div class="shoprow"><span>${i.icon}</span><div><b>${i.name}</b><small>${playerData.purchased.includes(i.id)?'Già acquistato':i.price+' monete'}</small></div><button class="worldgo" data-buy="${i.id}" ${playerData.purchased.includes(i.id)?'disabled':''}>${playerData.purchased.includes(i.id)?'OK':'ACQUISTA'}</button></div>`).join('')}</section>`}
function buyItem(id){const item=shopItems.find(x=>x.id===id);if(!item||playerData.purchased.includes(id))return;if(playerData.coins<item.price){alert('Non hai ancora abbastanza monete. Continua a giocare!');return}playerData.coins-=item.price;playerData.purchased.push(id);savePlayer();render()}

function render(){let v=$("#view");v.innerHTML=state.screen==="home"?home():state.screen==="quiz"?quiz():state.screen==="result"?result():state.screen==="rank"?leaderboard():state.screen==="stats"?progress():state.screen==="badges"?badgePage():state.screen==="worlds"?worlds():state.screen==="avatars"?avatarPage():state.screen==="shop"?shopPage():state.screen==="errors"?errorNotebookPage():multiPage();bind()}
function bind(){
 $("#name")?.addEventListener("input",e=>state.name=e.target.value);
 document.querySelectorAll("[data-grade]").forEach(b=>b.onclick=()=>{state.grade=+b.dataset.grade;playSound("tap");render()});
 document.querySelectorAll("[data-subject]").forEach(b=>b.onclick=()=>{state.subject=b.dataset.subject;playSound("select");render()});
 document.querySelectorAll("[data-diff]").forEach(b=>b.onclick=()=>{state.difficulty=b.dataset.diff;playSound("tap");render()});
 $("#exportData")?.addEventListener("click",exportProgress);$("#importData")?.addEventListener("click",()=>$("#backupFile")?.click());$("#backupFile")?.addEventListener("change",importProgress);
 $("#start")?.addEventListener("click",startGame);$("#avatarPage")?.addEventListener("click",()=>go("avatars"));$("#shop")?.addEventListener("click",()=>go("shop"));document.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{playerData.mode=b.dataset.mode;savePlayer();render()});$("#rank")?.addEventListener("click",()=>go("rank"));$("#stats")?.addEventListener("click",()=>go("stats"));$("#badges")?.addEventListener("click",()=>go("badges"));$("#multi")?.addEventListener("click",()=>go("multi"));$("#errorReview")?.addEventListener("click",()=>go("errors"));$("#retryErrors")?.addEventListener("click",retryErrors);document.querySelectorAll('[data-retry-one]').forEach(b=>b.addEventListener('click',()=>retryOne(b.dataset.retryOne)));$("#clearErrors")?.addEventListener("click",()=>{if(confirm("Svuotare il quaderno degli errori?")){errorNotebook=[];localStorage.setItem("sq4_errorNotebook","[]");render()}});$("#worlds")?.addEventListener("click",()=>go("worlds"));document.querySelectorAll("[data-world]").forEach(b=>b.onclick=()=>{state.subject=b.dataset.world;playSound("select");go("home")});
 $("#quit")?.addEventListener("click",()=>{if(confirm("Vuoi interrompere la partita?"))go("home")});
 document.querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>answer(b.dataset.answer));$("#listen")?.addEventListener("click",()=>listenStudyItem(state.questions[state.index]));$("#next")?.addEventListener("click",next);
 $("#again")?.addEventListener("click",startGame);$("#home")?.addEventListener("click",()=>go("home"));
 $("#reset")?.addEventListener("click",()=>{if(confirm("Cancellare tutti i punteggi salvati su questo dispositivo?")){scores=[];storage.set("scores",scores);render()}});
 $("#startMulti")?.addEventListener("click",startMulti);document.querySelectorAll("[data-avatar]").forEach(b=>b.onclick=()=>{playerData.avatar=b.dataset.avatar;savePlayer();go("home")});document.querySelectorAll("[data-buy]").forEach(b=>b.onclick=()=>buyItem(b.dataset.buy));
}
function exportProgress(){
 const backup={app:"SUPER QUIZ",version:1,createdAt:new Date().toISOString(),backupId:`${Date.now()}-${Math.random().toString(36).slice(2)}`,data:{scores,stats,badges:earned,playerData,theme:localStorage.getItem("sq2_theme")||"dark"}};
 const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`SUPER-QUIZ-progressi-${new Date().toISOString().slice(0,10)}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
 localStorage.setItem("sq4_lastBackupAt",new Date().toISOString());
 alert("Backup creato. Su iPhone/iPad scegli di salvarlo nell'app File o condividilo con AirDrop/iCloud Drive.");
}
async function importProgress(event){
 const file=event.target.files?.[0];if(!file)return;
 try{
  const backup=JSON.parse(await file.text());
  if(backup.app!=="SUPER QUIZ"||backup.version!==1||!backup.data||!Array.isArray(backup.data.scores)||typeof backup.data.stats!=="object"||!Array.isArray(backup.data.badges)||typeof backup.backupId!=="string")throw new Error("Formato non valido");
  const imported=storage.get("importedBackups",[]);if(imported.includes(backup.backupId)){alert("Questo backup è già stato importato su questo dispositivo.");event.target.value="";return;}
  if(!confirm(`Importare i progressi dal backup del ${new Date(backup.createdAt).toLocaleDateString("it-IT")}? I punteggi, le statistiche e i premi saranno uniti a quelli presenti.`)){event.target.value="";return;}
  const key=x=>[x.name,x.grade,x.score,x.subject,x.date].join("|");const known=new Set(scores.map(key));let added=0;
  for(const item of backup.data.scores){if(!item||typeof item.name!=="string"||![1,2,3,4,5].includes(Number(item.grade))||!Number.isFinite(Number(item.score))||typeof item.date!=="string")continue;if(!known.has(key(item))){scores.push(item);known.add(key(item));added++;}}
  storage.set("scores",scores);
  for(const [sid,st] of Object.entries(backup.data.stats)){if(!st||typeof st!=="object")continue;const cur=stats[sid]||{games:0,correct:0,total:0};stats[sid]={games:(Number(cur.games)||0)+(Number(st.games)||0),correct:(Number(cur.correct)||0)+(Number(st.correct)||0),total:(Number(cur.total)||0)+(Number(st.total)||0)};}
  storage.set("stats",stats);earned=[...new Set([...earned,...backup.data.badges.filter(x=>typeof x==="string")])];storage.set("badges",earned);if(backup.data.playerData&&typeof backup.data.playerData==="object"){playerData={...playerData,...backup.data.playerData};savePlayer()}
  imported.push(backup.backupId);storage.set("importedBackups",imported.slice(-100));
  alert(`Importazione completata! ${added} nuovi risultati aggiunti. Statistiche e premi aggiornati.`);render();
 }catch(err){alert("Impossibile importare il file. Seleziona un backup JSON creato da SUPER QUIZ 6.6.");}
 event.target.value="";
}
function startGame(){state.reviewMode=false;let n=$("#name")?.value.trim()||state.name.trim();if(!n){alert("Scrivi il nome del giocatore.");return}state.name=n;let gradePool=Q.filter(q=>q.g===state.grade&&(state.subject==="mixed"||q.s===state.subject));let wanted=state.difficulty==='facile'?'facile':state.difficulty==='sfida'?'difficile':'medio';let pool=gradePool.filter(q=>q.level===wanted);if(pool.length<5)pool=gradePool;if(playerData.mode==="adattiva"){const total=Object.values(stats).reduce((a,x)=>a+(x.total||0),0),correct=Object.values(stats).reduce((a,x)=>a+(x.correct||0),0),accuracy=correct/Math.max(1,total);if(accuracy<.55)pool=pool.filter(q=>q.g<=state.grade);else if(accuracy>.85)pool=pool.filter(q=>q.g>=state.grade)}let count=playerData.mode==="boss"?15:playerData.mode==="blitz"?20:playerData.mode==="sopravvivenza"?12:playerData.mode==="tempo"?15:(state.difficulty==="facile"?5:10);let chosen=[];if(state.subject==="mixed"){for(let sub of S){let item=shuffle(pool.filter(q=>q.s===sub.id))[0];if(item)chosen.push(item)}chosen=chosen.concat(shuffle(pool.filter(q=>!chosen.includes(q))).slice(0,Math.max(0,count-chosen.length)))}else chosen=shuffle(pool).slice(0,count);state.questions=chosen.slice(0,count).map(q=>({...q,opts:shuffle([q.a,...q.w])}));state.index=0;state.score=0;state.answered=false;state.chosen=null;state.players=[];state.modeStart=Date.now();state.lives=3;playSound("start");go("quiz")}
function answer(val){
 if(state.answered)return;
 state.chosen=val;state.answered=true;const q=state.questions[state.index];
 if(val===q.a){
  state.score+=state.difficulty==="sfida"?15:10;playerData.coins+=2;playerData.correctTotal++;playerData.streak++;playerData.missions.correct=(playerData.missions.correct||0)+1;playSound("correct");
  if(state.reviewMode&&q.reviewKey){const record=errorNotebook.find(e=>[e.g,e.s,e.p].join('::')===q.reviewKey);if(record){record.attempts=(record.attempts||0)+1;record.correctStreak=(record.correctStreak||0)+1;if(record.correctStreak>=3){record.status='imparata';errorNotebook=errorNotebook.filter(e=>e!==record)}}}
 }else{
  playerData.streak=0;if(playerData.mode==="sopravvivenza")state.lives--;
  if(state.reviewMode&&q.reviewKey){const record=errorNotebook.find(e=>[e.g,e.s,e.p].join('::')===q.reviewKey);if(record){record.attempts=(record.attempts||0)+1;record.correctStreak=0;record.status='da_ripassare'}}
  else if(!errorNotebook.some(e=>e.p===q.p&&e.g===q.g&&e.s===q.s)){errorNotebook.unshift({g:q.g,s:q.s,p:q.p,a:q.a,x:q.x,w:[...(q.w||[])],date:new Date().toISOString(),attempts:0,correctStreak:0,status:'da_ripassare'});errorNotebook=errorNotebook.slice(0,100)}
  playSound("wrong");
 }
 localStorage.setItem('sq4_errorNotebook',JSON.stringify(errorNotebook));
 if(playerData.mode==="tempo"||playerData.mode==="blitz"){const elapsed=(Date.now()-state.modeStart)/1000;if(elapsed>=(playerData.mode==="blitz"?30:90))state.index=state.questions.length-1}
 savePlayer();render();
}
function next(){
 let q=state.questions[state.index];
 if(!state.players.length&&playerData.mode==="sopravvivenza"&&state.lives<=0){finish();return}
 if(state.players.length){
   if(state.chosen===q.a)state.players[state.turn].score+=10;
   if(state.turn===0){state.turn=1;playSound("turn");multiTurn();return}
   state.turn=0;
   if(state.index<state.questions.length-1){state.index++;state.answered=false;state.chosen=null;playSound("next");multiTurn();return}
   let [a,b]=state.players;let winner=a.score===b.score?"Pareggio!":a.score>b.score?a.name+" vince!":b.name+" vince!";
   playSound(a.score===b.score?"finish":"victory");$("#view").innerHTML=`<section class="panel result"><div class="cup">🏆</div><h2>${winner}</h2><div class="statgrid"><div class="stat"><strong>${a.score}</strong><small>${esc(a.name)} · punti</small></div><div class="stat"><strong>${b.score}</strong><small>${esc(b.name)} · punti</small></div></div><div style="height:14px"></div><button class="btn" id="home">TORNA ALLA HOME</button></section>`;$("#home").onclick=()=>{state.players=[];go("home")};return;
 }
 let st=stats[q.s]||{games:0,correct:0,total:0};st.total++;if(state.chosen===q.a)st.correct++;stats[q.s]=st;storage.set("stats",stats);
 if(state.index<state.questions.length-1){state.index++;state.answered=false;state.chosen=null;playSound("next");render()}else finish()
}
function finish(){const wasReview=state.reviewMode;state.reviewMode=false;if(!wasReview){playerData.missions.played=(playerData.missions.played||0)+1;const subjects=[...new Set(state.questions.map(q=>q.s))];playerData.missions.subjects=[...new Set([...(playerData.missions.subjects||[]),...subjects])];if(playerData.missions.played>=1&&!playerData.missions.claimed1){playerData.coins+=10;playerData.missions.claimed1=true}if(playerData.missions.correct>=5&&!playerData.missions.claimed5){playerData.coins+=10;playerData.missions.claimed5=true}if(playerData.missions.subjects.length>=2&&!playerData.missions.claimed2){playerData.coins+=10;playerData.missions.claimed2=true}savePlayer();let item={name:state.name,grade:state.grade,score:state.score,subject:state.subject,date:new Date().toISOString()};scores.push(item);storage.set("scores",scores);for(const sid of new Set(state.questions.map(q=>q.s))){let st=stats[sid]||{games:0,correct:0,total:0};st.games++;stats[sid]=st}storage.set("stats",stats);let newBadge=false;for(let b of badgeDefs)if(b[4]()&&!earned.includes(b[0])){earned.push(b[0]);newBadge=true}storage.set("badges",earned);playSound(newBadge?"badge":(state.score>=70?"victory":"finish"))}else{savePlayer();playSound("finish")}go("result")}
function startMulti(){let a=$("#p1").value.trim(),b=$("#p2").value.trim();if(!a||!b){alert("Inserisci i nomi di entrambi i giocatori.");return}state.players=[{name:a,score:0},{name:b,score:0}];state.turn=0;state.questions=shuffle(Q.filter(q=>q.g===state.grade)).slice(0,5).map(q=>({...q,opts:shuffle([q.a,...q.w])}));state.index=0;state.score=0;state.answered=false;state.chosen=null;playSound("start");multiTurn()}
function multiTurn(){let p=state.players[state.turn];$("#view").innerHTML=`<section class="panel result"><div class="cup">🔄</div><h2>Turno di ${esc(p.name)}</h2><p>Passa il dispositivo a ${esc(p.name)} e premi quando sei pronto.</p><button class="btn" id="ready">SONO PRONTO</button></section>`;$("#ready").onclick=()=>{state.screen="quiz";render()}}
let audioCtx=null;
function getAudioContext(){
 try{
   const C=window.AudioContext||window.webkitAudioContext;
   if(!C)return null;
   if(!audioCtx)audioCtx=new C();
   if(audioCtx.state==="suspended")audioCtx.resume();
   return audioCtx;
 }catch{return null}
}
const soundPatterns={
 tap:[[660,.075,"sine"],[990,.055,"sine"]],
 select:[[523,.09,"sine"],[659,.09,"sine"],[784,.13,"sine"]],
 start:[[523,.14,"triangle"],[659,.14,"triangle"],[784,.16,"triangle"],[1047,.24,"sine"],[1319,.18,"sine"]],
 correct:[[659,.11,"sine"],[784,.11,"sine"],[988,.14,"sine"],[1319,.2,"sine"],[1568,.17,"triangle"]],
 wrong:[[392,.12,"triangle"],[330,.15,"sine"],[262,.2,"sine"]],
 next:[[587,.09,"sine"],[784,.1,"triangle"],[988,.12,"sine"]],
 finish:[[784,.14,"triangle"],[659,.14,"triangle"],[523,.24,"sine"],[659,.18,"sine"]],
 victory:[[523,.14,"triangle"],[659,.14,"triangle"],[784,.14,"triangle"],[1047,.2,"sine"],[1319,.22,"sine"],[1568,.3,"sine"]],
 badge:[[784,.12,"sine"],[988,.12,"sine"],[1175,.14,"sine"],[1568,.22,"triangle"],[1760,.3,"sine"]],
 turn:[[440,.12,"sine"],[554,.12,"sine"],[659,.18,"triangle"],[880,.14,"sine"]]
};
function playSound(name){
 if(!state.sound)return;
 const ctx=getAudioContext();if(!ctx)return;
 const pattern=soundPatterns[name]||soundPatterns.tap;
 let at=ctx.currentTime+.02;
 pattern.forEach(([freq,duration,wave],i)=>{
   // Main note plus a quiet octave/harmonic gives a fuller, bell-like sound.
   const voices=[
     {f:freq,type:wave,level:.060,detune:0},
     {f:freq*2,type:"sine",level:.018,detune:2},
     {f:freq*.5,type:"triangle",level:.012,detune:-2}
   ];
   voices.forEach(v=>{
     const osc=ctx.createOscillator(),gain=ctx.createGain();
     osc.type=v.type;
     osc.frequency.setValueAtTime(v.f,at);
     osc.detune.setValueAtTime(v.detune,at);
     gain.gain.setValueAtTime(.0001,at);
     gain.gain.exponentialRampToValueAtTime(v.level,at+.018);
     gain.gain.exponentialRampToValueAtTime(v.level*.55,at+duration*.48);
     gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
     osc.connect(gain);gain.connect(ctx.destination);
     osc.start(at);osc.stop(at+duration+.025);
   });
   at+=duration*.78;
 });
}
// iOS Safari blocca l'audio automatico all'apertura della pagina.
// Sblocchiamo l'AudioContext e riproduciamo il jingle al primo tocco dell'utente.
let introJinglePlayed=false;
function playOpeningJingle(){
 if(introJinglePlayed)return;
 introJinglePlayed=true;
 if(!state.sound)return;
 const ctx=getAudioContext();
 if(!ctx)return;
 if(ctx.state==="suspended"){
   ctx.resume().then(()=>playSound("start")).catch(()=>{});
 }else{
   playSound("start");
 }
}
document.addEventListener("pointerdown",playOpeningJingle,{once:true,capture:true});
document.addEventListener("touchstart",playOpeningJingle,{once:true,capture:true});
document.addEventListener("keydown",playOpeningJingle,{once:true,capture:true});

$("#themeBtn").onclick=()=>{document.body.classList.toggle("dark");let dark=document.body.classList.contains("dark");localStorage.setItem("sq2_theme",dark?"dark":"light");$("#themeBtn").textContent=dark?"☀️":"🌙"};
$("#soundBtn").onclick=()=>{state.sound=!state.sound;$("#soundBtn").textContent=state.sound?"🔊":"🔇";if(state.sound)playSound("select")};
if(localStorage.getItem("sq2_theme")==="dark"){document.body.classList.add("dark");$("#themeBtn").textContent="☀️"}
render();
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
