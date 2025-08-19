import {test} from "@playwright/test"
import {Formfill} from "../pages/bsicForm"
//import basicForm from "../fixtures/basicForm.json"
import basicForm from '../fixtures/basicForm.json' assert { type: 'json' };


test('form validation', async({page})=>{

    const form = new Formfill(page);
     test.setTimeout(60000);
    await form.userpage()
    await form.userdetailes(basicForm)
await form.stateandcity(basicForm.state, basicForm.city);
})