# MoneyView Design Prototype

Interactive UI/UX prototype for the MoneyView teardown recommendation:
an active-borrower top-up eligibility advisor.

## Prototype Goal

Let a reviewer click through the feature like a real borrower:

- See the top-up path on the active-loan home screen.
- Understand why the borrower is eligible.
- Adjust top-up amount and tenure.
- Review EMI impact, fees, expiry, and consent.
- See support-safe reason explanations.
- Complete the dummy acceptance flow.

## Local URL

Run the portfolio server from `portfolioProject`:

```bash
python3 -m http.server 5127
```

Then open:

```text
http://localhost:5127/MoneyView-Design/
```

## Structure

```text
MoneyView-Design/
  index.html
  README.md
  assets/
  src/
    app.js
    styles.css
  docs/
```

## Design Notes

- Mobile app is the primary surface because MoneyView is borrower-facing.
- Desktop and tablet views preserve the mobile product frame while adding PM context.
- Uses MoneyView green, product-logo asset, responsible credit language, and explicit reason-code simulation.
