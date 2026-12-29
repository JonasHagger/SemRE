# Seminar Real Estate — Study App (PWA)

Automatisch gebaut mit build_app.py. Web-App fuers iPhone — offline nutzbar, eigenes Icon.

## Auf GitHub Pages veroeffentlichen (~5 Min.)

1. Auf github.com einloggen (oder kostenlosen Account erstellen).
2. **+** → **New repository** → Name z. B. `seminar-real-estate-app` → **Public** → **Create repository**.
3. **uploading an existing file** → den **gesamten Inhalt dieses Ordners** (nicht den Ordner
   selbst) ins Fenster ziehen → **Commit changes**.
   Falls die versteckte Datei `.nojekyll` nicht mitkommt: auf GitHub **Add file → Create new
   file** → Name `.nojekyll` → leer committen.
4. **Settings → Pages** → Source: **Deploy from a branch**, Branch **main** / **/(root)** → Save.
5. Nach 1–2 Minuten: `https://DEIN-BENUTZERNAME.github.io/seminar-real-estate-app/`

## Auf dem iPhone installieren

1. URL in **Safari** oeffnen (nicht Chrome).
2. **Teilen** → **„Zum Home-Bildschirm"** → **Hinzufuegen**.

## Aktualisieren

Inhalte aendern → `build_app.py` erneut ausfuehren → geaenderte Dateien neu ins Repo hochladen.
Die Service-Worker-Version wird automatisch hochgezaehlt, der Cache erneuert sich von selbst.
Lernfortschritt (localStorage) bleibt pro Geraet erhalten.
