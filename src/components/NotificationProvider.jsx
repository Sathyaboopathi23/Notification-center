import React, { useCallback, useState } from 'react'
import { NotificationContext, NotificationUpdateContext } from './NotificationContext';

const NotificationProvider = ({children}) => {
    const [notifications, setNotifications]=useState([]);

    const addNotification=useCallback((message, type="info")=>{
        const id=Date.now()+Math.random();
        setNotifications(prev=>[...prev, {id,message,type}]);

        setTimeout(()=>{
            setNotifications(prev=>prev.filter(n=>n.id!==id))
        },3000)
    },[])

    const removeNotification=useCallback((id)=>{
        setNotifications(prev=>prev.filter(n=>n.id!==id))
    },[])
  return (
    <NotificationContext.Provider value={notifications}>
        <NotificationUpdateContext.Provider  value={{addNotification,removeNotification}}>
            {children}
        </NotificationUpdateContext.Provider >
    </NotificationContext.Provider>
  )
}

export default NotificationProvider