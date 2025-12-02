<template>
  <!-- ABOUT + SKILLS -->
  <section id="about-skills" class="about-skills fade-up">
    <div class="about-content">
      <h2>About Me</h2>
      <p>{{ deskripsiAboutMe }}</p>

      <div class="about-highlight">
        <div class="highlight-item">
          <h3>🎯 Passion</h3>
          <p>Building modern, efficient web apps with a focus on clean UI & scalability.</p>
        </div>
        <div class="highlight-item">
          <h3>🚀 Goal</h3>
          <p>To become a professional fullstack developer who crafts meaningful solutions.</p>
        </div>
      </div>
    </div>

    <div class="skills-content">
      <h2>My Skills</h2>
      <div class="skill-list">
        <span class="skill" v-for="(data, index) in skillList" :key="index">{{ data }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  deskripsiAboutMe: { type: String },
  skillList: { type: Array },
});
</script>

<style scoped>
/* === ABOUT + SKILLS SECTION === */
.about-skills {
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  flex-wrap: wrap;
  height: 100vh; /* 🔥 full screen */
  padding: 3rem 2rem;
  gap: 2rem;
  background: linear-gradient(135deg, #1e293b, #0f172a);
  border-radius: 12px;
  color: #f8fafc;
  overflow: hidden;
  position: relative;
}

/* Subtle floating background effect */
.about-skills::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top left, rgba(59, 130, 246, 0.1), transparent 50%);
  z-index: 0;
}

/* CONTENT */
.about-content,
.skills-content {
  flex: 1 1 400px;
  max-width: 500px;
  z-index: 1;
}

/* HEADINGS */
.about-content h2,
.skills-content h2 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.2rem;
  color: #f1f5f9;
  position: relative;
}

.about-content h2::after,
.skills-content h2::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 0;
  width: 60px;
  height: 3px;
  background: #3b82f6;
  border-radius: 3px;
}

/* ABOUT TEXT */
.about-content p {
  font-size: 1rem;
  line-height: 1.7;
  color: #cbd5e1;
  margin-bottom: 2rem;
}

/* HIGHLIGHT BOXES */
.about-highlight {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.highlight-item {
  background: #334155;
  padding: 1rem 1.2rem;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
  transition: all 0.3s ease;
}

.highlight-item:hover {
  background: #3b82f6;
  transform: translateY(-5px);
}

.highlight-item h3 {
  font-size: 1.1rem;
  color: #93c5fd;
  margin-bottom: 0.3rem;
}

.highlight-item p {
  font-size: 0.95rem;
  color: #e2e8f0;
}

/* SKILLS SECTION */
.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1.2rem;
}

.skill {
  background: #334155;
  color: #f1f5f9;
  padding: 0.6rem 1.2rem;
  border-radius: 9999px;
  font-size: 0.95rem;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.skill:hover {
  background: #3b82f6;
  transform: translateY(-3px);
  box-shadow: 0 8px 15px rgba(59, 130, 246, 0.4);
}

/* === RESPONSIVE DESIGN === */
@media (max-width: 1024px) {
  .about-skills {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    height: auto; /* agar tetap nyaman di layar kecil */
    padding: 4rem 2rem;
  }

  .about-content,
  .skills-content {
    max-width: 90%;
  }

  .about-content h2::after,
  .skills-content h2::after {
    left: 50%;
    transform: translateX(-50%);
  }
}

@media (max-width: 480px) {
  .about-content p {
    font-size: 0.9rem;
  }

  .highlight-item h3 {
    font-size: 1rem;
  }

  .skill {
    font-size: 0.85rem;
    padding: 0.5rem 1rem;
  }
}
</style>
