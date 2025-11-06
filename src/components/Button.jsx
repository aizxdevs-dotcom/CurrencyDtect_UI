import React from 'react'

export default function Button({children, className = '', onClick, type = 'button'}){
  const classes = `btn ${className}`.trim()
  return (
    <button type={type} className={classes} onClick={onClick}>
      <span className="glow" aria-hidden></span>
      <span style={{position:'relative',zIndex:1}}>{children}</span>
    </button>
  )
}
