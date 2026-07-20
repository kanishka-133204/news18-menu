import Header from './components/Header';
import TopMenu from './components/TopMenu';
import BreakingNewsTicker from './components/BreakingNewsTicker';
import AdBanner from './components/AdBanner';
import NewsLayout from './components/NewsLayout';
import CategoryFilter from './components/CategoryFilter';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <TopMenu />
      <BreakingNewsTicker/>
      <AdBanner/>
      <NewsLayout/>
      <CategoryFilter/>
      <Footer/>
    </>
  );
}

export default App;
