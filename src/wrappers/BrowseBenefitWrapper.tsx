import BenefitCard from "../components/BenefitCard";

export default function BrowseBenefitWrapper() {
  return (
    <section
      id="Benefits"
      className="flex items-center justify-center w-[1015px] mx-auto gap-[100px] mt-[100px]"
    >
      <h2 className="font-bold text-[32px] leading-[48px] text-nowrap">
        We Might Good <br />
        For Your Business
      </h2>

      <BenefitCard />
    </section>
  );
}
