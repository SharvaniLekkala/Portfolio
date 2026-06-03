export default function Leadership() {

  const achievements = [
    "Sports Secretary - Shiv Nadar University Chennai",
    "Badminton Team Captain",
    "State-Level Badminton Player",
    "Women's Doubles Champion - Krea BOLT Sports Fest",
    "Mixed Doubles Champion - Krea BOLT Sports Fest",
    "Gold Medal - SSN Trophy Chess Team Event",
    "GDG Hackathon - 3rd Place",
    "Google Cloud Data Analytics Certification"
  ];

  return (
    <section
      id="leadership"
      className="max-w-6xl mx-auto py-24 px-8"
    >
      <h2 className="text-4xl font-bold mb-12">
        Leadership & Achievements
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        {achievements.map((item) => (
          <div
            key={item}
            className="
            p-5
            rounded-xl
            border
            border-slate-700
            bg-slate-900/40"
          >
            {item}
          </div>
        ))}

      </div>
    </section>
  );
}