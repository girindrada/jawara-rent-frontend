export default function Client() {
  return (
    <div className="flex flex-col pt-[150px] pb-10 px-[120px] gap-10 bg-[#0D903A]">
      <div className="logo-contianer flex items-center justify-center flex-wrap max-w-[1130px] h-[38px] mx-auto gap-[60px]">
        <img src="/assets/images/logos/TESLA.svg" alt="clients logo" />
        <img src="/assets/images/logos/Libra 2.svg" alt="clients logo" />
        <img src="/assets/images/logos/Binance logo.svg" alt="clients logo" />
        <img src="/assets/images/logos/Facebook 7.svg" alt="clients logo" />
        <img src="/assets/images/logos/Microsoft 6.svg" alt="clients logo" />
      </div>
      <div className="flex justify-center gap-[50px]">
        <div className="flex flex-col gap-[2px] text-center">
          <p className="text-xl leading-[30px] text-[#F7F7FD]">
            Comfortable Space
          </p>
          <p className="font-bold text-[38px] leading-[57px] text-white">
            580M+
          </p>
        </div>
        <div className="flex flex-col gap-[2px] text-center">
          <p className="text-xl leading-[30px] text-[#F7F7FD]">
            Startups Succeed
          </p>
          <p className="font-bold text-[38px] leading-[57px] text-white">98%</p>
        </div>
        <div className="flex flex-col gap-[2px] text-center">
          <p className="text-xl leading-[30px] text-[#F7F7FD]">Countries</p>
          <p className="font-bold text-[38px] leading-[57px] text-white">90+</p>
        </div>
        <div className="flex flex-col gap-[2px] text-center">
          <p className="text-xl leading-[30px] text-[#F7F7FD]">
            Supportive Events
          </p>
          <p className="font-bold text-[38px] leading-[57px] text-white">
            139M+
          </p>
        </div>
      </div>
    </div>
  );
}
