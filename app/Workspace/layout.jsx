import React from 'react'

function WorkspaceLayout({children}) {
  return (
   <workspaceProvider>
    {children}
   </workspaceProvider>
  )
}

export default WorkspaceLayout