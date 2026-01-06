export default function Team() {
  const teamMembers = [
   "/team.webp"
  ];

  return (
    <section className="bg-black text-white py-10 px-6 flex flex-wrap justify-center gap-6">
      {teamMembers.map((img, index) => (
        <img key={index} src={img} alt={`Team member ${index + 1}`} className="w-400 h-150 object-cover rounded" />
      ))}
    </section>
  );
}