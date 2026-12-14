# NITORA auf GitHub veröffentlichen

Dieses Projekt enthält bereits ein lokales Git-Repository mit dem ersten Commit auf `main`.

1. Auf GitHub **New repository** wählen, Repository-Name `nitora-detailing`.
2. Sichtbarkeit auswählen (empfohlen: **Private**), **keine** README, `.gitignore` oder Lizenz über GitHub erzeugen.
3. Repository erstellen.
4. In diesem entpackten Projektordner im Terminal ausführen:

```bash
git push -u origin main
```

Der Remote `origin` zeigt bereits auf `https://github.com/JulianHofstadler2008/nitora-detailing.git`.
Wenn du bei der Erstellung einen anderen Namen wählst, ändere die Adresse zuerst mit:

```bash
git remote set-url origin https://github.com/JulianHofstadler2008/DEIN-REPO.git
```

Falls GitHub nach einer Anmeldung fragt, verwende deinen GitHub-Login bzw. den Browserdialog von Git Credential Manager. Bei HTTPS akzeptiert GitHub keine Kontopasswörter als Git-Passwort.

## Lokal starten

```bash
npm install
npm run dev
```

Die Website ist vor dem öffentlichen Livegang noch um echte Geschäfts- und Rechtsangaben zu ergänzen (siehe `README.md`).
