Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('Koperasi', () => {
  const fieldEmail = '#email';
  const fieldPassword = '#password';
  const searchInput = 'input[placeholder*="Pencarian berdasarkan Nama, Email"]';
  const tableRow = 'table tbody tr';

  beforeEach(() => {
    // 1. Session Login
    cy.session('loginUser', () => {
      cy.viewport(1920, 1080);
      cy.visit('https://etaxi-staging.transtrack.id');
      cy.intercept('POST', '**/livewire/update').as('update');

      cy.get(fieldEmail, { timeout: 10000 }).should('be.visible').type('superadmin@transtrack.id');
      cy.get(fieldPassword).type('PasswordSuperadmin123!');
      cy.contains('Masuk').click();
      
      cy.wait('@update');
      cy.contains('Selamat Datang', { timeout: 30000 }).should('be.visible');
    });

    cy.viewport(1920, 1080);
    
    cy.visit('https://etaxi-staging.transtrack.id/cooperative');

    cy.url().should('include', '/cooperative');
    
    cy.intercept('POST', '**/livewire/update').as('livewireUpdate');
  });

  ///LIST KOPERASI///
  
  it('Menampilkan Tabel Koperasi', () => {
    const columns = ['NO', 'ID KOPERASI', 'NAMA KOPERASI', 'STATUS'];
  
  columns.forEach(col => {
    cy.get('table thead th').contains(col, { matchCase: false }).should('be.visible');
  });
  });

  ///ADD KOPERASI///

  it('Menambahkan Koperasi', () => {
    
    cy.contains('Tambah Koperasi').click();
    cy.url().should('include', '/cooperative/create');
    
    cy.get('input[placeholder*="Cth: Koperasi"]').type('Koperasi Terangbuana');
    cy.get('input[placeholder*="Nomor Induk Koperasi"]').type('8892001118');
    cy.get('input[placeholder*="Alamat Lengkap"]').type('Jl. Lengkong No.02');
    cy.get('input[placeholder*="821"]').eq(0).type('81727999209');
    cy.get('input[placeholder*="Email"]').eq(0).type('Koperasiterangbuana@yopmail.com');
    cy.contains('Aktif').click();

    cy.get('input[placeholder="Nama Lengkap"]').type('Ilham Maulana');
    cy.get('input[placeholder="Username"]').type('Ilhammaulana@yopmail.com');
    cy.get('input[placeholder*="821"]').eq(1).type('83368239131');
    cy.get('input[placeholder="Email"]').eq(1).type('Ilhammaulana@yopmail.com');
    
    cy.contains('Simpan', { timeout: 10000 }).should('be.visible').click();

    cy.contains('button', 'Yakin').should('be.visible').click();

    cy.visit('https://etaxi-staging.transtrack.id/cooperative');
    
    cy.contains('Koperasi', { timeout: 10000 });
    
    cy.contains('td', 'KOP-0031').should('exist');
    cy.contains('td', 'Koperasi Terangbuana').should('exist');
  });

//   ///EDIT PENGGUNA///
  
  it('Mengedit Koperasi', () => {
    cy.contains('KOP-0030').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

  cy.url().should('include', '/cooperative/detail');

  cy.contains('Detail Koperasi').should('exist');

  cy.contains('Ubah Data').click();

  cy.get('input[placeholder*="Cth: Koperasi"]')
  .clear()
  .type('Koperasi Pasti Bisa');

  cy.contains('Simpan Perubahan', { timeout: 10000 }).should('be.visible').click();

  cy.contains('button', 'Yakin').should('be.visible').click();

  cy.visit('https://etaxi-staging.transtrack.id/cooperative');

  cy.contains('td', 'Koperasi Pasti Bisa').should('exist');
  });

  ///Detail Pengguna///

  it('Melihat Detail Koperasi', () => {
    cy.contains('KOP-0029').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

    cy.contains('Detail Koperasi').should('exist');
});
});