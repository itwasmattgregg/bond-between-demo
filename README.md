# The Bond Between — Adoption UI Demo

Pitch prototype for rebuilding The Bond Between's find-your-animal pages with a custom front end powered by Shelterluv — designed to ship as **custom components inside their existing Wix site** (not a separate subdomain, not another iframe).

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Path | What |
|------|------|
| `/` | Hero + links into the demo |
| `/dogs` | Live dog browse (filters, search, sort) |
| `/cats` | Live cat browse |
| `/animal/[uniqueId]` | Detail + gallery + bio + Apply → Shelterluv |
| `/pitch` | Architecture + in-Wix strategy |
| `/email` | Copy-paste pro-bono pitch email |
| `/api/animals/[uniqueId]` | JSON detail (list fields + bio enrichment) |

## Data

- List: `GET https://new.shelterluv.com/api/v3/available-animals/38131?animalType=Dog|Cat`
- Bio: parsed from `https://new.shelterluv.com/embed/animal/{uniqueId}` (demo enrichment path)

## Pitch stance

Keep Wix for CMS/marketing. Keep Shelterluv for records + applications. Replace the Shelterluv iframe UX with native-feeling custom Wix components that call Shelterluv.
