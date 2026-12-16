export interface CommitmentData {
    id: string;
    title: string;
    descriptionBefore: string;
    companyName: string;
    descriptionAfter: string;
    signature: string;
}

const COMPANY_NAME = "WESTMOUNT REALTECH INFRA PVT. LTD.";

export const ourCommitmentData: CommitmentData = {
    id: "our-commitment",

    title: "Our Commitment",

    descriptionBefore: "At ",

    companyName: COMPANY_NAME,

    descriptionAfter:
        ", every project represents our commitment to trust, quality, and progress. We continuously strive to create meaningful real estate opportunities and build a stronger foundation for tomorrow.",

    signature: COMPANY_NAME,
};