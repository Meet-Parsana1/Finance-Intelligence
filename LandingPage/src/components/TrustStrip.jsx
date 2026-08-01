export default function TrustStrip() {
      const items = [
            'Built for 3 financial journeys',
            'AI-powered categorization',
            'AI-driven insights',
            'Budget and behavior tracking',
            'Free to start now',
      ];

      return (
            <section className="trust-strip section section--tight">
                  <div className="container">
                        <div className="trust-strip__track reveal">
                              {items.map((item) => (
                                    <span key={item}>{item}</span>
                              ))}
                        </div>
                  </div>
            </section>
      );
}
