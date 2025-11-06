import React, { useState, useRef } from 'react'
import api from '../services/api'
import Button from './Button'

export default function ImageUploader({ onResult }){
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [progress, setProgress] = useState(0)
  const [dragActive, setDragActive] = useState(false)
  const inputRef = useRef(null)

  const handleFile = (f) => {
    setError(null)
    setProgress(0)
    if (f) setFile(f)
  }

  const onChange = (e) => {
    const f = e.target.files[0]
    handleFile(f)
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragActive(false)
    const f = e.dataTransfer.files && e.dataTransfer.files[0]
    handleFile(f)
  }

  const onDragOver = (e) => { e.preventDefault() }
  const onDragEnter = (e) => { e.preventDefault(); setDragActive(true) }
  const onDragLeave = (e) => { e.preventDefault(); setDragActive(false) }

  const submit = async () => {
    if (!file) return setError('Please select an image first.')
    setLoading(true)
    setProgress(0)
    try {
      const form = new FormData()
      form.append('image', file)
      const res = await api.post('/api/detect', form, {
        onUploadProgress: (evt) => {
          if (evt.total) {
            const pct = Math.round((evt.loaded / evt.total) * 100)
            setProgress(pct)
          }
        }
      })
      setProgress(100)
      onResult(res.data)
    } catch (err) {
      console.error(err)
      setError(err?.response?.data?.error || err.message || 'Failed to call API')
    } finally {
      setLoading(false)
      setTimeout(() => setProgress(0), 600)
    }
  }

  return (
    <div className="uploader container">
      <div
        className={"file-dropzone " + (dragActive ? 'active' : '')}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onClick={() => inputRef.current && inputRef.current.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') inputRef.current && inputRef.current.click() }}
      >
        <input ref={inputRef} type="file" accept="image/*" onChange={onChange} style={{display:'none'}} />
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <path d="M16 16L12 12M12 12L8 16M12 12V21" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M21 15V8a2 2 0 0 0-2-2h-3.5l-1.5-2h-5l-1.5 2H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div style={{fontWeight:700}}>Click or drag image here</div>
            <div className="muted" style={{fontSize:'0.9rem'}}>PNG, JPG up to 8MB — image of the banknote</div>
          </div>
        </div>
      </div>

      {file && (
        <div style={{display:'flex',flexDirection:'column',gap:8,marginTop:12}}>
          <img className="preview" src={URL.createObjectURL(file)} alt="preview" />
          <div className="muted">{file.name} · {(file.size/1024/1024).toFixed(2)} MB</div>
        </div>
      )}

      {progress > 0 && (
        <div className="upload-progress" style={{marginTop:12}}>
          <div className="upload-progress-bar" style={{width: `${progress}%`}} />
        </div>
      )}

      <div style={{marginTop:12,display:'flex',gap:8,flexWrap:'wrap'}}>
        <Button className="primary" onClick={submit} disabled={loading}>{loading ? 'Detecting...' : 'Detect'}</Button>
        <Button className="ghost" onClick={() => { setFile(null); setError(null); setProgress(0); }}>
          Clear
        </Button>
      </div>
      {error && <div className="muted" style={{marginTop:8}}>{error}</div>}
    </div>
  )
}


