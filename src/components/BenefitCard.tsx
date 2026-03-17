export default function BenefitCard() {
  const benefits = [
    {
      icon: "/assets/images/icons/security-user.svg",
      name: "Privacy-First Design",
      content:
        "Built with security and privacy in mind to protect your business data.",
    },
    {
      icon: "/assets/images/icons/group.svg",
      name: "Easy Move Access",
      content:
        "Move in quickly with simple access and flexible workspace arrangements.",
    },
    {
      icon: "/assets/images/icons/3dcube.svg",
      name: "Flexible Spaces",
      content:
        "Choose from multiple workspace layouts that adapt to your team’s needs.",
    },
    {
      icon: "/assets/images/icons/cup.svg",
      name: "Top-Rated Office",
      content:
        "Work in premium office environments trusted by professionals and startups.",
    },
    {
      icon: "/assets/images/icons/coffee.svg",
      name: "Extra Snacks Available",
      content:
        "Enjoy complimentary snacks and drinks to keep your team energized.",
    },
    {
      icon: "/assets/images/icons/home-trend-up.svg",
      name: "Sustainable for Business",
      content:
        "Designed to support long-term business growth with modern facilities.",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-[30px]">
      {benefits.map((benefit, index) => (
        <div key={index} className="flex items-center gap-4">
          <div className="flex items-center justify-center shrink-0 w-[70px] h-[70px] rounded-[23px] bg-white overflow-hidden">
            <img
              src={benefit.icon}
              className="w-[34px] h-[34px]"
              alt={benefit.name}
            />
          </div>

          <div className="flex flex-col gap-[5px]">
            <p className="font-bold text-lg leading-[27px]">{benefit.name}</p>
            <p className="text-sm leading-[24px]">{benefit.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
