export default function Header() {
  return <header>
    <img className="brand-logo" src={`${import.meta.env.BASE_URL}assets/poy-logo.png`} alt="Pearls of Yah logo" width="1601" height="1143" />
    <h1>Learn a skill.<br />Build your future.</h1>
    <p>Convocation &amp; Free Skill Training</p>
  </header>;
}
