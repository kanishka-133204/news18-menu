import { Provider } from 'react-redux';
import store from './redux-cart/store';
import ReduxCart from './redux-cart/ReduxCart';
import ZustandCart from './zustand-cart/ZustandCart';
import Header from './components/Header';
import TopMenu from './components/TopMenu';
import BreakingNewsTicker from './components/BreakingNewsTicker';
import AdBanner from './components/AdBanner';
import NewsLayout from './components/NewsLayout';
import CategoryFilter from './components/CategoryFilter';
import Footer from './components/Footer';

function App() {
  return (
    <Provider store={store}>
      <Header />
      <TopMenu />
      <BreakingNewsTicker />
      <AdBanner />
      <NewsLayout />
      <CategoryFilter />

      {/* Shopping Cart — side by side */}
      <div style={{
        display: 'flex',
        gap: '30px',
        padding: '30px 60px',
        justifyContent: 'center',
        background: '#f5f5f5',
      }}>
        <ReduxCart />
        <ZustandCart />
      </div>

      <Footer />
    </Provider>
  );
}

export default App;
