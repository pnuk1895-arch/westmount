"use client"


import { Reveal } from "@/components/ui/Motion";
import { contactDetailsContent, contactItems, enquiryContent, interestOptions, mapContent } from "@/components/pages/Contact/sections/ContactSection/Data";
import { ArrowUpRight } from "lucide-react";
import PanelHeading from "@/components/ui/Contact/PanelHeading";
import MapCard from "@/components/ui/Contact/MapCard";
import ContactInfoItem from "@/components/ui/Contact/ContactInfoItem";
import FormField from "@/components/ui/Contact/FormField";
import { contactSchema } from "@/validations/auth.validation";
import api from "@/lib/api-axios";
import axios from "axios";


function EnquiryForm() {
    const { title, description, consent, note, submitLabel } = enquiryContent;

    async function HandleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const formValues = Object.fromEntries(formData.entries());

        const parsedForm = contactSchema.safeParse(formValues);

        if (!parsedForm.success) {
            console.log(parsedForm.error?.issues[0]?.message)
            return;
        }
        console.log(parsedForm.data)
        try {
            const response = await api.post("/api/Pages/Contact", parsedForm.data)

            console.log(response.data)
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.log(error.response?.data);
                console.log(error.response?.status);
                console.log(error.message);
            } else {
                console.log("Unexpected error:", error);
            }
        }


    }

    return (
        <div className="flex flex-col gap-8">
            <PanelHeading title={title} description={description} />

            <form onSubmit={HandleSubmit} className="grid gap-5 sm:grid-cols-2">
                <FormField id="fullName" label="Full Name" placeholder="Your full name" autoComplete="name" required />
                <FormField
                    id="phoneNumber"
                    type="tel"
                    label="Phone Number"
                    placeholder="+91 00000 00000"
                    autoComplete="tel"
                    required
                />
                <FormField
                    id="email"
                    type="email"
                    label="Email Address"
                    placeholder="you@example.com"
                    autoComplete="email"
                />
                <FormField id="interest" as="select" label="I Am Interested In" options={interestOptions} />
                <FormField
                    id="message"
                    as="textarea"
                    label="Your Message"
                    placeholder="Tell us about your requirement"
                    className="sm:col-span-2"
                />

                <label htmlFor="consent" className="flex items-start gap-3 sm:col-span-2">
                    <input id="consent" name="consent" type="checkbox" className="mt-1 size-4 shrink-0 accent-brand-orange" />
                    <span className="body-description">{consent}</span>
                </label>

                <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:gap-6">
                    <button
                        type="submit"
                        className="btn-accent min-h-11 shrink-0 whitespace-nowrap font-body text-xs font-bold uppercase tracking-wide sm:text-sm"
                    >
                        {submitLabel}
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                    </button>

                    <p className="body-description sm:border-l sm:border-brand-forest/20 sm:pl-6">{note}</p>
                </div>
            </form>
        </div>
    );
}

function ContactDetails() {
    return (
        <div className="flex flex-col gap-8 ">
            <PanelHeading title={contactDetailsContent.title} tone="dark" />

            <ul className="flex flex-col gap-6">
                {contactItems.map((item) => (
                    <ContactInfoItem key={item.label} {...item} />
                ))}
            </ul>

            <div className="border-t border-brand-gold/25 pt-8">
                <MapCard href={mapContent.href} label={mapContent.label} />
            </div>
        </div>
    );
}

/** Two halves: enquiry form on ivory, contact details on forest green. */
export default function ContactSection() {
    return (
        <section id="enquiry" className=" grid lg:grid-cols-2 overflow-x-clip ">

            {/* Form */}

            <div className="bg-brand-ivory px-6 py-12 sm:px-10 md:py-16 lg:px-16 lg:py-24 xl:px-24 ">
                <Reveal direction="left" className="mx-auto min-w-0 w-full max-w-xl">
                    <EnquiryForm />
                </Reveal>
            </div>

            {/* Details */}

            <div className="brand-gradient min-w-0 border-t-4 border-brand-orange px-6 py-12 sm:px-10 md:py-16 lg:border-l-4 lg:border-t-0 lg:px-16 lg:py-24 xl:px-24">
                <Reveal direction="right" delay={0.1} className="mx-auto w-full max-w-xl">
                    <ContactDetails />
                </Reveal>
            </div>
        </section>
    );
}



// 