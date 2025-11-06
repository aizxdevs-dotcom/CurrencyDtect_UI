import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'

export default function Home(){
  return (
    <div className="container" style={{display:'flex',gap:20,alignItems:'center',flexWrap:'wrap'}}>
      <div style={{flex:'1 1 420px'}}>
        <h2 style={{color:'#07142a',fontSize:'2rem',marginTop:0}}>Detect and classify currency notes instantly</h2>
        <p className="muted">Upload an image of a banknote and our model will detect the denomination and return confidence and bounding boxes.</p>
        <div style={{marginTop:16}}>
          <Link to="/detect"><Button className="primary">Try Detection</Button></Link>
          <Link to="/detect" style={{marginLeft:10}}><Button className="ghost">Learn more</Button></Link>
        </div>
      </div>
      <div style={{flex:'0 0 420px'}}>
        <div style={{borderRadius:12,overflow:'hidden',boxShadow:'0 10px 40px rgba(2,6,23,0.25)'}}>
          <img src="/yraba.png" alt="money" style={{width:'100%',height:'100%',display:'block',objectFit:'cover'}} />
        </div>
      </div>
    </div>
  )
}
