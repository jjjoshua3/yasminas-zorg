# Yasmina's Zorg

Website van Yasmina's Zorg, begeleiding en ondersteuning in Roosendaal en West-Brabant.

## Lokaal

```bash
npm install
npm run dev
```

## Netlify

De site is klaar om te deployen.

- Build command: `npm run build`
- Publish directory: `dist`
- Node: 22
- SPA-redirect staat in `netlify.toml` (`/*` → `/index.html`)
- Contactformulieren zijn Netlify Forms (`data-netlify="true"`). Zet Forms aan op de site.

### Koppelen

1. Netlify → Add new site → Import an existing project
2. Kies deze GitHub-repo: `jjjoshua3/yasminas-zorg`
3. Build settings staan al in `netlify.toml`
4. Deploy

Zonder `DATABASE_URL` slaat de migratie zichzelf over. Dat is de bedoeling.
