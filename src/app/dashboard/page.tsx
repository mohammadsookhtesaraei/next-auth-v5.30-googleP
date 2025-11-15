
import { auth } from "@/auth"
import LogOutBtn from "@/components/LogOutBtn";
import { redirect } from "next/navigation"
const Dashboard =async () => {
const session=await auth();

if(!session){
    redirect("/")
}
  return (
    <div>
        <LogOutBtn/>
    </div>
  )
}

export default Dashboard