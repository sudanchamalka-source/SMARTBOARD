# සුහුරු පුවරු පුහුණුව + සජීවී ක්විස් (GitHub Pages + Firebase)

ගොනු:
- `index.html` : පුහුණු පිටුව සහ සජීවී ක්විස් (අවසාන ටැබය)
- `firebase-config.js` : ඔබගේ Firebase විස්තර ඇතුළත් කරන ගොනුව
- `database.rules.json` : Realtime Database ආරක්ෂණ නීති

## 1. Firebase සකස් කිරීම
1. https://console.firebase.google.com හි නව project එකක් සාදන්න.
2. Project settings → Your apps → Web (`</>`) → app එකක් එක් කර පෙන්වන config අගයන් `firebase-config.js` හි ඇතුළත් කරන්න.
3. Build → **Realtime Database** → Create database (ස්ථානය: `asia-southeast1`). පෙන්වන URL එක `databaseURL` ලෙස config හි දමන්න.
4. Realtime Database → **Rules** → `database.rules.json` හි අන්තර්ගතය අලවා **Publish** කරන්න.
5. Build → **Authentication** → Sign-in method → **Anonymous** සහ **Email/Password** සක්‍රීය කරන්න.
6. Authentication → Users → **Add user**: ගුරුවරයාගේ විද්‍යුත් තැපෑල සහ මුරපදය සාදන්න. එහි **User UID** පිටපත් කරගන්න.
7. Realtime Database → Data → මූල නෝඩයේ `admins` සාදා, එහි `<User UID>` යතුරට අගය `true` (boolean) ලෙස එක් කරන්න.

## 2. GitHub Pages
1. GitHub හි නව repository එකක් සාදා `index.html`, `firebase-config.js`, `database.rules.json`, `README.md` උඩුගත කරන්න.
2. Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)` → Save.
3. පිටුව `https://<ඔබගේ-නම>.github.io/<repo-නම>/` හි පළ වේ.
4. Firebase → Authentication → Settings → **Authorized domains** → `<ඔබගේ-නම>.github.io` එක් කරන්න.

## 3. භාවිතය
1. පිටුව විවෘත කර අවසාන ටැබය "සජීවී ක්විස්" වෙත යන්න. පහළ "ගුරු පිවිසුම" හි ගුරුවරයාගේ විද්‍යුත් තැපෑල සහ මුරපදයෙන් පිවිසෙන්න.
2. කණ්ඩායම් ගණන තෝරා "ක්විස් ලොබිය විවෘත කරන්න" ඔබන්න. QR කේතය පුවරුවේ පෙනේ.
3. සහභාගිවන්නන් QR ස්කෑන් කර (ගිණුමක් අවශ්‍ය නැත) නම, දුරකථන අංකය සහ කණ්ඩායම ලබාදී සම්බන්ධ වේ.
4. සියලු දෙනා සම්බන්ධ වූ පසු "ක්විස් ආරම්භ කරන්න" ඔබන්න. එක් ප්‍රශ්නයකට තත්පර 20යි.
5. අවසානයේ හොඳම කණ්ඩායම් පෙන්වයි. "නව ක්විස් එකක්" මගින් යළි ආරම්භ කළ හැක.

## සටහන්
- `apiKey` ප්‍රසිද්ධ වුවද ගැටලුවක් නැත; දත්ත ආරක්ෂා වන්නේ `database.rules.json` මගිනි. දුරකථන අංක කියවිය හැක්කේ `admins` හි සිටින ගුරුවරයාට පමණි.
- නොමිලේ Spark plan එක මෙම ප්‍රමාණයට ප්‍රමාණවත්ය.
- නිවැරදි පිළිතුරු `index.html` කේතය තුළ ඇති බැවින් view-source මගින් බැලිය හැක.
