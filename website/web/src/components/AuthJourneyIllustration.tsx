export function AuthJourneyIllustration() {
  return (
    <div className="auth-journey-illustration" aria-hidden="true">
      <svg className="auth-journey-route" viewBox="0 0 360 150" fill="none">
        <path className="auth-route-shadow" d="M25 121C73 121 66 40 127 48C188 56 160 119 229 111C280 105 273 35 336 28" />
        <path className="auth-route-line" d="M25 121C73 121 66 40 127 48C188 56 160 119 229 111C280 105 273 35 336 28" />
        <circle className="auth-route-stop" cx="25" cy="121" r="7" />
        <circle className="auth-route-stop" cx="336" cy="28" r="7" />
      </svg>
      <div className="auth-destination-preview">
        <div className="auth-destination-art">
          <span className="auth-destination-sun" />
          <span className="auth-destination-hill auth-destination-hill-back" />
          <span className="auth-destination-hill auth-destination-hill-front" />
          <span className="auth-destination-path" />
          <span className="auth-destination-pin"><span /></span>
          <span className="auth-art-caption">SUA PRÓXIMA PARADA</span>
        </div>
        <div className="auth-destination-info">
          <div className="auth-destination-meta">
            <span>GUIA TRUACESS</span>
            <span className="auth-destination-check">✓ verificado</span>
          </div>
          <strong>Um lugar para todo mundo.</strong>
          <div className="auth-destination-tags">
            <span>Mais autonomia</span>
            <span>Boas descobertas</span>
          </div>
        </div>
      </div>
      <div className="auth-route-note">
        <span className="auth-route-note-icon">✓</span>
        <span>Viajar bem começa com informação.</span>
      </div>
    </div>
  );
}
