# चित्रहार (Chitrahaar)

A Hindi "guess the film from its dialogue" quiz, made for a family WhatsApp group on New Year's Eve.
Named after the Doordarshan show many of us grew up with.

**Play:** https://nkthakur48.github.io/chitrahaar/

![चित्रहार](og.jpg)

- 10 questions per round, mostly from Hindi films of the 70s, 80s and 90s
- Fireworks for right answers
- A score card image to share on WhatsApp or save
- No login and no backend; everything runs in the browser

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Add a dialogue

Add one line to the `D` array in `index.html`:

```js
["डायलॉग", "फ़िल्म", "किसने बोला", साल],
```

Each film appears only once, and the dialogue must not contain the film's name.
