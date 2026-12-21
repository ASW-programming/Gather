import { useId } from "react";

type RadioGroupProps = {
	legend: string;
	options: { value: string; label: string; description?: string }[];
	value: string | null;
	onChange: (value: string) => void;
	required?: boolean;
};

function RadioGroup({
	legend,
	options,
	value,
	onChange,
	required,
}: RadioGroupProps) {
	const id = useId();

	return (
		<fieldset className="radio-group" role="radiogroup">
			<legend>{legend}</legend>

			{options.map((option) => {
				const inputId = `${id}-${option.value}`;

				return (
					<div key={option.value} className="radio-group__option">
						<input
							type="radio"
							id={inputId}
							name={id}
							value={option.value}
							checked={value === option.value}
							onChange={() => onChange(option.value)}
							required={required}
						/>
						<label htmlFor={inputId}>{option.label}</label>
					</div>
				);
			})}
		</fieldset>
	);
}

export default RadioGroup;
