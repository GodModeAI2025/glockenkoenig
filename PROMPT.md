# Projektauftrag für Glockenkönig

## Spielidee und Umsetzung

11. The king under the green bell

Build me a 3D browser game with one big fight against a king who has wings and a bell over his head.
What I do: I walk, roll away and hit with a sword. I have a bar for my strength, so I can not hit all the time.
The moment: the bell rings, green lines run over the floor, and one second later light falls down exactly there.
The king: tall and thin, black wings, a mask of gold, a green glowing bell that turns over his head. He speaks one short line of text at the start and one at the end.
The place: a round hall under the open night sky, stone floor with old circles, pillars, a few candles, red light behind the walls.
The change: when half of his strength is gone, the red light goes out, everything turns green and he has two new attacks.
The goal: win. When I lose, I start again in two seconds, right in front of him.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Zwei Ritter mit eigener Ausdauer gegen denselben König. Wenn beide gefallen sind, beginnt der Kampf nach zwei Sekunden erneut.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Die Glocke gibt das Zeitfenster vor. Treffer zählen exakt 60 Simulationsschritte nach dem Läuten. Die dreidimensionalen Lichtbahnen folgen diesen Werten. Die Animation der Flügel oder die Bildrate des zweiten Geräts verändert den Trefferzeitpunkt nicht.

- Die Lichtwände überstrahlten die Halle. Bei der Entladung zeichnen schmale Säulen die vorher markierten Bahnen nach.
- Der Himmel wirkte durch den roten Lichtschein zu hell. Ein dunkleres Blau hebt Sterne und Mond hervor.
- Die Goldmaske verlor die Konturen. Leicht rauere Flächen halten die Reflexe unterhalb der Augen.
- Das Grün der Glocke färbte die schwarzen Federn. Dunkles, raues Gefieder schluckt mehr Licht.
- Beim Kreisen verschwand der König hinter einem Flügel. Er folgt der Bewegung jetzt mit dem ganzen Oberkörper.

**Sichtung 1**

- Der Hinweis verdeckte die Glocke. Am großen Bildschirm steht er rechts neben dem Kampf.
- Die Maske schien über dem Kragen zu schweben. Goldene Ringe schließen den Hals ab.
- Die Bahnen blendeten noch zu stark. Schmalere Lichtkegel lassen Lücken zwischen den Säulen.

**Sichtung 2**

- Kahle Fenster sahen aus wie Farbflächen. Brüstungen und runde Maßwerke gliedern die Bögen.
- Beim Sieg hing der letzte Schwertbogen in der Luft. Der Ritter senkt jetzt die Klinge.
- Der König versank zu tief im Stein. Er knickt höher ein und die Kamera rückt beim Schlusswort seitlich.

**Sichtung 3**

- Der Flügelschnitt zeigte nur seinen Rand an. Der ganze gefährdete Bereich leuchtet jetzt vorher auf.
- Auf der Glocke war die Drehung kaum zu erkennen. Überkreuzte Goldstege zeichnen den Umfang nach.
- Nach dem Sieg blieben die Fenster hell. Das Licht wird mit dem letzten Schlag schwächer.

## Erneute Abnahme

Der Test vergleicht Ankündigung und Treffer im Abstand von genau 60 Schritten, rollt durch die Lichtbahn und gewinnt nach der grünen Phase. Ohne Gegenwehr prüft er den erneuten Start nach genau 120 Schritten sowie volle Kraft und Leben. Der Glockenschlag auf Spielschritt 68 kündigt die Lichtbahnen an. Der Treffer folgt in Schritt 128. Der Bildvergleich zeigt die Entladung während der Rolle. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die Kamera ist auf den König gerichtet. Auf einem schmalen Bildschirm können seine Flügelspitzen über den Rand reichen. Die Entladungen leuchten kurz hell auf.
