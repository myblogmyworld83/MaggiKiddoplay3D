# MaggiKiddoplay3D — 144 Kids Learning Activities (Play Store & GitHub Ready)

An offline Android educational app featuring 100% original 3D illustrations and **144 interactive learning activities** (12 Worlds × 12 Levels).

## Features
- **144+ Activities (12 Worlds × 12 Levels)**:
  1. **Missing Numbers**: Drag 3D honey jars under the bees to complete number sequences.
  2. **Complete the Picture**: Match missing animal halves and geometric shape cutouts in fruits/vegetables.
  3. **Count & Compare**: Find the biggest/smallest object and choose which side has more or fewer.
  4. **Opposite Words**: Connect opposite pairs (Hot–Cold, Fast–Slow, etc.) with glowing lines.
  5. **Color Sorting Baskets**: Sort 3D toys into matching Red, Blue, and Green baskets.
  6. **ABC Phonics Match**: Connect letters A–Z to matching 3D picture objects with spoken phonics.
  7. **Odd One Out**: Tap the one picture that doesn't belong.
  8. **Shadow Match**: Match 3D toys and animals to their dark silhouette shadows.
  9. **Patterns & Early Math**: Complete visual patterns and solve picture-based addition sums.
  10. **Memory Flip**: Flip cards to match pairs of animals, fruits, and toys.
  11. **Trace ABC & 123**: Trace letters and numbers with a rainbow finger-painting canvas.
  12. **Word Builder**: Spell simple words by tapping letter tiles with spoken phonics.
- **28 Studio-Quality 3D WebP Assets**: Fully bundled offline (~400 KB).
- **Google Play Families Compliant**: Zero ads, zero in-app purchases, zero data collection, **Parental Gate** math lock before Settings, and an included **Privacy Policy** (`docs/privacy.html`).
- **API 36 (Android 16) Ready**: Built with AGP `8.9.1`, Gradle `8.11.1`, `compileSdk 36`, `targetSdk 36`, and `android-actions/setup-android@v4`.
- **Voice & Audio**: Native Android `TextToSpeech` narration + synthesized Web Audio API sound effects + Sticker & Trophy Room.

## How to Build APK & AAB via GitHub
1. Create a new GitHub repository (e.g., `MaggiKiddoplay3D`).
2. Open **Code → Codespaces → Create codespace on main** (in Chrome Desktop site mode if using an Android tablet).
3. Upload `MaggiKiddoplay3D-v1.1-GitHub-Ready.zip` into the Codespaces file explorer.
4. Paste this command into the **Chat with Copilot** panel:
   ```
   Run this in terminal: for f in MaggiKiddoplay3D*.zip; do unzip -o "$f" && rm -f "$f"; done && git add . && git commit -m "Update to v1.1 with 144 activities" && git push
   ```
5. Open the **Actions** tab. The workflow **Build MaggiKiddoplay3D APK & Play Store AAB** runs automatically and produces:
   - `MaggiKiddoplay3D-debug-apk` — for direct installation on your phone or tablet.
   - `MaggiKiddoplay3D-playstore-aab` — for uploading to Google Play Console.

## Before Publishing on Google Play Console
- Add your Release Signing Key secrets in **Settings → Secrets and variables → Actions**: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
- Enable GitHub Pages under **Settings → Pages → Branch: main /docs** to host `privacy.html` as your Privacy Policy URL.
- Upload `store_assets/ic_playstore_512.png` as your 512×512 Play Store app icon.
