import { useState, useEffect, useRef } from "react";
import "./App.css";

function CheckoutPage() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "").substring(0, 4);
    if (v.length >= 2) {
      return v.substring(0, 2) + " / " + v.substring(2, 4);
    }
    return v;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };

  const handleExpiryDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setExpiryDate(formatted);
  };

  const handleSecurityCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value.replace(/[^0-9]/gi, "");
    setSecurityCode(v);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current && currentScrollY > 50) {
        // Scrolling down - hide header
        setIsHeaderVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        // Scrolling up - show header
        setIsHeaderVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="checkout-page">
      {/* Sticky Header Bar */}
      <header className={`checkout-header ${isHeaderVisible ? "visible" : "hidden"}`}>
        <div className="checkout-header-content">
          <h1 className="store-header">My Store</h1>
          <div className="header-bag-wrapper">
            <a href="https://zijvpw-cb.myshopify.com/cart">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 14" focusable="false" aria-hidden="true" className="bag-icon"><path d="m2.007 10.156.387-4.983a1 1 0 0 1 .997-.923h7.218a1 1 0 0 1 .997.923l.387 4.983c.11 1.403-1.16 2.594-2.764 2.594H4.771c-1.605 0-2.873-1.19-2.764-2.594"></path><path d="M5 3.5c0-1.243.895-2.25 2-2.25S9 2.257 9 3.5V5c0 1.243-.895 2.25-2 2.25S5 6.243 5 5z"></path></svg>
            </a>
          </div>
        </div>
      </header>

      <div className="checkout-container">
        {/* Left Panel - Checkout Form */}
        <div className="checkout-form">
          <div className="checkout-form-content">
            {/* Contact Section */}
            <section className="form-section">
              <div className="section-header">
                <h2 className="section-title">Contact</h2>
                <a href="#" className="sign-in-link">Sign in</a>
              </div>
              <input
                type="text"
                className="form-input"
                placeholder="Email or mobile phone number"
              />
            </section>

            {/* Delivery Section */}
            <section className="form-section">
              <h2 className="section-title">Delivery</h2>
              <select className="form-input">
                <option>United Kingdom</option>
              </select>
              <div className="form-row">
                <input
                  type="text"
                  className="form-input"
                  placeholder="First name (optional)"
                />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Last name"
                />
              </div>
              <div className="address-input-wrapper">
                <input
                  type="text"
                  className="form-input"
                  placeholder="Address"
                />
                <svg className="address-search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="7" cy="7" r="5"></circle>
                  <line x1="11" y1="11" x2="15" y2="15"></line>
                </svg>
              </div>
              <input
                type="text"
                className="form-input"
                placeholder="Apartment, suite, etc. (optional)"
              />
              <div className="form-row">
                <input
                  type="text"
                  className="form-input"
                  placeholder="City"
                />
                <input
                  type="text"
                  className="form-input"
                  placeholder="Postcode"
                />
              </div>
              <label className="checkbox-label">
                <input type="checkbox" />
                <span>Save this information for next time</span>
              </label>
            </section>

            {/* Payment Section */}
            <section className="form-section">
              <h2 className="section-title">Payment</h2>
              <p className="secure-text">All transactions are secure and encrypted.</p>

              {/* Payment Method - Credit Card */}
              <div className="payment-methods">
                <div className="payment-option active">
                  <div className="payment-option-header">
                    <span className="payment-option-text">Credit card</span>
                    <div className="card-logos">
                      <span className="card-logo visa">VISA</span>
                      <span className="card-logo mastercard">Mastercard</span>
                      <span className="card-logo amex">AMEX</span>
                      <span className="card-logo-more">+4</span>
                    </div>
                  </div>

                  {/* Credit Card Input Fields */}
                  <div className="payment-content expanded">
                    <div className="card-input-wrapper">
                      <input
                        type="text"
                        className="form-input card-input"
                        placeholder="Card number"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        maxLength={19}
                        inputMode="numeric"
                      />
                      <svg className="input-icon lock-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="7" width="10" height="7" rx="1"></rect>
                        <path d="M5 7V5a3 3 0 0 1 6 0v2"></path>
                      </svg>
                    </div>
                    <div className="form-row">
                      <input
                        type="text"
                        className="form-input"
                        placeholder="Expiration date (MM / YY)"
                        value={expiryDate}
                        onChange={handleExpiryDateChange}
                        maxLength={7}
                        inputMode="numeric"
                      />
                      <div className="card-input-wrapper">
                        <input
                          type="text"
                          className="form-input card-input"
                          placeholder="Security code"
                          value={securityCode}
                          onChange={handleSecurityCodeChange}
                          maxLength={4}
                          inputMode="numeric"
                        />
                        <svg className="input-icon help-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="8" cy="8" r="6"></circle>
                          <path d="M8 11V8"></path>
                          <circle cx="8" cy="5" r="0.5" fill="currentColor"></circle>
                        </svg>
                      </div>
                    </div>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Name on card"
                    />
                  </div>
                </div>
              </div>
            </section>


            {/* Review Order Button */}
            <button className="review-order-button" type="button">
              Pay now
            </button>

            {/* Footer Links */}
            <div className="footer-links">
              <a href="#">Refund policy</a>
              <a href="#">Privacy policy</a>
              <a href="#">Terms of service</a>
              <a href="#">Legal notice</a>
            </div>
          </div>
        </div>

        {/* Right Panel - Order Summary */}
        <div className="order-summary">
          <div className="order-summary-content">
            <div className="order-item">
              <div className="item-image-wrapper">
                <div className="item-image">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <rect width="40" height="40" fill="#f0e6d2" rx="4" />
                    <path d="M20 8 L24 16 L32 18 L24 20 L20 28 L16 20 L8 18 L16 16 Z" fill="#d4af37" stroke="#b8941f" strokeWidth="1" />
                  </svg>
                </div>
                <span className="item-quantity">2</span>
              </div>
              <div className="item-details">
                <div className="item-name">9ct Yellow Gold 7.5" Twist Chain Bracelet</div>
                <div className="item-color">White</div>
              </div>
              <div className="item-price">£14,198.00</div>
            </div>
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>£14,198.00</span>
              </div>
              <div className="total-row">
                <span>Shipping</span>
                <span className="shipping-placeholder">Enter shipping address</span>
              </div>
              <div className="total-row total-final">
                <span>Total</span>
                <span className="total-amount"><span className="total-amount-currency">GBP</span> £14,198.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;