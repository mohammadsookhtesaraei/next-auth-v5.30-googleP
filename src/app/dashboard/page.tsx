// ایپورت میشه
import { auth } from "@/auth"
// برای لوگ اوت کلاینت کامپونت هست چوت انکلیک داره بار همین بصوئرت کلاینت کامپونت جدا در اس اسر ایمپورت میشه
import LogOutBtn from "@/components/LogOutBtn";
// ری دایرکت
import { redirect } from "next/navigation"
const Dashboard =async () => {
  // اطلاعات کاربر که ورود کرده رو میگیره
const session=await auth();
// اگر لاگ نکرده بره به روت اصلی اجازه ورود نده
if(!session){
    redirect("/")
}
  return (
    <div>
      {/* کلایمن کامپونت لاگ اوت */}
        <LogOutBtn/>
    </div>
  )
}

export default Dashboard