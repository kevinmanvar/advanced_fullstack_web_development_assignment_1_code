import React from 'react'
import useCart from '../hooks/useCart'

export default function Cart(){
  const { items, add, clear, mergeWithServer } = useCart()
  const addSample = () => add({ id: 'course_1', title: 'Intro to EduStream', price: 499 })
  const onMerge = async () => {
    const token = localStorage.getItem('jwt')
    await mergeWithServer(token)
    alert('Merged (see console).')
  }
  return (
    <div className="card">
      <h4>Shopping Cart</h4>
      <button onClick={addSample}>Add sample course</button>
      <button onClick={onMerge} style={{marginLeft:8}}>Sync with server</button>
      <button onClick={clear} style={{marginLeft:8}}>Clear</button>
      <ul>
        {items.map(it => <li key={it.id}>{it.title} x {it.qty}</li>)}
      </ul>
    </div>
  )
}
