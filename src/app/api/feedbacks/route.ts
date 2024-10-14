import { NextResponse } from "next/server";
import { db } from "@/lib/db/db";
import { feedbacks } from "@/db/schema";

export async function GET(){
    try {
        // Fetch all feedbacks from the database
        const allFeedback = await (await db).select().from(feedbacks);

        // Return the feedbacks as JSON
        return NextResponse.json(allFeedback, { status: 200 });
    } catch (error) {
        console.error('Error fetching feedbacks:', error);
        return NextResponse.json({ message: 'Error fetching feedbacks' }, { status: 500 });
    }
}