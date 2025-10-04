import React, { useEffect, useRef } from 'react'
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Title } from 'chart.js'

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Title)

export default function Dashboard(){
  const canvasRef = useRef()
  useEffect(() => {
    const ctx = canvasRef.current.getContext('2d')
    const chart = new Chart(ctx, {
      type:'line',
      data:{
        labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
        datasets:[{ label:'Lessons Completed', data:[1,2,3,3,4,5,6], tension:0.3 }]
      },
      options:{ responsive:true, maintainAspectRatio:false }
    })
    return ()=> chart.destroy()
  },[])
  return (
    <div className="card" style={{marginTop:12}}>
      <h4>Dashboard (sample)</h4>
      <div style={{height:200}}><canvas ref={canvasRef}></canvas></div>
      <p style={{fontSize:13}}>This is static sample data to demonstrate charts integration.</p>
    </div>
  )
}
