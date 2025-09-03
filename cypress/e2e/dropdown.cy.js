
describe('dropdown-demo', ()=>{

    it.skip('dropdown with select', ()=>{
        cy.visit('https://www.zoho.com/commerce/free-demo.html')
        cy.get('#zcf_address_country')
        .select('Italy')
        .should('have.value','Italy')
        
    })
})


it.skip('dropdown without select', ()=>{
        cy.visit('https://www.dummyticket.com/dummy-ticket-for-visa-application/')
        cy.get('#select2-billing_country-container').click()
        cy.get('.select2-search__field').type('India')
        cy.get('.select2-results__option')
        .contains(/^India$/) // regex to match only "India" and nothing else
        .click()
        
        cy.get('#select2-billing_country-container').should('have.text','India')
    })

    

it.('Dynamic dropdown ', ()=>{
        cy.visit('https://www.google.com/')

        cy.get()
        
    })