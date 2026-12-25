# Glockenkönig

[**Spielen**](https://godmodeai2025.github.io/glockenkoenig/)

Ein Ritter tritt dem König unter der Glocke entgegen. Beim Läuten erscheinen Linien, ein Kreis oder ein Fächer. Eine Sekunde später fällt Licht auf die markierten Stellen. Sobald die Hälfte seiner Stärke verbraucht ist, färbt sich die Halle grün. Zwillingskreise und ein Gitter kommen zu den ersten beiden Angriffen hinzu.

## Start und Steuerung

„Zum Duell“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- W und S zum Annähern und Zurückweichen. A und D zum Umkreisen. Die Pfeiltasten funktionieren ebenfalls.
- J oder Maustaste für den Hieb aus der Nähe. Er braucht 21 Kraft. Nach einer kurzen Ruhepause füllt sich der Balken.
- Die Leertaste kostet 13 Kraft und lässt dich in Laufrichtung rollen. Ohne Bewegung rollst du seitlich. Auf dem Handy links steuern und rechts Rolle oder Hieb wählen.
- Nach einer Niederlage beginnt das Duell nach zwei Sekunden automatisch wieder vor dem König.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Zwei Ritter mit eigener Ausdauer gegen denselben König. Wenn beide gefallen sind, beginnt der Kampf nach zwei Sekunden erneut.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung berechnet den gemeinsamen Spielstand. Die zweite Seite übermittelt ihre Eingaben. Das Spiel prüft Form, Werte und Rundenkennung der empfangenen Nachrichten. Die Reaktionszeit auf dem zweiten Gerät hängt von der Verbindung ab.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Die Einstellung für den Ton bleibt lokal im Browser.

## Bildvergleich

Der Glockenschlag auf Spielschritt 68 kündigt die Lichtbahnen an. Der Treffer folgt in Schritt 128. Der Bildvergleich zeigt die Entladung während der Rolle. Beide Aufnahmen zeigen denselben Spielschritt 135 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Die Lichtwände überstrahlten die Halle. Bei der Entladung zeichnen schmale Säulen die vorher markierten Bahnen nach.
2. Der Himmel wirkte durch den roten Lichtschein zu hell. Ein dunkleres Blau hebt Sterne und Mond hervor.
3. Die Goldmaske verlor die Konturen. Leicht rauere Flächen halten die Reflexe unterhalb der Augen.
4. Das Grün der Glocke färbte die schwarzen Federn. Dunkles, raues Gefieder schluckt mehr Licht.
5. Beim Kreisen verschwand der König hinter einem Flügel. Er folgt der Bewegung jetzt mit dem ganzen Oberkörper.

### Drei weitere Durchgänge

**Runde 1**

- Der Hinweis verdeckte die Glocke. Am großen Bildschirm steht er rechts neben dem Kampf.
- Die Maske schien über dem Kragen zu schweben. Goldene Ringe schließen den Hals ab.
- Die Bahnen blendeten noch zu stark. Schmalere Lichtkegel lassen Lücken zwischen den Säulen.

**Runde 2**

- Kahle Fenster sahen aus wie Farbflächen. Brüstungen und runde Maßwerke gliedern die Bögen.
- Beim Sieg hing der letzte Schwertbogen in der Luft. Der Ritter senkt jetzt die Klinge.
- Der König versank zu tief im Stein. Er knickt höher ein und die Kamera rückt beim Schlusswort seitlich.

**Runde 3**

- Der Flügelschnitt zeigte nur seinen Rand an. Der ganze gefährdete Bereich leuchtet jetzt vorher auf.
- Auf der Glocke war die Drehung kaum zu erkennen. Überkreuzte Goldstege zeichnen den Umfang nach.
- Nach dem Sieg blieben die Fenster hell. Das Licht wird mit dem letzten Schlag schwächer.

## Prüfung und Grenzen

Der Test vergleicht Ankündigung und Treffer im Abstand von genau 60 Schritten, rollt durch die Lichtbahn und gewinnt nach der grünen Phase. Ohne Gegenwehr prüft er den erneuten Start nach genau 120 Schritten sowie volle Kraft und Leben. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs glockenkoenig-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,8 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Die Federn bewegen sich mit ihrem jeweiligen Flügel, die Säulen sind zu einer festen Kulisse zusammengefasst.

Die Kamera ist auf den König gerichtet. Auf einem schmalen Bildschirm können seine Flügelspitzen über den Rand reichen. Die Entladungen leuchten kurz hell auf.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
