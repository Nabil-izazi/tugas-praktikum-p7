import './latihan.css';

function Latihan() {
  // --- Expression ---
  const mataKuliah = "Teknologi Web";
  const sks = 3;
  const nilaiUTS = 85;
  const nilaiUAS = 90;

  // --- Conditional Rendering ---
  const rataRata = (nilaiUTS + nilaiUAS) / 2;
  const lulus = rataRata >= 60;

  // --- List Rendering ---
  const mahasiswa = [
    { id: 1, nama: "Andi", nilai: 88 },
    { id: 2, nama: "Budi", nilai: 75 },
    { id: 3, nama: "Citra", nilai: 92 },
    { id: 4, nama: "Diana", nilai: 58 },
  ];

  return (
    <main className="latihan-page">
      <div className="latihan-content">
        <header className="page-header">
          <p className="eyebrow">PRAKTIKUM TEKNOLOGI WEB</p>
          <h1>Latihan <span>JSX</span></h1>
          <p className="page-description">Belajar menampilkan data, kondisi, dan daftar mahasiswa dengan React.</p>
        </header>

        {/* 1. Expressions */}
        <section className="lesson-card expression-card">
          <div className="section-heading">
            <span className="section-number">01</span>
            <div>
              <p className="section-kicker">DASAR JSX</p>
              <h2>Expression dalam JSX</h2>
            </div>
          </div>
          <div className="course-summary">
            <span className="course-icon" aria-hidden="true">T</span>
            <div>
              <p className="data-label">MATA KULIAH</p>
              <p className="course-name">{mataKuliah}</p>
            </div>
            <span className="credit-badge">{sks} SKS</span>
          </div>
          <div className="grade-grid">
            <div className="grade-item">
              <p className="data-label">NILAI UTS</p>
              <p className="grade-value">{nilaiUTS}</p>
            </div>
            <div className="grade-item">
              <p className="data-label">NILAI UAS</p>
              <p className="grade-value">{nilaiUAS}</p>
            </div>
            <div className="grade-item average-item">
              <p className="data-label">RATA-RATA</p>
              <p className="grade-value">{rataRata.toFixed(1)}<span>/100</span></p>
            </div>
          </div>
        </section>

        {/* 2. Conditional Rendering */}
        <section className="lesson-card status-card">
          <div className="section-heading">
            <span className="section-number">02</span>
            <div>
              <p className="section-kicker">LOGIKA KONDISI</p>
              <h2>Conditional Rendering</h2>
            </div>
          </div>
          {lulus ? (
            <p className="result-banner passed"><span className="result-dot" />Status: <strong>LULUS</strong></p>
          ) : (
            <p className="result-banner failed"><span className="result-dot" />Status: <strong>TIDAK LULUS</strong></p>
          )}
          {rataRata >= 85 && <p className="achievement"><span aria-hidden="true">✦</span> Selamat! Anda mendapat nilai A.</p>}
        </section>

        {/* 3. List Rendering */}
        <section className="lesson-card students-card">
          <div className="section-heading">
            <span className="section-number">03</span>
            <div>
              <p className="section-kicker">DATA MAHASISWA</p>
              <h2>List Rendering</h2>
            </div>
            <span className="student-count">{mahasiswa.length} mahasiswa</span>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>No</th>
                  <th>Nama</th>
                  <th>Nilai</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {mahasiswa.map((mhs) => (
                  <tr key={mhs.id}>
                    <td className="student-number">{String(mhs.id).padStart(2, '0')}</td>
                    <td className="student-name">{mhs.nama}</td>
                    <td><span className={`score-chip ${mhs.nilai >= 60 ? 'score-passing' : 'score-failing'}`}>{mhs.nilai}</span></td>
                    <td><span className={`status-chip ${mhs.nilai >= 60 ? 'status-passing' : 'status-failing'}`}>{mhs.nilai >= 60 ? "Lulus" : "Tidak Lulus"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Latihan;
