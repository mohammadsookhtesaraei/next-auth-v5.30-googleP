

// ایمپورت میشه تابع سوشال لاگین که از اکشن ایپورت شده برای پاس دادن به اکشن فرم تا دیتای فرم رو از فرم بگیریم

import { doSocialLogin } from "@/app/actions"

const LoginForm = () => {
  return (
    <form action={doSocialLogin}>
        <button 
        className="bg-pink-500 font-bold cursor-pointer text-white text-lg p-1 m-1 rounded-md hover:scale-105 active:scale-95  transition-transform duration-200 ease-out"
         type="submit" name="action" value="google">Sign In With Google</button>
        <button
        className="bg-blue-500 cursor-pointer text-white font-bold text-lg rounded-md m-1 p-1 hover:scale-105 active:scale-95  transition-transform duration-200 ease-out" type="submit" name="action" value="github">Sign In With gitHub</button>
    </form>
  )
}

export default LoginForm