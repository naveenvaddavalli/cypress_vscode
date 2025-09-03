
describe("aoi testing", ()=>{

    it('Approach 1-hard codeed json object',()=>{


        const requestBody={
            title: 'Confessions of Psychopath',
            body : 'Confessions of Psychopath Confessions of PsychopathConfessions of PsychopathConfessions of Psychopath Confessions of PsychopathConfessions of Psychopath',
            userId: '100'
        }

        cy.request(

            {
                method: "POST",
                url : 'https://jsonplaceholder.typicode.com/posts/',
                body:requestBody
            }
        )
        .then((response) =>{
            expect(response.status).to.eq(201)
            expect(response.body.title).to.eq('Confessions of Psychopath')
            
            expect(response.body.body).to.contain('Confessions of Psychopath')
            
        })
    })


    it('Approach 2-Dynamic generation of data',()=>{


        const requestBody={
            title: Math.random().toString(5).substring(2),
            body : Math.random().toString(5).substring(2)+"@gmail.com",
            userId: Math.random().toString(3)
        }

        cy.request(

            {
                method: "POST",
                url : 'https://jsonplaceholder.typicode.com/posts/',
                body: requestBody
            }
        )
        .then((response) =>{
            expect(response.status).to.eq(201)
            expect(response.body.title).to.eq(requestBody.title)
            
            expect(response.body.body).to.contain(requestBody.body)
            
        })
    })


    
    it.only('Approach 3-Dynamic generation of data',()=>{


        cy.fixture('book').then((requestBody) =>{
            //const requestBody =data;
        

        cy.request(

            {
                method: "POST",
                url : 'https://jsonplaceholder.typicode.com/posts/',
                body: requestBody
            }
        )

    

        .then((response) =>{
           // expect(response.status).to.eq(201)
            //expect(response.body.title).to.eq(requestBody.title)
            
            //expect(response.body.body).to.contain(requestBody.body)
            //expect(response.body).to.have.property('title', requestBody.title   )
            console.log(response)
        })
        })
        
    })



})