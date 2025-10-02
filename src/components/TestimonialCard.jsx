import styles from '@/styles/TestimonialCard.module.css';

function TestimonialCard({ author, image, role, testimonial }) {

  return (
    <section className={styles.testimonialCard}>
        <article className={styles.content}>
            <img src={image} alt="author image" />
            <p className={`${styles.testimonial} tp10`}>{testimonial}</p>
        </article>
        <span className={styles.authorInfo}>
            <p className={`${styles.author} tp7`}>{author}</p>
            <p className={`${styles.role} tp12`}>{role}</p>
        </span>
    </section>
  );
}

export default TestimonialCard
