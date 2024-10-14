"use client";

import {useState} from "react";
import TextArea from "@/components/textarea/TextArea";
import SelectMenu from "@/components/selectmenu/SelectMenu";
import { feedbackSchema } from "@/lib/validation/validationSchema";

export default function Home() {
    const [feedback, setFeedback] = useState('');
    const [organization, setOrganization] = useState('');
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState<string[]>([]); // For storing multiple validation errors


    { /* Submit feedback function */ }
    const submitFeedback = async () => {
        // Validate fields before submitting using Zod
        const result = feedbackSchema.safeParse({ feedback, organization });

        if (!result.success) {
            // If validation fails, set the errors and prevent submission
            const validationErrors = result.error.errors.map((error) => error.message);
            setErrors(validationErrors);
            return;
        }

        // Clear errors if validation passes
        setErrors([]);

        // Submit valid data to the API
        try {
            const response = await fetch('/api/submitFeedback', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    feedback: result.data.feedback,
                    organization: result.data.organization,
                }),
            });

            // Check if the response is successful
            if (!response.ok) {
                setMessage('Failed to submit feedback');
                console.error('Failed to submit feedback:', response.statusText);
                //throw new Error('Failed to submit feedback');
            }

            // Parse the response data
            const data = await response.json();
            setMessage(data.message); // Display success message

            // Clear the form after submission
            setFeedback('');
            setOrganization('');


        } catch (error) {
            setMessage('An error occurred. Please try again later.');
            console.error(error);
        }
    };

    return (
        <div className="flex justify-center items-center h-screen bg-zinc-950">
            <div className="w-full max-w-md p-8 bg-zinc-900 rounded-lg shadow-lg">
                <h1 className="text-2xl font-semibold text-gray-300 mb-6 text-center">Submit Anonymous Feedback</h1>

                {/* Display validation errors */}
                {errors.length > 0 && (
                    <div className="mb-4">
                        {errors.map((error, index) => (
                            <p key={index} className="text-red-500 text-sm">{error}</p>
                        ))}
                    </div>
                )}

                {/* Success or Error Message */}
                {message && <p className="mt-4 text-center text-sm text-gray-400">{message}</p>}

                {/* Feedback Text Area */}
                <TextArea value={feedback} onChange={setFeedback} />

                {/* Organization Select Menu */}
                <SelectMenu value={organization} onChange={setOrganization} />

                {/* Submit Button */}
                <button
                    onClick={submitFeedback}
                    className={`mt-6 w-full py-2 px-4 rounded-md text-white ${!feedback || !organization
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-400'}`}
                    disabled={!feedback || !organization} // Disable button if fields are empty
                >
                    Submit
                </button>

            </div>
        </div>
    );
}