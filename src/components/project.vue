<template>
  <!-- PROJECTS -->
  <section id="projects" class="projects fade-up">
    <div class="projects-inner">
      <h2>Projects</h2>
      <div class="project-list">
        <div class="project" v-for="(data, index) in dataProject" :key="index">
          <div class="phone-mockup">
            <div class="screen">
              <img :src="data.img" :alt="data.title" />
            </div>
          </div>
          <h3>{{ data.title }}</h3>
          <p>{{ data.desc }}</p>
          <b>{{ data.tech }}</b>
          <button class="btn" @click="btnViewAnchor(index)">view details</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router';
const router =useRouter()
defineProps({
  dataProject: { type: Array },
});
const btnViewAnchor=function(index){
  console.log(router.push(`/detailCourse/${index}`))
  router.push(`/detailCourse/${index}`)
}
</script>

<style scoped>
/* Projects Section */
.projects {
  background-color: #1e293b;
  margin-top: 2rem;
  border-radius: 12px;
  padding: 3rem 2rem;
  text-align: center;
  height: 150vh; /* Fullscreen */
  display: flex;
  align-items: center; /* ✅ Center vertical */
  justify-content: center; /* ✅ Center horizontal */
}

.projects-inner {
  width: 100%;
  max-width: 1800px;
}

.projects h2 {
  font-size: 2rem;
  font-weight: 600;
  color: #f8fafc;
  margin-bottom: 2rem;
  letter-spacing: 1px;
}

.project-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
  justify-items: center;
}

.project {
  background: #334155;
  padding: 1.5rem;
  border-radius: 12px;
  width: 100%;
  max-width: 350px;
  color: #f1f5f9;
  transition: transform 0.3s, box-shadow 0.3s;
}

.project:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
}

/* Smartphone Mockup */
.phone-mockup {
  width: 100%;
  max-width: 260px;
  aspect-ratio: 9 / 16;
  background: #0f172a;
  border: 10px solid #1e293b;
  border-radius: 30px;
  padding: 10px;
  position: relative;
  margin: 0 auto 1rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s ease;
}

.phone-mockup:hover {
  transform: scale(1.05);
}

.phone-mockup::before {
  content: "";
  position: absolute;
  top: 8px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 5px;
  background: #334155;
  border-radius: 10px;
}

.screen {
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 20px;
}

.screen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 20px;
}

.project h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #e2e8f0;
  text-transform: capitalize;
}

.project p {
  font-size: 0.95rem;
  line-height: 1.4;
  color: #cbd5e1;
  margin-bottom: 0.75rem;
}

.project b {
  display: block;
  font-size: 0.9rem;
  color: #93c5fd;
}

.btn{
  margin-top: 50px;
  padding: 10px 6px;
  border-radius: 5px;
  border: none;
  font-size: 1em;
  color: white;
  background-color: rgb(44, 44, 233);
  cursor: pointer;
}
.btn:hover{
  opacity: .8;
}
/* Responsive Styles */
@media (max-width: 768px) {
  .projects {
    height: 100%; /* ✅ Ubah height agar fleksibel di mobile */
    padding: 2rem 1rem;
  }

  .projects h2 {
    font-size: 1.75rem;
  }

  .project {
    max-width: 100%;
  }

  .phone-mockup {
    max-width: 220px;
  }

  .project p {
    font-size: 0.9rem;
  }

  .project b {
    font-size: 0.85rem;
  }
}

@media (max-width: 480px) {
  .projects h2 {
    font-size: 1.5rem;
  }

  .project {
    padding: 1rem;
  }

  .phone-mockup {
    max-width: 180px;
  }

  .project h3 {
    font-size: 1.1rem;
  }

  .project p {
    font-size: 0.85rem;
  }
}
</style>
