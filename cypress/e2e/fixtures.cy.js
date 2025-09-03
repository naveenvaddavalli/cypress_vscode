
describe('assertions-demo', () =>{

it('implicit-demo',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.fixture('orangehrm').then((data) => {

    
     cy.get("input[placeholder='Username']").type(data.username)
    cy.get("input[placeholder='Password']").type(data.password)
    cy.get("button[type='submit']").click()

})
})

})