# Channels Dashboard — Wahid

Teeno channels (**Kahani Tola**, **Hearty Tails**, **Sagebrush Nights**) ka ek-page dashboard:
kitni videos ban gayi, har video ke links, views, subscribers/followers, schedule, agli uploads aur Flow credits — sab ek jagah.

Ye ek **static site** hai (koi server/database nahi). Saara data `public/data.json` mein hai.

## Local chalana

```bash
cd channel-dashboard/public
python3 -m http.server 8000
# browser mein kholo: http://localhost:8000
```

## GitHub par daalna

```bash
cd channel-dashboard
git init
git add .
git commit -m "Channels dashboard"
# GitHub par ek naya repo banao (jaise: channel-dashboard), phir:
git remote add origin https://github.com/<tumhara-username>/channel-dashboard.git
git branch -M main
git push -u origin main
```

## Render par host karna (free)

1. [render.com](https://render.com) par account banao / login karo (GitHub se login sabse aasan hai).
2. **New +** → **Blueprint** chuno, ya **New +** → **Static Site**.
3. Apna GitHub repo `channel-dashboard` connect karo.
   - Blueprint chuna hai to `render.yaml` khud sab set kar dega — bas **Apply** dabao.
   - Static Site chuna hai to: **Build Command** khaali chhodo, **Publish Directory** = `public`.
4. **Create** dabao. 1–2 minute mein site live ho jayegi, link kuch aisa hoga:
   `https://channel-dashboard.onrender.com`

Uske baad jab bhi GitHub par push karoge, Render khud site update kar dega.

## Data update karna

Sirf `public/data.json` edit karna hai. Helper script bhi hai:

```bash
# Nayi video jodo
node scripts/update-data.mjs add-video kahani-tola "Ep4 — Title" 2026-12-21 Short \
  "YouTube=https://youtube.com/shorts/XXXX" \
  "Instagram=https://www.instagram.com/kahanitola/reel/XXXX/" \
  "Facebook=https://facebook.com/reel/XXXX/"

# Views update karo (video ka index 0 se shuru)
node scripts/update-data.mjs set-views kahani-tola 0 1234

# Subscribers/followers update karo
node scripts/update-data.mjs set-followers hearty-tails YouTube 25

# Flow credits update karo (account index: 0 = pehla, 1 = doosra)
node scripts/update-data.mjs set-credits 0 960
```

Phir:

```bash
git add . && git commit -m "data update" && git push
```

Render apne aap nayi site live kar dega.

**Note:** Jo views/subscribers publicly verify nahi hue, wahan dashboard mein `—` dikhta hai — numbers guess nahi kiye jate. Asli numbers milte hi upar wale commands se daal do.
