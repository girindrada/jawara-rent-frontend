import Client from "../components/Client";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import BrowseBenefitWrapper from "../wrappers/BrowseBenefitWrapper";
import BrowseCityWrapper from "../wrappers/BrowseCityWrapper";
import BrowseOfficeWrapper from "../wrappers/BrowseOfficeWrapper";

function Browse() {
  return (
    <>
      <Navbar />
      <header className="flex flex-col w-full">
        <Hero />
        <Client />
      </header>

      <BrowseCityWrapper />
      <BrowseBenefitWrapper />
      <BrowseOfficeWrapper />
    </>
  );
}

export default Browse;
