import {
    UserRound,
    BriefcaseBusiness,
    FileText,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import { ApplicationFieldProps } from "./JoinOurTeam";


interface ApplicationFormGroup {
    id: string;
    title: string;
    icon: LucideIcon;
    fields: readonly ApplicationFieldProps[];
}

interface JoinOurTeamData {
    eyebrow: string;
    title: string;
    description: string;
    badge: string;

    groups: readonly ApplicationFormGroup[];

    resume: {
        heading: string;
        icon: LucideIcon;
        name: string;
        title: string;
        description: string;
        accept: string;
        required: boolean;
    };

    coverLetter: ApplicationFieldProps;

    consent: {
        name: string;
        label: string;
        linkLabel: string;
        href: string;
    };

    submitLabel: string;
    note: string;
}

export const joinOurTeamData = {
    eyebrow: "Join Our Team",

    title: "Job Application Form",

    description:
        "Share your details with us and take the next step in your professional journey at Westmount.",

    badge: "Official Recruitment Portal",

    groups: [
        {
            id: "personal-information",

            title: "1. Personal Information",

            icon: UserRound,

            fields: [
                {
                    name: "fullName",
                    label: "Full Name",
                    placeholder: "Enter your full name",
                    type: "text",
                    autoComplete: "name",
                    required: true,
                },
                {
                    name: "email",
                    label: "Email Address",
                    placeholder: "e.g. name@example.com",
                    type: "email",
                    autoComplete: "email",
                    required: true,
                },
                {
                    name: "phoneNumber",
                    label: "Phone Number",
                    placeholder: "Enter your mobile number",
                    type: "tel",
                    autoComplete: "tel",
                    required: true,
                },
                {
                    name: "experience",
                    label: "Total Experience",
                    placeholder: "Select your experience level",
                    type: "select",
                    required: true,

                    options: [
                        {
                            label: "Fresher",
                            value: "fresher",
                        },
                        {
                            label: "Less than 1 year",
                            value: "less-than-1",
                        },
                        {
                            label: "1–3 years",
                            value: "1-3",
                        },
                        {
                            label: "3–5 years",
                            value: "3-5",
                        },
                        {
                            label: "5–10 years",
                            value: "5-10",
                        },
                        {
                            label: "10+ years",
                            value: "10-plus",
                        },
                    ],
                },
            ],
        },

        {
            id: "professional-information",

            title: "2. Professional & Job Details",

            icon: BriefcaseBusiness,

            fields: [
                {
                    name: "position",
                    label: "Position Applied For",
                    placeholder: "Select your preferred position",
                    type: "select",
                    required: true,

                    options: [
                        {
                            label: "General Application",
                            value: "general",
                        },
                        {
                            label: "Civil Engineering",
                            value: "civil-engineering",
                        },
                        {
                            label: "Site Supervision",
                            value: "site-supervision",
                        },
                        {
                            label: "Project Management",
                            value: "project-management",
                        },
                        {
                            label: "Real Estate Sales",
                            value: "real-estate-sales",
                        },
                        {
                            label: "Business Development",
                            value: "business-development",
                        },
                        {
                            label: "Marketing",
                            value: "marketing",
                        },
                        {
                            label: "Finance & Accounts",
                            value: "finance-accounts",
                        },
                        {
                            label: "HR & Administration",
                            value: "hr-administration",
                        },
                        {
                            label: "Other",
                            value: "other",
                        },
                    ],
                },
                {
                    name: "qualification",
                    label: "Highest Qualification",
                    placeholder: "Select highest qualification",
                    type: "select",
                    required: true,

                    options: [
                        {
                            label: "Higher Secondary",
                            value: "higher-secondary",
                        },
                        {
                            label: "Diploma",
                            value: "diploma",
                        },
                        {
                            label: "Bachelor's Degree",
                            value: "bachelor",
                        },
                        {
                            label: "Master's Degree",
                            value: "master",
                        },
                        {
                            label: "Doctorate",
                            value: "doctorate",
                        },
                        {
                            label: "Other",
                            value: "other",
                        },
                    ],
                },
                {
                    name: "currentCTC",
                    label: "Current CTC (LPA)",
                    placeholder: "e.g. 5.5 LPA",
                    type: "text",
                },
                {
                    name: "expectedCTC",
                    label: "Expected CTC (LPA)",
                    placeholder: "e.g. 8 LPA or Negotiable",
                    type: "text",
                    required: true,
                },
                {
                    name: "noticePeriod",
                    label: "Notice Period",
                    placeholder: "Select notice duration",
                    type: "select",
                    required: true,

                    options: [
                        {
                            label: "Immediate Joining",
                            value: "immediate",
                        },
                        {
                            label: "15 Days",
                            value: "15-days",
                        },
                        {
                            label: "30 Days",
                            value: "30-days",
                        },
                        {
                            label: "60 Days",
                            value: "60-days",
                        },
                        {
                            label: "90 Days",
                            value: "90-days",
                        },
                        {
                            label: "Negotiable",
                            value: "negotiable",
                        },
                    ],
                },
                {
                    name: "portfolio",
                    label: "LinkedIn / Portfolio URL",
                    placeholder: "https://linkedin.com/in/your-profile",
                    type: "url",
                },
            ],
        },
    ],

    resume: {
        heading: "3. Resume Attachment",
        icon: FileText,
        name: "resume",
        title: "Upload your Resume / CV",
        description:
            "Supports PDF, DOC and DOCX formats (Max 3 MB)",
        accept: ".pdf,.doc,.docx",
        required: true,
    },

    coverLetter: {
        name: "coverLetter",
        label: "Cover Letter / Key Professional Summary",
        placeholder:
            "Highlight your professional achievements, relevant experience, technical expertise and why you would be a great fit for Westmount.",
        type: "textarea",
        required: false,
    },

    consent: {
        name: "consent",
        label:
            "I consent to the processing of my personal information for recruitment purposes in accordance with the",
        linkLabel: "Privacy Policy",
        href: "/privacy-policy",
    },

    submitLabel: "Submit Job Application",

    note:
        "Your application will be reviewed by Westmount's recruitment team.",
} satisfies JoinOurTeamData;

export type { JoinOurTeamData };