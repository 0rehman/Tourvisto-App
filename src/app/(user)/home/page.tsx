
import Banner from "@/components/banner";
import { Button } from "@/components/ui/button";
import Header from "@/components/user-header";

export default function Home() {
  return <main id="home-page">
    <Header />
    <Banner />
    <section className="travel-destination-section">
      <div className="container">
        <h3 className="section-heading">Featured Travel Destinations</h3>
        <p className="section-text">Check out some of the best places you can visit around the world.</p>
        <div className="travel-destination-grid flex gap-[30px] mt-[40px]">
        </div>
      </div>
    </section>
  </main>;
}