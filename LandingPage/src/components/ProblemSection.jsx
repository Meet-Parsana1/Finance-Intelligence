export default function ProblemSection() {
      const pains = [
            'Most people record transactions but never truly understand their patterns.',
            'Money leaks stay hidden because the data is scattered and not interpreted.',
            'Students, professionals, and business owners need different financial guidance.',
      ];

      const solutions = [
            'Structured income and expense tracking',
            'Smart categorization and budget monitoring',
            'Role-specific dashboards with AI-generated insights',
      ];

      return (
            <section className="section" id="story">
                  <div className="container split-section">
                        <div className="panel reveal">
                              <span className="eyebrow">The problem</span>
                              <h2>Most finance tools stop at tracking. Your product starts there.</h2>
                              <ul className="story-list">
                                    {pains.map((item) => (
                                          <li key={item}>{item}</li>
                                    ))}
                              </ul>
                        </div>

                        <div className="panel panel--accent reveal reveal--delay">
                              <span className="eyebrow">The outcome</span>
                              <h2>Finance Intelligence turns numbers into financial direction.</h2>
                              <ul className="story-list story-list--positive">
                                    {solutions.map((item) => (
                                          <li key={item}>{item}</li>
                                    ))}
                              </ul>
                        </div>
                  </div>
            </section>
      );
}
