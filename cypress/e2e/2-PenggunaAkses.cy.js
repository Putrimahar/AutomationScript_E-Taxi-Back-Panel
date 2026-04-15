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
    
    cy.visit('https://etaxi-staging.transtrack.id/user-access-control/user-management');

    cy.url().should('include', '/user-management');
    
    cy.intercept('POST', '**/livewire/update').as('livewireUpdate');
  });

  ///LIST PENGGUNA///
  
  it('Menampilkan Tabel Manajemen Pengguna', () => {
    const columns = ['USERNAME', 'NAMA LENGKAP', 'EMAIL', 'PEGAWAI BTS', 'PERAN', 'STATUS'];
  
  columns.forEach(col => {
    cy.get('table thead th').contains(col, { matchCase: false }).should('be.visible');
  });
  });

  ///ADD PENGGUNA///

  it('Menambahkan Pengguna', () => {
    
    cy.contains('Tambah Pengguna').click();
    cy.url().should('include', '/user-management/create');
    
    cy.get('input[placeholder="Nama Lengkap"]').type('Yoga Pratama');
    cy.get('input[placeholder="Username"]').type('Yogapratama');
    cy.get('input[placeholder="Alamat Email"]').type('Yogapratama@yopmail.com');
    cy.get('input[placeholder*="821"]').type('8128820940');
    
    cy.get('input[placeholder="Pilih Peran"]').click();
    
    cy.contains('Cooperative').click();
    
    cy.contains('Aktif').click();
    
    cy.contains('Simpan').click();
    
    cy.visit('https://etaxi-staging.transtrack.id/user-access-control/user-management');
    
    cy.contains('Manajemen Pengguna', { timeout: 10000 });
    
    cy.contains('td', 'Yoga Pratama').should('exist');
    cy.contains('td', 'Yogapratama').should('exist');
    cy.contains('td', 'Yogapratama@yopmail.com').should('exist');
  });

  ///EDIT PENGGUNA///
  
  it('Mengedit Pengguna', () => {
    cy.contains('Yoga Pratama').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

  cy.url().should('include', '/user-management/detail');

  cy.contains('Detail Pengguna').should('exist');

  cy.contains('Ubah Data').click();

  cy.get('input[placeholder="Nama Lengkap"]')
  .clear()
  .type('Yoga Pratama Edit');

  cy.contains('Simpan Perubahan').click();

  cy.visit('https://etaxi-staging.transtrack.id/user-access-control/user-management');

  cy.contains('td', 'Yoga Pratama Edit').should('exist');
  });

  ///Detail Pengguna///

  it('Melihat Detail Pengguna', () => {
    cy.contains('Fajarramadhan3').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

    cy.contains('Detail Pengguna').should('exist');
});
});

describe('Peran & Izin', () => {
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
    
    cy.visit('https://etaxi-staging.transtrack.id/user-access-control/role-management');

    cy.url().should('include', '/role-management');
    
    cy.intercept('POST', '**/livewire/update').as('livewireUpdate');
  });
  
  ///LIST PERAN///
  
  it('Menampilkan Tabel Manajemen Peran & Izin Akses', () => {
    const columns = ['NO','NAMA PERAN', 'DESKRIPSI', 'JUMLAH IZIN AKSES'];
  
  columns.forEach(col => {
    cy.get('table thead th').contains(col, { matchCase: false }).should('be.visible');
  });
  });

  ///ADD PERAN///

  it('Menambahkan Peran & Izin Akses', () => {
    
    cy.contains('Tambah Peran').click();
    cy.url().should('include', '/role-management/create');
    
    cy.get('input[placeholder="Nama Peran"]').type('akses pengguna');
    cy.get('input[placeholder="Deskripsi"]').type('melayani permasalahan');
      
    cy.contains('Daftar Peran & Izin').click();
    cy.contains('Daftar Pengemudi').click();
    
    cy.contains('Simpan').click();
    
    cy.visit('https://etaxi-staging.transtrack.id/user-access-control/role-management');
    
    cy.contains('Peran & Izin Akses', { timeout: 10000 });
    
    cy.contains('td', 'akses pengguna').should('exist');
  });

  ///EDIT PERAN///
  
  it('Mengedit Peran & Izin Akses', () => {
    cy.contains('akses pengguna').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

  cy.url().should('include', '/role-management/detail');

  cy.contains('Detail Peran & Izin Akses').should('exist');

  cy.contains('Ubah Data').click();

  cy.get('input[placeholder="Nama Peran"]')
  .clear()
  .type('akses pengguna tes');

  cy.contains('Simpan Perubahan').click();

  cy.visit('https://etaxi-staging.transtrack.id/user-access-control/role-management');

  cy.contains('td', 'akses pengguna tes').should('exist');
  });

  ///Detail PERAN///

  it('Melihat Detail Peran & Izin Akses', () => {
    cy.contains('akses pengguna tes').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

    cy.contains('Detail Peran & Izin Akses').should('exist');
});
});