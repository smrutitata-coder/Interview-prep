const { useState } = React;

const PRODUCTS = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 699 },
  { id: 3, name: "Headphones", price: 199 },
];

export default function App() {
  
  const [cart, setCart] = useState([]);

  const AddToCarthandler = (item)=>{
    setCart(prev=> [...prev, {...item, qty: 1}])
  }

  const addToCart = (id)=>{
    setCart(prev=> prev.map(item=> item.id === id ? {...item, qty: item.qty+1} : item))
  }

    const removeFrmCart = (id)=>{
    setCart(prev=> prev.map(item=> item.id === id ? {...item, qty: item.qty-1} : item))
    setCart(prev=> prev.map(item=> item.qty !== 0))
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
 

  return (
    <div style={{ padding: "20px" }}>
      <h2>Shopping Cart</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 1 }}>
          <h3>Products</h3>
          {PRODUCTS.map(item=>(
            <div style={{display: 'flex'}}>
            <p>{item.name} : </p>
             <p>{item.price}</p>
             <button onClick={()=> AddToCarthandler(item)}>Add to cart</button>
             </div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <h3>Cart</h3>
          {cart.map(item=> (
            <div style={{display: 'flex'}}>{item.name} : {item.price} 
            {item.qty > 0 && (
              <>
            <button onClick={()=> addToCart(item.id)}>+</button>{item.qty}
            <button onClick={()=> removeFrmCart(item.id)}>-</button>
            </>
            )}
            </div>
           
            )
          )}
          <p>Total: {totalPrice}</p>
        </div>
      </div>
    </div>
  );
}