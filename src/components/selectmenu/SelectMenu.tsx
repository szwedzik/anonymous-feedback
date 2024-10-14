import { ChangeEvent } from 'react';
import { organizationOptions } from "@/lib/validation/validationSchema";

interface SelectMenuProps {
    value: string;
    onChange: (value: string) => void;
}


export default function SelectMenu({ value, onChange }: SelectMenuProps) {
    // Handle change event for select menu, updates value in parent component state
    const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
        onChange(e.target.value);
    };

    return (
        <div>
            <label htmlFor="organization" className="block text-sm font-medium leading-6 text-gray-300">
                Organization for which the feedback is intended
            </label>
            <select
                id="organization"
                name="organization"
                className="mt-2 block w-full rounded-md bg-zinc-800 border-0 py-1.5 pl-3 pr-10 text-gray-300 shadow-sm ring-1 ring-inset ring-gray-600 focus:ring-2 focus:ring-indigo-600 sm:text-sm sm:leading-6"
                value={value} // Controlled value
                onChange={handleChange} // Call onChange when select changes
                required
            >
                <option value={""} hidden>Select the organization for feedback</option>
                {/* Map over the options and create a select option for each element */}
                {organizationOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
}