import { organizationOptions } from "@/lib/validation/validationSchema";

interface Feedback {
    id: number;
    organization: string;
    feedback: string;
}

// Create a Map for fast lookup of organization labels
const organizationMap = new Map(organizationOptions.map(org => [org.value, org.label]));

// Fetch feedbacks from the API
async function fetchFeedbacks(): Promise<Feedback[]> {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/feedbacks`);

    if (!res.ok) {
        console.error('Failed to fetch feedbacks:', res.status, res.statusText);
        throw new Error('Failed to fetch feedbacks');
    }

    return await res.json(); // Adjusted to return the full response directly
}

export default async function FeedbacksPage() {
    // Ensure the feedbacks are properly awaited
    const feedbacks = await fetchFeedbacks();

    return (
        <div className="bg-zinc-950">
            <div className="mx-auto max-w-7xl">
                <div className="bg-zinc-900 py-10">
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="sm:flex sm:items-center">
                            <div className="sm:flex-auto">
                                <h1 className="text-base font-semibold leading-6 text-white">Feedbacks</h1>
                                <p className="mt-2 text-sm text-gray-300">
                                    A list of feedbacks submitted by users for different organizations.
                                </p>
                            </div>
                        </div>
                        <div className="mt-8 flow-root">
                            <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                                <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                                    <table className="min-w-full divide-y divide-gray-700">
                                        <thead>
                                        <tr>
                                            <th scope="col" className=" pl-4 pr-6 text-left text-sm font-semibold text-white sm:pl-0">
                                                Organization
                                            </th>
                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-white">
                                                Feedback
                                            </th>
                                        </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-800">
                                        {feedbacks.map((feed) => (
                                            <tr key={feed.id}>
                                                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-white sm:pl-0">
                                                    {organizationMap.get(feed.organization)}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{feed.feedback}</td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}