import 'cypress-file-upload'

describe('fileuplaod', () =>{


    it('Single upload',() =>{

        cy.visit('https://the-internet.herokuapp.com/upload')
        cy.get('#file-upload').attachFile('image.jpg')
        cy.get('#file-submit').click()
        cy.wait(5000)
        cy.get('div[class="example"] h3').should('have.text','File Uploaded!')
    })

//change file name
    
    it.only('name change upload',() =>{

        cy.visit('https://the-internet.herokuapp.com/upload')
        cy.get('#file-upload').attachFile( {filePath:'image.jpg',fileName:'Harrypoter.jpg'})
        cy.get('#file-submit').click()
        cy.wait(5000)
        cy.get('div[class="example"] h3').should('have.text','File Uploaded!')
    })

   //darg and drop 

   it.('drag and drop',() =>{

        cy.visit('https://the-internet.herokuapp.com/upload')
        cy.get('#drag-drop-upload').attachFile('image.jpg',{subjectType:'drag-n-drop'})
        cy.wait(5000)
        
        })

//change the css selectors for next time    
   it.only('shadow dom',() =>{

        cy.visit('https://the-internet.herokuapp.com/upload')
        cy.get('#drag-drop-upload',{includeShadowDom:true}).attachFile('image.jpg',{subjectType:'drag-n-drop'})
        cy.wait(5000)
        
        })

})