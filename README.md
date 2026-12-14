# The Digital Pasal

Demo online store for Nepal, built with React, TanStack Start and Tailwind CSS.
Cart, wishlist, accounts and orders are stored in the browser. No real payments are taken.

## Run

    npm install
    npm run dev

## Build

    npm run build
    npm start


Copy `.env.example` to `.env`, add your IDs and restart.

- Google: create an OAuth "Web application" client in Google Cloud Console and add
  `http://localhost:5173` (and your live address) to the authorised JavaScript origins.

This signs the visitor in on the browser only. A real store must also verify the login on a server.

## Folders

    public/images/         product and banner images
    src/components/auth    login layout and social sign-in
    src/components/common  pagination, newsletter, page helpers
    src/components/home    home page sections
    src/components/layout  header, footer, logo
    src/components/product product card, listing, slider
    src/components/ui      dialog, accordion, toast
    src/context            cart, wishlist, account state
    src/data               product catalogue
    src/lib                pricing, pagination, storage
    src/routes             one file per page
    src/test               tests

## Demo login

- Demo account: `roshan@example.com` / `Demo1234` (click "Fill demo details" on the login page).
- Any valid email and a password of 8+ characters with a letter and a number also signs in.
- Sign up at `/register` to create a demo profile; it is kept in this browser.
- Demo only: passwords are not checked or stored, so do not use a real password.
