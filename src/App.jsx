import "./App.css";

function App() {
  return (
    <div>
      <header className="navbar">
        <h2>Nexora Studio</h2>
        <nav>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <div className="hero-text">
          <p className="tag">WE BUILD. YOU GROW.</p>
          <h1>Premium Digital Solutions for Modern Businesses</h1>
          <p>
            We help businesses create beautiful landing pages, strong branding,
            and professional online presence that attracts customers.
          </p>
          <div>
            <button>Start Your Project</button>
            <button className="outline">View Services</button>
          </div>
        </div>

        <div className="hero-card">
          <h3>Business Growth Package</h3>
          <p>Landing Page + Branding + SEO Setup</p>
          <h2>₱499 / month</h2>
        </div>
      </section>

      <section id="services" className="section">
        <p className="tag">WHAT WE OFFER</p>
        <h2>Services Made for Your Business</h2>

        <div className="cards">
          <div className="card">
            <span>✦</span>
            <h3>Landing Page Design</h3>
            <p>Modern, responsive, and professional website design.</p>
          </div>

          <div className="card">
            <span>◆</span>
            <h3>Brand Identity</h3>
            <p>Clean visuals, colors, and style for your business image.</p>
          </div>

          <div className="card">
            <span>▲</span>
            <h3>SEO Setup</h3>
            <p>Optimized structure to help customers find your business.</p>
          </div>
        </div>
      </section>

      <section id="pricing" className="pricing-section">
        <div>
          <p className="tag">SIMPLE PRICING</p>
          <h2>One Plan. Everything You Need.</h2>
          <p>Perfect for startups, students, and small businesses.</p>
        </div>

        <div className="pricing-card">
          <p className="popular">MOST POPULAR</p>
          <h3>Professional Plan</h3>
          <h1>₱499 <span>/ month</span></h1>
          <ul>
            <li>✓ Premium landing page design</li>
            <li>✓ Mobile responsive layout</li>
            <li>✓ Branding and visual style</li>
            <li>✓ SEO-friendly structure</li>
            <li>✓ 1 month support</li>
          </ul>
          <button>Get Started Now</button>
        </div>
      </section>

      <section className="section testimonials">
        <p className="tag">CLIENT FEEDBACK</p>
        <h2>What Our Clients Say</h2>

        <div className="cards">
          <div className="card">
            <p>“Very professional design. Our business looks more trusted online.”</p>
            <h4>— James Carter</h4>
          </div>

          <div className="card">
            <p>“Clean, modern, and easy to use. Perfect for small businesses.”</p>
            <h4>— Sarah Nguyen</h4>
          </div>

          <div className="card">
            <p>“The landing page helped us present our services better.”</p>
            <h4>— Michael Tan</h4>
          </div>
        </div>
      </section>

      <section id="contact" className="cta">
        <h2>Ready to Elevate Your Business?</h2>
        <p>Let us build a premium online presence for your brand.</p>
        <button>Contact Us Today</button>
      </section>

      <footer>
        <h3>Nexora Studio</h3>
        <p>Email: hello@nexorastudio.com</p>
        <p>Phone: 0912-345-6789</p>
        <p>© 2026 Nexora Studio. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;