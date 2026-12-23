import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById } from '../../store/slices/productsSlice';
import { addToCart } from '../../store/slices/cartSlice';
import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector(state => state.products.currentProduct);

  useEffect(() => {
    dispatch(getProductById(id));
  }, [dispatch, id]);

  if (!product) return <div className="container" style={{ padding: '40px' }}>Loading...</div>;

  return (
    <div className={`container ${styles.productWrapper}`}>
      <img src={`http://localhost:3333${product.image}`} alt={product.title} className={styles.image} />
      <div className={styles.info}>
        <h1>{product.title}</h1>
        <div className={styles.priceBlock}>
          <h2 className={styles.price}>${product.discont_price || product.price}</h2>
          {product.discont_price && <span className={styles.oldPrice}>${product.price}</span>}
        </div>
        <p className={styles.description}>{product.description}</p>
        <button 
          onClick={() => dispatch(addToCart(product))}
          className={styles.btn}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductPage;