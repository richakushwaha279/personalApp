POCKET TASKS — CLOUD APK BUILD (NO ANDROID STUDIO REQUIRED)

This folder is a native Android WebView wrapper around the Pocket Tasks app.
The app content is bundled locally inside the APK. It does not need a website or internet connection to run.
Tasks are stored locally in the app's WebView storage on that device.

HOW TO BUILD THE APK USING FREE GITHUB ACTIONS
1. Sign in to GitHub and create a new repository (a private repository is fine).
2. Upload the CONTENTS of this folder to the repository root (including the hidden .github folder).
3. Open the repository's Actions tab and enable Actions if GitHub asks.
4. Select "Build Pocket Tasks APK" in the workflow list.
5. Click "Run workflow". (A push to main also triggers a build.)
6. When the run completes, open it and find Artifacts at the bottom.
7. Download "pocket-tasks-debug-apk.zip", unzip it, and find app-debug.apk.
8. Transfer app-debug.apk to your Android phone, open it, and allow installation from that source if prompted.

NOTES
- This creates a debug APK signed with the standard debug key. It is suitable for personal testing and private installation, not Play Store publishing.
- If GitHub's free Actions allowance or account verification requirements change, GitHub may ask you to complete its setup before building.
- Keep the repository private if you do not want the source visible to others.
- Uninstalling the app or clearing its app data can erase locally stored tasks.
- This app currently has no cloud sync or scheduled notifications.
