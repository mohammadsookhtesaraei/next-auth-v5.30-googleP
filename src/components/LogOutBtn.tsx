"use client"

import { doLogout } from "@/app/actions"


const LogOutBtn = () => {
  return (
    <button onClick={async()=>doLogout()}>LogOut</button>
  )
}

export default LogOutBtn