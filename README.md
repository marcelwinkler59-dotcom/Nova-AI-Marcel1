# NOVA AI

NOVA AI ist Marcels persönliche, lokale Web-App für Notizen, Aufgaben und einfache Offline-Befehle.

## App öffnen

Die aktuelle und einzige gepflegte Version liegt in [`standalone/`](standalone/). Die `index.html` im Hauptordner leitet automatisch dorthin weiter. Die frühere Datei `nova_ai_v01.html` ist nur noch ein Archiv-Hinweis und leitet ebenfalls zur aktuellen Version.

## Funktionen

- Notizen erstellen, suchen, bearbeiten und löschen
- Aufgaben mit Priorität und Fälligkeitsdatum verwalten
- Gelöschte Notizen und Aufgaben kurzzeitig wiederherstellen
- Lokale Offline-Befehle im Chat, zum Beispiel `Aufgabe: Lichtkurve prüfen`
- Spracheingabe und Vorlesen, soweit der Browser dies unterstützt
- Bewusste Übergabe einer Frage an ChatGPT über Kopieren oder das Teilen-Menü
- GENESIS-Lichtkurven lokal im Browser auswerten
- Als Web-App installierbar und nach dem Laden offline nutzbar

## Daten und Sicherung

Notizen, Aufgaben und Regeln werden nur im Browser auf dem jeweiligen Gerät gespeichert. Es gibt kein Konto und keine automatische Cloud-Sicherung.

Unter **Mehr → Daten verwalten** kann eine vollständige Sicherung exportiert und wieder importiert werden. NOVA zeigt dort an, wann die letzte Sicherung erstellt wurde, und erinnert nach 30 Tagen an eine neue Sicherung.

## Projektstruktur

```text
.
├── index.html              Weiterleitung zur App
├── nova_ai_v01.html        Archiv-Hinweis zur alten Version
└── standalone/
    ├── index.html          Aktuelle NOVA-App
    ├── manifest.webmanifest
    ├── sw.js               Offline-Funktion
    ├── icon-192.png
    └── icon-512.png
```
