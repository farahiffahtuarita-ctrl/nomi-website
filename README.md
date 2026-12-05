# NOMI website

Landingspagina voor de NOMI Clip — *Onzichtbare steun, zichtbaar zelfvertrouwen.*

## Structuur

```
public/                 ← alles hierin komt online
  index.html
  css/style.css
  js/main.js            ← aanmeldformulier (zet FORM_ENDPOINT bovenin)
  assets/img/           ← foto's (hero, video-poster, zonder-clip, met-clip)
  assets/video/         ← explainer-video
.github/workflows/deploy.yml  ← automatisch publiceren naar Hostnet
```

## Lokaal bekijken

Open `public/index.html` in je browser.

## Publiceren

Elke push naar de branch `main` zet `public/` via FTPS op de Hostnet-hosting.
Eenmalig instellen in GitHub → **Settings → Secrets and variables → Actions**:

| Secret         | Waarde                                     |
|----------------|--------------------------------------------|
| `FTP_SERVER`   | FTP-server uit het Hostnet-controlepaneel  |
| `FTP_USERNAME` | FTP-gebruikersnaam                         |
| `FTP_PASSWORD` | FTP-wachtwoord                             |

De doelmap staat in `deploy.yml` als `server-dir: /www/`; pas die aan als je webroot anders heet.
Handmatig opnieuw publiceren kan via het tabblad **Actions → Deploy naar Hostnet → Run workflow**.
