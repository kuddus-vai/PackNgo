# packNgo — বাসা ও অফিস শিফটিং, ট্রান্সপোর্টেশন, এসি ও ক্লিনিং সার্ভিস

**ঝামেলা সামলাবো আমরা, আপনি থাকুন রিল্যাক্সে!**

A Bangla-first, static React + Vite + Tailwind CSS website for **packNgo** (Bangladesh).

- **Hotlines:** `01337-511682` (Call & WhatsApp), `01681-530474`
- **Email:** `packngoshifting@gmail.com`
- **Facebook:** [facebook.com/packngoshifting](https://www.facebook.com/packngoshifting)

## Local Development

```bash
npm install
npm run dev
```

## Build & Verify

```bash
npm run lint
npm run build
npm run preview
```

## Publish on GitHub Pages

This repository includes `.github/workflows/deploy.yml` and relative Vite bundling (`base: './'`), so it works on both `https://<username>.github.io/<repo>/` and custom domains.

1. Push the project to the `main` branch on GitHub.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Wait ~1 minute for the **Deploy to GitHub Pages** workflow to finish. Your live site URL will appear in the Pages settings and Actions tab.
