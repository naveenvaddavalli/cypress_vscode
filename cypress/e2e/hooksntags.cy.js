//HOOKS//
//before
//after
//beforeEach
//afterEach

//TAGS
//.skip
//.only
//

describe('Hooks', ()=>{

    before(() => { 

        cy.log('*****launch app**********')

    })

    
    after(() => { 

        cy.log('*****close app**********')

    })

    
    beforeEach(() => { 

        cy.log('*****login**********')

    })

    
    afterEach(() => { 

        cy.log('*****logout**********')

    })

    it('search',()=>{

        cy.log('****searching******')

    })

    it('Advacne search',()=>{

        cy.log('**** advacne searching******')
        
    })

    it('listing products',()=>{
        cy.log('****products******')
    })

})