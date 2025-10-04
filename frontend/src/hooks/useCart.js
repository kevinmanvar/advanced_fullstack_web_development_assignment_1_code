import { useEffect, useState } from 'react'
const CART_KEY = 'edustream_cart_v1'
export default function useCart(){
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || [] } catch { return [] }
  })
  useEffect(() => localStorage.setItem(CART_KEY, JSON.stringify(items)), [items])
  const add = (item) => {
    setItems(prev => {
      const idx = prev.findIndex(i => i.id === item.id)
      if(idx>=0){
        const copy=[...prev]; copy[idx].qty += item.qty || 1; return copy
      }
      return [...prev, {...item, qty: item.qty||1}]
    })
  }
  const clear = () => setItems([])
  const mergeWithServer = async (token) => {
    // If logged in, sync local cart to backend
    try {
      const res = await fetch('http://localhost:4000/cart/merge', {
        method:'POST', headers:{ 'Content-Type':'application/json', Authorization: token ? ('Bearer '+token) : '' },
        body: JSON.stringify({ items })
      })
      if(res.ok){
        const data = await res.json()
        setItems(data.items || [])
      }
    } catch(e){ console.error('merge failed', e) }
  }
  return { items, add, clear, mergeWithServer }
}
