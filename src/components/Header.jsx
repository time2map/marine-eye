export function Header({ live }) {
  return (
    <header className="header">
      <div className="header-logo">
        <img src={`${import.meta.env.BASE_URL}compass.svg`} className="logo-icon" alt="MarineEye" />
        <span className="logo-text">MarineEye</span>
      </div>
      <div className={`status${live ? ' status--live' : ''}`} role="status">
        <span className="status-dot" />
        {live ? 'Live' : 'Connecting to AIS stream…'}
      </div>
    </header>
  );
}
