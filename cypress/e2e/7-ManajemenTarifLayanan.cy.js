Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('Tarif Layanan', () => {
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
    
    cy.visit('https://etaxi-staging.transtrack.id/service-rate');

    cy.url().should('include', '/service-rate');
    
    cy.intercept('POST', '**/livewire/update').as('livewireUpdate');
  });

  ///LIST TARIF LAYANAN///
  
  it('Menampilkan Tabel Tarif Layanan', () => {
    const columns = ['NO', 'TARIF LAYANAN', 'NAMA LAYANAN', 'KANAL PEMESANAN', 'HARGA DASAR (IDR)', 'TANGGAL EFEKTIF', 'TANGGAL KADALUARSA', 'STATUS' ];
  
  columns.forEach(col => {
    cy.get('table thead th').contains(col, { matchCase: false }).should('be.visible');
  });
  });

  ///ADD TARIF LAYANAN///

  it('Menambahkan Tarif Layanan', () => {
    
    cy.contains('Tambah Tarif Layanan').click();
    cy.url().should('include', '/service-rate/create');
    
    cy.get('input[placeholder="Nama Layanan"]').type('Tarif Mei 2026');
    cy.contains('Pilih Kanal Pemesanan').click()
    cy.contains('Apps').click();
    cy.get('input[placeholder="0"]').eq(0).type('30000');
    cy.get('input[placeholder="0"]').eq(1).type('30000');
    cy.get('input[placeholder="0"]').eq(2).type('30000');

    cy.get('input[placeholder="dd Mmmm yyyy"]').eq(0).click();

cy.get('.datepicker-dropdown:visible')
  .within(() => {
    cy.contains('.datepicker-cell', /^1$/).click();
  });

    // 1. buka datepicker
cy.get('input[placeholder="dd Mmmm yyyy"]').eq(1)
  .click()

// 2. pastikan muncul
cy.get('.datepicker-dropdown:visible')
  .should('exist')

// 3. pilih tanggal
cy.get('.datepicker-dropdown:visible')
  .within(() => {
    cy.contains('.datepicker-cell', /^14$/)
      .should('be.visible')
      .click()
  })

    cy.contains('Aktif').click();
        cy.contains('Argo').click();

    cy.contains('Fixed').click();
    
    cy.contains('Simpan').click()
    
    cy.visit('https://etaxi-staging.transtrack.id/service-rate');
    
    cy.contains('Manajemen Tarif Layanan', { timeout: 10000 });
    
    cy.contains('td', 'Tarif Mei 2026').should('exist');
  });

  ///EDIT TARIF LAYANAN///
  
  it('Mengedit Tarif Layanan', () => {
    cy.contains('Tarif Bulan Mei 2026').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

  cy.url().should('include', '/service-rate/fixed/detail');

  cy.contains('Detail Tarif Layanan Fixed').should('exist');

  cy.contains('Ubah Data').click();

  cy.get('input[placeholder="Nama Layanan"]')
  .clear()
  .type('Tarif Mei 2026');

  cy.contains('Simpan Perubahan').click();
  cy.get('button[wire\\:click="update"]').click()

  cy.visit('https://etaxi-staging.transtrack.id/service-rate');

  cy.contains('td', 'Tarif Mei 2026').should('exist');
  });

  ///Detail Pengguna///

  it('Melihat Detail Tarif Layanan', () => {
    cy.contains('Tarif Ramadhan 2026').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

    cy.contains('Detail Tarif Layanan').should('exist');
});
});