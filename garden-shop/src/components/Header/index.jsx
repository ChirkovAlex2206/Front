import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import styles from './Header.module.css';

const Header = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.nav}>
          <Link to="/" className={styles.logo}>🌿 GardenShop</Link>
          <nav className={styles.links}>
            <Link to="/">Main Page</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/products">All products</Link>
          </nav>
          <Link to="/cart" className={styles.cart}>
            🛒 Cart ({totalCount})
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;