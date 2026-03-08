import {Suspense} from 'react'
import {useRoutes} from "react-router-dom"
import routes from '@/router'


function App() {
  return (
    <div className="app">
      <div className="header">Header</div>
      <div className="page">
        <Suspense fallback= "loading">
          { useRoutes(routes) }
        </Suspense>
      </div>
      <div className="footer">Footer</div>
    </div>
  )
}

export default App
