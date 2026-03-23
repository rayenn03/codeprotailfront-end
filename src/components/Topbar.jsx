import { useState } from 'react'

export default function Topbar({ title }) {
  const [notifOpen, setNotifOpen] = useState(false)

  return (
    <div style={styles.topbar}>
      <div style={styles.title}>{title}</div>
      <div style={styles.actions}>
        <div style={styles.notifBtn} onClick={() => setNotifOpen(!notifOpen)}>
          🔔
          <div style={styles.notifDot} />
          {notifOpen && (
            <div style={styles.notifPanel}>
              <div style={styles.notifHeader}>Notifications</div>
              {[
                { text: 'Demande de congé approuvée', time: 'Il y a 2 heures' },
                { text: 'Nouvelle demande de Karim', time: 'Il y a 4 heures' },
                { text: 'Document administratif disponible', time: 'Hier, 14h30' },
              ].map((n, i) => (
                <div key={i} style={styles.notifItem}>
                  <div style={styles.notifItemTitle}>• {n.text}</div>
                  <div style={styles.notifItemTime}>{n.time}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const styles = {
  topbar:{height:'64px',borderBottom:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'space-between',padding:'0 32px',background:'white',position:'sticky',top:0,zIndex:50},
  title:{fontFamily:'Instrument Serif, serif',fontSize:'20px',fontWeight:400,color:'var(--text)'},
  actions:{display:'flex',alignItems:'center',gap:'12px'},
  notifBtn:{width:'36px',height:'36px',borderRadius:'8px',background:'var(--surface)',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',fontSize:'16px',position:'relative'},
  notifDot:{position:'absolute',top:'6px',right:'6px',width:'8px',height:'8px',background:'var(--accent)',borderRadius:'50%',border:'2px solid white'},
  notifPanel:{position:'absolute',top:'44px',right:0,width:'300px',background:'white',border:'1px solid var(--border)',borderRadius:'12px',boxShadow:'var(--shadow-lg)',zIndex:200},
  notifHeader:{padding:'14px 16px',borderBottom:'1px solid var(--border)',fontWeight:600,fontSize:'14px',color:'var(--text)'},
  notifItem:{padding:'12px 16px',borderBottom:'1px solid var(--border)',cursor:'pointer'},
  notifItemTitle:{fontSize:'13px',fontWeight:500,color:'var(--text)',marginBottom:'3px'},
  notifItemTime:{fontSize:'11px',color:'var(--text2)'},
}