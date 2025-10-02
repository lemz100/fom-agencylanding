import logo from '@/assets/images/logo.svg';
import menuImg from '@/assets/images/icon-hamburger.svg';
import styles from '@/styles/Navbar.module.css';

function MobileNavbar({ handleDrop }) {

  return (
    <nav className={styles.mobile}>
      <img src={logo} alt="logo" className={styles.logo} />
      <img src={menuImg} alt="menu closed" onClick={handleDrop}/>
    </nav>
  );
}

export default MobileNavbar
