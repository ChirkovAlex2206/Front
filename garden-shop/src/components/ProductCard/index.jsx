import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCart } from '../../store/slices/cartSlice';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { id, title, price, image, discont_price } = product;

  return (
    <div className={styles.card}>
      {discont_price && <div className={styles.badge}>Sale</div>}
      <Link to={`/product/${id}`}>
        {/* Обратите внимание: путь к картинке может отличаться в зависимости от бэкенда */}
        <img src={`http://localhost:3333${image}`} alt={title} className={styles.image} />
      </Link>
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.prices}>
          {discont_price ? (
            <>
              <span className={styles.newPrice}>${discont_price}</span>
              <span className={styles.oldPrice}>${price}</span>
            </>
          ) : (
            <span className={styles.price}>${price}</span>
          )}
        </div>
        <button className={styles.btn} onClick={() => dispatch(addToCart(product))}>
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;