import "./footer.css";
export const Footer = () => {
  return (
    <>
      <div className="footer-container">
        <div className="shop-container">
          SHOP
          <a href="">Drinks</a>
          <a href="">Gift Card</a>
          <a href="">Store Reketer</a>
          <a href="">Offer Friedn</a>
        </div>
        <div className="help-container">
          HELP
          <a href="">Contact Us</a>
          <a href="">FAQ</a>
          <a href="">Accessibility</a>
        </div>
        <div className="about-us-container">
          ABOUT
          <a href="">Our Story</a>
          <a href="">Ingredients</a>
          <a href="">Press</a>
          <a href="">Careers</a>
          <a href="">Wholesale</a>
        </div>
        <div className="get-in-container">
          CONTACT-US
          <form className="contact-form">
            <div className="top-row">
              <input type="text" placeholder="Your Name" />
              <input type="email" placeholder="Your Email" />
            </div>

            <textarea placeholder="Write Your Message..." rows="5"></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </>
  );
};
