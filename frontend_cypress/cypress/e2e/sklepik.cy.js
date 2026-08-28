// Testy E2E Sklepiku wygenerowane z pomoca AI (Cypress).
describe('Sklepik - skladanie zamowienia', () => {
  beforeEach(() => {
    cy.visit('/sklep.html');
  });

  it('sciezka pozytywna: sklada zamowienie na 2 sztuki', () => {
    cy.get('[data-cy=product]').select(0);
    cy.get('[data-cy=qty]').clear().type('2');
    cy.get('[data-cy=order-btn]').click();
    cy.get('[data-cy=result]').should('be.visible').and('contain', 'przyjete');
  });

  it('przypadek brzegowy: ilosc 0 powinna zostac odrzucona', () => {
    // Przypadek brzegowy zaproponowany przez AI. Aplikacja NIE waliduje qty > 0,
    // wiec ten test wykrywa realny blad - zamowienie na 0 sztuk zostaje przyjete.
    cy.get('[data-cy=qty]').clear().type('0');
    cy.get('[data-cy=order-btn]').click();
    cy.get('[data-cy=result]').should('contain', 'Blad');
  });
});
