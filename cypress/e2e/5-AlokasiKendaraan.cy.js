Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('Kendaraan -> Alokasi Kendaraan', () => {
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
    
    cy.visit('https://etaxi-staging.transtrack.id/fleet');

    cy.url().should('include', '/fleet');
    
    cy.intercept('POST', '**/livewire/update').as('livewireUpdate');
  });

  ///KENDARAAN BELUM TERALOKASI///
  
  it('menampilkan kendaraan yang belum teralokasi', () => {
      cy.contains('Alokasi Kendaraan').click();
      cy.url().should('include', '/fleet/assign-unassign');

      cy.contains('Alokasi Kendaraan').should('exist');
      cy.contains('Pengalokasian kendaraan ke koperasi atau penarikan kendaraan dari koperasi').should('exist');
      cy.contains('Kendaraan Tersedia').should('exist');
  });

  ///KENDARAAN SUDAH TERALOKASI///
  
  it('menampilkan kendaraan yang sudah teralokasi', () => {
      cy.contains('Alokasi Kendaraan').click();
      cy.url().should('include', '/fleet/assign-unassign');

      cy.contains('Alokasi Kendaraan').should('exist');
      cy.contains('Pengalokasian kendaraan ke koperasi atau penarikan kendaraan dari koperasi').should('exist');
      cy.contains('Kendaraan Teralokasi').should('exist');

      cy.get('input[placeholder="Pilih Koperasi"]').should('be.visible').click().type('Koperasi Kartini')
      cy.contains('Koperasi Kartini').should('be.visible').click()

      cy.contains('D 1735 PI').should('exist');
      cy.contains('D 8829 ID').should('exist');
  });

  ///PROSES PENGALOKASIAN KENDARAAN///
  
  it('menampilkan proses pengalokasian kendaraan', () => {
      cy.contains('Alokasi Kendaraan').click();
      cy.url().should('include', '/fleet/assign-unassign');

      cy.contains('Alokasi Kendaraan').should('exist');
      cy.contains('Pengalokasian kendaraan ke koperasi atau penarikan kendaraan dari koperasi').should('exist');
      cy.contains('Kendaraan Tersedia').should('exist');

      cy.get('input[placeholder="Pilih Koperasi"]').should('be.visible').click().type('Koperasi Kartini')
      cy.contains('Koperasi Kartini', { timeout: 10000 }).should('be.visible').click()

      cy.contains('D 1735 PI').should('exist');
      cy.contains('D 8829 ID').should('exist');

      cy.contains('DK 1221 AC', { timeout: 10000 }).parents('tr').find('input[type="checkbox"]').check()

      cy.contains('Alokasikan Kendaraan', { timeout: 10000 }).click()

      cy.contains('Kendaraan Teralokasi').closest('div.border').within(() => {
      cy.get('table tbody').should('contain', 'DK 1221 AC')})

      cy.contains('Simpan').click();

      cy.contains('Apakah Anda yakin semua perubahan sudah benar?').should('be.visible')

      cy.get('button[wire\\:click="assignUnassign"]').click()
      
      cy.visit('https://etaxi-staging.transtrack.id/fleet');

      cy.contains('Perubahan Data Berhasil Disimpan', { timeout: 10000 }).should('be.visible')
  });

    ///PROSES PENARIKAN KENDARAAN///

  it('menampilkan proses penarikan kendaraan', () => {
      cy.contains('Alokasi Kendaraan').click();
      cy.url().should('include', '/fleet/assign-unassign');

      cy.contains('Alokasi Kendaraan').should('exist');
      cy.contains('Pengalokasian kendaraan ke koperasi atau penarikan kendaraan dari koperasi').should('exist');
      cy.contains('Kendaraan Tersedia').should('exist');

      cy.get('input[placeholder="Pilih Koperasi"]').should('be.visible').click().type('Koperasi Kartini')
      cy.contains('Koperasi Kartini', { timeout: 10000 }).should('be.visible').click()

      cy.contains('D 1735 PI').should('exist');

      cy.contains('DK 1221 AC', { timeout: 10000 }).parents('tr').find('input[type="checkbox"]').check()

      cy.contains('Tarik Kendaraan').click()

      cy.contains('Kendaraan Tersedia').closest('div.border').within(() => {
      cy.get('table tbody').should('contain', 'DK 1221 AC')})

      cy.contains('Simpan').click();

      cy.contains('Apakah Anda yakin semua perubahan sudah benar?').should('be.visible')

      cy.get('button[wire\\:click="assignUnassign"]').click()

      cy.visit('https://etaxi-staging.transtrack.id/fleet');

      cy.contains('Perubahan Data Berhasil Disimpan', { timeout: 10000 }).should('be.visible')
  });

});