import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Home page component
 * Serves as the main landing page for the Mahjong Points application
 * Designed to be extensible with reusable components and navigation to other pages
 */
const Home = () => {
  return (
    <div className="home-page">
      <header>
        <h1>Mahjong 麻將</h1>
      </header>
        <main>
        <section className="welcome-section">
            <h2>Our guide to mahjong</h2>
            <p>Welcome to our comprehensive Mahjong guide! We're a simple guide that is designed to help you learn how to play Mahjong, understand the rules, and properly calculate points</p>
        </section>
        </main>
      <footer>
        {/* Footer content */}
      </footer>
    </div>
  );
};

export default Home;