import { z } from "zod";

type Organization = {
    value: string,
    label: string,
};

// List of options for the select menu
// Here you can configure available organizations for which feedback can be submitted
export const organizationOptions : Organization[] = [
    { value: 'org_a', label: 'Org A' },
    { value: 'org_b', label: 'Org B' },
    { value: 'org_c', label: 'Org C' },
];

export const feedbackSchema = z.object({
    feedback: z.string().min(1, 'Feedback is required').max(1000, 'Feedback cannot exceed 1000 characters').trim(),
    organization: z.string().refine((value) => organizationOptions.some((option) => option.value === value), {
        message: 'Invalid organization',
    }),
});