import React from 'react'

function provider({children}) {
  return (
    <SideProvider>
        <AppSidebar />
        <SidebarTrigger/>
    <div>{children}</div>
   
    </SideProvider>
  )
}

export default provider