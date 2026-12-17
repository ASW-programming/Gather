import type { ComponentProps } from "react";

// React looks up every prop a button can take
type ButtonProps = ComponentProps<"button">;

function Button({
	type = "button",
	className = "",
	children,

	...props
}: ButtonProps) {
	return (
		<button type={type} className={`button ${className}`.trim()} {...props}>
			{children}
		</button>
	);
}

export default Button;
