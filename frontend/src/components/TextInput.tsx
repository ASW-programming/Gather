import { useId } from "react";
import type { ComponentProps } from "react";

export interface TextInputProps extends Omit<
	ComponentProps<"input">,
	"type" | "size"
> {
	label: string;
	type?: "text" | "email" | "url" | "tel" | "search" | "password";
}

function TextInput({
	label,
	type = "text",

	...rest
}: TextInputProps) {
	const id = useId();

	return (
		<div className="text-input">
			<label htmlFor={id}>{label}</label>
			<input {...rest} id={id} type={type} />
		</div>
	);
}

export default TextInput;
