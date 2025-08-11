import {test,expect} from '@playwright/test'

test.only('Testing the signup form using playwright', async({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/signup')
    await page.getByPlaceholder('Name').fill('Rohan Singh')
    await page.getByPlaceholder('Email').fill('example3@gmail.com')
    await page.getByPlaceholder('Password').fill('12345678')
    await page.getByLabel('Python').check()
    await page.getByLabel('JavaScript').check()
    await page.locator('#gender1').click()
    const dropDown = await page.locator('#state')
    await dropDown.selectOption({label:'Assam'})
    const multiDropdown = await page.locator('#hobbies')
    await multiDropdown.selectOption(['Playing','Reading'])
    await page.locator("//button[contains(text(),'Sign up')]").click()
    //await page.waitForTimeout(5000)
    const success = await page.locator("//div[@role='alert']//div[2]").innerText()
    await expect(success).toContain('Signup successfully, Please login!')
    const currentUrl = await page.url();
    await expect(page).toHaveURL('https://freelance-learn-automation.vercel.app/login');



    

})