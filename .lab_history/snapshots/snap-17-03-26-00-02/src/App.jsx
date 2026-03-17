import React, { useState, useEffect } from 'react';

// --- MOCK DATA ---
const APPS_DATA = [
  { id: 1, name: "Neural Draw", category: "Creatividad", rating: 4.9, icon: "🎨", dev: "DeepMind Pixels", banner: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80", price: "Libre", featured: true },
  { id: 2, name: "Cyber Drive", category: "Juegos", rating: 4.7, icon: "🏎️", dev: "Neon Games", banner: "https://images.unsplash.com/photo-1614850523296-e8c0a9693a4a?auto=format&fit=crop&w=800&q=80", price: "Premium", featured: true },
  { id: 3, name: "Task Flow", category: "Productividad", rating: 4.8, icon: "📅", dev: "Sync Corp", banner: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80", price: "Libre", featured: false },
  { id: 4, name: "Vibe Mesh", category: "Social", rating: 4.5, icon: "🌐", dev: "Social Layer", banner: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=800&q=80", price: "Libre", featured: false },
  { id: 5, name: "Quantum Code", category: "Herramientas", rating: 5.0, icon: "🛡️", dev: "Bit Shield", banner: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80", price: "Libre", featured: false },
  { id: 6, name: "Sleep Sonic", category: "Salud", rating: 4.6, icon: "🌙", dev: "Zen Labs", banner: "https://images.unsplash.com/photo-1511270339309-c1f09988bc0d?auto=format&fit=crop&w=800&q=80", price: "Suscripción", featured: false },
];

const CATEGORIES = ["Todos", "Juegos", "Productividad", "Creatividad", "Social", "Salud"];

// --- ESTILOS PREMIUM ---
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#000000',
    backgroundImage: 'radial-gradient(circle at 50% -20%, #1a1a2e 0%, #000 80%)',
    color: '#fff',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    paddingBottom: '100px', // Espacio para la nav inferior
  },
  glassCard: {
    background: 'rgba(28, 28, 30, 0.7)',
    backdropFilter: 'blur(25px) saturate(180%)',
    WebkitBackdropFilter: 'blur(25px) saturate(180%)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    overflow: 'hidden',
    transition: 'transform 0.3s ease',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: '700',
    margin: '30px 20px 15px 20px',
    letterSpacing: '-0.5px'
  },
  horizontalScroll: {
    display: 'flex',
    overflowX: 'auto',
    gap: '16px',
    padding: '0 20px 20px 20px',
    scrollbarWidth: 'none',
    msOverflowStyle: 'none'
  },
  heroBadge: {
    position: 'absolute',
    top: '20px',
    left: '20px',
    background: 'rgba(0,0,0,0.5)',
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold',
    textTransform: 'uppercase'
  },
  bottomNav: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: '85px',
    background: 'rgba(10, 10, 10, 0.8)',
    backdropFilter: 'blur(15px)',
    borderTop: '1px solid rgba(255,255,255,0.1)',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: '15px',
    zIndex: 1000
  },
  navItem: (active) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    color: active ? '#007AFF' : '#8E8E93',
    cursor: 'pointer',
    fontSize: '10px',
    transition: '0.2s',
    border: 'none',
    background: 'none'
  }),
  downloadBtn: {
    background: 'rgba(255,255,255,0.1)',
    color: '#007AFF',
    border: 'none',
    padding: '6px 16px',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '14px',
    cursor: 'pointer'
  }
};

function App() {
  const [view, setView] = useState('hoy'); 
  const [selectedCat, setSelectedCat] = useState('Todos');
  const [isScanning, setIsScanning] = useState(false);

  const filteredApps = selectedCat === 'Todos' 
    ? APPS_DATA 
    : APPS_DATA.filter(a => a.category === selectedCat);

  // Render Hoy (Featured)
  const renderHoy = () => (
    <div style={{ padding: '20px' }}>
      <p style={{ color: '#8E8E93', fontWeight: 'bold', marginBottom: '5px' }}>LUNES 24 DE JUNIO</p>
      <h1 style={{ ...styles.sectionTitle, margin: '0 0 25px 0', fontSize: '34px' }}>Hoy</h1>
      
      {APPS_DATA.filter(a => a.featured).map(app => (
        <div key={app.id} style={{ ...styles.glassCard, position: 'relative', marginBottom: '30px' }}>
          <img src={app.banner} style={{ width: '100%', height: '400px', objectFit: 'cover' }} alt="Banner" />
          <div style={styles.heroBadge}>LO IMPORTANTE</div>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '20px', background: 'linear-gradient(transparent, rgba(0,0,0,0.9))' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontSize: '40px' }}>{app.icon}</span>
              <div>
                <h3 style={{ margin: 0 }}>{app.name}</h3>
                <p style={{ margin: 0, color: '#8E8E93' }}>{app.dev}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // Render Catálogo de Apps
  const renderApps = () => (
    <div>
      <h1 style={styles.sectionTitle}>Apps</h1>
      <div style={styles.horizontalScroll}>
        {CATEGORIES.map(cat => (
          <button 
            key={cat} 
            onClick={() => setSelectedCat(cat)}
            style={{
              padding: '10px 18px',
              borderRadius: '20px',
              border: 'none',
              background: selectedCat === cat ? '#fff' : 'rgba(255,255,255,0.1)',
              color: selectedCat === cat ? '#000' : '#fff',
              fontWeight: '600',
              whiteSpace: 'nowrap',
              cursor: 'pointer'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ padding: '0 20px' }}>
        {filteredApps.map(app => (
          <div key={app.id} style={{ display: 'flex', alignItems: 'center', padding: '15px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ fontSize: '45px', marginRight: '15px', background: 'rgba(255,255,255,0.05)', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '15px' }}>
              {app.icon}
            </div>
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: 0 }}>{app.name}</h4>
              <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#8E8E93' }}>{app.category} • {app.rating} ★</p>
            </div>
            <button style={styles.downloadBtn}>{app.price}</button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div style={{ padding: '20px' }}>
      <h1 style={styles.sectionTitle}>Escaneo Neural</h1>
      <div style={{ ...styles.glassCard, padding: '40px', textAlign: 'center' }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>🛡️</div>
        <h2>Seguridad Proactiva</h2>
        <p style={{ color: '#8E8E93', marginBottom: '30px' }}>Analizando integridad de las apps instaladas mediante IA avanzada.</p>
        
        <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden', marginBottom: '20px' }}>
            <div style={{ width: isScanning ? '100%' : '30%', height: '100%', background: '#007AFF', transition: 'all 3s ease' }}></div>
        </div>

        <button 
          onClick={() => { setIsScanning(true); setTimeout(() => setIsScanning(false), 3000); }}
          style={{ ...styles.downloadBtn, width: '100%', padding: '15px', fontSize: '16px' }}
        >
          {isScanning ? 'Protegiendo...' : 'Iniciar Escaneo de Seguridad'}
        </button>
      </div>
    </div>
  );

  return (
    <div style={styles.container}>
      {/* Dynamic Content */}
      <main style={{ maxWidth: '600px', margin: '0 auto', animation: 'fadeIn 0.5s ease' }}>
        {view === 'hoy' && renderHoy()}
        {view === 'apps' && renderApps()}
        {(view === 'juegos' || view === 'arcad') && renderApps()}
        {view === 'security' && renderSecurity()}
      </main>

      {/* Apple Style Bottom Nav */}
      <nav style={styles.bottomNav}>
        <button label="Hoy" onClick={() => setView('hoy')} style={styles.navItem(view === 'hoy')}>
          <span style={{ fontSize: '24px' }}>📅</span>
          <span>Hoy</span>
        </button>
        <button label="Juegos" onClick={() => {setView('apps'); setSelectedCat('Juegos')}} style={styles.navItem(view === 'juegos')}>
          <span style={{ fontSize: '24px' }}>🚀</span>
          <span>Juegos</span>
        </button>
        <button label="Apps" onClick={() => {setView('apps'); setSelectedCat('Todos')}} style={styles.navItem(view === 'apps')}>
          <span style={{ fontSize: '24px' }}>📱</span>
          <span>Apps</span>
        </button>
        <button label="Arcade" onClick={() => setView('security')} style={styles.navItem(view === 'security')}>
          <span style={{ fontSize: '24px' }}>🛡️</span>
          <span>Audit</span>
        </button>
      </nav>

      <style>
        {`
          @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
          * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
          ::-webkit-scrollbar { display: none; }
        `}
      </style>
    </div>
  );
}

export default App;