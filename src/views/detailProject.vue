<template>
    <div class="detailProject">
            <div class="section-detail-Video-Demo">
<div class="videos">
  <h1>demo video</h1>

  <iframe
    :src="detailProject.srcVideo"
    width="560"
    height="315"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowfullscreen
  ></iframe>

</div>
        <div class="deskripsi">
          <h3>deskripsi</h3>
          <p>video ini menampilkan demo aplikasi berjalan di desktop atau mobile</p>
        </div>
      </div>

      <div class="section-detail">
        <img :src="detailProject.img" alt="">
        <div class="deskripsi">
        <h3>{{ detailProject.title }}</h3>
        <p>{{ detailProject.desc }}</p>
        <b>{{ detailProject.tech }}</b>
   <a :href="detailProject.linkGithub" target="_blank">
  <button class="btn">view github</button>
</a>
        </div>
      </div>
    </div>
    <button class="btn-back" @click="back">back</button>
</template>

<script setup>
import { disableAutoUnmount } from '@vue/test-utils';
import { useRoute,useRouter } from 'vue-router';
const route=useRoute()
const router=useRouter()
const back=function(){
  router.push('/')
}
const projects =[
  {
    
    title: "ayam bakar pak untung Website",
    img: new URL("@/assets/landingpage_desktop.png",import.meta.url).href,
    desc: "Website personal untuk usaha ayam bakar pak untung, menampilkan profil singkat, menu, dan lokasi. Dibangun dengan tampilan elegan dan responsif agar mudah diakses di berbagai perangkat.",
    tech: "Vue.js, Express.js, MongoDB",
    srcVideo:"https://www.youtube.com/embed/AOpjeiafcHQ?si=aVMmNWpuj_TCLllf",
       linkGithub:'https://github.com/Abdulrojali/companyProfileAyamBakar'
  },
  {
    
    title: "Web Application Course",
    img: new URL("@/assets/landingpage_courses.png",import.meta.url).href,
    desc: "Platform pembelajaran online yang memungkinkan pengguna mengakses materi, mengelola course, dan memantau progres belajar.",
    tech: "Vue.js, Express.js, MongoDB",
     srcVideo:"https://www.youtube.com/embed/c_gVQ0-wseE?si=lk5xR24b-IB9SWER",
     linkGithub:'https://github.com/Abdulrojali/frontendUserCourse'
  },
  {
    
    title: "Sisma Website",
    img: new URL("@/assets/landingpage_sima.png",import.meta.url).href,
    desc: "Aplikasi web untuk mencatat kehadiran mahasiswa secara digital, lengkap dengan dashboard dosen dan riwayat absensi mahasiswa.",
    tech: "Vue.js, Express.js, MongoDB",
    srcVideo:"https://www.youtube.com/embed/YsD3EN-UUQU?si=r_TVXfHUM3sTrpVo",
       linkGithub:'https://github.com/Abdulrojali/sismaFrontend'
  },
  {
    
    title: "POS Chasier",
    img: new URL("@/assets/landingpage_posChasier.png",import.meta.url).href,
    desc: "Sistem Point of Sales untuk mengelola produk, transaksi, dan laporan penjualan secara efisien dengan tampilan real-time.",
    tech: "Vue.js, Express.js, MongoDB",
    srcVideo:"https://www.youtube.com/embed/KOTVWNUOpOo?si=0Az_14z0zM6CCUMa",
       linkGithub:'https://github.com/Abdulrojali/margondaCoffeClient'
  },
  {
    tittle:"portfolio website",
    img:new URL("@/assets/landingpagePortfolio.png",import.meta.url).href,
      desc: "Website pribadi untuk menampilkan profil, keahlian, dan proyek yang pernah dikerjakan. Dibangun dengan tampilan elegan dan responsif agar mudah diakses di berbagai perangkat.",
    tech: "Vue.js, Express.js, MongoDB",
    srcVideo:"https://www.youtube.com/embed/P4wxNVG0wPY?si=ZkGpEQmwHnjRS_iU",
       linkGithub:''
  }
]
const detailProject= projects[route.params.id]
</script>

<style scoped>
*{
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.detailProject{
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  padding: 40px 15px;
}

/* ================= VIDEO SECTION ================= */
.section-detail-Video-Demo,
.section-detail{
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 25px;
  padding: 20px 0;
}

/* video / iframe */
.videos iframe{
  width: 100%;
  max-width: 1100px;
  aspect-ratio: 16/9;
  border-radius: 12px;
  padding: 10px;
  background: #ffffff10;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

/* ================= DESKRIPSI ================= */
.deskripsi{
  width: 100%;
  max-width: 900px;
  text-align: start;
  padding: 10px 20px;
}

.deskripsi h3{
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 10px;
  text-transform: capitalize;
}

.deskripsi p{
  font-size: 1.15rem;
  font-weight: 300;
  margin-bottom: 8px;
}

.deskripsi b{
  font-size: 1.3rem;
  font-weight: 600;
}

/* ================= IMAGE ================= */
.section-detail img{
  width: 100%;
  max-width: 650px;
  border-radius: 12px;
  padding: 10px;
  background: #ffffff10;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

/* ================= BUTTON BACK ================= */
.btn-back{
  padding: 10px 20px;
  background-color: blue;
  color: white;
  cursor: pointer;
  position: fixed;
  top: 20px;
  left: 20px;
  border-radius: 5px;
  font-size: 1.1rem;
  border: none;
  z-index: 1000;
}

/* ================= TABLET ================= */
@media (max-width: 992px) {

  .detailProject{
    padding: 30px 12px;
    gap: 30px;
  }

  .deskripsi{
    padding: 10px 10px;
  }

  .deskripsi h3{
    font-size: 2rem;
  }

  .deskripsi p{
    font-size: 1.05rem;
  }

  .deskripsi b{
    font-size: 1.2rem;
  }
}

.btn{
  padding: 10px 5px;
  margin-left: 30px;
  background-color: blue;
  color: white;
  border-radius: 5px;
  border: none;
  cursor: pointer;
  font-size: 1.2em;
}
/* ================= MOBILE ================= */
@media (max-width: 600px) {

  .detailProject{
    padding: 20px 10px;
    gap: 25px;
  }

  .deskripsi h3{
    font-size: 1.6rem;
  }

  .deskripsi p{
    font-size: 1rem;
  }

  .deskripsi b{
    font-size: 1.05rem;
  }

  .btn-back{
    font-size: 0.9rem;
    padding: 7px 14px;
    top: 12px;
    left: 12px;
  }
}

</style>

