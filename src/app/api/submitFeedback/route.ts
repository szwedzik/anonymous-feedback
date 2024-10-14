import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db/db';
import { feedbacks } from '@/db/schema';
import { feedbackSchema } from '@/lib/validation/validationSchema'; // Import the Zod schema

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const connection = await db;

        // Validate the request body using Zod
        const result = feedbackSchema.safeParse(body);

        if (!result.success) {
            // If validation fails, return a 400 status with validation errors
            const errors = result.error.errors.map((err) => err.message);
            return NextResponse.json({ message: errors.join(', ') }, { status: 400 });
        }

        // If validation succeeds, insert the data into the database
        // Insert only the feedback message and organization, discards everything else
        const { feedback, organization } = result.data;

        await connection.insert(feedbacks).values({
            feedback,
            organization,
        });

        return NextResponse.json({ message: 'Feedback submitted successfully' }, { status: 200 });
    } catch (error) {
        console.error('Error saving feedback:', error);
        return NextResponse.json({ message: 'Error saving feedback' }, { status: 500 });
    }
}