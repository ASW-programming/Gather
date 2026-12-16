import { describe, it, expect } from "vitest";
import { sum } from "./sum";

describe("sum", () => {
	it("should add two numbers", () => {
		expect(sum(2, 3)).toBe(5);
	});

	it("should handle negative numbers", () => {
		expect(sum(-2, 3)).toBe(1);
	});
});
