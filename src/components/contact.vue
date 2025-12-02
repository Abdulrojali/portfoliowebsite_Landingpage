<template>
  <section id="contact" class="contact fade-up">
    <h2>Contact Me</h2>
    <p>Interested in collaborating or have a project idea? Let’s get in touch!</p>

    <form @submit.prevent="sendEmail" class="contact-form">
      <div class="form-group">
        <input type="text" v-model="form.name" placeholder="Your Name" required />
      </div>
      <div class="form-group">
        <input type="email" v-model="form.email" placeholder="Your Email" required />
      </div>
      <div class="form-group">
        <textarea v-model="form.message" rows="5" placeholder="Your Message" required></textarea>
      </div>
      <button type="submit" class="send-btn" :disabled="loading">
        {{ loading ? 'Sending...' : 'Send Message' }}
      </button>
      <p v-if="success" class="success-msg">✅ Message sent successfully!</p>
      <p v-if="error" class="error-msg">❌ Failed to send message. Try again.</p>
    </form>
  </section>
</template>

<script setup>
import { ref } from "vue";
import emailjs from "@emailjs/browser";

const form = ref({
  name: "",
  email: "",
  message: "",
});

const loading = ref(false);
const success = ref(false);
const error = ref(false);

const sendEmail = async () => {
  loading.value = true;
  success.value = false;
  error.value = false;

  try {
    await emailjs.send(
      "your_service_id",      // ← Ganti
      "your_template_id",     // ← Ganti
      form.value,
      "your_public_key"       // ← Ganti
    );
    success.value = true;
    form.value = { name: "", email: "", message: "" };
  } catch (err) {
    console.error(err);
    error.value = true;
  } finally {
    loading.value = false;
  }
};
</script>

<style scoped>
.contact {
  height: 100vh;
  background-color: #1e293b;
  color: #f8fafc;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 3rem 1rem;
  border-radius: 12px;
  box-sizing: border-box;
}


/* Heading & Text */
.contact h2 {
  font-size: 2.2rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #f1f5f9;
}

.contact p {
  color: #cbd5e1;
  font-size: 1rem;
  max-width: 600px;
  margin: 0 auto 2.5rem;
  line-height: 1.6;
}

/* Form */
.contact-form {
  width: 100%;
  max-width: 1000px;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  background-color: #334155;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.form-group input,
.form-group textarea {
  width: 80%;
  padding: 0.9rem 1rem;
  border: none;
  border-radius: 8px;
  background-color: #1e293b;
  color: #f8fafc;
  font-size: 1rem;
  outline: none;
  resize: none;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #94a3b8;
}

/* Button */
.send-btn {
  background-color: #3b82f6;
  color: white;
  padding: 0.9rem;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.send-btn:hover {
  background-color: #2563eb;
  transform: translateY(-2px);
}

/* Message feedback */
.success-msg {
  color: #22c55e;
  margin-top: 1rem;
}

.error-msg {
  color: #ef4444;
  margin-top: 1rem;
}

/* 📱 Responsive */
@media (max-width: 768px) {
  .contact {
    height: 100%; /* ⬅️ ganti ke 100% di mobile */
    padding: 2rem 1rem;
  }

  .contact-form {
    padding: 1.5rem;
  }

  .contact h2 {
    font-size: 1.8rem;
  }

  .contact p {
    font-size: 0.95rem;
    margin-bottom: 2rem;
  }
}

@media (max-width: 480px) {
  .contact h2 {
    font-size: 1.5rem;
  }

  .send-btn {
    font-size: 0.95rem;
  }

  .contact-form {
    padding: 1rem;
  }
}
</style>

