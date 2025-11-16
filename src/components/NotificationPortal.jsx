import React from 'react'
import { useNotificationActions, useNotifications } from './useNotifications'

const NotificationPortal = () => {
    const notifications=useNotifications();
    const {removeNotification}=useNotificationActions();
  return (
    <div style={styles.container}>
        {notifications.map(n=>(
            <div key={n.id} onClick={()=>removeNotification(n.id)}
            style={{...styles.toast, ...styles[n.type]}}>{n.message}</div>
        ))}
    </div>
  )
}

const styles={
     container: {
        position: "fixed",
        top: 10,
        right: 10,
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        zIndex: 9999,
    },
    toast: {
        padding: "12px 18px",
        borderRadius: "6px",
        cursor: "pointer",
        color: "white",
        fontWeight: "bold",
        minWidth: "200px",
        marginTop: "5px",
        pointerEvents: "auto",
        position: "relative"
    },
    success: {background:"green"}
}

export default NotificationPortal