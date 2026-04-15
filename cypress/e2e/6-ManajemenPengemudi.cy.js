Cypress.on('uncaught:exception', (err, runnable) => {
  return false;
});

describe('Pengemudi', () => {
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

      cy.get(fieldEmail, { timeout: 10000 }).should('be.visible').type('wijayanto@yopmail.com');
      cy.get(fieldPassword).type('b3iI8$jz');
      cy.contains('Masuk').click();
      
      cy.wait('@update');
      cy.contains('Selamat Datang', { timeout: 30000 }).should('be.visible');
    });

    cy.viewport(1920, 1080);
    
    cy.visit('https://etaxi-staging.transtrack.id/driver');

    cy.url().should('include', '/driver');
    
    cy.intercept('POST', '**/livewire/update').as('livewireUpdate');
  });

  ///LIST PENGEMUDI///
  
  it('Menampilkan Tabel Koperasi', () => {
    const columns = ['NO', 'KODE PENGEMUDI', 'NAMA PENGEMUDI', 'EMAIL'];
  
  columns.forEach(col => {
    cy.get('table thead th').contains(col, { matchCase: false }).should('be.visible');
  });
  });

  ///ADD PENGEMUDI///

  it('Menambahkan Pengemudi', () => {
    
    cy.contains('Tambah Pengemudi').click();
    cy.url().should('include', '/driver/create');
    
   // 1. Klik tombol upload (biar state UI ke-trigger)
cy.contains('Unggah Foto').first().click()

cy.contains('Foto Pengemudi')
  .parent()
  .find('input[type="file"]')
  .selectFile('cypress/fixtures/Foto.png', { force: true })

// 3. Tunggu proses Livewire (WAJIB)
cy.wait(3000)

    cy.get('input[placeholder="Nama Lengkap"]').eq(0).type('Baskara');
    cy.get('input[placeholder="Alamat Email"]').type('baskara@yopmail.com');
    cy.get('input[placeholder*="821"]').eq(0).type('81727999209');
    cy.get('input[placeholder*="Alamat Lengkap"]').type('Jl. Lengkong No.02');
    cy.get('input[placeholder="dd Mmmm yyyy"]').first().click()
    
    function keBulan(target) {
      cy.get('.datepicker-picker').then(($el) => {
        if (!$el.text().includes(target)) {
          cy.get('.prev-btn').eq(0).click()
          keBulan(target)
        }
      })
    }
    
    keBulan('Februari')
    
    cy.get('.datepicker-cell.day')
      .contains(/^1$/)
      .click()
    
    cy.get('input[placeholder="Nomor Rekening"]').type('10900837177298');
    cy.get('input[placeholder="Nama Pemilik Rekening"]').type('Baskara');

    cy.get('#id_account_name').check().should('be.checked')

    cy.get('#photo_ktp').selectFile('cypress/fixtures/KTP.png', { force: true }).trigger('change', { force: true })

    cy.wait(1000)
    cy.get('input[placeholder="Nomor Kartu Tanda Penduduk"]').type('2171989899400092');
    
    cy.get('#photo_sim').selectFile('cypress/fixtures/SIM.png', { force: true }).trigger('change', { force: true })

    cy.wait(1000)
    cy.get('input[placeholder="Nomor Surat Izin Mengemudi"]').type('770390294');
    
        // buka datepicker kedua
    cy.get('input[placeholder="dd Mmmm yyyy"]').eq(1).click()
    
    // ambil hanya datepicker yang visible
    cy.get('.datepicker-picker:visible')
      .should('be.visible')
      .within(() => {
    
        function keBulan(target) {
          cy.get('.view-switch').then(($el) => {
            if (!$el.text().includes(target)) {
              cy.get('.prev-btn').click()
              keBulan(target)
            }
          })
        }
    
        keBulan('Februari')
    
        cy.get('.datepicker-cell.day')
          .contains(/^7$/)
          .click()
      })
      
    cy.get('input[placeholder="Nama Lengkap"]').eq(1).type('Lusiana');
    cy.get('input[placeholder="Pilih Hubungan"]').click()
    
    cy.contains('Istri').should('be.visible').click()
    
    // VALIDASI WAJIB
    cy.get('input[placeholder="Pilih Hubungan"]')
      .should('have.value', 'Istri')
    cy.get('input[placeholder*="821"]').eq(1).type('81700099209');
    
    cy.get('input[type="file"]').each(($input) => {
      cy.wrap($input).should(($el) => {
    expect($el[0].files.length).to.be.greaterThan(0)
      })
    })
    cy.get('body').click(0,0)
    cy.wait(2000)

    cy.contains('Simpan').click({ force: true })
    cy.get('button[wire\\:click="create"]').click()
  });

   ///EDIT PENGEMUDI///
  
  it('Mengedit Pengemudi', () => {
    cy.contains('00180003').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

  cy.url().should('include', '/driver/detail');

  cy.contains('Detail Pengemudi').should('exist');

  cy.contains('Ubah Data').click();

  cy.get('input[placeholder="Nama Lengkap"]').eq(0)
  .clear()
  .type('Rico');

  cy.contains('Simpan Perubahan', { timeout: 10000 }).should('be.visible').click();

  cy.contains('button', 'Yakin').should('be.visible').click();

  cy.visit('https://etaxi-staging.transtrack.id/driver');

  cy.contains('td', 'Rico').should('exist');
  });

  ///Detail PENGEMUDI///

  it('Melihat Detail Pengemudi', () => {
    cy.contains('00180001').parents('tr').invoke('attr', 'onclick')
    .then((onclick) => {
    const url = onclick.match(/'(.*?)'/)[1];
    cy.visit(url);
  });

    cy.contains('Detail Pengemudi').should('exist');
    cy.contains('Informasi Pengemudi').should('exist');
    cy.contains('00180001').should('exist');

});
});