# Micro Gaming website

The public site runs at https://microgamingofficial.vercel.app/ with English and Hindi homepages. Both have a direct Android download, a QR code to open the download section on a phone, a Free Fire format guide, sample tournament screens and links to the official streams.

## Android releases

The `downloads` directory contains the signed Android release APK. Keep its versioned filename, size and SHA-256 in sync across both homepages. The Android update script in the separate app workspace checks these before publishing. No credentials or signing keys belong in this repository. Test the APK link from the production URL after deployment. Players who installed from Google Play should update through Play.

English aur Hindi dono mein standalone website hai. HTML, CSS, JavaScript, fonts aur images ZIP mein hain. Google login, database, API key ya npm install ki zaroorat nahi hai.

## GitHub aur Vercel

1. ZIP extract karein. Local preview ke liye index.html browser mein kholein.
2. Ek alag GitHub repository banayein. Extracted files aur folders uske root mein upload karein. Repository kholte hi index.html, style.css, site.js, vercel.json, assets, hi, privacy, terms, support aur delete-account dikhne chahiye. Flutter project aur config files alag rakhein.
3. Vercel mein GitHub repository import karein. Framework Preset **Other** rakhein. Build Command ka Override on karke field khaali rakhein. Root directory woh folder hai jismein index.html hai. Output Directory default rehne dein. [Vercel static sites guide](https://vercel.com/docs/builds/configure-a-build#skip-build-step)
4. Deploy ke baad production domain use karein. Neeche example.com ki jagah apna actual domain lagayein. Private window mein sabhi pages bina login ke khulne chahiye.

## Google Auth Platform → Branding

| Field | Example URL |
| --- | --- |
| Application home page | https://example.com/ |
| Application privacy policy link | https://example.com/privacy/ |
| Application Terms of Service link | https://example.com/terms/ |
| Player support | https://example.com/support/ |
| Account deletion | https://example.com/delete-account/ |

Hindi home page /hi/ par hai. Har Hindi page ka path /hi/ se shuru hota hai.

Google mein website ke liye aisa domain use karein jiska ownership aap verify kar sakein. Branding mein website ka authorised domain add karte waqt sirf domain likhein. Existing sign-in service ke domain aur OAuth callback URL ko website URL se replace na karein. [Google brand verification guide](https://developers.google.com/identity/protocols/oauth2/production-readiness/brand-verification)

## Publish karne se pehle

- Support mailbox developerparasmani@gmail.com monitor karein. Email aur deletion buttons mail app mein draft kholte hain. Request user ke send karne par aati hai. Deletion manual review se hota hai.
- Privacy Policy aur Terms ko dono languages mein review karein. Operator details, data retention, eligibility, access to player information aur payout practices real operations se match honi chahiye. Public entry free aur checkout test mode maana gaya hai. Live payments enable karne se pehle wording update karein.
- App ke Manage → Maintenance & policies mein bhi current policy details rakhein. Is static website ke updates app ke andar apne aap sync nahi hote.
- App walkthrough mein sample matches use hue hain. Screenshots real-time tournament listings nahi hain.
- Google ke [User Data Policy](https://developers.google.com/terms/api-services-user-data-policy) aur [account deletion guidance](https://support.google.com/googleplay/android-developer/answer/13327111?hl=en) ko apne release ke hisaab se review karein.

## Files

Har page apne folder ke index.html mein hai. Shared styles style.css mein aur interactions site.js mein hain. Layout ya text edit karne ke baad dono languages check karein. Local fonts ki licences assets folder mein included hain.
