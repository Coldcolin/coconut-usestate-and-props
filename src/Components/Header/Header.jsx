import "./Header.css";

const Header = () => {
  return (
    <div className="header">
        <section className="header_left">
            <article className="header_logo">
                WIX
            </article>
            <article className="header_menu">
                <ul className="header_menu_list">
                    <li>Product</li>
                    <li>Solution</li>
                    <li>Resources</li>
                    <li>Pricing</li>
                </ul>
                <div className="header_line"></div>
                <ul className="header_menu_list">
                    <li>Wixel</li>
                    <li>Wix Studio</li>
                    <li>Enterprice</li>
                </ul>
            </article>
        </section>
        <section className="header_right">
            <div style={{fontSize: 20}}>🌐</div>
            <div className="header_line"></div>
            <div className="header_button">Login</div>
        </section>
    </div>
  )
}

export default Header