import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = <StrictMode><App initialPath={window.location.pathname + window.location.hash} /></StrictMode>
// Production pages already contain their route's HTML; dev renders from scratch.
if (root.hasAttribute('data-prerendered')) hydrateRoot(root, app)
else createRoot(root).render(app)
