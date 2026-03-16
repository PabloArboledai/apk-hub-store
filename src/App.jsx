import { useState, useEffect } from 'react';

// Estilos integrados para cumplir con el diseño futurista neón
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#05050a',
    color: '#e0e0e0',
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    padding: '20px',
  },
  nav: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '40px',
    borderBottom: '1px solid #1a1a2e',
    paddingBottom: '20px'
  },
  navBtn: (active) => ({
    background: 'transparent',
    border: active ? '1px solid #00f2ff' : '1px solid #333',
    color: active ? '#00f2ff' : '#888',
    padding: '10px 20px',
    cursor: 'pointer',
    borderRadius: '4px',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    transition: '0.3s',
    boxShadow: active ? '0 0 15px rgba(0, 242, 255, 0.3)' : 'none'
  }),
  card: {
    background: 'rgba(20, 20, 35, 0.8)',
    borderRadius: '12px',
    padding: '25px',
    border: '1px solid #2a2a40',
    backdropFilter: 'blur(10px)',
    maxWidth: '800px',
    margin: '0 auto'
  },
  neonText: {
    color: '#00f2ff',
    textShadow: '0 0 8px rgba(0, 242, 255, 0.6)',
    textAlign: 'center'
  },
  input: {
    width: '100%',
    padding: '12px',
    margin: '10px 0',
    backgroundColor: '#0a0a15',
    border: '1px solid #333',
    color: '#fff',
    borderRadius: '5px'
  },
  buttonPrimary: {
    background: 'linear-gradient(45deg, #7000ff, #00f2ff)',
    border: 'none',
    color: '#000',
    fontWeight: 'bold',
    padding: '12px 25px',
    borderRadius: '5px',
    cursor: 'pointer',
    width: '100%',
    marginTop: '15px'
  },
  statusBadge: (safe) => ({
    padding: '5px 15px',
    borderRadius: '20px',
    fontSize: '0.8rem',
    backgroundColor: safe ? 'rgba(0, 255, 127, 0.1)' : 'rgba(255, 0, 80, 0.1)',
    color: safe ? '#00ff7f' : '#ff0050',
    border: `1px solid ${safe ? '#00ff7f' : '#ff0050'}`,
    display: 'inline-block'
  })
};

function App() {
  const [view, setView] = useState('home'); // home, upload, audit, testers
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  // Datos de ejemplo para Testers
  const testers = [
    { id: 1, name: "Nexus_Alpha", stars: 5, comment: "La optimización en Android 14 es impecable.", date: "2023-10-24" },
    { id: 2, name: "CyberGhost", stars: 4, comment: "Interfaz fluida, pero requiere mucho almacenamiento.", date: "2023-10-22" },
    { id: 3, name: "ZeroDay", stars: 2, comment: "Detecté bugs en el login con social media.", date: "2023-10-20" },
  ];

  const handleSimulateScan = () => {
    setIsScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult('SAFE');
    }, 3000);
  };

  const renderHome = () => (
    <div style={{ textAlign: 'center' }}>
      <h1 style={styles.neonText}>APK HUB QUANTUM</h1>
      <p style={{ color: '#888' }}>La red descentralizada de distribución de software móvil.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
        <div style={styles.card}><h3>1.2k+</h3><p>APKs Subidas</p></div>
        <div style={styles.card}><h3>45</h3><p>Nodos de Auditoría</p></div>
        <div style={styles.card}><h3>99.9%</h3><p>Seguridad</p></div>
      </div>
    </div>
  );

  const renderUpload = () => (
    <div style={styles.card}>
      <h2 style={styles.neonText}>REGISTRO DE DESARROLLADOR</h2>
      <form onSubmit={(e) => e.preventDefault()}>
        <label>Nombre del APK</label>
        <input style={styles.input} placeholder="p.ej. Quantum Browser" />
        <label>Versión</label>
        <input style={styles.input} placeholder="v1.0.4-beta" />
        <label>Descripción del Proyecto</label>
        <textarea style={{ ...styles.input, height: '100px' }} placeholder="Detalla las funciones principales..."></textarea>
        <label>Icono del APK (URL)</label>
        <input style={styles.input} placeholder="https://image-cloud.com/icon.png" />
        <button style={styles.buttonPrimary}>INICIAR PROTOCOLO DE SUBIDA</button>
      </form>
    </div>
  );

  const renderAudit = () => (
    <div style={styles.card}>
      <h2 style={styles.neonText}>AUDITORÍA ANTIVIRUS NEURAL</h2>
      <p style={{ textAlign: 'center' }}>Analizando integridad de paquetes mediante escaneo heurístico.</p>
      <div style={{ padding: '40px', textAlign: 'center', border: '2px dashed #333', margin: '20px 0' }}>
        {isScanning ? (
          <div className="scanner-animation">
            <p style={{ color: '#7000ff' }}>[ ANALIZANDO CAPAS DEL BINARIO... ]</p>
            <div style={{ width: '100%', height: '4px', background: '#222', marginTop: '10px' }}>
              <div style={{ width: '60%', height: '100%', background: '#00f2ff', boxShadow: '0 0 10px #00f2ff' }}></div>
            </div>
          </div>
        ) : scanResult ? (
          <div>
            <div style={styles.statusBadge(true)}>STATUS: SEGURO (AES-256 VERIFIED)</div>
            <p style={{ marginTop: '15px' }}>Archivo: quantum_v1.apk | Tamaño: 45MB</p>
          </div>
        ) : (
          <p>No hay archivos en la cola de escaneo.</p>
        )}
      </div>
      <button 
        style={styles.buttonPrimary} 
        disabled={isScanning}
        onClick={handleSimulateScan}
      >
        {isScanning ? 'ESTABLECIENDO CONEXIÓN...' : 'ESCANEAR ÚLTIMA SUBIDA'}
      </button>
    </div>
  );

  const renderTesters = () => (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={styles.neonText}>FEEDBACK DE LA COMUNIDAD</h2>
      {testers.map(t => (
        <div key={t.id} style={{ ...styles.card, marginBottom: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong style={{ color: '#00f2ff' }}>@{t.name}</strong>
            <span style={{ color: '#ffd700' }}>
              {'★'.repeat(t.stars)}{'☆'.repeat(5 - t.stars)}
            </span>
          </div>
          <p style={{ fontStyle: 'italic', margin: '15px 0' }}>"{t.comment}"</p>
          <small style={{ color: '#555' }}>Fecha de reporte: {t.date}</small>
        </div>
      ))}
    </div>
  );

  return (
    <div style={styles.container}>
      <nav style={styles.nav}>
        <button onClick={() => setView('home')} style={styles.navBtn(view === 'home')}>Tienda</button>
        <button onClick={() => setView('upload')} style={styles.navBtn(view === 'upload')}>Publicar</button>
        <button onClick={() => setView('audit')} style={styles.navBtn(view === 'audit')}>Seguridad</button>
        <button onClick={() => setView('testers')} style={styles.navBtn(view === 'testers')}>Testers</button>
      </nav>

      <main>
        {view === 'home' && renderHome()}
        {view === 'upload' && renderUpload()}
        {view === 'audit' && renderAudit()}
        {view === 'testers' && renderTesters()}
      </main>

      <footer style={{ marginTop: '50px', textAlign: 'center', fontSize: '0.8rem', color: '#444' }}>
        APK-HUB-STORE © 2024 | SECURE_STORAGE_V3
      </footer>
    </div>
  );
}

export default App;