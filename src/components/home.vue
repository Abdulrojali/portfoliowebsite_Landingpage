<template>
  <!-- HOME -->
  <section id="home" class="home">
    <div class="intro fade-up">
      <img class="avatar" :src="urlImg" alt="Profile Photo" />

      <h2 class="moving-text">Hi, I'm <span>{{ name }}</span></h2>
      <p class="job">{{ deskripsiPekerjaan }}</p>

      <a href="#projects" class="btn">View My Work</a>

      <div class="socials">
        <a href="#" target="_blank"><i class="fab fa-github"></i></a>
        <a href="#" target="_blank"><i class="fab fa-linkedin"></i></a>
        <a href="#" target="_blank"><i class="fab fa-twitter"></i></a>
      </div>

      <!-- NEW STATS SECTION -->
      <div class="stats">
        <div class="stat-item">
          <h3>{{ totalProjects }}</h3>
          <p>Total Projects</p>
        </div>
        <div class="stat-item">
          <h3>{{ completedProjects }}</h3>
          <p>Completed</p>
        </div>
        <div class="stat-item">
          <h3>{{ ongoingProjects }}</h3>
          <p>Ongoing</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  name: { type: String },
  deskripsiPekerjaan: { type: String },
  urlImg: { type: String },
  totalProjects: { type: Number, default: 4 },
  completedProjects: { type: Number, default: 4 },
  ongoingProjects: { type: Number, default: 0 }
})
</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css');

/* ====== BASE SECTION ====== */
.home {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(270deg, #1e293b, #0f172a, #1e293b);
  background-size: 600% 600%;
  animation: gradientMove 12s ease infinite;
  text-align: center;
  color: #e2e8f0;
  overflow: hidden;
  padding: 0 1rem;
}

/* ====== INTRO SECTION ====== */
.intro {
  max-width: 650px;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.avatar {
  width: 180px;
  height: 180px;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 0 30px #38bdf8aa;
  margin-bottom: 1.5rem;
  border: 3px solid #38bdf8;
  transition: transform 0.4s ease;
}

.avatar:hover {
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .avatar {
    width: 120px;
    height: 120px;
  }
}

/* ====== FIXED TYPING EFFECT (NO SHIFT, LOOP) ====== */
.moving-text {
  position: relative;
  display: inline-block;
  font-size: 2.2rem;
  font-weight: 600;
  color: #fff;
  overflow: hidden;
}

.moving-text span {
  color: #38bdf8;
}

/* Overlay typing animation */
.moving-text::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 100%;
  background-color: #1e293b;
  border-left: 3px solid #38bdf8;
  animation: typingLoop 3s steps(20) infinite;
}

@keyframes typingLoop {
  0% { left: 0; }
  40%, 60% { left: 100%; }
  100% { left: 0; }
}

/* ====== JOB ====== */
.job {
  font-size: 1.1rem;
  color: #a5b4fc;
  margin-bottom: 1rem;
  font-weight: 500;
}

/* ====== BUTTON ====== */
.btn {
  display: inline-block;
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  background-color: #38bdf8;
  color: #0f172a;
  border-radius: 8px;
  font-weight: bold;
  text-decoration: none;
  transition: 0.3s;
}

.btn:hover {
  background-color: #0ea5e9;
  transform: translateY(-2px);
}

/* ====== SOCIAL ICONS ====== */
.socials {
  margin-top: 1.5rem;
}

.socials a {
  color: #38bdf8;
  margin: 0 0.5rem;
  font-size: 1.5rem;
  transition: 0.3s;
}

.socials a:hover {
  color: #0ea5e9;
  transform: scale(1.1);
}

/* ====== NEW STATS SECTION ====== */
.stats {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.stat-item {
  background: rgba(30, 41, 59, 0.7);
  padding: 1rem 1.5rem;
  border-radius: 12px;
  box-shadow: 0 0 15px #38bdf822;
  min-width: 120px;
  transition: 0.3s;
}

.stat-item:hover {
  background: rgba(56, 189, 248, 0.15);
  transform: translateY(-4px);
}

.stat-item h3 {
  color: #38bdf8;
  font-size: 1.8rem;
  margin: 0;
  font-weight: 700;
}

.stat-item p {
  margin: 0;
  font-size: 0.9rem;
  color: #cbd5e1;
}

/* ====== SCROLL INDICATOR ====== */
.scroll-indicator {
  position: absolute;
  bottom: 20px;
  font-size: 1rem;
  color: #38bdf8;
  animation: bounce 1.5s infinite;
}

/* ====== ANIMATIONS ====== */
@keyframes fadeUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-up {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeUp 1s ease forwards;
}

@keyframes gradientMove {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
</style>
