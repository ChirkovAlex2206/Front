import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductsByCategory } from '../../store/slices/productsSlice';
import ProductCard from '../../components/ProductCard';
import styles from './CategoryPage.module.css';

const CategoryProductsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const products = useSelector(state => state.products.list);

  useEffect(() => {
    dispatch(getProductsByCategory(id));
  }, [dispatch, id]);

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <h2>Товары категории</h2>
      <div className={styles.grid}>
        {products.map(prod => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </div>
  );
};

export default CategoryProductsPage;