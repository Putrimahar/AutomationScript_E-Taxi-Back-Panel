Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('Pengguna', () => {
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
    
    cy.visit('https://etaxi-staging.transtrack.id/trip-booking-monitoring/trip-booking');

    cy.url().should('include', '/trip-booking-monitoring/trip-booking');
    
    cy.intercept('POST', '**/livewire/update').as('livewireUpdate');
  });

  ///LIST PERJALANAN & PEMESANAN///
  
  it('menampilkan daftar perjalanan dan pemesanan', () => {
    const columns = ['NO', 'KOPERASI', 'ID PEMESANAN', 'WAKTU PEMESANAN', 'KANAL PEMESANAN', 'TARIF LAYANAN', 'PLAT NOMOR', 'PENGEMUDI', 'TOTAL JARAK (KM)', 'DURASI PERJALANAN', 'METODE PEMBAYARAN','PENDAPATAN PERJALANAN (IDR)', 'STATUS'];
  
  columns.forEach(col => {
    cy.get('table thead th').contains(col, { matchCase: false }).should('be.visible');
  });
  });

  ///DETAIL PERJALANAN & PEMESANAN///

  it('melihat detail perjalanan dan pemesanan', () => {
    cy.contains('11856').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

    cy.contains('Detail Perjalanan dan Pemesanan').should('exist');
    cy.contains('Informasi Pendapatan Koperasi').should('exist');
});
});