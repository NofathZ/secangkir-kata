# SAFEGUARDING.md

Rules for readings that touch suicide, self-harm, depression, or crisis. They apply before any such reading is published.

## 1. Principles

- This is a place to reflect, not treatment. Never present a reading as a substitute for professional help.
- Acknowledge pain first. Do not minimise, rush, or promise that things will be fine.
- Never describe methods, means, places, or timing. Never glorify or romanticise suicide or self-harm.
- Do not frame survival as an obligation or a debt to others. Prefer "you are not alone" over "you must".
- A quote that mentions death or suicide is only used when the surrounding reflection is clearly life-affirming and the quote stays within the excerpt cap.
- Do not diagnose or label the reader (no "you have depression").

## 2. Required for sensitive readings

A reading is sensitive if its topics or source text deal with suicide, self-harm, or severe depression. Before publishing:

1. The reviewer confirms none of the rules in section 1 are broken.
2. The reading page shows the crisis note (Healing119 and emergency guidance) near the end.
3. The reading's `rightsStatus` and excerpt length are validated as usual.

## 3. Crisis resources (Indonesia)

Keep this list in sync with `messages/id.json` (`disclaimerPage.crisisBody`).

- **Healing119** (Kementerian Kesehatan): call 119 then extension 8, or use healing119.id. Free. It is psychological first aid, not long-term therapy. Confirm operating hours on the official site before stating them in the UI.
- **Immediate danger:** go to the nearest IGD (emergency room) or contact a trusted person right away.
- **Information, not crisis support:** Into The Light Indonesia (intothelightid.org) for education about suicide prevention. Do not present it as a crisis line unless that service is confirmed again.

Re-verify these contacts before every public release and whenever the UI text changes.

## 4. Product behaviour

- Search must never rank or suggest content that describes methods.
- If search later detects crisis-related wording, show the crisis note above the results instead of only readings.
- No user content is stored for search, so none can be exposed.

## 5. Open items

- Decide where the crisis note appears on sensitive reading pages (inline block or a fixed footer note).
- Write the crisis-aware search behaviour in section 4 into tests once the search wording list exists.
