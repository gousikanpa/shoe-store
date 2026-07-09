import React from "react";
import nike from "../assets/nike.avif";
import "../style/Product.css";

const ProductCard = () => {
  return (
    <section className="py-5">
      <div className="container">

        <h2 className="text-center mb-5">Premium Products</h2>

        <div className="row g-4">

          {/* Card 1 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">SALE</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Air Max"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>

                <h5>Nike</h5>

                <p>Air Max 270</p>

                <h4 className="price">₹4,999</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">NEW</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Revolution"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐☆
                </div>

                <h5>Nike</h5>

                <p>Revolution 7</p>

                <h4 className="price">₹5,499</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">HOT</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Pegasus"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>

                <h5>Nike</h5>

                <p>Pegasus 40</p>

                <h4 className="price">₹6,999</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">20% OFF</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Dunk"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐☆
                </div>

                <h5>Nike</h5>

                <p>Dunk Low</p>

                <h4 className="price">₹7,499</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">BEST</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Jordan"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>

                <h5>Nike</h5>

                <p>Air Jordan 1</p>

                <h4 className="price">₹9,999</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

          {/* Card 6 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">TRENDING</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Zoom"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐☆
                </div>

                <h5>Nike</h5>

                <p>Zoom Fly 5</p>

                <h4 className="price">₹8,499</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

          {/* Card 7 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">LIMITED</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Blazer"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>

                <h5>Nike</h5>

                <p>Blazer Mid</p>

                <h4 className="price">₹6,799</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

          {/* Card 8 */}
          <div className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100">

              <span className="sale-badge">NEW</span>

              <i className="fa-regular fa-heart heart"></i>

              <img
                src={nike}
                className="card-img-top"
                alt="Nike Invincible"
              />

              <div className="card-body text-center">

                <div className="rating">
                  ⭐⭐⭐⭐⭐
                </div>

                <h5>Nike</h5>

                <p>Invincible 3</p>

                <h4 className="price">₹10,499</h4>

                <button className="btn btn-dark w-100">
                  Add to Cart
                </button>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ProductCard;