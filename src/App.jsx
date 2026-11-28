import React, { useMemo, useState } from "react";

const PHONE_NUMBER = "91XXXXXXXXXX"; // Replace with your full WhatsApp number, digits only.

const mattressSizes = [
  { label: "Single", width: 36, length: 72 },
  { label: "Single Long", width: 36, length: 78 },
  { label: "Double", width: 48, length: 72 },
  { label: "Double Long", width: 48, length: 78 },
  { label: "Queen", width: 60, length: 72 },
  { label: "Queen Long", width: 60, length: 78 },
  { label: "King", width: 72, length: 72 },
  { label: "King Long", width: 72, length: 78 }
];

const products = [
  {
    id: "latex",
    name: "Natural Latex Mattress",
    short: "Naturally responsive comfort",
    category: "Natural Latex",
    description: "A premium natural-latex mattress concept designed for responsive comfort and a breathable sleep experience.",
    thickness: ["5 inch", "6 inch", "8 inch"],
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1100&q=85",
    tag: "PREMIUM COLLECTION",
    startingPrice: "Enquire for price"
  },
  {
    id: "orthopedic",
    name: "Orthopedic Mattress",
    short: "Support-focused comfort",
    category: "Orthopedic",
    description: "A supportive mattress option for customers who prefer a firmer, more stable sleeping surface.",
    thickness: ["5 inch", "6 inch", "8 inch", "10 inch"],
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1100&q=85",
    tag: "SUPPORT COLLECTION",
    startingPrice: "Enquire for price"
  },
  {
    id: "foam",
    name: "Foam Mattress",
    short: "Everyday comfort, made simple",
    category: "Foam",
    description: "A versatile foam mattress option for everyday home use, guest rooms and custom requirements.",
    thickness: ["4 inch", "5 inch", "6 inch", "8 inch"],
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1100&q=85",
    tag: "EVERYDAY COLLECTION",
    startingPrice: "Enquire for price"
  }
];

function whatsappLink(message) {
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSizes, setSelectedSizes] = useState({});
  const [selectedThickness, setSelectedThickness] = useState({});
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customSize, setCustomSize] = useState({ product: "Natural Latex Mattress", width: "", length: "", thickness: "6 inch" });

  const categories = ["All", "Natural Latex", "Orthopedic", "Foam"];
  const visibleProducts = useMemo(
    () => selectedCategory === "All" ? products : products.filter(p => p.category === selectedCategory),
    [selectedCategory]
  );

  function addToCart(product) {
    const size = selectedSizes[product.id] || "78 × 72 in (King)";
    const thickness = selectedThickness[product.id] || product.thickness[0];
    setCart(items => [...items, { key: `${product.id}-${Date.now()}`, name: product.name, size, thickness }]);
    setCartOpen(true);
  }

  const cartMessage = cart.map((item, i) =>
    `${i + 1}. ${item.name} | ${item.size} | ${item.thickness}`
  ).join("\n");

  return (
    <div className="site-shell">
      <div className="announcement">COMFORT THAT FEELS NATURAL <span>•</span> CUSTOM SIZES AVAILABLE ON REQUEST</div>
      <header className="header">
        <a className="brand" href="#home" aria-label="SOYEE home">
          <span className="brand-mark">S</span>
          <span><strong>SOYEE</strong><small>MATTRESS</small></span>
        </a>
        <nav className="desktop-nav">
          <a href="#collections">Mattresses</a>
          <a href="#why-soyee">Why SOYEE</a>
          <a href="#size-guide">Size Guide</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="cart-button" onClick={() => setCartOpen(true)}>Your Enquiry <span>{cart.length}</span></button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> THE SOYEE SLEEP COLLECTION</div>
            <h1>Sleep better.<br /><em>Live brighter.</em></h1>
            <p>Thoughtfully made mattresses for the way you rest. Discover natural latex, supportive orthopedic and everyday foam comfort.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#collections">Explore mattresses <span>↗</span></a>
              <a className="text-link" href="#size-guide">Find your mattress size</a>
            </div>
            <div className="hero-proof"><span>✦</span> Made for comfort. Made around your needs.</div>
          </div>
          <div className="hero-image-wrap">
            <img src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1500&q=90" alt="Calm premium bedroom with a neatly made bed" />
            <div className="hero-note"><b>YOUR SPACE.</b><span>YOUR COMFORT.</span></div>
          </div>
        </section>

        <section className="trust-strip">
          <div><b>01</b><span>Comfort-led collections</span></div>
          <div><b>02</b><span>Multiple size options</span></div>
          <div><b>03</b><span>Custom size enquiries</span></div>
          <div><b>04</b><span>Direct manufacturer enquiry</span></div>
        </section>

        <section className="collection section" id="collections">
          <div className="section-heading">
            <div><div className="eyebrow">FIND YOUR COMFORT</div><h2>Our mattress collection</h2></div>
            <p>Explore the SOYEE range and choose the comfort that suits your space.</p>
          </div>
          <div className="filters" role="group" aria-label="Filter products">
            {categories.map(category => (
              <button key={category} className={selectedCategory === category ? "filter active" : "filter"} onClick={() => setSelectedCategory(category)}>{category}</button>
            ))}
          </div>
          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={`${product.name} product lifestyle`} />
                  <span className="product-tag">{product.tag}</span>
                  <span className="product-number">0{index + 1}</span>
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3>{product.name}</h3>
                  <p>{product.short}</p>
                  <div className="selector-row">
                    <label htmlFor={`size-${product.id}`}>Size</label>
                    <select id={`size-${product.id}`} value={selectedSizes[product.id] || "78 × 72 in (King)"} onChange={e => setSelectedSizes(s => ({ ...s, [product.id]: e.target.value }))}>
                      <option value="78 × 72 in (King)">King · 78 × 72 in</option>
                      {mattressSizes.map(s => <option key={`${s.width}-${s.length}`} value={`${s.length} × ${s.width} in (${s.label})`}>{s.label} · {s.length} × {s.width} in</option>)}
                    </select>
                  </div>
                  <div className="selector-row">
                    <label htmlFor={`thickness-${product.id}`}>Thickness</label>
                    <select id={`thickness-${product.id}`} value={selectedThickness[product.id] || product.thickness[0]} onChange={e => setSelectedThickness(s => ({ ...s, [product.id]: e.target.value }))}>
                      {product.thickness.map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="product-bottom">
                    <span>{product.startingPrice}</span>
                    <button className="add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to enquiry`}>Add to enquiry <span>＋</span></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="catalogue-note">Catalogue images are illustrative placeholders. Replace them with SOYEE's actual product photographs before publishing.</p>
        </section>

        <section className="feature-band" id="why-soyee">
          <div className="feature-image"><img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1200&q=85" alt="Bright bedroom showcasing a mattress" /></div>
          <div className="feature-copy">
            <div className="eyebrow">THE SOYEE DIFFERENCE</div>
            <h2>Comfort is personal.<br /><em>Your mattress should be too.</em></h2>
            <p>From natural latex to orthopedic and foam options, explore a collection designed around different comfort preferences and room sizes.</p>
            <a className="button button-light" href="#contact">Talk to our team <span>↗</span></a>
          </div>
        </section>

        <section className="size-section section" id="size-guide">
          <div className="section-heading">
            <div><div className="eyebrow">THE RIGHT FIT</div><h2>Find your mattress size</h2></div>
            <p>Measure the inside of your bed frame before ordering. Actual dimensions can vary by manufacturer.</p>
          </div>
          <div className="size-table-wrap">
            <table>
              <thead><tr><th>Size</th><th>Length × Width (inches)</th><th>Approx. cm</th><th>Common use</th></tr></thead>
              <tbody>
                <tr><td>Single</td><td>72 × 36</td><td>183 × 91</td><td>One sleeper</td></tr>
                <tr><td>Single Long</td><td>78 × 36</td><td>198 × 91</td><td>Taller single sleeper</td></tr>
                <tr><td>Double</td><td>72 × 48</td><td>183 × 122</td><td>One sleeper with extra width</td></tr>
                <tr><td>Queen</td><td>78 × 60</td><td>198 × 152</td><td>Two sleepers</td></tr>
                <tr><td>King</td><td>78 × 72</td><td>198 × 183</td><td>Two sleepers, more space</td></tr>
              </tbody>
            </table>
          </div>
          <div className="custom-size">
            <div><div className="eyebrow">MADE TO MEASURE</div><h3>Need a custom size?</h3><p>Share your bed measurements and our team can help with a custom-size enquiry.</p></div>
            <form onSubmit={e => { e.preventDefault(); window.open(whatsappLink(`Hello SOYEE, I need a custom mattress size.\nProduct: ${customSize.product}\nWidth: ${customSize.width} inches\nLength: ${customSize.length} inches\nThickness: ${customSize.thickness}`), "_blank", "noopener,noreferrer"); }}>
              <select aria-label="Product" value={customSize.product} onChange={e => setCustomSize(s => ({ ...s, product: e.target.value }))}>
                {products.map(p => <option key={p.id}>{p.name}</option>)}
              </select>
              <input required type="number" min="1" placeholder="Width (inches)" value={customSize.width} onChange={e => setCustomSize(s => ({ ...s, width: e.target.value }))} />
              <input required type="number" min="1" placeholder="Length (inches)" value={customSize.length} onChange={e => setCustomSize(s => ({ ...s, length: e.target.value }))} />
              <select value={customSize.thickness} onChange={e => setCustomSize(s => ({ ...s, thickness: e.target.value }))}><option>5 inch</option><option>6 inch</option><option>8 inch</option><option>10 inch</option></select>
              <button className="button button-primary" type="submit">Send custom enquiry ↗</button>
            </form>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div><div className="eyebrow">LET'S FIND YOUR COMFORT</div><h2>Have a question?<br /><em>We're here to help.</em></h2><p>Ask us about product details, sizes, custom requirements and bulk orders.</p></div>
          <a className="button button-light" href={whatsappLink("Hello SOYEE MATTRESS, I would like to know more about your mattresses.")} target="_blank" rel="noreferrer">Enquire on WhatsApp ↗</a>
        </section>
      </main>

      <footer className="footer">
        <a className="brand brand-footer" href="#home"><span className="brand-mark">S</span><span><strong>SOYEE</strong><small>MATTRESS</small></span></a>
        <p>Premium sleep. Natural comfort.</p>
        <div>© {new Date().getFullYear()} SOYEE MATTRESS. All rights reserved.</div>
      </footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
        <aside className="cart-drawer" onClick={e => e.stopPropagation()}>
          <div className="drawer-head"><div><div className="eyebrow">SOYEE MATTRESS</div><h2>Your enquiry</h2></div><button className="close-button" onClick={() => setCartOpen(false)}>×</button></div>
          {cart.length === 0 ? <p className="empty-cart">Your enquiry list is empty. Add a mattress to get started.</p> : <>
            <div className="cart-items">{cart.map(item => <div className="cart-item" key={item.key}><b>{item.name}</b><span>{item.size} · {item.thickness}</span><button onClick={() => setCart(items => items.filter(i => i.key !== item.key))}>Remove</button></div>)}</div>
            <a className="button button-primary full-button" href={whatsappLink(`Hello SOYEE MATTRESS, please share a quotation for:\n${cartMessage}`)} target="_blank" rel="noreferrer">Send enquiry on WhatsApp ↗</a>
          </>}
          <p className="drawer-footnote">No online payment is collected in this starter version. Your selection is sent as a quotation enquiry.</p>
        </aside>
      </div>}
    </div>
  );
}

export default App;
