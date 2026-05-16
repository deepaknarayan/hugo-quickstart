describe('empty spec', () => {
  beforeEach(() => {
    cy.visit('/')
  })
  it('displays the welcome heading', () => {
    cy.get('h1')
    .contains('Welcome to Quantified Solutions s.r.o');
  })
})
