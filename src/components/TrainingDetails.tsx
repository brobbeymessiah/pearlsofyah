import { skills } from '../lib/registration';

export default function TrainingDetails() {
  return <section>
    <div className="detail"><strong>When</strong>Saturday, 12 December 2026 at 9:00 AM</div>
    <div className="detail"><strong>Where</strong>No. 5 Grace Avenue, opposite Berkies Takeout Restaurant, Christian Village</div>
    <h2>What you’ll learn</h2>
    <p>All participants will be taught every skill listed below as part of the program.</p>
    <ul>{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
    <div className="detail"><strong>Questions? Contact the organizers</strong><a href="tel:0546777422">054 6777 422</a> / <a href="tel:0598794429">059 8794 429</a></div>
  </section>;
}
