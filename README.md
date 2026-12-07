# Ginni – Draw • Color • Create!

Kids drawing & coloring studio. React Native + Expo (Expo Go compatible), JavaScript/JSX, react-native-svg.
Sab kuch offline chalta hai. Koi ads, account ya tracking nahi.

## Setup
```bash
npx create-expo-app@latest Ginni --template blank
cd Ginni
# is zip ke App.js, app.json, eas.json, assets/, src/ ko project me copy/replace karo
npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context expo-status-bar react-native-svg @react-native-async-storage/async-storage expo-file-system expo-media-library expo-sharing react-native-view-shot expo-audio
npx expo start -c
```
APK banane ke liye: `eas build -p android --profile preview`

## Features
- Home: mascot, preview strip, Start Drawing (random picture), Free Draw, Coloring Books, Gallery, Achievements, Settings
- 19 categories, **250 original pictures**: 12 x 15 + Unicorns (10) + 6 Learning categories x 10 (My Family, Historical Places, Gods, Natural Things, Freedom Fighters, Army/Navy/Air Force). Numbers 0-9 bhi hain.
- **Learn mode**: learning pictures me naam (English + Hindi), ek line ka fact, sahi reference colours aur colour chips. Studio me 💡 dabao.
- Drawing studio: Pencil, Brush, Crayon, Marker, Rainbow, Eraser, Fill, Undo/Redo, Clear/Reset (confirm), Save, Share
- **Tool cursor**: rang bharte waqt ungli ke saath pencil/brush/crayon/marker/eraser ka icon aur brush-size ring dikhta hai (saved image me nahi aata)
- Size (2-40) + Opacity sliders, 26 colors + custom HSV color picker
- **Real region fill**: har template ki har shape ek alag region hai (exact hit-test); background bhi fill hota hai
- Outlines hamesha upar rehti hain (hidden lines occlusion se hataye jaate hain)
- Gallery: preview, continue editing, rename, delete, share, save to phone Photos
- Unsaved kaam back jane par memory me bacha rehta hai (app band hone par nahi)
- Achievements (6) + celebration animation, Settings (sound, music, default brush size, clear gallery, about, privacy)

## Architecture notes
- Strokes `doc.strokes` me alag hain; live stroke sirf ek chhote `LiveLayer` component ko re-render karta hai (per-frame, requestAnimationFrame se).
- Undo/redo = immutable snapshots (max 60) `useDrawingDoc` me.
- Eraser: free draw me background color se paint; coloring me touched strokes hatata hai, aur tap karne par us region ka rang hatata hai.
- Gallery: metadata AsyncStorage me, drawing JSON + PNG `documentDirectory/ginni/` me.

## Test checklist (device par karo)
1. Finger se draw  2. Stylus se draw  3. Brush size badlo  4. Color badlo  5. Eraser
6. Undo/Redo  7. Template ke alag-alag hisso me Fill  8. Save  9. Gallery se reopen
10. Share  11. App restart ke baad gallery  12. Alag screen sizes par layout

## Tested so far
- Automated (Node): 250 templates / 19 categories (har ek render + visually check), region hit-test, outline generation, stroke paths, eraser hit-test, undo/redo reducer, color math: PASS
- Syntax check of all files: PASS
- **Device / Expo Go testing: abhi nahi hui** — phone par test karke bugs batao.

## Known limitations
- Stylus pressure support nahi (stylus touch ki tarah kaam karta hai)
- Expo Go (Android 13+) me "Save to Phone" ko limited media permission mil sakti hai; APK build me plugin se theek chalta hai
- Drafts sirf memory me hain
