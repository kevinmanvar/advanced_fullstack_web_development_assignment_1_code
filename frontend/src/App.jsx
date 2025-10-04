import React from 'react'
import useTheme from './hooks/useTheme'
import MediaGallery from './components/MediaGallery'
import Login from './components/Login'
import Cart from './components/Cart'
import Dashboard from './components/Dashboard'

export default function App(){
  const [theme, setTheme] = useTheme()
  return (
    <div className={theme === 'dark' ? 'app dark' : 'app'}>
      <header style={{display:'flex', gap:12, padding:12, alignItems:'center', borderBottom:'1px solid #ddd'}}>
        <h2>EduStream Prototype</h2>
        <div style={{marginLeft:'auto', display:'flex', gap:8}}>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            Toggle {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>
      <main style={{padding:12}}>
        <section style={{display:'grid', gridTemplateColumns:'1fr 320px', gap:20}}>
          <div>
            <MediaGallery />
            <hr/>
            <Dashboard />
          </div>
          <aside>
            <Login />
            <Cart />
          </aside>
        </section>
      </main>
    </div>
  )
}
