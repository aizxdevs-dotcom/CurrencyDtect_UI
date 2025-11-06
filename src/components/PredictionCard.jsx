import React, { useEffect, useState } from 'react'

export default function PredictionCard({ prediction, index = 0 }){
  // prediction is assumed to come from Roboflow -> contains class, confidence, bbox maybe
  const { class: cls, confidence, x, y, width, height } = prediction || {}
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // small delay to allow staggered animations when index is provided
    const t = setTimeout(() => setMounted(true), Math.min(300, index * 60))
    return () => clearTimeout(t)
  }, [index])

  return (
    <div className={`prediction ${mounted ? 'enter' : ''}`}> 
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div><strong>{cls}</strong></div>
        <div className="muted">{Math.round((confidence||0)*100)}%</div>
      </div>
      {typeof x !== 'undefined' && (
        <div className="muted" style={{marginTop:8}}>BBox: {Math.round(x)}, {Math.round(y)}, {Math.round(width)}, {Math.round(height)}</div>
      )}
    </div>
  )
}
