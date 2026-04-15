Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('Kendaraan', () => {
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

  ///LIST KENDARAAN///
  
  it('Menampilkan Tabel Kendaraan', () => {
    const columns = ['NO', 'PLAT NOMOR KENDARAAN', 'MERK KENDARAAN', 'MODEL KENDARAAN', 'TAHUN MANUFAKTUR', 'KOPERASI'];
  
  columns.forEach(col => {
    cy.get('table thead th').contains(col, { matchCase: false }).should('be.visible');
  });
  });

  ///ADD KENDARAAN///

  it('Menambahkan Kendaraan', () => {
    
    cy.contains('Tambah Kendaraan').click();
    cy.url().should('include', '/fleet/create');
    
    cy.get('input[placeholder*="DK 111"]').clear().type('D 1380 IJ',  { delay: 100 });
    cy.get('input[placeholder="Pilih Merk Kendaraan"]').click();
    cy.contains('Wuling').click();
    cy.get('input[placeholder="Model Kendaraan"]').clear().type('Model 3', { delay: 100 });
    cy.get('input[placeholder="Tahun Manufaktur"]').click();
    cy.contains('2024').click();
    cy.get('input[placeholder*="Cth: AB231"]').clear().type('ISH9819091', { delay: 100 });
    cy.get('input[placeholder="Jumlah Kursi"]').click();
    cy.contains('2 Kursi').click();
    cy.get('input[placeholder*="60"]').clear().type('70', { delay: 100 });
    cy.get('input[placeholder*="27000"]').clear().type('25000', { delay: 100 });
    cy.contains('Pilih Tipe Support Pengisian Daya').should('be.visible').click();
    cy.contains('AC Charging').click();
    cy.get('[id="fleets.0.price"]').clear().type('150000', { delay: 100 }); 

    cy.get('input[placeholder*="Nomor STNK"]').clear().type('999029309019',  { delay: 100 });
    cy.get('input[placeholder="dd Mmmm yyyy"]').eq(0).click();
    cy.contains('span.day', /^1$/).should('be.visible').click();

    cy.get('input[placeholder*="Nomor Uji"]').clear().type('999029309019',  { delay: 100 });
    cy.get('input[placeholder="dd Mmmm yyyy"]').eq(1).click();
    cy.get('span.day:visible').contains(/^8$/).click();

    cy.get('input[placeholder*="Nama Asuransi"]').clear().type('999029309019',  { delay: 100 });
    cy.get('input[placeholder*="No Polis Asuransi"]').clear().type('999029309019',  { delay: 100 });
    cy.get('input[placeholder="dd Mmmm yyyy"]').eq(2).click();
    cy.get('span.day:visible').contains(/^10$/).click();

    cy.get('input[placeholder*="Nomor Sertifikat"]').clear().type('999029309019',  { delay: 100 });
    cy.get('input[placeholder="dd Mmmm yyyy"]').eq(3).click();
    cy.get('span.day:visible').contains(/12$/).click();
    
    // cy.contains('Simpan').click();
    
    // cy.visit('https://etaxi-staging.transtrack.id/fleet');
    
    // cy.contains('Manajemen Kendaraan', { timeout: 10000 });
    
    // cy.contains('td', 'Yoga Pratama').should('exist');
    // cy.contains('td', 'Yogapratama').should('exist');
    // cy.contains('td', 'Yogapratama@yopmail.com').should('exist');
  });

  ///EDIT KENDARAAN///
  
  it('Mengedit Kendaraan', () => {
    cy.contains('DK 1234 Z').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });
  
  cy.url().should('include', '/fleet/detail');

  cy.contains('Detail Kendaraan').should('exist');

  cy.contains('Ubah Data').click();
  
  cy.contains('label', 'Merk Kendaraan').parent().within(() => {
    cy.get('button[wire\\:click="removeSelected"]').click()
  })

  cy.get('input[placeholder="Pilih Merk Kendaraan"]').click();

  cy.contains('Tesla').click();

  cy.contains('label', 'Tahun Manufaktur').parent().within(() => {
    cy.get('button[wire\\:click="removeSelected"]').click()
  })

  cy.get('input[placeholder="Tahun Manufaktur"]').click();

  cy.contains('2023').click();

  cy.contains('Simpan Perubahan').click();

  cy.contains('Apakah Anda yakin semua perubahan sudah benar?')
  .should('be.visible')

  cy.get('button[wire\\:click="update"]').click()

  cy.visit('https://etaxi-staging.transtrack.id/fleet');

  cy.contains('td', 'DK 1234 Z').should('exist');
  cy.contains('td', 'Tesla').should('exist');

  });

  ///DETAIL KENDARAAN///

  it('Melihat Detail Kendaraan', () => {
    cy.contains('B 1234 ASF').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

    cy.contains('Detail Kendaraan').should('exist');
});
});