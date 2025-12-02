<template>
  <div id="app">
    <navigasi heading="my portfolio" :navigasi-teks="navigasi"></navigasi>
    <home 
    name="abdul rojali" 
    deskripsi-pekerjaan="I'm a passionate Full Stack Developer who loves building web applications with clean and efficient code."
    url-img="https://res.cloudinary.com/dhazykipg/image/upload/v1761445364/imgprofile_oqivis.jpg"></home>
    <about-skill
     deskripsi-about-me="I am a web developer with a strong interest in creating modern, responsive, and user-friendly web experiences.
          With experience in both frontend and backend technologies, I enjoy turning ideas into functional applications."
    :skillList="skill"
          ></about-skill>
    <project :data-project="projects"></project>
    <contact></contact>
    <footers name="abdul"></footers>
  </div>
</template>

<script>
import home from '@/components/home.vue';
import aboutSkill from '@/components/about&skill.vue';
import project from '@/components/project.vue';
import footers from '@/components/footers.vue';
import navigasi from '@/components/navigasi.vue';
import contact from '@/components/contact.vue';
export default {
  data(){
    return{
       projects :[
  {
    title: "Portfolio Website",
    img: new URL("@/assets/landingpage.png",import.meta.url).href,
    desc: "Website pribadi untuk menampilkan profil, keahlian, dan proyek yang pernah dikerjakan. Dibangun dengan tampilan elegan dan responsif agar mudah diakses di berbagai perangkat.",
    tech: "Vue.js, Express.js, MongoDB",
  },
  {
    title: "Web Application Course",
    img: new URL("@/assets/courses.png",import.meta.url).href,
    desc: "Platform pembelajaran online yang memungkinkan pengguna mengakses materi, mengelola course, dan memantau progres belajar.",
    tech: "Vue.js, Express.js, MongoDB",
  },
  {
    title: "Sisma Website",
    img: new URL("@/assets/Sisma.png",import.meta.url).href,
    desc: "Aplikasi web untuk mencatat kehadiran mahasiswa secara digital, lengkap dengan dashboard dosen dan riwayat absensi mahasiswa.",
    tech: "Vue.js, Express.js, MongoDB",
  },
  {
    title: "POS Chasier",
    img: new URL("@/assets/post.png",import.meta.url).href,
    desc: "Sistem Point of Sales untuk mengelola produk, transaksi, dan laporan penjualan secara efisien dengan tampilan real-time.",
    tech: "Vue.js, Express.js, MongoDB",
  },
],
      skill:['html','css','javascript','vue js','node js','mongodb','express js'],
      navigasi:['home','about-skills','projects','contact']
    }
  },
  components:{
    navigasi,
    home,
    aboutSkill,
    project,
    contact,
    footers
  },
  name: 'App',
  mounted() {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
  }
}
</script>

<style scoped>





section {
  padding: 4rem 2rem;
  text-align: center;
}


.moving-text {
  font-size: 2rem;
  animation: slide 4s infinite alternate ease-in-out;
}

@keyframes slide {
  0% { transform: translateX(-10px); color: #38bdf8; }
  50% { transform: translateX(10px); color: #0ea5e9; }
  100% { transform: translateX(-10px); color: #38bdf8; }
}



</style>
