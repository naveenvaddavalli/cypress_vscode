
describe('CSSLocators', () => {

    it('csslocators', () => {

        cy.visit('https://www.walmart.com/')

        cy.wait(2000);

        cy.xpath('//input[@type="search"]').type("shirts")
        cy.wait(2000);

        cy.xpath('//i[@class="ld ld-Search absolute"]').click()

        cy.wait(2000);

        //validations

        // id = #
        // class =.

        cy.xpath('//h2[@class="f4 f3-m lh-title ma0 di"]').contains('Results for "shirts"') //Assertion

    }) 



})