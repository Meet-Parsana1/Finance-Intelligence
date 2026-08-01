import { screenshotPlaceholders } from '../data';

export default function ShowcaseSection() {
      return (
            <section className="section" id="showcase">
                  <div className="container">
                        <div className="section-head reveal">
                              <span className="eyebrow">Product showcase</span>
                              <h2>Show the product. Let the experience sell itself.</h2>
                              <p>
                                    These placeholders are intentionally labeled so your future screenshots can slot into a
                                    clear visual narrative without redesigning the section.
                              </p>
                        </div>

                        <div className="showcase-grid">
                              {screenshotPlaceholders.map(({ label, imageSrc, imageAlt }, index) => (
                                    <div
                                          className={`showcase-card reveal ${index % 2 ? 'reveal--delay' : ''}`}
                                          key={label}
                                    >
                                          <span className="showcase-card__tag">
                                                {imageSrc ? 'Preview Added' : 'Screenshot Placeholder'}
                                          </span>
                                          <h3>{label}</h3>
                                          {imageSrc ? (
                                                <img
                                                      className="showcase-card__image"
                                                      src={imageSrc}
                                                      alt={imageAlt || label}
                                                      loading="lazy"
                                                />
                                          ) : (
                                                <p>
                                                      Replace this block with the final screenshot for this specific
                                                      product area.
                                                </p>
                                          )}
                                    </div>
                              ))}
                        </div>
                  </div>
            </section>
      );
}
