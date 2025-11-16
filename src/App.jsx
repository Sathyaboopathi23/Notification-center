import React from 'react'
import NotificationProvider from './components/NotificationProvider'
import NotificationPortal from './components/NotificationPortal'
import DeeplyNestedButton from './components/DeeplyNestedButton'

const App = () => {
  return (
    <NotificationProvider>
      <NotificationPortal />
      <div style={{padding:"20px"}}>
        <h1>Real-Time Notification Center</h1>
        <DeeplyNestedButton />
      </div>
    </NotificationProvider>
  )
}

export default App