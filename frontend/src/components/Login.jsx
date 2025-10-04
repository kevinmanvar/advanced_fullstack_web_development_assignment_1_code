import React, { useState } from 'react'
export default function Login(){
  const [email, setEmail] = useState('user@example.com')
  const [password, setPassword] = useState('password')
  const [token, setToken] = useState(null)
  const onSubmit = async (e) => {
    e.preventDefault()
    const res = await fetch('http://localhost:4000/auth/login', {
      method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email,password})
    })
    const data = await res.json()
    if(data.token){ setToken(data.token); localStorage.setItem('jwt', data.token) }
  }
  return (
    <div className="card" style={{marginBottom:12}}>
      <h4>Login (mock)</h4>
      <form onSubmit={onSubmit}>
        <div><input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <div><input required placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        <div style={{marginTop:8}}>
          <button type="submit">Login</button>
        </div>
      </form>
      {token && <p style={{fontSize:13}}>Token saved to localStorage (mock).</p>}
    </div>
  )
}
