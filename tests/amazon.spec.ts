import {test, expect} from 'playwright/test';

test("My first amzon test", async({page}) =>{
const website = page.goto("https://www.amazon.in")
const searchbox = page.getByPlaceholder("Search Amazon.in")
const  button = page.getByRole('button',{name: "Continue shopping"})
const searchButton = page.locator('[type="submit"]')

await website;
await button.click();
await searchbox.click();
await searchbox.fill("tops for women");
await searchButton.click();



})