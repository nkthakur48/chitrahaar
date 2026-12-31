# चित्रहार (Chitrahaar)

A Hindi "guess the film from its dialogues and songs" quiz, made for a family WhatsApp group on New Year's Eve.
Named after the Doordarshan show many of us grew up with.

**Play:** https://nkthakur48.github.io/chitrahaar/

![चित्रहार](og.jpg)

- 5 dialogues then 5 songs per round, mostly from Hindi films of the 70s, 80s and 90s
- Fireworks for right answers
- A score card image to share on WhatsApp or save
- No login. An optional family leaderboard is stored in a Google Sheet; names and scores sent to it are visible to anyone who plays

## Leaderboard

1. Create a Google Sheet and open Extensions → Apps Script.
2. Paste in `leaderboard.gs`.
3. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**.
4. Put the web app URL in `BOARD` in `index.html`.

Only each name's first try counts. Delete a row in the sheet to remove an entry.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a dialogue or song

Add one line to the `D` (dialogue) or `S` (song) array in `index.html`:

```js
["डायलॉग या गाने की पंक्ति", "फ़िल्म", "किसने बोला या गाया", साल],
```

Each film appears only once per array, and the line must not contain the film's name.
