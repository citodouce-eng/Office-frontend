import './App.css'
import LibraryHeader from './Component/LibraryHeader'
import LibraryFooter from './Component/LibraryFooter'
import LibraryMain from './Component/LibraryMain'
import LibraryLogin from './Component/LibraryLogin'
import Office from './Component/Office'
import OfficeList from './Component/OfficeList'
import { Route, Routes } from 'react-router'

function App() {
  return (
    <div>
     
      <LibraryHeader />
      <Routes>
        <Route path="/" element={<LibraryLogin />} />
        <Route path="/office" element={<Office />} />
        <Route path="/main" element={<LibraryMain />} />
      </Routes>
      <OfficeList />
      <LibraryFooter />
       
    </div>
    
  )
}

export default App
