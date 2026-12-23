import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <h2>Contact</h2>
        <div className={styles.grid}>
          <div className={styles.info}>
            <p><strong>Phone:</strong></p>
            <p>+7 (499) 350-66-04</p>
          </div>
          <div className={styles.info}>
            <p><strong>Socials:</strong></p>
            <p>📷 🐦</p>
          </div>
          <div className={styles.info}>
            <p><strong>Address:</strong></p>
            <p>Dubininskaya Ulitsa, 96, Moscow, Russia, 115093</p>
          </div>
          <div className={styles.info}>
            <p><strong>Working Hours:</strong></p>
            <p>24 hours a day</p>
          </div>
        </div>
        {/* Заглушка вместо карты */}
        <div className={styles.map}>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2246.271493847955!2d37.6318941!3d55.7222567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x414ab522bd3b0479%3A0xc4b2f6f6e7d5e3e1!2z0JTQvtCx0YDQuNC90LjQvdGB0LrQsNGPINGD0LsuLCA5Niwg0JzQvtGB0LrQstCwLCDQoNC-0YHRgdC40Y8sIDExNTA5Mw!5e0!3m2!1sen!2sru!4v1700000000000!5m2!1sen!2sru" 
            width="100%" 
            height="300" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="map"
          ></iframe>
        </div>
      </div>
    </footer>
  );
};

export default Footer;