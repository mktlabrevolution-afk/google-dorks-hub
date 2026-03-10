import { useState } from 'react';
import { 
  Search, Globe, FileText, Type, Link, Network, 
  Quote, MinusCircle, MoreHorizontal, X, Play, Brain, Sparkles,
  AlignLeft, Link2, Database, FileDown, FileCode, BookOpen, Asterisk, ArrowLeftRight, Info
} from 'lucide-react';
import { COMMAND_DEFINITIONS, CATEGORIES } from './commands';
import './index.css';

const IconMap = {
  Search, Globe, FileText, Type, Link, Network, 
  Quote, MinusCircle, MoreHorizontal,
  AlignLeft, Link2, Database, FileDown, FileCode, BookOpen, Asterisk, ArrowLeftRight
};

function App() {
  const [nodes, setNodes] = useState([]);
  const [showInfoModal, setShowInfoModal] = useState(true); // Se muestra al inicio
  
  const addNode = (command) => {
    setNodes([...nodes, { 
      id: crypto.randomUUID(), 
      ...command,
      value: ''
    }]);
  };

  const removeNode = (id) => {
    setNodes(nodes.filter(n => n.id !== id));
  };

  const updateNodeValue = (id, value) => {
    setNodes(nodes.map(n => n.id === id ? { ...n, value } : n));
  };

  const generateQuery = () => {
    return nodes
      .map(node => {
        if (!node.value.trim()) return '';
        if (node.format) return node.format(node.value.trim());
        if (node.id === 'base') return node.value.trim();
        return `${node.label}${node.value.trim()}`;
      })
      .filter(Boolean)
      .join(' ');
  };

  const executeSearch = () => {
    const query = generateQuery();
    if (!query) return;
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
  };

  const finalQuery = generateQuery();

  return (
    <>
      <header className="app-header glass-panel">
        <div className="logo">
          Google Dorks
        </div>
        <button 
          className="info-btn" 
          onClick={() => setShowInfoModal(true)}
          title="Ver Guía de Uso"
        >
          <Info size={18} />
          Guía de Uso
        </button>
      </header>

      <div className="app-main">
        {/* Sidebar */}
        <aside className="sidebar glass-panel">
          <div className="sidebar-header">
            Comandos Disponibles
          </div>
          <div className="command-list">
            {CATEGORIES.map(category => (
              <div key={category} style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '8px', padding: '0 8px', fontWeight: 'bold' }}>
                  {category}
                </div>
                {COMMAND_DEFINITIONS.filter(cmd => cmd.category === category).map((cmd) => {
                  const Icon = IconMap[cmd.icon];
                  return (
                    <div 
                      key={cmd.id} 
                      className="command-item tooltip-trigger"
                      onClick={() => addNode(cmd)}
                    >
                      <div className="command-info">
                        <div className="command-icon">
                          <Icon size={18} />
                        </div>
                        <span className="command-name">{cmd.label}</span>
                      </div>
                      <button className="command-add-btn">
                        <MoreHorizontal size={16} />
                      </button>

                      {/* Tooltip */}
                      <div className="tooltip">
                        <div className="tooltip-title">{cmd.label}</div>
                        <div className="tooltip-desc">{cmd.desc}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Ejemplo:</div>
                        <div className="tooltip-example">{cmd.example}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </aside>

        {/* Workspace */}
        <main className="workspace">
          <div className="workspace-bg"></div>
          
          <div className="nodes-container">
            {nodes.length === 0 ? (
              <div className="empty-state">
                 <div className="nl-hint">
                  <Sparkles size={16} />
                  Selecciona comandos del panel izquierdo para construir tu búsqueda.
                </div>
                <Search size={48} className="empty-icon" />
                <h2>Lienzo en Blanco</h2>
                <p>Haz clic en los comandos para añadirlos al flujo analítico.</p>
              </div>
            ) : (
              nodes.map(node => (
                <div key={node.id} className="node" style={{ borderColor: `${node.color}50` }}>
                  <div className="node-label" style={{ color: node.color }}>
                    {node.label}
                  </div>
                  <div className="node-input-container">
                    <input
                      type="text"
                      className="node-input"
                      placeholder={node.placeholder}
                      value={node.value}
                      onChange={(e) => updateNodeValue(node.id, e.target.value)}
                      autoFocus
                    />
                    <button className="node-delete" onClick={() => removeNode(node.id)}>
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Query Preview */}
          <div className="query-bar glass-panel">
            <div className="query-display">
              <span className="query-label">Traductor de Consulta (Google Dork)</span>
              <div className="query-text">
                {finalQuery ? (
                  nodes.map((node, i) => {
                    const val = node.value.trim();
                    if (!val) return null;
                    
                    let displayLabel = node.label;
                    let displayValue = val;
                    if (node.format) {
                       displayLabel = '';
                       displayValue = node.format(val);
                    }
                    if (node.id === 'base') displayLabel = '';

                    return (
                      <span key={`${node.id}-${i}`}>
                        {displayLabel && <span data-type="operator">{displayLabel}</span>}
                        <span data-type="value">{displayValue}</span>
                        {i < nodes.length - 1 ? ' ' : ''}
                      </span>
                    )
                  })
                ) : (
                  <span style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    La sintaxis final aparecerá aquí...
                  </span>
                )}
              </div>
            </div>
            
            <button 
              className="action-btn"
              onClick={executeSearch}
              disabled={!finalQuery}
            >
              <Play fill="currentColor" size={18} />
              Ejecutar Búsqueda
            </button>
          </div>
        </main>
      </div>
      
      <footer className="app-footer">
        2026 - Grupo R'Evolution TM - Powered by MktLab
      </footer>

      {/* Info Modal */}
      {showInfoModal && (
        <div className="modal-overlay" onClick={() => setShowInfoModal(false)}>
          <div className="modal-content glass-panel" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowInfoModal(false)}>
              <X size={20} />
            </button>
            <div className="modal-header">
              <h2><BookOpen className="inline-icon" size={24} /> ¿Qué son y cómo se usan los Operadores de Google?</h2>
            </div>
            <div className="modal-body">
              <p className="intro-text">
                Los <strong>Operadores de Búsqueda (Google Dorks)</strong> son comandos avanzados que te permiten hablar con el motor de Google a un nivel técnico. Sirven para afinar tus búsquedas con precisión quirúrgica, filtrando millones de resultados basura para encontrar exactamente lo que necesitas: bases de datos, catálogos de la competencia oculta, menciones exactas, o archivos PDF corporativos.
              </p>
              
              <div className="instructions-grid">
                <div className="instruction-card">
                  <div className="step-num">1</div>
                  <h3>Explora los Comandos</h3>
                  <p>En el panel izquierdo tienes organizados los operadores por categorías (Fuentes, Archivos, Lógica). <strong>Pasa el cursor</strong> sobre ellos para leer un párrafo explicativo de para qué sirve de forma individual ese comando y ver un ejemplo.</p>
                </div>
                <div className="instruction-card">
                  <div className="step-num">2</div>
                  <h3>Construye tu Consulta</h3>
                  <p>Haz clic en los comandos para añadirlos al lienzo central. Llénalos con tus términos de inteligencia: por ejemplo, añade <code>site:</code> y pon <code>competidor.com</code>, luego añade <code>filetype:</code> y pon <code>pdf</code>.</p>
                </div>
                <div className="instruction-card">
                  <div className="step-num">3</div>
                  <h3>Traducción y Ejecución</h3>
                  <p>En la parte inferior, verás cómo tus bloques se traducen en la jerga real que entiende Google (Dorks). Presiona el botón azul <strong>Ejecutar Búsqueda</strong> para lanzar esta consulta super-optimizada directamente en el buscador.</p>
                </div>
              </div>

              <div className="modal-footer-tip">
                <Sparkles size={16} className="tip-icon" />
                <span><strong>Tip Pro:</strong> Combina siempre comandos de <em>restricción de fuentes</em> (`site:`, `inurl:`) con <em>tipos de archivo</em> (`filetype:`) para encontrar estudios de mercado o tarifas de competidores más rápido.</span>
              </div>
            </div>
            <div className="modal-actions">
              <button className="action-btn" onClick={() => setShowInfoModal(false)}>Entendido, comenzar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
