import { expect, test } from "@playwright/test";

const email = process.env.MOCKATOO_TEST_EMAIL;
const password = process.env.MOCKATOO_TEST_PASSWORD;

test("Google sign-in reaches Mockatoo", async ({ page }) => {
	await page.goto("/");
	await page
		.getByRole("button", { name: "Sign in with Google", exact: true })
		.click();
	await expect(page).toHaveURL(/app\.mockatoo\.globalunderdog\.com\/login/);
	await expect(page.locator("#email")).toBeVisible();
});

test("Google sign-in completes", async ({ page }) => {
	test.skip(
		!email || !password,
		"Mockatoo test credentials are not configured",
	);
	await page.goto("/");
	await page
		.getByRole("button", { name: "Sign in with Google", exact: true })
		.click();
	await page.locator("#email").fill(email as string);
	await page.locator("#password").fill(password as string);
	await page.getByRole("button", { name: "Log in with password" }).click();
	await page.getByRole("button", { name: "Authorize", exact: true }).click();
	await expect(page.getByText(email as string, { exact: false })).toBeVisible();
});
