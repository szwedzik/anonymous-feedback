import { ChangeEvent } from 'react';

interface TextAreaProps {
    value: string;
    onChange: (value: string) => void;
}

export default function TextArea({ value, onChange }: TextAreaProps) {
    // Handle change event for textarea, updates value in parent component state
    const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        onChange(e.target.value);
    };

    return (
        <div className="mb-4">
            <label htmlFor="feedback" className="block text-sm font-medium leading-6 text-gray-300">
                Your feedback
            </label>
            <div className="mt-2">
        <textarea
            rows={4}
            name="feedback"
            id="feedback"
            className="block w-full rounded-md border-0 py-1.5 px-3 text-gray-300 bg-zinc-800 shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
            value={value}
            onChange={handleChange}
            maxLength={1000}
            required
        />
            </div>
        </div>
    );
}