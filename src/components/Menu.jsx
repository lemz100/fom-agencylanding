import styles from '@/styles/Menu.module.css';

function Menu ({ dropped }) {

  return (
    <div className={`menu ${dropped ? "visible" : ""}`}>
        <div className={styles.clip}></div>
        <div className={styles.menuList}>
            <p className={`${styles.link} tp9`}>About</p>
            <p className={`${styles.link} tp9`}>Services</p>
            <p className={`${styles.link} tp9`}>Projects</p>
            <button className={`${styles.contactBtn} tp8`}>Contact</button>
        </div>
    </div>
  );
}

export default Menu
