import { useId } from "react";
import type { ComponentProps } from "react";

export type TextAreaProps = ComponentProps<"textarea"> & {
	label: string;
};

function TextArea({
	label,
	id,
	rows = 4,
	className = "",
	...props
}: TextAreaProps) {
	const generatedId = useId();
	const fieldId = id ?? generatedId;

	return (
		<div className={`textarea-field ${className}`.trim()}>
			<label htmlFor={fieldId}>{label}</label>
			<textarea id={fieldId} rows={rows} {...props} />
		</div>
	);
}

export default TextArea;
