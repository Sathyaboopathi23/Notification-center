import React from 'react'
import { useNotificationActions } from './useNotifications'

const DeeplyNestedButton = () => {
    const {addNotification}=useNotificationActions();

  return (
    <button onClick={()=>addNotification("Item added to Cart!","success")} style={{padding:"10px 20px"}}>Add to Cart</button>
  )
}

export default DeeplyNestedButton