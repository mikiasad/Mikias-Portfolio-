MIKIAS DERESE — LAUNCH KIT
1. Upload this ZIP to https://app.netlify.com/drop. Claim the site in your account.
2. Open the assigned HTTPS address and test resume, card.html and contact links on iPhone.
3. Use that URL for a website QR and for NFC Tools: Write > Add a record > URL/URI > Write. Hold a writable NFC card near the top of iPhone. Test on another phone.
4. On iPhone Safari, open card.html, tap Share > Add to Home Screen. For a true Wallet pass use a signed pass provider or Apple Developer signing credentials.
5. The included contact-qr.png encodes contact details, not a website.
6. Resume is the exact uploaded PDF (May 2028), website says May 2027. Resolve before public sharing. Phone and email are public if deployed.

AI ASSISTANT
Local preview: works with keyword-based résumé Q&A, no external API needed.
Live AI: deploy using a Git-connected Netlify build or Netlify CLI (manual drag-and-drop alone does not build functions). Set OPENAI_API_KEY in Netlify environment variables, scoped to Functions, then deploy. Optional OPENAI_MODEL overrides the default gpt-4o-mini. Never put the key into client-side files. API use is billed separately. Add provider budget limits and production rate limiting before publicly enabling the endpoint. Without the key or if the endpoint fails, the assistant transparently uses local Q&A. No chat history is stored by this website; when AI is enabled, questions are sent to the API provider. Test on a deployed site before public use.
