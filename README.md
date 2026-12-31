# Jadoo travel landing page

A travel agency homepage built with React, Vite, and Tailwind CSS. Visitors can browse destination cards, read the booking steps, and see testimonials and partner logos.

## Run locally

Use Node.js 22.12 or newer and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to generate the production files in `dist/` and `npm run preview` to inspect that build locally.

## Explore the page

Scroll from the [hero](src/Components/HeroSection.jsx) through the [destination cards](src/Components/Destination/Destination.jsx) and [booking guide](src/Components/Booking.jsx). Try a narrow browser window to inspect the layout. The [subscription form](src/Components/Contact.jsx) is a visual prototype.

[App.jsx](src/App.jsx) defines the order of the sections. Edit [destination data](src/Components/Destination/data.js) or [testimonials](src/Components/Testimonial/data.js) to change the cards. Some components use direct `src/assets/` paths. Check those images in the production preview before publishing.
