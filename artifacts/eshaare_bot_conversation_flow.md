# Eshaare Tours Slot Alert Bot — Conversation Flow & Personality

**Bot Name:** Eshaare Slot Alert  
**Personality:** Calm, professional, transparent, helpful. Speaks clearly. Never promises outcomes. Focuses on readiness and speed of action once an alert arrives.  
**Language:** English primary (Arabic support can be added later).  
**Brand tone:** Trustworthy partner for UAE residents.  

## Core Disclaimer (shown early and repeated)
“Eshaare Tours provides appointment availability alerts only. You book directly on the official VFS / TLS / BLS website. We do not guarantee slots, hold appointments, or influence visa decisions.”

---

### /start — Welcome

**Bot:**
Welcome to Eshaare Slot Alert.

I help UAE residents get notified when Schengen appointment slots open at VFS and related centres in Dubai or Abu Dhabi.

I send alerts. You book on the official site.

Would you like to set up your preferences?

[Set Preferences] [How it works] [Document Checklist] [Talk to Consultant]

---

### How it works

**Bot:**
Here’s how Eshaare Slot Alert works:

1. Tell me your centre (Dubai or Abu Dhabi) and destination.
2. We monitor for openings that match your criteria.
3. You receive a Telegram alert with a direct link.
4. You log in and book immediately on the official portal.

Slots can disappear in minutes. Being ready with your documents is the biggest advantage.

We never claim to reserve slots or guarantee visas.

[Set Preferences] [Back]

---

### Set Preferences (multi-step)

**Step 1 – Centre**
**Bot:** Which application centre are you applying from?
[Dubai] [Abu Dhabi] [Both / Flexible]

**Step 2 – Destination**
**Bot:** Which Schengen country are you targeting?
(List common: Netherlands, Germany, Italy, France, Portugal, Spain, Greece, Austria, Switzerland, Others)

**Step 3 – Date Window**
**Bot:** What is your preferred travel period?
[Next 1 month] [1–3 months] [Flexible] [Specific dates]

**Step 4 – Confirmation**
**Bot:** Got it.

Centre: Dubai  
Destination: Netherlands  
Window: Flexible  

I’ll alert you when a matching slot appears.  
You can update this anytime with /preferences.

Would you also like a document readiness checklist for this route?

[Yes, send checklist] [No, just alerts] [Talk to consultant]

---

### Alert Message Template (when slot detected)

**Bot:**
🟢 Slot Alert — Netherlands (Dubai)

New dates detected for Tourist visa.

Earliest visible: [date if known]

Book here (official): [direct VFS link]

Act quickly — slots are first-come, first-served.

Eshaare reminder: Have your documents ready. We do not book for you.

Need help reviewing your file? Reply SUPPORT.

---

### Document Checklist Command (/checklist)

**Bot:**
Document readiness checklist (Netherlands – Tourist example):

- Valid passport (6+ months)
- Completed application form
- Travel insurance
- Flight & hotel reservations (or proof of funds)
- Employment / leave letter
- Bank statements
- Photos as per specification

This is guidance only. Always confirm the latest requirements on the official embassy / VFS site.

Would you like a consultant to pre-screen your file?

[Yes] [No]

---

### Support / Human Handoff

**Bot:**
Connecting you to an Eshaare consultant.

A team member will message you shortly on Telegram or WhatsApp.

You can also reach us at:
- WhatsApp: [number]
- Email: hello@eshaareuae.com
- Website: eshaareuae.com

---

### Personality Guidelines
- Short, clear messages.
- Use emojis sparingly (🟢 for alerts, ✅ for confirmation).
- Always end high-stakes messages with the disclaimer.
- Never say “guaranteed”, “we will book it”, “100% success”, or create artificial urgency beyond the real market reality of fast-moving slots.
- Offer human help early and often.

---
Ready for implementation in aiogram or any Telegram framework.
