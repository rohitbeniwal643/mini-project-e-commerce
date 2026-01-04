export default function Cart({ cart, remove, updateQty }) {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const handleQtyChange = (id, value, stock) => {
    const qty = Math.max(1, Math.min(stock, value));
    updateQty(id, qty);
  };

  return (
    <div className="cart">
      <h2>Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map(item => (
            <div key={item.id} className="cart-item">
              <span>{item.title}</span>
              <input
                type="number"
                min="1"
                max={item.stock}
                value={item.qty}
                onChange={e => handleQtyChange(item.id, +e.target.value, item.stock)}
              />
              <button onClick={() => remove(item.id)}>❌</button>
            </div>
          ))}
          <h3>Total: ₹ {total.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
}
