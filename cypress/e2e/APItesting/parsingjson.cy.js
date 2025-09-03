
describe('Parsing  Json data', ()=> {

    it("Parsing simple Json responce",() =>{
        cy.request({
            method:'GET',
            url:'https://fakestoreapi.com/products'
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            expect(response.body[0].id).to.equal(1)
            expect(response.body[0].title).to.equal("Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops")
            expect(response.body[0].rating.count).to.equal(120)
        })
    })    

    it.only("Parsing complex Json responce",() =>{

        let totalPrice =0
        cy.request({
            method:'GET',
            url:'https://fakestoreapi.com/products',
            qs:{limit : 5}
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            let num = response.body.length
            response.body.forEach(element =>{

               totalPrice += element.price

            })
        console.log(totalPrice)
        })
    })

})