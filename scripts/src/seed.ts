import { db, awarenessTable, institutionsTable, testimonialsTable } from "@workspace/db";

async function seed() {
  console.log("Seeding awareness content...");
  await db.delete(awarenessTable);
  await db.insert(awarenessTable).values([
    {
      title: "Understanding Autism Spectrum Disorder",
      content: "Autism Spectrum Disorder (ASD) is a complex developmental condition involving persistent challenges with social communication, restricted interests, and repetitive behaviors. In Africa, awareness is growing but many families still face barriers to early diagnosis and support.",
      category: "basics",
      type: "article",
      imageUrl: null,
      videoUrl: null,
    },
    {
      title: "Early Signs of Autism in Children",
      content: "Early signs may include limited eye contact, not responding to their name by 12 months, not pointing or waving by 12 months, losing previously acquired skills, and unusual reactions to sensory experiences like sounds, textures or lights.",
      category: "signs",
      type: "article",
      imageUrl: null,
      videoUrl: null,
    },
    {
      title: "Communication Strategies for Autistic Children",
      content: "Visual supports, picture exchange systems, and consistent routines are powerful tools. Keep instructions simple and clear. Use their interests as bridges to communication. Be patient and celebrate small victories.",
      category: "support",
      type: "tip",
      imageUrl: null,
      videoUrl: null,
    },
    {
      title: "Autism and Sensory Sensitivities",
      content: "Many autistic individuals experience sensory sensitivities. Sounds, lights, textures, or smells can be overwhelming. Creating sensory-friendly environments at home and school can significantly improve quality of life.",
      category: "sensory",
      type: "article",
      imageUrl: null,
      videoUrl: null,
    },
    {
      title: "Creating Inclusive Schools in Africa",
      content: "Inclusive education benefits all children. Training teachers, adapting curricula, and fostering acceptance among peers are key steps toward ensuring children with autism receive quality education alongside their peers.",
      category: "education",
      type: "article",
      imageUrl: null,
      videoUrl: null,
    },
    {
      title: "Nutrition and Autism",
      content: "Some families report that dietary adjustments benefit their autistic children. While scientific evidence varies, maintaining a balanced, nutritious diet is always beneficial. Consult a healthcare professional before making significant dietary changes.",
      category: "health",
      type: "tip",
      imageUrl: null,
      videoUrl: null,
    },
    {
      title: "Introduction to Applied Behavior Analysis",
      content: "ABA therapy is a widely used intervention for autism. It focuses on reinforcing positive behaviors and reducing harmful ones. In Africa, community-based ABA approaches are being adapted to local contexts and resources.",
      category: "therapy",
      type: "article",
      imageUrl: null,
      videoUrl: null,
    },
    {
      title: "Building a Support Network",
      content: "No family should navigate autism alone. Connecting with other parents, joining support groups, and engaging with local autism organizations can provide emotional support, practical advice, and valuable resources.",
      category: "support",
      type: "tip",
      imageUrl: null,
      videoUrl: null,
    },
  ]);

  console.log("Seeding institutions...");
  await db.delete(institutionsTable);
  await db.insert(institutionsTable).values([
    {
      name: "Autism Society of Kenya",
      country: "Kenya",
      city: "Nairobi",
      type: "Support Organization",
      description: "Leading autism advocacy and support organization in Kenya, providing resources, training, and community support for families.",
      phone: "+254 20 123 4567",
      email: "info@autismkenya.org",
      website: "https://www.autismkenya.org",
      address: "Kilimani, Nairobi",
    },
    {
      name: "Autism South Africa",
      country: "South Africa",
      city: "Johannesburg",
      type: "Support Organization",
      description: "National autism support organization offering therapy, advocacy, and parent training across South Africa.",
      phone: "+27 11 484 9909",
      email: "info@autismsouthafrica.org",
      website: "https://www.autismsouthafrica.org",
      address: "2 Ravenscroft Avenue, Johannesburg",
    },
    {
      name: "GHANAAUTISM",
      country: "Ghana",
      city: "Accra",
      type: "School",
      description: "Specialized school providing autism-friendly education and behavioral therapy for children across Ghana.",
      phone: "+233 30 274 8856",
      email: "contact@ghanaautism.org",
      website: null,
      address: "East Legon, Accra",
    },
    {
      name: "Nigerian Autism Trust",
      country: "Nigeria",
      city: "Lagos",
      type: "Research & Support",
      description: "Dedicated to advancing autism research and providing direct support services to Nigerian families dealing with autism.",
      phone: "+234 1 234 5678",
      email: "support@nigerianautismtrust.org",
      website: "https://www.nigerianautismtrust.org",
      address: "Victoria Island, Lagos",
    },
    {
      name: "Rwanda Autism Foundation",
      country: "Rwanda",
      city: "Kigali",
      type: "Therapy Center",
      description: "Provides speech, occupational, and behavioral therapy to autistic children and young adults in Rwanda.",
      phone: "+250 78 123 4567",
      email: "hello@rwandaautism.rw",
      website: null,
      address: "Kimihurura, Kigali",
    },
    {
      name: "Inclusive Education Center Tanzania",
      country: "Tanzania",
      city: "Dar es Salaam",
      type: "School",
      description: "Pioneering inclusive education in Tanzania with specialized programs for autistic learners.",
      phone: "+255 22 234 5678",
      email: "info@iectanzania.org",
      website: null,
      address: "Msasani, Dar es Salaam",
    },
    {
      name: "Egyptian Autism Center",
      country: "Egypt",
      city: "Cairo",
      type: "Therapy Center",
      description: "Comprehensive autism assessment and therapy services serving families across North Africa.",
      phone: "+20 2 2345 6789",
      email: "info@egyptianautism.com",
      website: "https://www.egyptianautism.com",
      address: "Maadi, Cairo",
    },
    {
      name: "Ethiopian Autism Association",
      country: "Ethiopia",
      city: "Addis Ababa",
      type: "Support Organization",
      description: "Community-based organization supporting autistic individuals and their families throughout Ethiopia.",
      phone: "+251 11 234 5678",
      email: "info@ethiopianautism.org",
      website: null,
      address: "Bole Sub City, Addis Ababa",
    },
  ]);

  console.log("Seeding testimonials...");
  await db.delete(testimonialsTable);
  await db.insert(testimonialsTable).values([
    {
      authorName: "Amara Diallo",
      country: "Senegal",
      content: "When my son was diagnosed at age 3, I felt lost and overwhelmed. This platform connected me with other parents and resources I never knew existed. Today, my son attends a specialized school and is thriving. The screening tool helped us get early intervention that made all the difference.",
      videoUrl: null,
      avatarUrl: null,
    },
    {
      authorName: "Ngozi Okonkwo",
      country: "Nigeria",
      content: "As a mother of an autistic child in Lagos, I struggled to find proper support. Through this platform, I discovered local therapists and connected with other parents facing similar challenges. The awareness resources helped me understand my daughter better and advocate for her needs at school.",
      videoUrl: null,
      avatarUrl: null,
    },
    {
      authorName: "Kwame Asante",
      country: "Ghana",
      content: "The smart bracelet tracking feature gives me peace of mind when my son is at school. Knowing his location and that he's safe allows me to focus on work. This technology, combined with the supportive community on this platform, has transformed our family's quality of life.",
      videoUrl: null,
      avatarUrl: null,
    },
    {
      authorName: "Fatima Al-Hassan",
      country: "Egypt",
      content: "My daughter was 5 when we used the screening tool and it showed high risk. We immediately sought professional help and she received an official diagnosis. Early intervention made a huge difference. I'm grateful this tool exists in our language and with African context in mind.",
      videoUrl: null,
      avatarUrl: null,
    },
    {
      authorName: "Tendai Moyo",
      country: "Zimbabwe",
      content: "The directory of institutions helped us find a therapy center we didn't know existed just 30 minutes from our home. My son has been receiving speech therapy for 6 months and we're seeing incredible progress. This platform truly changes lives across Africa.",
      videoUrl: null,
      avatarUrl: null,
    },
    {
      authorName: "Aissatou Bah",
      country: "Guinea",
      content: "Finding other parents who understand what it's like to raise an autistic child in Africa is priceless. The testimonials section made me feel less alone. Reading about other families' journeys gave me hope and practical strategies I could apply immediately.",
      videoUrl: null,
      avatarUrl: null,
    },
  ]);

  console.log("Seeding complete!");
  process.exit(0);
}

seed().catch(err => {
  console.error("Seed failed:", err);
  process.exit(1);
});
