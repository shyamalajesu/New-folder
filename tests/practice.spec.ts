import { url } from 'inspector/promises';
import {test,expect} from 'playwright/test';

test("My first test", async({page}) => {
const website = page.goto("https://www.aspedian.com/")
const username = page. getByPlaceholder("Enter Email address")
const password = page. getByRole('textbox', {name :"Enter password"})
const loginButton = page. getByRole('button', {name: 'Sign In'})

await website;
await username.fill("learner@academian.com");
await password.fill("password123");
await loginButton.click()
await expect(page).toHaveURL("https://www.aspedian.com/home")

const exploreButton = page.getByRole('button',{name: "Explore"})
const coursesButton = page.getByRole('button', { name: 'Courses' })
const heading = page.getByText("Explore")

await exploreButton.first().click();
await coursesButton.first().click();
await expect(heading).toBeVisible();



})
