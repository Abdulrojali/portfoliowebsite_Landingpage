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
  gap: 30px;
  padding: 30px 15px;
}

/* ========== SECTION VIDEO ========== */
.section-detail-Video-Demo,
.section-detail{
  width: 100%;
  max-width: 1200px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 10px 0;
}

.section-detail-Video-Demo video{
  width: 100%;
  max-width: 1100px;
  border-radius: 12px;
  padding: 15px;               /* padding ditambahkan */
  background: #ffffff10;       /* biar terlihat punya frame */
  margin: 10px 0 25px;         /* jarak biar tidak mepet */
  box-shadow: 0 4px 15px rgba(0,0,0,0.1); /* slight shadow */
}
/* ========== DESKRIPSI ========== */
.deskripsi{
  width: 100%;
  max-width: 900px;
  text-align: start;
  padding: 20px 20px;
}

.deskripsi h3{
  font-size: 3rem;
  font-weight: 800;
  text-transform: capitalize;
  margin-bottom: 10px;
}

.deskripsi p{
  margin-bottom: 5px;
  font-size: 1.2rem;
  font-weight: 300;
  text-transform: lowercase;
}

.deskripsi b{
   margin-bottom: 5px;
  font-size: 1.5rem;
  font-weight: 600;
}
.section-detail{
  height: 100vh;
}
/* ========== IMAGE ========== */
.section-detail img{
  width: 100%;
  max-width: 650px;   /* ukuran gambar diperkecil */
  border-radius: 12px;
  padding: 15px;      /* padding agar tidak menempel */
  background: #ffffff10; 
  margin: 10px 0 25px; /* jarak atas & bawah lebih rapi */
  box-shadow: 0 4px 15px rgba(0,0,0,0.1); /* opsional: sedikit bayangan */
}

/* ========== BUTTON BACK ========== */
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

/* ========== RESPONSIVE BREAKPOINTS ========== */

/* Tablet */
@media (max-width: 992px) {
  .deskripsi h3{
    font-size: 2.4rem;
  }
  .deskripsi p{
    font-size: 1.1rem;
  }
  .deskripsi b{
    font-size: 1.3rem;
  }
}

/* Mobile */
@media (max-width: 600px) {

  .detailProject{
    padding: 20px 10px;
    gap: 20px;
  }

  .deskripsi{
    padding: 5px 10px;
  }

  .deskripsi h3{
    font-size: 1.8rem;
  }

  .deskripsi p{
    font-size: 1rem;
  }

  .deskripsi b{
    font-size: 1.1rem;
  }

  .btn-back{
    font-size: 0.9rem;
    padding: 7px 15px;
    top: 15px;
    left: 15px;
  }
}

</style>

