import { expect, driver } from '@wdio/globals'
import homePage from '../pageobjects/home.page.js'
import singupPage from '../pageobjects/singup.page.js'
import profilePage from '../pageobjects/profile.page.js'

describe('Minha Aplicação de Login', () => {
    it('Cadastro completo ebacshop', async () => {
        await homePage.openMenu('profile')
        await singupPage.selector()
        const firstNameInput = await $('#firstName');
        await firstNameInput.waitForDisplayed({ timeout: 10000 });
        await firstNameInput.setValue('SeuNome');
        await singupPage.singup('cadastro', 'ebac', 993563423, 'cadastro@ebac.com', 'ebac1111', 'ebac1111')
        await homePage.openMenu('profile')
        expect((await profilePage.profileName('ebac cadastro')).isDisplayed()).toBeTruthy()
        driver.pause(10000)
    })
})

