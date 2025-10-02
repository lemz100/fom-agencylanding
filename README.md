# Frontend Mentor - Sunnyside agency landing page solution

This is a solution to the [Sunnyside agency landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/sunnyside-agency-landing-page-7yVs3B6ef). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page

### Links

- Live Site URL: [https://gleaming-croissant-848d0f.netlify.app/](https://gleaming-croissant-848d0f.netlify.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned
```css
.cont1 {
    display: flex;
    flex-direction: column;
    padding: 2rem 1.5rem;
    position: relative;
    height: clamp(538px, calc(538px + (800 - 538) * ((100vw - 320px) / (768 - 320))), 800px);
}
```

** Used the clamp function that:
    Takes the minimum height (538px in this case for the mobile sized first container)
    Takes a calculation of:
        1(538px + (800 - 538) * (2(100vw - 320px) / 3(768 - 320)))
        Gets the 1(maximum height of container), 2(difference between the current viewport and minimum viewport size) and 3(range of the next screen size and current screen size), to calculate a scaling factor for how much the height will size based on the widths.
    -Works well to create gradual responsive resizing of the images/containers.

```jsx
<TestimonialCard
    author={testimonials[0].author}
    image={testimonials[0].img}
    testimonial={testimonials[0].testimonial}
    role={testimonials[0].role}
/>
<TestimonialCard
    author={testimonials[1].author}
    image={testimonials[1].img}
    testimonial={testimonials[1].testimonial}
    role={testimonials[1].role}
/>
<TestimonialCard
    author={testimonials[2].author}
    image={testimonials[2].img}
    testimonial={testimonials[2].testimonial}
    role={testimonials[2].role}
/>

function TestimonialCard({ author, image, role, testimonial }) { }
```
** Using props instead of duplicating and overloading information, keeps the data integral and organised.

### Continued development

Continue learning new responsive design techniques and more prop/state handling

## Author

- Frontend Mentor - [@lemz100](https://www.frontendmentor.io/profile/lemz100)