"use server"
// دوتا تابع نعروف ایمپورت میشن
import { signIn, signOut } from "@/auth"



export async function doSocialLogin(formData: FormData) {
//  دیتا رو از فرم میگیریم توسطش نیمشون
    const actions = formData.get("action") ?? "";
    // چک کن که تایپ اف اکشن اگه رشته نیست ری ترن کن دیگه کاریا نجام نده
    if (typeof actions !== "string") {
        return
    };

    // سویچ

    switch (actions) {
        // کیس گوگل هست
        case "google":
            // بیاد عملیات ورود و شزطاشو امجام بده
            await signIn('google')
            break;

            // اگر گیت هابه که ما این پروژه فقط پروایدر گوگل رو داریم
        case "github":
            await signIn('github')
            break;
          
            // اگرم هیشکدوم نبود بریک کن
        default: break;

    }


};


// تابع  لوگ اوت وقتی کاربر این تابه رو اجرا میکنه سشن پاک بشه و ری دایرکت بشه به روت اصلی
export async function doLogout() {
await signOut({ redirectTo: "/" })
}