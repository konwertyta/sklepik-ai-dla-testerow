// Testy E2E Sklepiku wygenerowane z pomocą AI (Cypress).
// Uruchomienie:  npx cypress run
describe('Sklepik - składanie zamówienia', () => {
  beforeEach(() => {
    cy.visit('/sklep.html');
  });

  it('ścieżka pozytywna: składa zamówienie na 2 sztuki', () => {
    cy.get('[data-cy=product]').select(0);
    cy.get('[data-cy=qty]').clear().type('2');
    cy.get('[data-cy=order-btn]').click();
    cy.get('[data-cy=result]')
      .should('be.visible')
      .and('contain', 'przyjęte')
      .and('contain', 'razem');
  });

  it('inna ilość: zamówienie na 3 sztuki przechodzi', () => {
    cy.get('[data-cy=qty]').clear().type('3');
    cy.get('[data-cy=product]').select(1);
    cy.get('[data-cy=order-btn]').click();
    cy.get('[data-cy=result]').should('contain', 'przyjęte');
  });

  it('przypadek brzegowy: ilość 0 powinna zostać odrzucona', () => {
    // Przypadek brzegowy zaproponowany przez AI. Aplikacja NIE waliduje qty > 0,
    // więc ten test wykrywa realny błąd - zamówienie na 0 sztuk zostaje przyjęte.
    cy.get('[data-cy=qty]').clear().type('0');
    cy.get('[data-cy=order-btn]').click();
    cy.get('[data-cy=result]').should('contain', 'Błąd');
  });
});
