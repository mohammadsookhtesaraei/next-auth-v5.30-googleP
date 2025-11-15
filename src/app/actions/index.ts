"use server"

import { signIn, signOut } from "@/auth"

export async function doSocialLogin(formData: FormData) {

    const actions = formData.get("action") ?? "";
    if (typeof actions !== "string") {
        return
    };

    switch (actions) {
        case "google":
            await signIn('google')
            break;

        case "github":
            await signIn('github')
            break;

        default: break;

    }


};


export async function doLogout() {
await signOut({ redirectTo: "/" })
}