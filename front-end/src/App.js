import Footer from './modules/minor_class/components/Footer';
import Header from './modules/minor_class/components/Header'
import MainContent from './modules/minor_class/components/MainContent';
import SideBar from './modules/minor_class/components/SideBar';
import './index.css'

function App() {
  return (
    <div className="App">
      <Header />
      <MainContent />
      <Footer />
      <SideBar />
    </div>
  );
}

export default App;
