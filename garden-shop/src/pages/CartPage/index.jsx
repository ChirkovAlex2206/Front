import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { removeFromCart, decrementQuantity, addToCart, clearCart } from '../../store/slices/cartSlice';
import { sendOrderRequest } from '../../api';
import styles from './CartPage.module.css';

const CartPage = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();
  const { register, handleSubmit, reset } = useForm();

  const totalPrice = cartItems.reduce((acc, item) => acc + (item.discont_price || item.price) * item.quantity, 0);

  const onSubmitOrder = async (data) => {
    const orderData = { ...data, cart: cartItems };
    try {
      await sendOrderRequest(orderData);
      alert('Заказ успешно оформлен!');
      dispatch(clearCart());
      reset();
    } catch (e) {
      alert('Ошибка при оформлении заказа. Проверьте бэкенд.');
    }
  };

  if (cartItems.length === 0) {
    return <div className="container" style={{ padding: '40px' }}><h2>Корзина пуста</h2></div>;
  }

  return (
    <div className={`container ${styles.wrapper}`}>
      <div className={styles.itemsList}>
        <h2>Корзина</h2>
        {cartItems.map(item => (
          <div key={item.id} className={styles.item}>
            <img src={`http://localhost:3333${item.image}`} alt={item.title} className={styles.image} />
            <div className={styles.itemInfo}>
              <h4>{item.title}</h4>
              <p>${item.discont_price || item.price}</p>
            </div>
            <div className={styles.controls}>
              <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => dispatch(addToCart(item))}>+</button>
            </div>
            <button className={styles.removeBtn} onClick={() => dispatch(removeFromCart(item.id))}>✕</button>
          </div>
        ))}
        <h3 className={styles.total}>Итого: ${totalPrice}</h3>
      </div>

      <div className={styles.checkout}>
        <h3>Оформление заказа</h3>
        <form onSubmit={handleSubmit(onSubmitOrder)} className={styles.form}>
          <input {...register("name", { required: true })} placeholder="Ваше имя" />
          <input {...register("phone", { required: true })} placeholder="Телефон" />
          <input {...register("email", { required: true })} placeholder="Email" />
          <button type="submit" className={styles.submitBtn}>Оформить заказ</button>
        </form>
      </div>
    </div>
  );
};

export default CartPage;