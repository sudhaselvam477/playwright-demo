const {test, expect} = require('@playwright/test');

test('browser context first playwright test',async ({browser})=> {

  const coontext1= await browser.newContext();
  const page = await coontext1.newPage();
    await page.goto("https://rahulshettyacademy.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("SDET, QA Automation & AI Testing Courses | Rahul Shetty Academy");



});

test('page fixture first playwright test',async ({page})=> {

  
    await page.goto("https://google.com/");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google");



});

test('loginpage' ,async ({page})=>{
  const userName = page.locator("#username");
  const signinbutton = page.locator("#signInBtn");
  const cardtitle = page.locator('.card-body a');
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
 await userName.fill("rahulshetty");
 await page.locator('#password').fill("Learning@830$3mK2");
 await signinbutton.click();
 console.log(await page.locator("[style*='block']").textContent());
 await expect(page.locator("[style*='display']")).toContainText("Incorrect");
 await userName.fill("");
 await userName.fill("rahulshettyacademy");
 await signinbutton.click();
 console.log(await cardtitle.nth(1).textContent());
 console.log(await cardtitle.first().textContent());
 console.log(await cardtitle.allTextContents());



});


test('practice lets shop' , async({page}) =>{

 await page.goto ("https://rahulshettyacademy.com/client/#/auth/login")
 await page.locator('.text-reset').click();
 await page.locator('#firstName').fill("sudha");
 await page.locator('#lastName').fill("selvam");
 await page.locator('#userEmail').fill("sudhaselvam477@gmail.com");
 await page.locator('[id="userMobile"]').fill("2345678989");

 //await page.locator("//select[@class='custom-select ng-pristine ng-valid ng-touched']").click();
 //await page.locator("//select[@class='custom-select ng-pristine ng-valid ng-touched']").selectOption;
 await page.locator('[formcontrolname="occupation"]').selectOption({ label: 'Student' });
 await page.locator('[value="Female"]').click();
 await page.locator("#userPassword").fill("Saminathan2325!")
 await page.locator("#confirmPassword").fill("Saminathan2325!");
 await page.locator(".col-md-1").click();
 await page.locator("#login").click();
 await page.pause();



  });

  test('Login page' ,async({page})=>{

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    await page.locator("#userEmail").fill("sudhaselvam477@gmail.com")
    await page.locator("#userPassword").fill("Saminathan2325!")
    await page.locator("#login").click();
    //console.log(await page.locator(".card-body b").nth(0).textContent());
    await page.waitForLoadState('networkidle');
    console.log(await page.locator(".card-body b").allTextContents());
    
    await page.pause();  

  });

  test('UI test', async({page})=>{

    const blinkingtext = page.locator("[href*='documents-request']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshettyacademy");
    await page.locator("#password").fill("Learning@830$3mK2");
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");
    await page.locator(".checkmark").nth(1).click();
    await page.locator("#okayBtn").click();
    await expect( page.locator(".checkmark").last()).toBeChecked();
    console.log(await page.locator(".checkmark").last().isChecked());
    await page.locator("[type='checkbox']").click();
    await expect(page.locator('#terms')).toBeChecked();
    console.log(await page.locator('#terms').isChecked());
     await page.locator('#terms').uncheck();
     expect(await page.locator('#terms').isChecked()).toBeFalsy();
     await expect(blinkingtext).toHaveAttribute("class","blinkingText");

   // await page.pause();

  });



 test('child window handle' ,async ({browser})=>{
   const context = await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
   const documentlink = page.locator("[href*='documents-request']");
   const [childwindow] = await Promise.all([
    context.waitForEvent('page'),documentlink.click(),
  ])
   const text =  await childwindow.locator(".red").textContent();
   console.log(text);
   const arraytext = text.split('@');
   const domain = arraytext[1].split(' ')[0];
   //console.log(domain);
   await page.locator("#username").fill(domain);
   //await page.pause();
   console.log(await page.locator("#username").inputValue());




 });


test.only('end to end testing ', async({page})=>{

  const products =  page.locator(".card-body");
  const productName = "ZARA COAT 3";

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.locator("#userEmail").fill("sudhaselvam477@gmail.com");
  await page.locator("#userPassword").fill("Saminathan2325!")
  await page.locator('#login').click();
  await page.locator('.card-body b').first().waitFor();
   const titles = await page.locator(".card-body b").allTextContents();
   console.log(titles);
  const count = await products.count();
  for (let i =0 ; i<count ;i++){

   if(await products.nth(i).locator("b").textContent() === productName){
   // await products.nth(i).locator("text =' Add To Cart").click();
   await products.nth(i).getByRole('button', { name: 'Add To Cart' }).click();
    break;
   }

  }

  await page.locator("[routerlink*='cart']").click();
  await page.locator("[routerlink*='cart']").click();

console.log(await page.locator("body").innerText());
await page.locator("div li ").first().waitFor();

  const validation = await  page.locator("h3:has-text('ZARA COAT 3')").isVisible();
  //await expect(page.locator(".cartSection h3")).toContainText("ZARA COAT 3");
  
  expect(validation).toBeTruthy();
  await page.locator("text=Checkout").click();
  await page.locator('[type="text"]').nth(1).fill("5678");
  await page.locator('[type="text"]').nth(2).fill("Sudha Selvam");
  await page.locator('[name="coupon"]').fill("NA");
  await page.locator('[placeholder="Select Country"]').fill("India");
  //await page.pause();


});

