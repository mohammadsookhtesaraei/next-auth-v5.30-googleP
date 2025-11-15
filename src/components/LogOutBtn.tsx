"use client"

import { doLogout } from "@/app/actions"


const LogOutBtn = () => {
  return (
    // اسینک باید لوگ اوت کنیم چون لوگ اوت اسینک هست
    <button onClick={async()=>doLogout()}>LogOut</button>
  )
}

export default LogOutBtn