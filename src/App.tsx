import Header from './components/Header';
import TrainingDetails from './components/TrainingDetails';
import RegistrationForm from './components/RegistrationForm';

export default function App() {
  return <>
    <Header />
    <main><TrainingDetails /><RegistrationForm /></main>
    <footer>Convocation &amp; Free Skill Training · 12 December 2026</footer>
  </>;
}
