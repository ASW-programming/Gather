import type { ComponentProps } from "react";

// Everything a normal input accepts except "type" and "children"
type CheckboxProps = Omit<ComponentProps<"input">, "type" | "children"> & {
	label: string;
};

function Checkbox({ label, ...props }: CheckboxProps) {
	return (
		<label className="checkbox">
			<input {...props} type="checkbox" />
			{label}
		</label>
	);
}

export default Checkbox;
