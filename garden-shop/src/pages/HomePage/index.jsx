import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import { getCategories } from '../../store/slices/categoriesSlice';
import { getAllProducts } from '../../store/slices/productsSlice';
import { sendSaleRequest } from '../../api';
import ProductCard from '../../components/ProductCard';
import styles from './HomePage.module.css';

const HomePage = () => {
  const dispatch = useDispatch();
  const { list: categories } = useSelector(state => state.categories);
  const { list: products } = useSelector(state => state.products);
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    dispatch(getCategories());
    dispatch(getAllProducts());
  }, [dispatch]);

  const onSaleSubmit = async (data) => {
    try {
      await sendSaleRequest(data);
      alert('Скидка оформлена! Проверьте почту.');
      reset();
    } catch (e) {
      alert('Ошибка отправки. Проверьте, запущен ли бэкенд.');
    }
  };

  return (
    <div className={styles.home}>
      <section className={styles.banner}>
        <div className="container">
          <h1>Discounts on Products!</h1>
        </div>
      </section>

      <section className={styles.saleSection}>
        <div className="container">
          <div className={styles.saleBox}>
            <h2>5% off on the first order</h2>
            <form onSubmit={handleSubmit(onSaleSubmit)} className={styles.form}>
              <input {...register("name", { required: true })} placeholder="Name" />
              <input {...register("phone", { required: true })} placeholder="Phone number" />
              <input {...register("email", { required: true })} placeholder="Email" />
              <button type="submit">Get a discount</button>
            </form>
          </div>
        </div>
      </section>

      <section className={styles.categories}>
        <div className="container">
          <h2>Categories</h2>
          <div className={styles.categoryGrid}>
            {categories.map(cat => (
              <Link to={`/categories/${cat.id}`} key={cat.id} className={styles.categoryCard}>
                <img src={`http://localhost:3333${cat.image}`} alt={cat.title} />
                <p>{cat.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.products}>
        <div className="container">
          <h2>All Products</h2>
          <div className={styles.productGrid}>
            {products.slice(0, 4).map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;