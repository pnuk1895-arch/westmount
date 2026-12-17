import { handleApiError } from "@/lib/api-error";
import { errorResponse, successResponse } from "@/lib/api-response";
import { AppError } from "@/lib/error";
import { getResend } from "@/lib/resend";
import { contactSchema } from "@/validations/auth.validation";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from 'resend';


export async function POST(request: NextRequest) {
    try {

        const body = await request.json();

        const ParsedData = contactSchema.safeParse(body)

        if (!ParsedData.success) {

            throw new AppError(ParsedData.error.issues[0]?.message,400)
        }

        const {
            email,
            phoneNumber,
            message,
        } = ParsedData.data

        const Form = process.env.EMAIL_FROM
        const to = process.env.EMAIL_TO

        if (!Form || !to) {
            throw new AppError("Email configuration is missing.",400, "EMAIL_CONFIGURATION_IS_MISSING"  );
        }

        const resend = getResend();

        const { data, error } = await resend.emails.send(
            {
                from: `Westmount Enquiries <${Form}>`,

                to: [to],

                replyTo: email,

                subject: "New Contact Enquiry | Westmount",

                text: `
                    New Customer Enquiry

                    Email: ${email}
                    Phone Number: ${phoneNumber}

                    Message:
                    ${message}

                    Submitted through the Westmount website.
                                `.trim(),
            }
        )

        if(error){
            throw new AppError("Resend Error:", 400, error.name )
        }

            return successResponse(data,"Enquiry submitted successfully.", 200)

        return 

    } catch (error) {

      return handleApiError(error)
    }
}