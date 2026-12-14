# Eshaare Tours — VFS / TLS Slot Alert System
## High-Level Architecture & Design (Ethical, UAE-Focused)

**Version:** 1.0  
**Date:** November 2026  
**Owner:** Eshaare Tours (eshaareuae.com)

### Purpose
Provide UAE residents with timely Telegram alerts when Schengen (and selected other) appointment slots appear at VFS Global, TLS Contact, or BLS centres in Dubai, Abu Dhabi, and related locations.  

**Core principles (non-negotiable):**
- Alerts only. Clients book themselves on the **official** VFS/TLS/BLS portal.
- No guarantees of slots, appointments, or visa outcomes.
- No auto-booking that requires storing full passport data or bypassing official anti-bot systems.
- Transparent, pre-screening support for document readiness.
- Independent of VFS, embassies, or governments.

### System Overview

```
[Monitoring Workers] → [Alert Engine] → [Telegram Bot] → [Client]
         ↑                                    ↓
   Public status pages /   Client preferences (city, destination, date range)
   Low-frequency checks     Human consultant handoff
```

**Components:**

1. **Monitoring Layer** (recommended approach)
   - Prefer official public availability boards or low-frequency human-assisted checks.
   - Avoid aggressive scraping (VFS uses strong anti-bot; terms prohibit automated access).
   - Start with manual or semi-automated monitoring by team + public Telegram channels for free tier.
   - Paid tier: personalised filters + priority alerts.
   - Future: partner with legitimate data providers or use only publicly available status pages.

2. **Alert Engine**
   - Match new openings against client preferences (centre: Dubai/Abu Dhabi, destination country, visa type, preferred date window).
   - Deduplicate, rate-limit notifications.
   - Include deep link to official portal + clear disclaimer.

3. **Telegram Bot** (@EshaareSlotAlert or similar)
   - Conversation flow for preference setup, status checks, document checklist reminders.
   - Commands: /start, /status, /preferences, /checklist, /support
   - Escalation to human consultant (WhatsApp / email / in-app).

4. **Client Data Store**
   - Minimal: Telegram user ID, preferred centre, destination(s), date range, contact preference.
   - No full passport numbers or sensitive biometrics stored.
   - GDPR / UAE PDPL compliant.

5. **Admin Dashboard** (optional Phase 2)
   - View active monitors, recent openings, client list.
   - Manual alert trigger for high-value clients.

### Phased Rollout

**Phase 1 – MVP (2–4 weeks)**
- Telegram bot with conversation flow + preference storage.
- Manual / team-monitored alerts posted to private group or individual users.
- Document checklist integration.
- Marketing launch of free + paid alert tiers.

**Phase 2 – Semi-Automated**
- Structured monitoring of publicly visible status pages.
- Automated matching and Telegram push.
- Simple admin panel.

**Phase 3 – Scale**
- Multi-destination coverage, waitlist status where applicable.
- Integration with existing Eshaare booking / CRM (Shopify / custom).
- Analytics on opening patterns (for internal planning only).

### Pricing Suggestion (aligned with ethical positioning)
- Free: Public channel alerts for popular routes.
- Paid personal alerts: AED 99–149 / 30 days per destination.
- Premium: Alerts + dedicated consultant file review (higher tier).

### Risks & Mitigations
- **ToS / Legal:** Stick to alerts + official booking. Document that monitoring uses public information or low-frequency methods.
- **Expectation management:** Every message includes “Slots are first-come, first-served. We do not reserve or guarantee appointments.”
- **Technical reliability:** Human oversight on all high-priority alerts.
- **Competition:** Differentiate via UAE-local support, document pre-screening, and brand trust (Eshaare fox).

### Tech Stack Recommendation
- Bot: Python + aiogram 3.x (or python-telegram-bot)
- Database: PostgreSQL or Supabase (already familiar)
- Hosting: Railway / Render / VPS
- Notifications: Telegram Bot API
- Optional: Redis for rate limiting

---
*This design prioritises compliance, client trust, and Eshaare’s existing strengths in human-assisted visa preparation.*
