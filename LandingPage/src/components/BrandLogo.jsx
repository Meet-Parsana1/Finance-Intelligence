export default function BrandLogo({ compact = false }) {
      return (
            <div className={`brand-logo ${compact ? 'brand-logo--compact' : ''}`}>
                  <img src="/logo-mark.svg" alt="Finance Intelligence logo" className="brand-logo__mark" />
                  <div className="brand-logo__text">
                        <span className="brand-logo__title">Finance Intelligence</span>
                        <span className="brand-logo__tag">AI-powered financial clarity engine</span>
                  </div>
            </div>
      );
}
