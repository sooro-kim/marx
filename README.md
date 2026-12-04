# Karl Marx

A static website on Karl Marx (1818–1883), Build 5 for a History of Economic Thought course: value and surplus value,
the working day, the transformation of values into prices of production, the falling rate of profit, the reserve army,
crises between the two departments of production, and alienation.
Content is drawn from E. K. Hunt & Mark Lautzenheiser, *History of Economic Thought: A Critical Perspective* (3rd ed., 2011), ch. 9.

The site follows the format of the Mill site (Build 4) with an iron and scarlet theme. Colours keep one meaning everywhere:
constant capital c is steel, variable capital v (wages) is green, surplus value s is scarlet, prices and profit are amber.
As before, nothing can be skimmed: every page holds its content behind questions the visitor must answer, and the games
unlock in order.

## Pages

| Page | File | How the visitor earns it |
|---|---|---|
| Home | `index.html` | A first-guess question (can a fairly paid worker still yield a profit?), revisited after game i, and the visitor's ledger of seals |
| About | `about.html` | Five chapters; each opens after a question on the one before |
| Key Ideas | `ideas.html` | Ten ideas; each opens only after its puzzle is solved (five are numeric) |
| Timeline | `timeline.html` | Put events in order (no dates shown); then the year slider, 1811–1883, opens |
| Critics & Legacy | `critics.html` | Name the doctrine of Marx's each of twelve thinkers shaped, attacked, or carried on |
| Quotes | `quotes.html` | Finish fourteen of his sentences by reasoning from the theory |
| Model | `model.html` | The working day, the rate of profit, and the transformation table; three tasks |
| Play and Learn | `play.html`, `games/` | Four games in order, then the Examination |
| Sources | `sources.html` | |

Games: `day.html` (The Working Day), `price.html` (The Price of Production), `rate.html` (The Falling Rate of Profit),
`schemes.html` (Two Departments), `exam.html` (The Examination: fresh random numbers each attempt, with a certificate).

Shared files: `css/style.css`; `js/site.js` (header, footer, the Ledger of progress, page locks); `js/learn.js` (answer-first
question blocks); `js/econ.js` (the models used by the Model page, the games, and the Examination).

The models are simplified, stated versions of Marx's arguments. Three sets of numbers are not ours: Hunt's example of
4 hours of necessary labour in a 10-hour day; Marx's five industries from *Capital*, vol. 3 (Hunt's Tables 9.1 and 9.2);
and Marx's schema of simple reproduction from *Capital*, vol. 2, ch. 20 (Department I 4000c + 1000v + 1000s,
Department II 2000c + 500v + 500s), which is not in Hunt.

Progress is kept in the visitor's browser (`localStorage`). For a class demonstration, add `?presenter` to any URL to open every
lock for that browser tab.

The site was built with Claude, an AI coding agent made by Anthropic, under the student's direction.

## Run locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Images

All images come from Wikimedia Commons; all are public domain except the Malthus portrait (CC BY 4.0). Full credits are on `sources.html`.
