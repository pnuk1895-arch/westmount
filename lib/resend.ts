import { Resend } from "resend"



export function getResend()
{
    const api = process.env.Resend_Api_Key

    if(!api){
        throw new Error("RESEND_API_KEY is missing.")
    }

    return new Resend(api)
}