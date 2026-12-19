import { useId } from "react";
import type { ComponentProps } from "react";

export type TextAreaProps = ComponentProps<"textarea"> & {
	label: string;
	helpText?: string;
	error?: string;
};

function TextArea({
	label,
	helpText,
	error,
	id,
	className = "",
	rows = 4,
	required,
	"aria-describedby": describedByProp,
	...props
}: TextAreaProps) {
	const generatedId = useId();
	const fieldId = id ?? generatedId;
	const messageId = `${fieldId}-message`;

	const message = error ?? helpText;
	const describedBy =
		[describedByProp, message ? messageId : undefined]
			.filter(Boolean)
			.join(" ") || undefined;

	return (
		<div
			className={`textarea-field ${error ? "textarea-field--invalid" : ""} ${className}`.trim()}>
			<label htmlFor={fieldId} className="textarea-field__label">
				{label}
				{required && (
					<span
						className="textarea-field__required"
						aria-hidden="true">
						*
					</span>
				)}
			</label>

			<textarea
				{...props}
				id={fieldId}
				rows={rows}
				required={required}
				aria-invalid={error ? true : undefined}
				aria-describedby={describedBy}
				className="textarea-field__control"
			/>

			{message && (
				<p
					id={messageId}
					className={
						error ? "textarea-field__error" : "textarea-field__help"
					}
					role={error ? "alert" : undefined}>
					{message}
				</p>
			)}
		</div>
	);
}

export default TextArea;
