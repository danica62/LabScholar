import { Routes, Route } from 'react-router-dom';
import Zaglavlje from './komponente/Zaglavlje';
import Pocetna from './stranice/Pocetna';

function App() {
  return (
    <>
      <Zaglavlje />
      <main className="sadrzaj">
        <Routes>
          <Route path="/" element={<Pocetna />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
