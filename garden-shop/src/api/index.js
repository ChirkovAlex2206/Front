const BASE_URL = 'http://localhost:3333';

export const fetchCategories = async () => {
  const res = await fetch(`${BASE_URL}/categories/all`);
  if (!res.ok) throw new Error('Ошибка загрузки категорий');
  return res.json();
};

export const fetchProductsByCategory = async (id) => {
  const res = await fetch(`${BASE_URL}/categories/${id}`);
  if (!res.ok) throw new Error('Ошибка загрузки продуктов категории');
  return res.json();
};

export const fetchAllProducts = async () => {
  const res = await fetch(`${BASE_URL}/products/all`);
  if (!res.ok) throw new Error('Ошибка загрузки продуктов');
  return res.json();
};

export const fetchProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  if (!res.ok) throw new Error('Ошибка загрузки продукта');
  return res.json();
};

export const sendSaleRequest = async (data) => {
  const res = await fetch(`${BASE_URL}/sale/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const sendOrderRequest = async (data) => {
  const res = await fetch(`${BASE_URL}/order/send`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return res.json();
};