# Animals vs. Plastic

**Live site:** https://animals-vs-plastic.kattsyna.workers.dev

Animals vs. Plastic is a responsive multi-page website about how plastic pollution harms ocean animals and what people can do to help. It was built as a student project for a GCC Web Development class using plain HTML, CSS, and JavaScript — no frameworks and no build step.

## About the Project

The site explains the problem through statistics, the history of plastic, frequently asked questions, and practical everyday choices. It also includes an interactive pledge, cited sources, and links to established nonprofit organizations working to protect the ocean.

Animals vs. Plastic is an educational student project, not a charity or a real organization. The site does not collect donations or payment information. Its Donate page links visitors to the official donation pages of Ocean Conservancy and The 5 Gyres Institute.

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- One shared `styles.css` file
- One shared `script.js` file
- Responsive layouts for desktop and mobile
- Cloudflare deployment from the `main` branch

## Pages

| Page | File | Status |
| --- | --- | --- |
| Home | `index.html` | Built |
| About | `about.html` | Built |
| Contact | `contact.html` | Built |
| Copyrights | `copyrights.html` | Built |
| History | `history.html` | Built |
| FAQ | `faq.html` | Built |
| Donate | `donate.html` | Built |
| Contract Addendum | `contract.html` | Built |

## Features

- Responsive header with a mobile hamburger menu
- Animated rising bubbles in the home-page hero
- Plastic-pollution statistics with cited sources
- Interactive pledge counter saved in the visitor's browser with `localStorage`
- Accessible FAQ accordion with one answer open at a time
- Footer email validation
- Contact-form validation in the browser
- Timeline covering the history of plastic from Bakelite to the modern ocean-plastic crisis
- Credits, sources, and a boilerplate contract addendum prepared for professional-practice coursework
- Donation links to legitimate nonprofit organizations; no payments are collected by this site

## Project Structure

```text
animals-vs-plastic/
├── index.html
├── about.html
├── contact.html
├── copyrights.html
├── history.html
├── faq.html
├── donate.html
├── contract.html
├── styles.css
├── script.js
├── images/
└── README.md
```

## Run Locally

Clone the repository and open `index.html` in a browser, or serve the folder with a local development server such as the VS Code Live Server extension.

```bash
git clone https://github.com/prostodiva/animals-vs-plastic.git
cd animals-vs-plastic
```

No package installation or build command is required.

## Deployment

Pushes to the `main` branch automatically redeploy the live site:

https://animals-vs-plastic.kattsyna.workers.dev

## Privacy and Security Notes

The contact and footer forms are front-end class demonstrations. They validate input in the browser but do not send or store messages, and the site has no backend or database. The pledge count is stored only in the visitor's own browser using `localStorage`.

## Author

**Margarita Kattsyna**

- GitHub: https://github.com/prostodiva
- LinkedIn: https://www.linkedin.com/in/margarita-kattsyna/
