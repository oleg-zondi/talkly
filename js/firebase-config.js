/* Firebase settings for Google sign-in and cloud progress.
 *
 * Leave it as null to run Talkly without accounts (progress stays on the device).
 * To enable sign-in, follow FIREBASE_SETUP.md and paste your web app config here, e.g.:
 *
 * window.TALKLY_FIREBASE = {
 *   apiKey: "AIza...",
 *   authDomain: "your-project.firebaseapp.com",
 *   projectId: "your-project",
 *   appId: "1:1234567890:web:abcdef"
 * };
 *
 * These values are not secret: they only identify the project. Access is protected by
 * firestore.rules (each user can read and write only their own progress) and by the list
 * of authorized domains in Firebase Authentication.
 */
window.TALKLY_FIREBASE = null;
