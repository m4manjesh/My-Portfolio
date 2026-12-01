# How to put your portfolio online (free)

This is a Vite project, so the site you upload is the **built** version in `dist/`, made by `npm run build`. The best set-up is to keep the code on GitHub and let a host build it for you whenever you push a change. Recruiters can then see the code too.

## Step 1: put the code on GitHub (once)

1. Create a free account at **https://github.com** if you do not have one.
2. Click **+ → New repository**, name it `portfolio`, make it **Public**, and click **Create repository**. Do not add a README.
3. In a terminal inside this project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/m4manjesh/portfolio.git
   git push -u origin main
   ```

   (`node_modules` and `dist` are left out on purpose by `.gitignore`.)

## Step 2: choose a host

### Option A: Netlify (recommended)
1. Sign in at **https://app.netlify.com** with GitHub.
2. **Add new site → Import an existing project → GitHub →** pick `portfolio`.
3. Netlify detects Vite. Check: build command `npm run build`, publish directory `dist`. Click **Deploy**.
4. You get `https://random-name.netlify.app`. Rename it under **Site configuration → Change site name**, for example `manjesh` → `https://manjesh.netlify.app`.

Every `git push` now rebuilds and updates the site automatically.

### Option B: Vercel
1. Sign in at **https://vercel.com** with GitHub → **Add New → Project** → pick `portfolio`.
2. Framework preset: **Vite** (detected automatically). Click **Deploy**.
3. You get `https://portfolio-yourname.vercel.app`, and every push redeploys.

### Option C: GitHub Pages
The project already includes a workflow (`.github/workflows/deploy.yml`) that builds and publishes the site.
1. In your repository, go to **Settings → Pages**.
2. Under *Build and deployment*, set **Source** to **GitHub Actions**.
3. Push any change (or open **Actions → Deploy to GitHub Pages → Run workflow**).
4. Your site appears at `https://m4manjesh.github.io/portfolio/` after a minute or two.

Tip: name the repository `YOUR-USERNAME.github.io` instead, and the address becomes simply `https://YOUR-USERNAME.github.io`.

### No GitHub? Netlify Drop
Run `npm run build`, then drag the **`dist`** folder (not the whole project) onto **https://app.netlify.com/drop**. Repeat after each change.

---

## Optional: your own domain (like manjesh.com)

1. **Buy the domain** (about £8–12 a year) from Cloudflare Registrar, Namecheap, Porkbun or GoDaddy.
2. **Add it to your host:**
   - Netlify: **Domain management → Add a domain**.
   - Vercel: **Project → Settings → Domains → Add**.
   - GitHub Pages: **Settings → Pages → Custom domain**, then tick **Enforce HTTPS** once it is offered.
3. **Point the domain at your host** in your registrar's DNS settings. Your host shows the exact records; they are usually:

   | Host | Record for `www` | Records for the bare domain (`@`) |
   |---|---|---|
   | Netlify | `CNAME` → `yoursite.netlify.app` | `A` → `75.2.60.5` (or use Netlify DNS) |
   | Vercel | `CNAME` → `cname.vercel-dns.com` | `A` → `76.76.21.21` |
   | GitHub Pages | `CNAME` → `YOUR-USERNAME.github.io` | `A` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |

4. Wait from a few minutes up to 24 hours. HTTPS (the padlock) is set up automatically on all three.

Always double-check the values on your host's settings page, as they occasionally change.

---

## Tips

- **Link previews:** once the site is live, change `og:image` in `index.html` to the full address of your photo, for example `https://manjesh.netlify.app/images/photo.jpg`, so LinkedIn and WhatsApp show it.
- **Google:** add the site to Google Search Console (https://search.google.com/search-console) so people find it when they search your name.
- **Pin it:** add the GitHub repository to your GitHub profile's pinned repositories, and the live link to your LinkedIn "Featured" section.
