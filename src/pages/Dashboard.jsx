import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.role === 'admin') {
      api.get('/users/dashboard')
        .then(res => setStats(res.data))
        .catch(() => setStats(null))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [user])

  const statCards = [
    { label: 'Demandes en attente', value: stats?.demandes_en_attente ?? '—', icon: '📋', color: 'var(--accent)', bg: '#FFF1F0' },
    { label: 'Demandes approuvées', value: stats?.demandes_approuvees ?? '—', icon: '✅', color: 'var(--green)', bg: 'var(--green-light)' },
    { label: 'Total employés',      value: stats?.total_employes ?? '—',      icon: '👥', color: 'var(--blue)',  bg: 'var(--blue-light)' },
    { label: 'Total demandes',      value: stats?.total_demandes ?? '—',      icon: '📂', color: '#8B5CF6',     bg: '#F5F3FF' },
  ]

  return (
    <Layout title="Tableau de bord">

      {/* Welcome */}
      <div style={styles.welcome}>
        <div>
          <h2 style={styles.welcomeTitle}>
            Bonjour, {user?.prenom} 👋
          </h2>
          <p style={styles.welcomeSub}>
            Voici un aperçu de l'activité RH d'aujourd'hui.
          </p>
        </div>
        <div style={styles.dateBadge}>
          📅 {new Date().toLocaleDateString('fr-FR', { weekday:'long', year:'numeric', month:'long', day:'numeric' })}
        </div>
      </div>

      {/* Stats */}
      {loading ? (
        <div style={styles.loader}>⏳ Chargement...</div>
      ) : (
        <div style={styles.statsGrid}>
          {statCards.map((s, i) => (
            <div key={i} style={styles.statCard}>
              <div style={{...styles.statIcon, background: s.bg, color: s.color}}>{s.icon}</div>
              <div style={{...styles.statNum, color: s.color}}>{s.value}</div>
              <div style={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Recent requests */}
      <div style={styles.grid2}>
        <div style={styles.card}>
          <div style={styles.cardTitle}>Demandes récentes</div>
          {[
            { name:'Karim Mansour',  type:'Congé annuel',        date:'01/03/2026', status:'En attente', sc:'pending' },
            { name:'Sara Boukadida', type:'Attestation travail',  date:'28/02/2026', status:'Approuvée',  sc:'approved' },
            { name:'Med Haddad',     type:'Prêt — 3 000 DT',     date:'27/02/2026', status:'En cours',   sc:'processing' },
            { name:'Leila Trabelsi', type:'Autorisation sortie',  date:'26/02/2026', status:'Approuvée',  sc:'approved' },
          ].map((r, i) => (
            <div key={i} style={styles.reqItem}>
              <div style={styles.reqAvatar}>{r.name.split(' ').map(n=>n[0]).join('')}</div>
              <div style={{flex:1}}>
                <div style={styles.reqName}>{r.name}</div>
                <div style={styles.reqType}>{r.type}</div>
              </div>
              <div style={{textAlign:'right'}}>
                <div style={styles.reqDate}>{r.date}</div>
                <div style={{...styles.badge, ...badgeStyle[r.sc]}}>{r.status}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Congés solde */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>Solde de congés</div>
          {[
            { label:'Congés annuels',      used:18, total:30, color:'var(--accent)' },
            { label:'Congés maladie',      used:3,  total:10, color:'var(--blue)' },
            { label:'Congés exceptionnels',used:1,  total:5,  color:'var(--green)' },
          ].map((c, i) => (
            <div key={i} style={{marginBottom:'20px'}}>
              <div style={{display:'flex',justifyContent:'space-between',fontSize:'13px',marginBottom:'8px'}}>
                <span style={{color:'var(--text2)'}}>{c.label}</span>
                <span style={{fontWeight:600,color:'var(--text)'}}>{c.used} / {c.total} jours</span>
              </div>
              <div style={styles.progressBg}>
                <div style={{...styles.progressFill, width:`${(c.used/c.total)*100}%`, background:c.color}} />
              </div>
            </div>
          ))}
          <div style={styles.infoBox}>
            💡 Il vous reste <strong style={{color:'var(--accent)'}}>12 jours</strong> de congés annuels utilisables avant le 31 décembre 2026.
          </div>
        </div>
      </div>
    </Layout>
  )
}

const badgeStyle = {
  pending:    { background:'#FFF7ED', color:'#EA580C' },
  approved:   { background:'var(--green-light)', color:'#16A34A' },
  processing: { background:'var(--blue-light)', color:'#1D4ED8' },
}

const styles = {
  welcome:{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'28px',flexWrap:'wrap',gap:'12px'},
  welcomeTitle:{fontFamily:'Instrument Serif, serif',fontSize:'28px',fontWeight:400,color:'var(--text)',letterSpacing:'-0.5px',marginBottom:'4px'},
  welcomeSub:{fontSize:'14px',color:'var(--text2)'},
  dateBadge:{background:'white',border:'1px solid var(--border)',borderRadius:'8px',padding:'8px 16px',fontSize:'13px',color:'var(--text2)'},
  loader:{textAlign:'center',padding:'40px',color:'var(--text2)'},
  statsGrid:{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:'16px',marginBottom:'24px'},
  statCard:{background:'white',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'22px',boxShadow:'var(--shadow-sm)'},
  statIcon:{width:'44px',height:'44px',borderRadius:'10px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'20px',marginBottom:'14px'},
  statNum:{fontFamily:'Instrument Serif, serif',fontSize:'36px',fontWeight:400,lineHeight:1,marginBottom:'4px'},
  statLabel:{fontSize:'12px',color:'var(--text2)',fontWeight:500},
  grid2:{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'20px'},
  card:{background:'white',border:'1px solid var(--border)',borderRadius:'var(--radius)',padding:'24px',boxShadow:'var(--shadow-sm)'},
  cardTitle:{fontFamily:'Instrument Serif, serif',fontSize:'16px',fontWeight:400,color:'var(--text)',marginBottom:'20px'},
  reqItem:{display:'flex',alignItems:'center',gap:'12px',padding:'12px 0',borderBottom:'1px solid var(--border)'},
  reqAvatar:{width:'36px',height:'36px',borderRadius:'8px',background:'linear-gradient(135deg,var(--accent),#c47c25)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'11px',fontWeight:600,color:'white',flexShrink:0},
  reqName:{fontSize:'13px',fontWeight:500,color:'var(--text)',marginBottom:'2px'},
  reqType:{fontSize:'11px',color:'var(--text2)'},
  reqDate:{fontSize:'11px',color:'var(--text2)',marginBottom:'4px'},
  badge:{fontSize:'10px',fontWeight:600,padding:'3px 8px',borderRadius:'20px',display:'inline-block'},
  progressBg:{background:'var(--surface)',borderRadius:'4px',height:'8px',overflow:'hidden'},
  progressFill:{height:'100%',borderRadius:'4px',transition:'width 0.5s ease'},
  infoBox:{background:'#FFF1F0',border:'1px solid rgba(255,45,32,0.15)',borderRadius:'8px',padding:'12px 14px',fontSize:'12px',color:'var(--text2)',marginTop:'8px'},
}