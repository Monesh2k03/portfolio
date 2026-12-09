# Monesh Portfolio

A React portfolio built with Vite, MUI, GSAP ScrollTrigger, and Lenis smooth scrolling.

## Profile content

Edit [`src/constants/personalData.js`](./src/constants/personalData.js) to update the profile. Personal details are grouped under `profile`; work history, skills, education, and training are arrays so entries can be added without changing section rendering.

The theme switch cycles through system, light, and dark preferences. The preference is saved in `localStorage`; system mode follows the operating system's appearance setting.

The portfolio uses a responsive editorial layout with a straightforward introduction, work history, skills, education, and direct contact links. Syne display typography, DM Sans body text, a violet-and-ink color system, and consistent card treatments define the visual style. The top navigation condenses into a blurred glass bar while scrolling, and the hero portrait responds subtly to mouse movement. Motion effects respect the operating system's reduced-motion preference. Scrollbars are hidden while scrolling remains enabled.

## Development

```sh
npm install
npm run dev
```

Run the production build and lint checks with:

```sh
npm run build
npm run lint
```

