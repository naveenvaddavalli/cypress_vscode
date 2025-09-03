
describe('HTTP Requests',() =>{

    it('get call', () =>{
        cy.request('GET','https://jsonplaceholder.typicode.com/posts/1')
        .its('status')
        .should('equal',200)
    })

    it('Post call', () =>{
        cy.request({
            method : 'POST',
            url : 'https://jsonplaceholder.typicode.com/posts/',
            body: {
                title:'Test Post',
                body:'This is a post call',
                userId:1
            }

        })
        .its('status')
        .should('equal',201)
    })

    it('PUT CALL',() =>{

        cy.request({

            method: 'PUT',
            url:'https://jsonplaceholder.typicode.com/posts/1',
            body: {
                title:'Test Post - updated',
                body:'This is a post call',
                userId:1,
                id:1
            }
        })
        .its('status')
        .should('equal',200) ;

    })

        })
   