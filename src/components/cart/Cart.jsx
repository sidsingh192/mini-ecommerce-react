function Cart({ cartItems , removeFromCart , updateQuantity }) {
    const totalItems = cartItems.reduce(
        (sum, item) => sum + item.quantity,
        0
      );
      
      const totalPrice = cartItems.reduce(
        (sum, item) => sum + item.quantity * item.price,
        0
      );

    return (
      <div>
        <h2>Cart</h2>
        <p>Total Items: {totalItems}</p>
        <p>Total Price: ₹{totalPrice}</p>
  
        {cartItems.length === 0 && <p>Cart is empty</p>}
  
        {cartItems.map((item) => (
          <div key={item.id}>
            <p>{item.title}</p>
            <div>
            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                 -
            </button>

             <span style={{ margin: "0 8px" }}>{item.quantity}</span>

             <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
          disabled={item.quantity >= item.stock}
            >
                 +
            </button>
            </div>

            <button onClick={() => removeFromCart(item.id)}>
            Remove
            </button>
          </div>
        ))}
      </div>
    );
  }
  
  export default Cart;
  