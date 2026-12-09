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

input.value = `
Inleiding (30 seconden): Charley
[feestje met harde muziek], [muziek gaat over in tinnitus], [tinnitus vervaagt langzaam en wij komen tevoorschijn].
Grote kans dat deze piep je bekend voorkomt. Volgens het Amsterdam Universitair Medisch Centrum hebben namelijk ruim 2 miljoen Nederlanders weleens last van deze piep, waarvan 1 op de 7 het constant ervaart. Deze piep die je hoorde is een van de ooraandoeningen die wij als KNO-arts veel tegenkomen bij onze patiënten. Dat is natuurlijk erg zonde, want het is in veel gevallen te voorkomen. Om goed te kunnen begrijpen hoe tinnitus werkt, moeten we eerst het oor induiken!

Werking gezond oor (1 minuut): Tiuri
Voordat geluid uw hersenen heeft bereikt zal het eerst aankomen bij uw buitenoor, oftewel de oorschelp. [weergave oorschelp - overgang oorbuis], hierna zal het geluid via uw gehoorgang aankomen bij uw trommelvlies. Dit is een fysieke scheidingswand tussen de buitenwereld en de rest van uw lichaam. Het geluid kan zich echter nog steeds verplaatsen naar binnen, via het trommelvlies komt het namelijk eerst tegen 3 verschillende botjes aan. Eerst de "hamer", daarna via het aambeeld over op de stijgbeugel. Dit zijn botjes in je middenoor die het geluid overbrengen naar het slakkenhuis. Deze botjes hebben veel weg van een hamer, aambeeld en stijgbeugel. Eenmaal aangekomen bij het binnenoor gaat het geluid in het slakkenhuis (letterlijk in de vorm van een slakkenhuis) komt het geluid terecht in een soort gel, waar op de bodem minuscule trilhaartjes zitten. Hoe verder het geluid in het slakkenhuis komt, hoe lager het geluid is. De trilhaartjes zetten geluid om in elektrische signalen, en deze worden vervolgens door de zenuwen overgebracht naar de hersenen. Deze elektrische signalen in je hersenen ervaar je uiteindelijk als geluid. (overgang naar volgende animatie)

Symptomen tinnitus (30 seconden): Charley
Hoe herken je nou tinnitus? Wat zijn de symptomen? Er is kortgezegd maar 1 symptoom: dat is de tinnitus zelf. Omdat tinnitus wordt aangemaakt in je hersenen, horen andere mensen in de omgeving jouw tinnitus niet. Tinnitus kan in verschillende vormen voorkomen (https://www.thuisarts.nl/oorsuizen/ik-heb-last-van-oorsuizen#wat-merk-je-van-oorsuizen),
namelijk:
- suizen (zoals het geluid van wind of stromend water)
- fluiten of piepen
- zoemen of brommen
- rinkelen
- kloppen
Deze vormen van tinnitus kun je in 1 of beide oren horen, maar dit verschilt per persoon.

Oorzaken tinnitus (30 seconden): Charley
meerdere oorzaken:
- gehoorschade door ofwel hard geluid ofwel ouderdom
- afsluiting van de gehoorgang in de oor zelf of afsluiting van de zenuwbanen tussen de hersenen en het oor)
	- dit kan weer komen door oorsmeer
	- of druk op zenuwen vanuit de kaak (TMJ): Kaak- en nekproblemen: tandenknarsen, kaakgewrichtsklachten of nekklachten (zoals een whiplash).
	- Bloedvatproblemen: hoge bloeddruk, vernauwde of veranderde bloedvaten rond het oor of hoofd; dit geeft vaak een geluid dat mee klopt met je hartslag.
	- Spierspasmen: kleine trekkingen van spiertjes in het middenoor of het zachte gehemelte.
- Gehoorschadelijke medicijnen: bepaalde antibiotica, hoge doseringen pijnstillers (zoals aspirine of ibuprofen) of chemotherapie.
- stressfactoren
- Oorontstekingen of -aandoeningen: midden- of buitenoorontsteking, vocht achter het trommelvlies, otosclerose (verstijving van gehoorbeentjes) of de ziekte van Ménière.
- Plotseling gehoorverlies: plotselinge doofheid of slechthorendheid aan één oor.

Behandelingen tinnitus (2 minuten) soms onherstelbare schade
Er zijn weinig effectieve behandelingen die tinnitus kunnen verminderen, maar er zijn er wel enkele. Er bestaat geen behandeling die tinnitus volledig kan genezen. Dit komt omdat eenmaal kapotte trilhaartjes nooit meer opnieuw kunnen aangroeien. De groei van deze trilhaartjes vindt alleen plaats terwijl u nog in de baarmoeder zit. 
behandelingen:
Cognitieve gedragstherapie - Dit zijn de meest bewezen therapieën om de belasting, angst, slaapproblemen en irritatie rond tinnitus te verminderen.
EMDR - Kan worden ingezet als de tinnitusklachten samenhangen met een trauma.
Hoortoestel of cochleair implantaat: Helpt wanneer er ook sprake is van gehoorverlies. Door omgevingsgeluiden beter te horen, valt de tinnitus vaak minder op
Multidisciplinaire zorg: Bij veel last kun je via de huisarts worden verwezen naar een KNO-arts, audiologisch centrum of gespecialiseerde behandelgroep.
Kaak- & nekfysiotherapie
Cognitieve gedragstherapie (CGT)
`

scrollDuration.value = 10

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
  timer.innerHTML = 10
  timer.style.fontSize = "100px"
  timer.style.fontWeight = "bold"

  let message = document.createElement("span")
  message.innerHTML = "Get ready!"
  message.style.fontSize = "80px"
  message.style.fontWeight = "bold"

  let count = 10

  var interval = setInterval(function() {
    timer.innerHTML = -- count;

    if (count == 0) {
        clearInterval(interval);
        document.getElementById("menu").parentElement.style.visibility = "hidden"
    }
  }, 1000);

  if(!scrollDuration.value > 0) {
    scrollDuration.value = 10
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
  }, 10000)
}