import {Suspense} from 'react'
import {useRoutes} from "react-router-dom"
import routes from '@/router'

import useScrollTop from './hooks/useScrollTop'
import AppHeader from './components/app-header'
import AppFooter from './components/app-footer'

function App() {
  // 切换页面时，将页面滚动至最上方
  useScrollTop();
  return (
    <div className="app">
      <AppHeader />
      <div className="page">
        <Suspense fallback = "loading">
          { useRoutes(routes) }
        </Suspense>
      </div>
      <AppFooter />
    </div>
  )
}

export default App
