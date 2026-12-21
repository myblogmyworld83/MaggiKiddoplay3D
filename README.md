# MaggiKiddoplay3D — 264 Kids Learning Activities (Play Store & GitHub Ready)

An offline Android educational app featuring 100% original 3D illustrations and **264 interactive learning activities** (22 Worlds × 12 Levels), including **120 Math Zone activities** across 10 new worlds.

## Features
- **12 Early Learning Worlds (144 activities)**: Missing Numbers, Complete Picture, Count & Compare, Opposite Words, Color Sorting, ABC Phonics, Odd One Out, Shadow Match, Patterns & Math, Memory Flip, Trace ABC & 123, and Word Builder.
- **10 Math Zone Worlds (120 activities)**: Addition Fun, Subtraction Fun, Multiplication, Division Basics, Greater / Less, Counting 1–20, Skip Counting, Missing Operator, Double & Half, and Math Quiz Mix.
- **792 collectible stars** across all 264 activities.
- **28 Studio-Quality 3D WebP Assets**: Fully bundled offline (~400 KB).
- **Google Play Families Compliant**: Zero ads, zero in-app purchases, zero data collection, **Parental Gate** math lock before Settings, and an included **Privacy Policy** (`docs/privacy.html`).
- **API 36 (Android 16) Ready**: Built with AGP `8.9.1`, Gradle `8.11.1`, `compileSdk 36`, `targetSdk 36`, and `android-actions/setup-android@v4`.
- **Voice & Audio**: Native Android `TextToSpeech` narration + synthesized Web Audio API sound effects + Sticker & Trophy Room.

## How to Build APK & AAB via GitHub
1. Create a new GitHub repository (e.g., `MaggiKiddoplay3D`).
2. Open **Code → Codespaces → Create codespace on main** (in Chrome Desktop site mode if using an Android tablet).
3. Upload `MaggiKiddoplay3D-v1.2-GitHub-Ready.zip` into the Codespaces file explorer.
4. Paste this command into the **Chat with Copilot** panel:
   ```
   Run this in terminal: for f in MaggiKiddoplay3D*.zip; do unzip -o "$f" && rm -f "$f"; done && git add . && git commit -m "Update to v1.2 with 264 activities and Math Zone" && git push
   ```
5. Open the **Actions** tab. The workflow **Build MaggiKiddoplay3D APK & Play Store AAB** runs automatically and produces:
   - `MaggiKiddoplay3D-debug-apk` — for direct installation on your phone or tablet.
   - `MaggiKiddoplay3D-playstore-aab` — for uploading to Google Play Console.

## Before Publishing on Google Play Console
- Add your Release Signing Key secrets in **Settings → Secrets and variables → Actions**: `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`.
- Enable GitHub Pages under **Settings → Pages → Branch: main /docs** to host `privacy.html` as your Privacy Policy URL.
- Upload `store_assets/ic_playstore_512.png` as your 512×512 Play Store app icon.
