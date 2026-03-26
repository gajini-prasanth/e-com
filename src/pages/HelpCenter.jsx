const HelpCenter = () => {
  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1>Help Center</h1>
      <p style={{ color: 'var(--text-secondary)', marginTop: '1rem' }}>Welcome to the help center. How can we assist you?</p>
      
      <div className="glass-panel" style={{ padding: '2rem', marginTop: '2rem', borderRadius: 'var(--card-radius)' }}>
        <h3>Frequently Asked Questions</h3>
        <ul style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <li>
            <strong>How do I track my order?</strong>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>You can track your order using the tracking link sent to your email.</p>
          </li>
          <li>
            <strong>What is your return policy?</strong>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>We offer a 30-day money-back guarantee for all unused items.</p>
          </li>
        </ul>
      </div>
    </div>
  );
};
export default HelpCenter;
