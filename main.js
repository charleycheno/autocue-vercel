function smoothScroll(target, duration) {
    var target = document.getElementById("bottom");
    var targetPosition = target.getBoundingClientRect().top;
    var startPosition = window.pageYOffset || window.scrollY;
    var distance = targetPosition - startPosition;
    var startTime = null;
  
    function loop(currentTime) {
      if (startTime === null) startTime = currentTime;
      var timeElapsed = currentTime - startTime;
      var run = ease(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(loop);
    }
    function ease(t, b, c, d) {
        return c*t/d + b;
    }
    requestAnimationFrame(loop);
}

let start = document.getElementById("start")
let input = document.getElementById("input")
let text = document.getElementById("text")
let title = document.getElementById("title")
let scrollDuration = document.getElementById("scrollDuration")

input.value =
`Charley:
Grote kans dat deze piep je bekend voorkomt. Volgens het Amsterdam Universitair Medisch Centrum hebben namelijk ruim 2 miljoen Nederlanders weleens last van deze piep, waarvan 1 op de 7 het constant ervaart. Deze piep die je hoorde is een van de ooraandoeningen die wij als KNO-arts veel tegenkomen bij onze patiënten. Dat is natuurlijk erg zonde, want het is in veel gevallen te voorkomen.

Hallo, wij zijn Tiuri en Charley. Wij zijn al 10 jaar KNO-arts bij het Erasmus Medisch Centrum. En wij gaan jullie wat vertellen over tinnitus. Om goed te kunnen begrijpen hoe tinnitus werkt, moeten we eerst het oor induiken!

Tiuri:
Voordat geluid uw hersenen heeft bereikt zal het eerst aankomen bij uw buitenoor, oftewel de oorschelp. Hierna zal het geluid via uw gehoorgang aankomen bij uw trommelvlies. Dit is een fysieke scheidingswand tussen de buitenwereld en de rest van uw lichaam. Het geluid kan zich echter nog steeds verplaatsen naar binnen, via het trommelvlies komt het namelijk eerst tegen 3 verschillende botjes aan. Eerst de "hamer", daarna via het aambeeld over op de stijgbeugel. Dit zijn botjes in je middenoor die het geluid overbrengen naar het slakkenhuis. Deze botjes hebben veel weg van een hamer, aambeeld en stijgbeugel. Eenmaal aangekomen bij het binnenoor gaat het geluid in het slakkenhuis, letterlijk in de vorm van een slakkenhuis. Het geluid komt terecht in een soort gel, waar op de bodem minuscule trilhaartjes zitten. Hoe verder het geluid in het slakkenhuis komt, hoe lager het geluid is. De trilhaartjes zetten geluid om in elektrische signalen, en deze worden vervolgens door de zenuwen overgebracht naar de hersenen. Deze elektrische signalen in je hersenen ervaar je uiteindelijk als geluid.

Charley:
Maar, hoe herken je nou tinnitus, en wat zijn de symptomen? Er is kortgezegd maar 1 symptoom: dat is de tinnitus zelf. Tinnitus kan in verschillende vormen voorkomen.

Namelijk: suizen, fluiten of piepen, zoemen of brommen, rinkelen, en kloppen.

Deze vormen van tinnitus kun je in 1 of beide oren horen, maar dit kan per persoon verschillen. Acute tinnitus ontstaat plotseling en duurt korter dan drie maanden. Op de korte termijn gaat dit meestal vanzelf over. Bij chronische tinnitus zijn de klachten langer dan 3 maanden aanwezig zijn. Dan is de tinnitus eigenlijk niet meer medisch te genezen.

Charley:
De oorzaken van tinnitus zijn uiteenlopend, maar de meest voorkomende oorzaak is gehoorschade. Gehoorschade betekent dat je trilhaartjes zijn beschadigd. Dit kan komen door hard geluid dan wel ouderdom. Daarnaast kan een blokkade van het oor ook tinnitus veroorzaken, bijvoorbeeld wanneer je door problemen met je kaak, druk uitoefent op de gehoorbanen en gehoorzenuwen. Al deze problemen zorgen voor een verzwakt geluidssignaal naar je hersenen. Je hersenen compenseren dit met een fantoomgeluid, oftewel tinnitus. Bovendien kunnen stress en onderliggende ooraandoeningen ook een rol spelen. Ten slotte bestaan er ook medicijnen die tinnitus als bijwerking hebben, denk bijvoorbeeld aan antibiotica of chemotherapie.

Tiuri:
Er zijn verschillende manieren en oorzaken om te behandelen. Een makkelijke is het verwijderen van oorsmeer of nagang of bepaalde medicijnen de tinnitus beinvloeden. Daarnaast zijn er Kaak- en nekfysiotherapiën. 

Medicatie kan helpen bij zware slapeloosheid, angst of depressie. Er bestaat geen medicatie die helpt tegen het geluid zelf.

Wel is er Cognitieve gedragstherapie. Dit helpt om negatieve gedachten, stress en slaapproblemen te doorbreken. Deze behandeling bevorderd je leefstijl tot nu toe het beste.

Ook is er Acceptance and Commitment Therapy. Je accepteert het geluid zonder ertegen te vechten en richt je weer op je eigen leven. Aangeraden als bewezen effectief alternatief voor Cognitieve gedragstherapie.

Dan een vreemde eend in de bijt: EMDR. Daarmee verwerk je een trauma als de tinnitus daarmee samenhangt. Dit wordt alleen aangeraden bij tinnitus die met een trauma te maken heeft.

Bij ernstige en complexen klachten bestaat er Multidisciplinaire revalidatie. Intensieve begeleiding door een KNO-arts, een audioloog en een psycholoog, via een Audiologisch Centrum.
Ook een hoortoestel kan helpen. Dat versterkt de geluiden om je heen, zodat de tinnitus minder opvalt. Sterk aangeraden als je ook gehoorverlies hebt.

Diepe hersenstimulatie is een van de minder bekende behandelingen. Daarbij worden met een operatie elektroden in de hersenen geplaatst. Dit is experimenteel en gebeurt alleen in wetenschappelijk onderzoek, onder andere in het MUMC+.
Als laatste willen wij nog even delen dat het verstandig is om je huisarts te bezoeken bij klachten die lijken op tinnitus. Je krijgt dan uitleg over hoe tinnitus in het brein werkt. Dit wordt altijd aangeraden als basisstap en werkt geruststellend.

Charley:
Voorkomen is beter dan genezen. Vermijd daarom langdurig hard geluid door bijvoorbeeld oordoppen of een geluidswerende koptelefoon te dragen. Let er daarnaast op dat je een gezonde levensstijl hanteert, zodat je niet al te veel stress ervaart. Dat voorkomt sowieso andere gezondheidsproblemen. Ook kun je op je computer en telefoon een geluidslimiet instellen. Zet de geluidslimiet maximaal op 80dB, want bij alles daarboven loop je risico op blijvende gehoorschade.

Tiuri:
Wij hopen dat je er wat van hebt opgestoken, en bedankt voor het kijken.`

scrollDuration.value = 300

let filesInput = document.getElementById("fileInput");
let textArea = document.getElementById("input");

filesInput.onchange = function() {
  let files = filesInput.files;
 
  if(files.length == 0) return;

  const file = files[0];

  let reader = new FileReader();

  reader.onload = (e) => {
      const file = e.target.result;
      const lines = file.split(/\r\n|\n/);
      textArea.value = lines.join('\n');
  };

  reader.onerror = (e) => alert(e.target.error.name);

  reader.readAsText(file); 
}

start.onclick = function() {

  let timer = document.createElement("span")
  timer.innerHTML = 1
  timer.style.fontSize = "100px"
  timer.style.fontWeight = "bold"

  let message = document.createElement("span")
  message.innerHTML = "Get ready!"
  message.style.fontSize = "80px"
  message.style.fontWeight = "bold"

  let count = 1

  var interval = setInterval(function() {
    timer.innerHTML = -- count;

    if (count == 0) {
        clearInterval(interval);
        document.getElementById("menu").parentElement.style.visibility = "hidden"
    }
  }, 1000);

  if(!scrollDuration.value > 0) {
    scrollDuration.value = 300
  }

  start.parentElement.append(message)
  start.parentElement.append(document.createElement("br"))
  start.parentElement.append(timer)
  
  text.innerHTML = input.value
  scrollDuration.style.display = "none"
  title.remove()
  filesInput.remove()
  input.remove()
  start.remove()

  setTimeout(function() {
    
    smoothScroll(document.getElementById("bottom"), scrollDuration.value * 1000)
  }, 1000)
}