import React, { useMemo, useState } from 'react';

const ShoppingCart = () => {
  const [cartItems, ] = useState([
    { id: 1, name: 'Sản phẩm A', price: 100000, quantity: 2 },
    { id: 2, name: 'Sản phẩm B', price: 200000, quantity: 1 },
  ]);

  const totalPrice = useMemo(() => {
    console.log(' tính tổng (chỉ khi cartItems thay đổi)');
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  return (
    <div>
      <h2>Giỏ hàng</h2>
      <ul>
        {cartItems.map(item => (
          <li key={item.id}>
            {item.name} - {item.price}đ × {item.quantity}
          </li>
        ))}
      </ul>
      <h3>Tổng: {totalPrice}đ</h3>
    </div>
  );
};

export default ShoppingCart;
