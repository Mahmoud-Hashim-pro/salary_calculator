
# 🇪🇬 Egypt Salary Calculator - Local Setup Guide

## 1. Installation
Run this inside the project folder:
```bash
npm install
```

## 2. Development Mode
To work on the app and see changes live:
```bash
npm run dev
```

## 3. Production Mode (Static Build)
To create the static version:
```bash
npm run build
```

## 4. Access from Phone/Other Devices
To run the static version (`dist` folder) so other devices can see it:
```bash
npm run preview
```
Look for the **Network** link in the terminal (e.g., `http://192.168.1.XX:4173`).

### How to find your IP on Ubuntu
If the terminal doesn't show it, type:
```bash
hostname -I
```
It usually starts with `192.168...`

---

## 5. Deployment (Online Hosting)
Since the app is now **Static**, you can host it for free forever:
1. Go to [Netlify Drop](https://app.netlify.com/drop).
2. Drag your `dist` folder into the browser.
3. You will get a public link (e.g., `my-calc.netlify.app`) that works anywhere in the world.
