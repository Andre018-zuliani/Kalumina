const database = {
  "joyin-childrens-centre": {
    name: "Joyin: The Children's Centre",
    type: "Therapy Center",
    location: "Tebet, Jakarta Selatan",
    rating: "4.3",
    reviews: "83",
    address: "Gandaria Office Tower Lt.20",
    phone: "(+62) 07890123456",
    website: "www.joyin.id",
    image: "img/recommendation-1.jpg", // Ganti dengan path gambar yang sesuai
    coordinates: [-6.2415, 106.8227], // [latitude, longitude] untuk Tebet
    about:
      "Joyin: The Children's Centre is a child development and therapy center dedicated to supporting children with special needs through early intervention and clinical therapy to prepare children for integration... With a multidisciplinary team and a nurturing environment, Joyin empowers children to reach their potential. Our journey began with a shared vision to create an inclusive space where every child's growth is celebrated and supported.",
    gallery: [
      "img/gallery/joyin-1.jpg",
      "img/gallery/joyin-2.jpg",
      "img/gallery/joyin-3.jpg",
      "img/gallery/joyin-4.jpg",
    ],
    services: ["Early Intervention", "Therapeutic Preschool", "ABA Therapy"],
    testimonials: [
      {
        author: "Rina, mom of Adi (5 y.o)",
        quote_en:
          "The therapists at Joyin are incredibly patient and knowledgeable. We've seen significant progress in our son's communication skills.",
        quote_id:
          "Terapis di Joyin sangat sabar dan berpengetahuan. Kami melihat kemajuan signifikan dalam kemampuan komunikasi anak kami.",
      },
    ],
    facilities: [
      { name: "Sensory Room", icon: "fa-puzzle-piece" },
      { name: "Playground", icon: "fa-child" },
      { name: "Private Therapy Rooms", icon: "fa-door-closed" },
      { name: "Parent Lounge", icon: "fa-couch" },
    ],
    supported_therapies: [
      "ABA (Applied Behavior Analysis)",
      "Speech Therapy",
      "Developmental Therapy (Floortime/other developmental therapies).",
    ],
    services_detail: [
      { name: "Assessment", description: "..." },
      { name: "ABA Therapy", description: "..." },
      { name: "Speech Therapy", description: "..." },
    ],
    opening_hours: {
      Monday: "9:00am - 5:00pm",
      Tuesday: "9:00am - 5:00pm",
      Wednesday: "9:00am - 5:00pm",
      Thursday: "9:00am - 5:00pm",
      Friday: "9:00am - 5:00pm",
      Saturday: "Closed",
      Sunday: "Closed",
    },
  },
  "akari-autism-center": {
    name: "Akari Autism Center (Rawasari Branch)",
    type: "Autism Center",
    location: "Cempaka Putih, Jakarta Pusat",
    rating: "4.5",
    reviews: "95",
    address: "Jl. Rawasari Selatan No. 10",
    phone: "(+62) 021-12345678",
    website: "www.akariautism.com",
    image: "img/recommendation-2.jpg",
    coordinates: [-6.179, 106.8684], // [latitude, longitude] untuk Cempaka Putih
    about:
      "Akari Autism Center provides comprehensive ABA therapy and school transition programs. Our focus is to equip children with the necessary skills to thrive in both academic and social environments. We believe in a collaborative approach, working closely with parents and schools.",
    gallery: [
      "img/gallery/akari-1.jpg",
      "img/gallery/akari-2.jpg",
      "img/gallery/akari-3.jpg",
    ],
    services: ["ABA Therapy", "School Transition", "Autism Assessment"],
    testimonials: [
      {
        author: "Budi, father of Sari (7 y.o)",
        quote_en:
          "Akari's school transition program was a game-changer for our daughter. She's now thriving in a mainstream school.",
        quote_id:
          "Program transisi sekolah Akari adalah pengubah permainan bagi putri kami. Dia sekarang berkembang pesat di sekolah umum.",
      },
    ],
    facilities: [
      { name: "Classroom Simulation", icon: "fa-school" },
      { name: "Computer Lab", icon: "fa-laptop" },
      { name: "Library", icon: "fa-book-open" },
      { name: "CCTV Monitoring", icon: "fa-video" },
    ],
    supported_therapies: [
      "ABA Therapy",
      "School Transition Program",
      "Social Skills Group",
      "Autism Assessment",
    ],
    services_detail: [
      { name: "ABA Therapy", description: "..." },
      { name: "School Transition", description: "..." },
      { name: "Autism Assessment", description: "..." },
    ],
    opening_hours: {
      Monday: "8:30am - 4:30pm",
      Tuesday: "8:30am - 4:30pm",
      Wednesday: "8:30am - 4:30pm",
      Thursday: "8:30am - 4:30pm",
      Friday: "8:30am - 4:30pm",
      Saturday: "9:00am - 1:00pm",
      Sunday: "Closed",
    },
  },
  "autism-recovery-network": {
    name: "Autism Recovery Network",
    type: "Therapy Network",
    location: "Pluit, Jakarta Utara",
    rating: "4.8",
    reviews: "120",
    address: "Pluit Karang Ayu Blok B1 No. 21",
    phone: "(+62) 021-98765432",
    website: "www.autismrecovery.id",
    image: "img/recommendation-3.jpg",
    coordinates: [-6.1256, 106.7885], // [latitude, longitude] untuk Pluit
    about:
      "As a leading provider of ABA therapy in Asia, Autism Recovery Network (ARN) is committed to delivering effective, evidence-based treatment. Our programs are highly individualized to meet the unique needs of each child, with a strong emphasis on parental involvement and training.",
    gallery: [
      "img/gallery/arn-1.jpg",
      "img/gallery/arn-2.jpg",
      "img/gallery/arn-3.jpg",
      "img/gallery/arn-4.jpg",
    ],
    services: ["ABA Therapy", "Behavioral Programs", "Parental Counseling"],
    testimonials: [
      {
        author: "Dewi, mom of Eka (6 y.o)",
        quote_en:
          "The intensive ABA program here is top-notch. The parental counseling also gave us the confidence to support our child's development at home.",
        quote_id:
          "Program ABA intensif di sini adalah yang terbaik. Konseling orang tua juga memberi kami kepercayaan diri untuk mendukung perkembangan anak kami di rumah.",
      },
      {
        author: "Ahmad, father of Putra (8 y.o)",
        quote_en:
          "We are grateful for the dedicated team at ARN. They truly care about the children's progress.",
        quote_id:
          "Kami berterima kasih atas tim yang berdedikasi di ARN. Mereka benar-benar peduli dengan kemajuan anak-anak.",
      },
    ],
    facilities: [
      { name: "One-on-one Therapy Rooms", icon: "fa-user-friends" },
      { name: "Observation Room", icon: "fa-eye" },
      { name: "Wi-Fi for Parents", icon: "fa-wifi" },
      { name: "Parking Area", icon: "fa-parking" },
    ],
    supported_therapies: [
      "Intensive ABA Therapy",
      "Behavioral Intervention Programs",
      "Parental Counseling & Training",
      "Shadow Teacher Program",
    ],
    services_detail: [
      { name: "Intensive ABA", description: "..." },
      { name: "Behavioral Programs", description: "..." },
      { name: "Parental Counseling", description: "..." },
    ],
    opening_hours: {
      Monday: "9:00am - 6:00pm",
      Tuesday: "9:00am - 6:00pm",
      Wednesday: "9:00am - 6:00pm",
      Thursday: "9:00am - 6:00pm",
      Friday: "9:00am - 6:00pm",
      Saturday: "Closed",
      Sunday: "Closed",
    },
  },
  jcdc: {
    name: "JCDC (My Jakarta Child Development Center)",
    type: "Development Center",
    location: "Kebon Jeruk, Jakarta Barat",
    rating: "4.6",
    reviews: "105",
    address: "Jl. Panjang Arteri No. 28",
    phone: "(+62) 021-55558888",
    website: "www.jcdc.co.id",
    image: "img/recommendation-4.jpg",
    coordinates: [-6.199, 106.7837], // [latitude, longitude] untuk Kebon Jeruk
    about:
      "JCDC offers a holistic approach to child development, integrating creative arts with therapeutic methods. Our 'Artism' class is a unique program designed to foster creativity and expression in children with special needs. We also provide vocational programs to prepare them for the future.",
    gallery: [
      "img/gallery/jcdc-1.jpg",
      "img/gallery/jcdc-2.jpg",
      "img/gallery/jcdc-3.jpg",
    ],
    services: ["'Artism' Class", "Vocational Programs", "Therapy Consultation"],
    testimonials: [
      {
        author: "Siti, mom of Bintang (9 y.o)",
        quote_en:
          "The 'Artism' class is wonderful! It has helped my son express himself in ways we never thought possible. Highly recommended.",
        quote_id:
          "Kelas 'Artism' luar biasa! Ini telah membantu anak saya mengekspresikan dirinya dengan cara yang tidak pernah kami bayangkan. Sangat direkomendasikan.",
      },
    ],
    facilities: [
      { name: "Art & Craft Studio", icon: "fa-paint-brush" },
      { name: "Music Room", icon: "fa-music" },
      { name: "Vocational Workshop", icon: "fa-tools" },
      { name: "Accessible Toilets", icon: "fa-restroom" },
    ],
    supported_therapies: [
      "'Artism' Class",
      "Vocational Programs",
      "Therapy Consultation",
      "Occupational Therapy",
    ],
    services_detail: [
      { name: "'Artism' Class", description: "..." },
      { name: "Vocational Programs", description: "..." },
      { name: "Therapy Consultation", description: "..." },
    ],
    opening_hours: {
      Monday: "10:00am - 7:00pm",
      Tuesday: "10:00am - 7:00pm",
      Wednesday: "10:00am - 7:00pm",
      Thursday: "10:00am - 7:00pm",
      Friday: "10:00am - 7:00pm",
      Saturday: "10:00am - 3:00pm",
      Sunday: "Closed",
    },
  },
};
