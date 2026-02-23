import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="left-side">
      <div className="category-section popular-post mt-4">
        <div className="popular-title">
          <h3>Category</h3>
        </div>
        <ul>
          <li className="category-box">
            <Link to="/disclaimer">
              <div className="category-product">
                <div className="cate-shape">
                  <i className="fas fa-exclamation-triangle text-color"></i>
                </div>
                <div className="cate-contain">
                  <h5 className="text-color">Disclaimer</h5>
                </div>
              </div>
            </Link>
          </li>
          <li className="category-box">
            <Link to="/privacy">
              <div className="category-product">
                <div className="cate-shape">
                  <i className="fas fa-user-shield text-color"></i>
                </div>
                <div className="cate-contain">
                  <h5 className="text-color">Privacy Policy</h5>
                </div>
              </div>
            </Link>
          </li>
          <li className="category-box">
            <Link to="/terms">
              <div className="category-product">
                <div className="cate-shape">
                  <i className="fas fa-file-contract text-color"></i>
                </div>
                <div className="cate-contain">
                  <h5 className="text-color">Terms & Conditions</h5>
                </div>
              </div>
            </Link>
          </li>
          <li className="category-box">
            <Link to="/refund">
              <div className="category-product">
                <div className="cate-shape">
                  <i className="fas fa-undo-alt text-color"></i>
                </div>
                <div className="cate-contain">
                  <h5 className="text-color">Return & Refund Policy</h5>
                </div>
              </div>
            </Link>
          </li>
          <li className="category-box">
            <Link to="/shipping">
              <div className="category-product">
                <div className="cate-shape">
                  <i className="fas fa-shipping-fast text-color"></i>
                </div>
                <div className="cate-contain">
                  <h5 className="text-color">Shipping Policy</h5>
                </div>
              </div>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;