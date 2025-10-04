import React, { useRef, useEffect } from 'react'

const sampleVideo = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'

export default function MediaGallery(){
  const videoRef = useRef()
  const canvasRef = useRef()

  useEffect(() => {
    const video = videoRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    function draw(){
      if(!video || video.paused) {
        requestAnimationFrame(draw)
        return
      }
      // simple overlay: draw progress bar and timestamp
      ctx.clearRect(0,0,canvas.width,canvas.height)
      ctx.fillStyle = 'rgba(0,0,0,0.4)'
      ctx.fillRect(0,canvas.height-20, canvas.width, 20)
      const progress = (video.currentTime / video.duration) || 0
      ctx.fillStyle = 'rgba(255,255,255,0.8)'
      ctx.fillRect(0, canvas.height-20, canvas.width*progress, 20)
      ctx.fillStyle = 'white'
      ctx.font = '12px sans-serif'
      const ts = Math.floor(video.currentTime) + 's / ' + Math.floor(video.duration) + 's'
      ctx.fillText(ts, 6, canvas.height-6)
      requestAnimationFrame(draw)
    }

    function onPlay(){
      canvas.width = canvas.clientWidth * devicePixelRatio
      canvas.height = canvas.clientHeight * devicePixelRatio
      ctx.scale(devicePixelRatio, devicePixelRatio)
      requestAnimationFrame(draw)
    }

    video.addEventListener('play', onPlay)
    return () => video.removeEventListener('play', onPlay)
  }, [])

  return (
    <div className="card">
      <h3>Media Gallery</h3>
      <video ref={videoRef} controls src={sampleVideo} poster="" style={{width:'100%'}}></video>
      <canvas ref={canvasRef} height="60"></canvas>
      <p style={{fontSize:13, opacity:0.8}}>Canvas overlay shows a simple progress bar and timestamp while video plays.</p>
    </div>
  )
}
