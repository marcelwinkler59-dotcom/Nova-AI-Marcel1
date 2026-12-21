# Plan: Ollama-Anbindung für NOVA

Stand: 21. Dezember 2026

## Ziel

NOVA soll auf dem iPhone mit einem guten lokalen Sprachmodell chatten können, ohne Cloud-API, ohne API-Schlüssel und ohne Kosten pro Nachricht. Das Modell läuft auf einem Computer zu Hause. Die bisherigen Offline-Befehle und die ChatGPT-Übergabe bleiben als Rückfallweg erhalten.

## Empfohlene Architektur

```text
iPhone (NOVA als Web-App)
        |
        | HTTPS über privates Tailscale-Netz
        v
Kleine NOVA-Brücke auf dem Heimcomputer
  - liefert die NOVA-Dateien aus
  - prüft ein persönliches Zugriffstoken
  - erlaubt nur ausgewählte Modelle
  - leitet Chat-Anfragen weiter
        |
        | nur lokal auf demselben Computer
        v
Ollama (127.0.0.1:11434)
        |
        v
Lokales Sprachmodell
```

### Warum eine Brücke?

Die öffentliche GitHub-Pages-Version von NOVA läuft über HTTPS. Ein Browser blockiert daraus normalerweise Aufrufe an eine unsichere lokale HTTP-Adresse. Außerdem hat Ollama keine eigene Anmeldung. Deshalb wird Ollama nicht direkt freigegeben.

Die Brücke löst beides:

- NOVA und Chat-Schnittstelle kommen von derselben HTTPS-Adresse.
- Ollama bleibt nur auf dem Heimcomputer erreichbar.
- Nur Geräte im privaten Tailscale-Netz erreichen die Brücke.
- Ein zusätzliches Token schützt die Chat-Funktion.
- Modellname, Prompt-Länge und Zeitlimit können begrenzt werden.

Nicht empfohlen: Ollama per Router-Portfreigabe oder öffentlichem Tunnel direkt ins Internet stellen.

## Ablauf in NOVA

1. Feste Befehle wie `Aufgabe: ...` und `Notiz: ...` werden weiterhin sofort lokal ausgeführt.
2. Andere Chat-Nachrichten gehen an das lokale Modell, wenn die Verbindung aktiv ist.
3. Die Antwort wird als Stream angezeigt, damit Text schon während der Erzeugung erscheint.
4. Ist der Heimcomputer aus oder nicht erreichbar, zeigt NOVA eine verständliche Meldung und bietet Offline-Befehle sowie die ChatGPT-Übergabe an.
5. Notizen, Aufgaben oder GENESIS-Daten werden nur mitgeschickt, wenn Marcel das in den Einstellungen ausdrücklich erlaubt.

## Einstellungen in NOVA

- Verbindung zu Ollama ein- oder ausschalten
- Verbindungsstatus: verbunden, nicht erreichbar oder Token falsch
- Schaltfläche „Verbindung testen“
- Modellauswahl aus den auf dem Computer installierten Modellen
- Zugriffstoken einmalig eingeben und nur lokal auf dem iPhone speichern
- Optional: offene Aufgaben als Kontext erlauben
- Optional: Notizen als Kontext erlauben
- Optional: letzte GENESIS-Auswertung als Kontext erlauben

## Modellwahl nach Hardware

Die endgültige Wahl hängt vom Heimcomputer ab.

| Ausstattung | Sinnvoller Start |
| --- | --- |
| 8 GB RAM, keine starke Grafikkarte | kleines 3B- bis 4B-Modell, eher langsam |
| 16 GB RAM oder 8 GB Grafikspeicher | 8B-Modell in 4-Bit-Quantisierung |
| 32 GB RAM oder 12–16 GB Grafikspeicher | 14B-Modell kann sinnvoll sein |
| Apple Silicon mit 16 GB oder mehr | 8B-Modell als Start, danach testen |

Für Deutsch, Zusammenfassungen und Alltagsfragen ist ein aktuelles Qwen-Instruct-Modell ein guter erster Kandidat. Entscheidend sind Antwortqualität, Geschwindigkeit und Speicherverbrauch auf Marcels konkretem Computer.

## Umsetzung in Schritten

### Phase 1: Hardware und Verbindung klären

- Betriebssystem des Heimcomputers feststellen
- RAM und Grafikkarte beziehungsweise Apple-Chip feststellen
- Entscheiden, ob der Computer dauerhaft oder nur zeitweise läuft
- Ollama installieren und ein erstes Modell lokal testen
- Tailscale auf Computer und iPhone installieren und mit demselben Konto verbinden

### Phase 2: Sichere Brücke bauen

- Kleinen Server ohne schwere Abhängigkeiten erstellen
- NOVA-Dateien über die Brücke ausliefern
- Endpunkte für Status, Modelliste und Chat bereitstellen
- Tokenprüfung, Modell-Allowlist, Größenlimits und Abbruch bei Zeitüberschreitung einbauen
- Keine Chat-Inhalte in Protokolle schreiben
- Brücke nur über Tailscale Serve per HTTPS erreichbar machen

### Phase 3: NOVA-Oberfläche erweitern

- Ollama-Bereich unter „Mehr“ ergänzen
- Verbindungstest und Modellauswahl einbauen
- Chat an die Brücke anschließen und Antworten streamen
- Schaltfläche zum Abbrechen einer laufenden Antwort
- Klare Rückfallmeldung, wenn der Computer nicht erreichbar ist
- Kontext-Schalter für Aufgaben, Notizen und GENESIS ergänzen

### Phase 4: Testen

- Chat im Heim-WLAN
- Chat unterwegs über Mobilfunk und Tailscale
- Computer ausgeschaltet: NOVA bleibt für Notizen, Aufgaben und Offline-Befehle nutzbar
- Falsches Token wird abgelehnt
- Lange Antwort kann abgebrochen werden
- Keine Notizen oder Aufgaben werden ohne erlaubten Kontext-Schalter übertragen
- Modell antwortet auf Deutsch und bleibt bei einfachen Aufgaben zuverlässig

### Phase 5: Dokumentation und Sicherung

- Start- und Stopp-Anleitung für den Heimcomputer ergänzen
- Sicherung der NOVA-Daten und des Tokens getrennt beschreiben
- Modellwechsel und Aktualisierung von Ollama dokumentieren

## Offene Entscheidungen

1. Welcher Computer soll das Modell ausführen: Windows, Mac oder Linux?
2. Wie viel RAM und welche Grafikkarte beziehungsweise welcher Apple-Chip ist vorhanden?
3. Soll der Computer immer laufen oder nur, wenn NOVA das Modell braucht?
4. Darf NOVA Aufgaben und Notizen als Kontext an das lokale Modell geben?

## Empfehlung

Zuerst Phase 1 mit einem 8B-Modell testen, falls die Hardware es hergibt. Wenn Antwortgeschwindigkeit und Deutsch gut sind, danach Brücke und NOVA-Oberfläche bauen. So wird keine Oberfläche für ein Modell gebaut, das auf dem vorhandenen Computer zu langsam ist.

## Konkrete Hardware von Marcel

- Linux
- 8 GB RAM
- Integrierte Grafik mit 485 MB ausgewiesenem Speicher

Die integrierte Grafik ist für das Sprachmodell praktisch nicht entscheidend. Ollama wird das Modell voraussichtlich fast vollständig über CPU und RAM ausführen. Ein 8B-Modell ist auf diesem Computer nicht die richtige erste Wahl.

### Empfohlener Test

1. Zuerst `qwen3:1.7b` testen: kleiner Download, geringer RAM-Verbrauch und die beste Chance auf flüssige Antworten.
2. Danach optional `qwen3:4b` vergleichen, wenn genügend RAM frei ist und die Antworten des kleineren Modells nicht gut genug sind.
3. Als Alternative kann `llama3.2:3b` getestet werden.

Für den Anfang:

- Kontextlänge: 4096 Token
- Nur ein Modell gleichzeitig geladen lassen
- Nur eine Anfrage gleichzeitig
- Lange Dokumente und große Notizsammlungen nicht vollständig als Kontext mitschicken
- Browser und andere speicherhungrige Programme während des Tests schließen

### Testbefehle auf dem Linux-Computer

Ollama installieren:

```bash
curl -fsSL https://ollama.com/install.sh | sh
```

Erstes Modell laden und starten:

```bash
ollama run qwen3:1.7b
```

Testfrage:

```text
Antworte auf Deutsch in höchstens fünf Sätzen: Was kannst du für meine persönliche Assistenten-App NOVA tun?
```

In einem zweiten Terminal Speicher und Ausführung prüfen:

```bash
ollama ps
free -h
lscpu
```

Erst wenn Geschwindigkeit und Deutsch überzeugen, wird die NOVA-Brücke gebaut. Falls `qwen3:1.7b` zu schwach ist, wird derselbe Test mit `qwen3:4b` wiederholt und die Antwortzeit verglichen.
