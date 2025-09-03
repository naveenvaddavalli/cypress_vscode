
describe('assertions-demo', () =>{

it('implicit-demo',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
    cy.url().should('include','orangehrmlive.com')
    cy.url().should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.url().should('contain','orangehrml')

    cy.get('.orangehrm-login-branding > img').should('be.visible')
    cy.get('.orangehrm-login-branding > img').should('exist')

    cy.xpath('//a').should('have.length','5')
    
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type('Admin')
    cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').should('have.value','Admin')

})
// explicit


it('explicit-demo',()=>{
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    
    cy.get("input[placeholder='Username']").type('Admin')
    cy.get("input[placeholder='Password']").type('admin123')
    cy.get("button[type='submit']").click()

})

})