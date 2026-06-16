# Desplegar Club Brand Studio a Vercel

El codi ja està preparat (build de producció verificat, `.env.example`, `postinstall` per Prisma). Falten només passos que requereixen els teus comptes.

## 1. Pujar el codi a GitHub

```bash
# Crea un repositori buit a https://github.com/new (per exemple "club-brand-studio")
git remote add origin https://github.com/EL_TEU_USUARI/club-brand-studio.git
git branch -M main
git push -u origin main
```

## 2. Connectar a Vercel

1. Ves a [vercel.com/new](https://vercel.com/new) i importa el repositori de GitHub.
2. Vercel detectarà automàticament que és Next.js — no cal canviar res del "Build Command" ni "Output Directory".
3. Abans de fer "Deploy", obre **Environment Variables** i afegeix-hi (copia els valors reals del teu `.env.local`):

   | Variable | On trobar-la |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API (secret) |
   | `DATABASE_URL` | Supabase → Project Settings → Database → Connection string (pooler, port 6543) |
   | `NEXT_PUBLIC_APP_URL` | el domini que et donarà Vercel, p.ex. `https://club-brand-studio.vercel.app` |

4. Clica **Deploy**.

## 3. Actualitzar Supabase amb el nou domini

A Supabase → **Authentication → URL Configuration**:
- **Site URL**: el domini de Vercel (p.ex. `https://club-brand-studio.vercel.app`)
- **Redirect URLs**: afegeix-hi també el mateix domini

Sense això, el login pot fallar o redirigir malament un cop desplegat.

## 4. Provar-ho

Un cop desplegat, entra amb un usuari existent (o crea'n un de nou des de `/register`) i comprova que el dashboard, les plantilles i l'editor de presentacions funcionen igual que en local.

---

### Notes
- Cada `git push` a la branca `main` desplega automàticament una nova versió (Vercel ho fa sol).
- Si canvies l'esquema de Prisma, recorda executar `npx prisma db push` contra la base de dades de producció (la mateixa de Supabase, no n'hi ha una de diferent).
- El bucket de Supabase Storage `presentation-images` es crea automàticament la primera vegada que algú puja una imatge — no cal crear-lo a mà.
