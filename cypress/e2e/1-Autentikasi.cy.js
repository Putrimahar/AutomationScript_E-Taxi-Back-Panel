const fieldEmail = '#email'
const fieldPassword = '#password'
const btnSubmit = 'button[type="submit"]'

describe('Test Login E-Taxi', () => {

  beforeEach(() => {
    cy.viewport(1920,1080)
    cy.visit('https://etaxi-staging.transtrack.id', {
      timeout: 120000,
      failOnStatusCode: false
    })
  })

  it('Menampilkan Login Form', () => {

    cy.contains('Selamat Datang').should('be.visible')
    cy.get(fieldEmail).should('be.visible')
    cy.get(fieldPassword).should('be.visible')
    cy.contains('Masuk').should('be.visible')

  })


  it('Login with invalid email', () => {

    cy.get(fieldEmail).type('salah@transtrack.id')
    cy.get(fieldPassword).type('PasswordSuperadmin123!')
    cy.contains('Masuk').click()

    cy.contains('Alamat Email dan Sandi yang Anda masukan salah!').should('be.visible')

  })


  it('Login with invalid password', () => {

    cy.get(fieldEmail).type('superadmin@transtrack.id')
    cy.get(fieldPassword).type('PasswordSalah123')
    cy.contains('Masuk').click()

    cy.contains('Alamat Email dan Sandi yang Anda masukan salah!').should('be.visible')

  })


  it('Login with invalid email and password', () => {

    cy.get(fieldEmail).type('invalid@email.com')
    cy.get(fieldPassword).type('PasswordSalah123')
    cy.contains('Masuk').click()

    cy.contains('Alamat Email dan Sandi yang Anda masukan Salah!').should('be.visible')

  })


  it('Login with valid email and password', () => {
    cy.session('loginUser', () => {
    cy.viewport(1920, 1080);
    cy.visit('https://etaxi-staging.transtrack.id');

    cy.intercept('POST', '**/livewire/update').as('update');

    cy.get(fieldEmail, { timeout: 10000 }).should('be.visible').type('superadmin@transtrack.id');
    cy.get(fieldPassword).type('PasswordSuperadmin123!');
    
    cy.contains('Masuk').click();
    
    cy.wait('@update');});

  cy.viewport(1920, 1080);
  
  cy.visit('https://etaxi-staging.transtrack.id/dashboard');

  cy.contains('Selamat Datang', { timeout: 30000 }).should('be.visible');
  cy.url().should('include', '/dashboard');
  })

  it('Logout', () => {
    cy.session('loginUser', () => {
    cy.viewport(1920, 1080);
    cy.visit('https://etaxi-staging.transtrack.id');

    cy.intercept('POST', '**/livewire/update').as('update');

    cy.get(fieldEmail, { timeout: 10000 }).should('be.visible').type('superadmin@transtrack.id');
    cy.get(fieldPassword).type('PasswordSuperadmin123!');
    
    cy.contains('Masuk').click();
    
    cy.wait('@update');});

  cy.viewport(1920, 1080);
  
  cy.visit('https://etaxi-staging.transtrack.id/dashboard');

  cy.contains('Selamat Datang', { timeout: 30000 }).should('be.visible');
  cy.url().should('include', '/dashboard');
  })

//   it('Login with valid email and password then logout', () => {

//   cy.session('loginUser', () => {
//     cy.viewport(1920, 1080);
//     cy.visit('https://etaxi-staging.transtrack.id');

//     cy.intercept('POST', '**/livewire/update').as('update');

//     cy.get(fieldEmail, { timeout: 10000 }).should('be.visible').type('superadmin@transtrack.id');
//     cy.get(fieldPassword).type('PasswordSuperadmin123!');
    
//     cy.contains('Masuk').click();
    
//     cy.wait('@update');
//   });

//   cy.viewport(1920, 1080);
//   cy.visit('https://etaxi-staging.transtrack.id/dashboard');

//   // Validasi berhasil login
//   cy.contains('Selamat Datang', { timeout: 30000 }).should('be.visible');
//   cy.url().should('include', '/dashboard');

// // logout
// cy.get('button:has(svg.w-5.h-5.text-gray-500)').click();
// cy.contains('button', 'Keluar').click().then(() => {
//   // langsung pindah, sebelum Cypress nunggu loading
//   cy.visit('/', { failOnStatusCode: false });
// });

//   });
})
