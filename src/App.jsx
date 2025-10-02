import './App.css';
import MobileNavbar from './components/MobileNavbar';
import Menu from './components/Menu';
import Navbar from './components/Navbar';
import arrowImg from './assets/images/icon-arrow-down.svg'
import images from './utils/importImages'; /** Imports all 9 image pairs. */
import ButtonYellow from './components/ButtonYellow';
import ButtonRed from './components/ButtonRed';
import emilyImg from './assets/images/image-emily.jpg';
import jennieImg from './assets/images/image-jennie.jpg';
import thomasImg from './assets/images/image-thomas.jpg';
import { useState } from 'react';
import Footer from './components/Footer';
import TestimonialCard from './components/TestimonialCard';

const testimonials = [
  {
    author: 'Emily R.',
    role: 'Marketing Director',
    testimonial: 'We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit.',
    img: emilyImg
  },
  {
    author: 'Thomas S.',
    role: 'Chief Operating Officer',
    testimonial: 'Sunnyside’s enthusiasm coupled with their keen interest in our brand’s success made it a satisfying and enjoyable experience.',
    img: thomasImg
  },
  {
    author: 'Jennie F.',
    role: 'Business Owner',
    testimonial: 'Incredible end result! Our sales increased over 400% when we worked with Sunnyside. Highly recommended!',
    img: jennieImg
  }
];
function App() {
  const [dropped, setDrop] = useState(false);
  console.log(images[0].mobile);
  function handleDrop() {
    setDrop(prev => !prev);
  }

  return (
    <>
    <header className='cont1'>
        <picture>
          <source media="(min-width: 768px)" srcSet={images[5].desktop} />
          <img src={images[5].mobile} alt="header" />
        </picture>
      <div className="content">
        <MobileNavbar handleDrop={handleDrop} />
        <Navbar />
        <Menu dropped={dropped} />
        <span className="main">
          <p className='title tp2'>We are creatives</p>
          <img src={arrowImg} alt="arrow" />
        </span>
      </div>
    </header>
    <section className="cont2">
      <picture>
        <source media="(min-width: 768px)" srcSet={images[8].desktop} />
        <img src={images[8].mobile} alt="transform" />
      </picture>
      <article className="text-container">
        <div className="content">
          <p className="title tp4">Transform your brand</p>
          <p className="desc tp10">We are a full-service creative agency specializing in helping brands grow fast. Engage your clients through compelling visuals that do most of the marketing for you.</p>
          <ButtonYellow />
        </div>
      </article>
    </section>
    <section className="cont3">
      <picture>
        <source media="(min-width: 768px)" srcSet={images[7].desktop} />
        <img src={images[7].mobile} alt="stand out" />
      </picture>
      <article className="text-container">
        <div className="content">
          <p className="title tp4">Stand out to the right audience</p>
          <p className="desc tp10">Using a collaborative formula of designers, researchers, photographers, videographers, and copywriters, we’ll build and extend your brand in digital places.</p>
          <ButtonRed />
        </div>
      </article>
    </section>
    <section className="service-sec">
      <section className="cont4">
        <picture>
          <source media="(min-width: 425px)" srcSet={images[4].desktop} />
          <img src={images[4].mobile} alt="graphic design" />
        </picture>
        <span className="content">
          <p className="title tp5">Graphic design</p>
          <p className="desc tp11">Great design makes you memorable. We deliver artwork that underscores your brand message and captures potential clients’ attention.</p>
        </span>
      </section>
      <section className="cont5">
        <picture>
          <source media="(min-width: 425px)" srcSet={images[6].desktop} />
          <img src={images[6].mobile} alt="photography" />
        </picture>
        <span className="content">
          <p className="title tp5">Photography</p>
          <p className="desc tp11">Increase your credibility by getting the most stunning, high-quality photos that improve your business image.</p>
        </span>
      </section>
    </section>
    <section className="testimonials-cont">
      <p className="heading tp6">Client testimonials</p>
      <section className="content">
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
      </section>
    </section>
    <section className="img-grid">
        <picture>
          <source media="(min-width: 768px)" srcSet={images[1].desktop} />
          <img src={images[1].mobile} alt="header" />
        </picture>
        <picture>
          <source media="(min-width: 768px)" srcSet={images[2].desktop} />
          <img src={images[2].mobile} alt="header" />
        </picture>
        <picture>
          <source media="(min-width: 768px)" srcSet={images[0].desktop} />
          <img src={images[0].mobile} alt="header" />
        </picture>
        <picture>
          <source media="(min-width: 768px)" srcSet={images[3].desktop} />
          <img src={images[3].mobile} alt="header" />
        </picture>
    </section>
    <Footer />
    </>
  );
}

export default App
