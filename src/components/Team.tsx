import TeamCard from "./ui/TeamCard";

export default function Team() {
  return (
    <section id="trainers" className="bg-bg py-14 sm:py-20 lg:py-28">
      <div className="container-page">
        <div className="max-w-xl">
          <p className="eyebrow">Our Team</p>
          <h2 className="mt-4 font-display text-4xl leading-[0.95] text-ink sm:text-5xl lg:text-6xl">
            MEET THE
            <br />
            ROYAL <span className="text-gold">TEAM.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
            Meet the people behind the training, guidance and discipline at
            Royal Fitness Club.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          <TeamCard
            name="Ashmal Butt"
            role="Co-Founder"
            secondaryLabel="Royal Fitness Club"
            imageWebp="/assets/images/ashmal-butt.webp"
            imageJpg="/assets/images/ashmal-butt.jpg"
            imageAlt="Royal Fitness Club Co-Founder Ashmal Butt"
            note="Based at Branch 1"
          />

          <TeamCard
            name="M. Danish Ali"
            role="Personal Trainer"
            imageWebp="/assets/images/trainer-danish.webp"
            imageJpg="/assets/images/trainer-danish.jpg"
            imageAlt="Royal Fitness Club Personal Trainer M. Danish Ali"
            tags={["Workout Plans", "Nutrition", "Strength"]}
            ctaMessage="Hi Royal Fitness Club, I want to book training with Danish."
          />

          <TeamCard
            name="Minal Butt"
            role="Female Trainer"
            imageWebp="/assets/images/trainer-minal.webp"
            imageJpg="/assets/images/trainer-minal.jpg"
            imageAlt="Royal Fitness Club Female Trainer Minal Butt"
            tags={["Weight Loss", "Strength", "Diet Management"]}
            experience={["3 Years — Russia", "2 Years — Pakistan"]}
            ctaMessage="Hi Royal Fitness Club, I want to book training with Minal."
          />
        </div>

        <p className="mt-8 text-center text-xs uppercase tracking-[0.15em] text-ink-muted sm:mt-10">
          Umer Butt <span className="text-gold">·</span> CEO — Royal Fitness Club Branch 3
        </p>
      </div>
    </section>
  );
}
