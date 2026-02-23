import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icon from 'react-feather';
import Breadcrumb from '../components/Breadcrumb';
import { useShop } from '../context/ShopContext'; // Import Context

const Wishlist = () => {
  useEffect(() => { document.title = "My Wishlist"; }, []);

  // Use Global State
  const { wishlistItems, removeFromWishlist, addToCart } = useShop();

  // Helper to move item
  const moveItemToCart = (item) => {
    addToCart(item);
    removeFromWishlist(item.id);
  };

  return (
    <>
      <Breadcrumb title="Wishlist" />
      
      <section className="wishlist-section section-b-space">
        <div className="container" style={{ minHeight: '80vh' }}>
          {wishlistItems.length > 0 ? (
            <div className="row">
              <div className="col-sm-12 table-responsive">
                <table className="table cart-table wishlist-table">
                  <thead>
                    <tr className="table-head">
                      <th scope="col">Image</th>
                      <th scope="col">Product Name</th>
                      <th scope="col">Price</th>
                      <th scope="col">Availability</th>
                      <th scope="col">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {wishlistItems.map((item) => (
                      <tr key={item.id}>
                        <td>
                          <Link to="#">
                            <img src={`/images/flower/product/${item.img}`} className="img-fluid" alt={item.title} />
                          </Link>
                        </td>
                        <td>
                          <Link to="#" className="font-default">{item.title}</Link>
                        </td>
                        <td>
                          <h2>₹{item.price.toFixed(2)}</h2>
                        </td>
                        <td>
                          <p className="success-color">In Stock</p>
                        </td>
                        <td>
                          <div className="wishlist-action">
                            {/* Move to Cart Button */}
                            <button className="icon bg-transparent border-0 mr-3" onClick={() => moveItemToCart(item)} title="Move to Cart">
                              <Icon.ShoppingCart size={18} />
                            </button>
                            {/* Remove Button */}
                            <button className="icon bg-transparent border-0" onClick={() => removeFromWishlist(item.id)} title="Remove">
                              <Icon.Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <h2>Your wishlist is empty!</h2>
              <Link to="/" className="btn btn-solid-default mt-3">Browse Books</Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Wishlist;