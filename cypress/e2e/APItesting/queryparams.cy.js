

describe('query params', ()=>{

    it('passing query params',()=>{

        cy.request({
            method : 'GET',
            url: 'https://reqres.in/api/users',
            qs: { page : 2}
        })
        .then((response) =>{
        expect(response.status).to.eq(200)
        expect(response.status).equal(200)
        expect(response.body.data[0]).to.have.property('id',7)

        expect(response.body.page).to.eq(2)
        
        })

    })


})