import logo from '@/assets/images/logo.svg';
import styles from '@/styles/Navbar.module.css';

function Navbar() {

  return (
    <section className={styles.desktop}>
        <img src={logo} alt="logo" className={styles.logo} />
        <nav className={styles.navbar}>
            <p className='tp10'>About</p>
            <p className='tp10'>Services</p>
            <p className="tp10">Projects</p>
            <button className={`${styles.contactBtn} tp8`}>Contact</button>
        </nav>
    </section>
  );
}

export default Navbar
