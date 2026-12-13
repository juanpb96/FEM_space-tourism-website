# Frontend Mentor - Space tourism website solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-gRWj1URZ3). Frontend Mentor challenges help you improve your coding skills by building realistic projects!

I loved this challenge because I'm fascinated by space exploration. I wanted to test my skills by animating things in a special way, which led me to include Framer Motion in the project to learn more about animation and to bring subtle details to life.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page
- View each page and be able to toggle between the tabs to see new information

Beyond the challenge, I also added:

- Content served by my own backend ([FEM Space Tourism Backend](https://github.com/juanpb96/FEM_space-tourism-backend)), with a custom front-end cache that shows the local data instantly and replaces it with the API data once it arrives, so the pages always load fast
- A badge that lets the user know when the page is showing fallback data because the backend is slow or unavailable
- Animated transitions between the inactive and active content (destinations, crew members and technologies) that follow the navigation direction and respect the user's reduced motion preference
- A custom 404 page

### Screenshot

![Home page on desktop and mobile](./readme-assets/home.webp)
![Destination page on desktop and mobile](./readme-assets/destination.webp)

### Links

<!-- TODO: Uncomment and add the link once the project gets posted on FEM
- [Frontend Mentor Solution](https://www.frontendmentor.io/solutions/...)
-->
- [Live Site](https://juanbonilla.me/FEM_space-tourism-website/)
- [Storybook](https://main--64dab980eb45ff00c1a40167.chromatic.com)

## My process

### Built with

**App**
- [React 19](https://react.dev/) - JS library
- [TypeScript](https://www.typescriptlang.org/) - JavaScript with syntax for types
- [Vite](https://vite.dev/) - Build tool and dev server
- [React Router](https://reactrouter.com) - Client-side routing
- [Framer Motion](https://motion.dev/) - Animation library

**Structure and styling**
- Semantic HTML5 markup
- Mobile-first workflow
- [Sass](https://sass-lang.com/) (SCSS) - Variables and mixins

**Data**
- [FEM Space Tourism Backend](https://github.com/juanpb96/FEM_space-tourism-backend) - My own REST API, hosted on Render

**Testing**
- [Jest](https://jestjs.io/) - Unit tests for services and hooks
- [Storybook](https://storybook.js.org/) - Build UI components in isolation, with interaction and accessibility tests
- [Chromatic](https://www.chromatic.com/) - Visual testing and Storybook hosting

**CI/CD**
- [GitHub Actions](https://docs.github.com/en/actions) - Tests, lint and build on every PR, deploy to GitHub Pages on `main`

### What I learned

#### Layout animations instead of manual calculations

At first, I animated the bar under the active pagination option with complex calculations of each option's position. They were inefficient and caused unwanted behavior when the screen size changed. Later, I found out that Motion already had a better and more natural way to solve this: layout animations. I replaced my calculations with that approach, where the bar is only rendered for the active option and the `layoutId` attribute lets Motion know it's the same element, so it animates it from the previous option to the new one. What I thought could only be solved with complex math turned out to be a few lines of code, and I could apply the same solution to every component with this kind of pagination.

```tsx
<button type="button" onClick={() => setActivePageIndex(index)} aria-pressed={isActive}>
  {page}
  {isActive && (
    <motion.span layoutId="destination-bar" className={styles["bar"]} />
  )}
</button>
```

#### A custom cache with fallback data

I got interested in caching after working on projects that used it in a more complex and advanced way. I wanted my app to respond fast to the user, getting the data from a backend while keeping a copy of the most important information on the front end. The free tier of Render, where my backend is hosted, makes the server sleep when it's not used, and the first request can take a few minutes while it starts again. So, the app shows the local data right away and replaces it with the API data once it arrives. This approach also keeps the app working if Render changes its policies or my server goes down. Even though the data is small and simple, this exercise helped me understand concepts I wouldn't have understood otherwise, and made me more aware of keeping my app available.

```ts
// The cache starts with the local data (data.json)...
private initializeCacheFromJSON(): void {
  for (const [key, value] of Object.entries(jsonData)) {
    this.cache.set(key as Pages, value);
  }
}

// ...and replaces it once the API responds
public async updatePageDataFromApi<T extends Pages>(name: Pages): Promise<void> {
  // ...
  const data: SpaceTourismData[T] = await getPageData();

  this.cache.set(name, data);
  this.pageDataUpdates.set(name, { status: "success" });
  this.notifyListeners();
  // If the request fails, the local data stays in the cache
}
```

#### Linking pending work to issues

To keep my focus on the key features, I left comments linked to GitHub issues for less urgent improvements, so I could come back to them later as technical debt:

```ts
// TODO: Use barrel exports for page components - Issue #50
```

Thanks to this, those tasks weren't forgotten, and with the help of AI they were fixed later, leaving a cleaner code base ready to scale or for a new version: duplicated code was centralized, code was refactored to solve problems in a simpler way, and the way was cleared for future upgrades of the technologies I use. It also helped me avoid rework, using my own judgment to leave some changes pending when they would conflict with a bigger task, such as upgrading Storybook from 9 to 11.

### Continued development

- **Animation and interaction design** - I believe that attractive interactions make users remember the sites they visit, and that a unique aesthetic helps clients feel even more identified with their brands. This project showed me how many possibilities there are in this field, and I want to keep growing here, creating memorable experiences without losing accessibility, like respecting the user's reduced motion preference. Exploring 3D models with Three.js ([#97](https://github.com/juanpb96/FEM_space-tourism-website/issues/97)) is one of my next steps.
- **AI-assisted development** - I want to use AI to build backends while also understanding the reasons behind each implementation, so I can learn about that world step by step. It's my way to start in full-stack development without losing my focus on the front end, which is what I'm most interested in, and it would allow me to build products from start to finish. I'm also curious about how to work effectively with AI as a code base grows, and how to make the most of the resources I have.
- **Meaningful tests** - I see useful tests as the key to working with AI safely. Instead of a sea of tests that add little value, I want to focus on visual tests that keep the UI consistent on every change before merging, catching side effects in changes that looked harmless, and end-to-end tests that reproduce the key user journeys of the business.

### Useful resources

- [The Joy of React](https://courses.joshwcomeau.com/joy-of-react) - Josh W. Comeau's course, where I learned most of what I applied in this project, including layout animations, shared layouts and accessible animations with Motion.
- [Accessible animations in React](https://www.joshwcomeau.com/react/prefers-reduced-motion/) - A great explanation of the `prefers-reduced-motion` media query and how to respect it in React.
- [Motion accessibility guide](https://www.framer.com/motion/guide-accessibility/) - How to make Motion animations accessible, which helped me apply the reduced motion preference across the app.
- [Clickable area](https://ishadeed.com/article/clickable-area/) - Ahmad Shadeed's article on how to size the clickable area of interactive elements, which I used for the usability enhancements.
- [Hamburgers](https://jonsuh.com/hamburgers/) - Jonathan Suh's animated hamburger menus, my inspiration for the mobile menu button.
- [React Router URLs don't work when refreshing](https://stackoverflow.com/questions/27928372/react-router-urls-dont-work-when-refreshing-or-writing-manually/36623117#36623117) - An amazing explanation of server-side vs client-side routing.
- [Deploying a React.js SPA app to GitHub Pages](https://medium.com/@itspaulolimahimself/deploying-a-react-js-spa-app-to-github-pages-58ddaa2897a3) - The workaround I followed to make client-side routing work on GitHub Pages.
- [Stop mocking fetch](https://kentcdodds.com/blog/stop-mocking-fetch) - Kent C. Dodds' article on how to test code that makes API calls.

## Author

- Website - [juanbonilla.me](https://juanbonilla.me/)
- Frontend Mentor - [@juanpb96](https://www.frontendmentor.io/profile/juanpb96)
- LinkedIn - [Juan Bonilla](https://www.linkedin.com/in/juanpablobonilla/)

## Acknowledgments

- [Josh W. Comeau](https://www.joshwcomeau.com/) - His course [The Joy of React](https://courses.joshwcomeau.com/joy-of-react) helped me a lot during most of the hands-on development of this project, and its section on animations with Motion allowed me to get rid of the cumbersome calculations that didn't work well with the responsive layout.
- 404 page background: Photo taken by [eduardo rosal](https://unsplash.com/es/@eduardorosal) on [Unsplash](https://unsplash.com/es/fotos/cielo-azul-con-estrellas-durante-la-noche-21Q8MadVbRU).
