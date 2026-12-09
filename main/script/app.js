/* ==========================================================================
   MiloVet - Lógica Interactiva y Chatbots Especializados por Segmento
   Segmentos:
   - perrunos (Dueños Perrunos)
   - gatunos  (Dueños Gatunos)
   - ornicos  (Dueños Órnicos)
   ========================================================================== */

const CHATBOT_KNOWLEDGE = {
  perrunos: {
    welcome: "¡Hola! Soy MiloBot Perruno 🐶. Estoy aquí para resolver dudas básicas sobre el cuidado diario de tu perro. ¿En qué puedo ayudarte hoy?",
    quickReplies: [
      { label: "Calendario de vacunas", query: "vacunas" },
      { label: "Frecuencia de baño", query: "baño" },
      { label: "Alimentación diaria", query: "comida" },
      { label: "Desparasitación", query: "desparasitar" }
    ],
    responses: [
      {
        keywords: ["vacuna", "vacunas", "inmunizacion", "refuerzo", "rabia", "parvovirus"],
        answer: "Los cachorros inician su esquema a las 6-8 semanas (Parvovirus, Moquillo, Hepatitis y Leptospirosis) con refuerzos cada 3-4 semanas hasta las 16 semanas, más la vacuna antirrábica. En perros adultos se aplica un refuerzo anual."
      },
      {
        keywords: ["baño", "bañar", "limpieza", "shampoo", "pelo", "cepillado"],
        answer: "Lo ideal es bañar a tu perro cada 3 a 4 semanas usando shampoo neutro exclusivo para uso veterinario. Cepillar su pelaje 2-3 veces por semana evita nudos y reduce la caída de pelo en casa."
      },
      {
        keywords: ["comida", "alimentacion", "croquetas", "comer", "dieta", "agua"],
        answer: "Un cachorro necesita de 3 a 4 raciones pequeñas al día; un perro adulto come 2 veces al día según su peso y nivel de actividad. Evita darle chocolate, uvas, cebolla, ajo o huesos cocidos."
      },
      {
        keywords: ["desparasitar", "desparasitacion", "pulgas", "garrapatas", "parasitos"],
        answer: "La desparasitación interna se recomienda cada 3 meses en perros adultos, y la protección externa contra pulgas y garrapatas de forma mensual o trimestral según el producto elegido en consulta."
      },
      {
        keywords: ["paseo", "ejercicio", "caminar", "ansiedad", "jugar"],
        answer: "La mayoría de los perros requiere entre 30 y 90 minutos de paseo y estimulación olfativa diaria divididos en 2 o 3 salidas para mantener un peso saludable y equilibrio emocional."
      }
    ],
    fallback: "Para evaluar síntomas específicos como decaimiento, vómitos o cojera, lo más seguro es agendar una valoración presencial en MiloVet. También puedes preguntarme sobre vacunas, baños, paseos, alimentación o desparasitación."
  },

  gatunos: {
    welcome: "¡Hola! Soy MiloBot Gatuno 🐈. Te acompaño con recomendaciones prácticas y libres de estrés para el bienestar de tu gato. ¿Qué deseas consultar?",
    quickReplies: [
      { label: "Uso del arenero", query: "arenero" },
      { label: "Hidratación y riñones", query: "agua" },
      { label: "Vacunas felinas", query: "vacunas" },
      { label: "Bolas de pelo", query: "pelo" }
    ],
    responses: [
      {
        keywords: ["arenero", "arena", "caja", "orina", "baño"],
        answer: "La regla de oro felina es tener un arenero por cada gato más uno extra (N+1), ubicados en zonas tranquilas y lejos de su comida. Límpialo a diario y evita arenas con perfumes intensos."
      },
      {
        keywords: ["agua", "riñon", "riñones", "urinario", "hidratacion", "beber"],
        answer: "Los gatos tienen bajo instinto de sed. Coloca varios bebederos anchos de cerámica o acero lejos de su plato de comida, usa fuentes de agua corriente y complementa su dieta con alimento húmedo."
      },
      {
        keywords: ["vacuna", "vacunas", "triple felina", "leucemia", "rabia"],
        answer: "El esquema felino incluye la Triple Felina (Panleucopenia, Rinotraqueitis y Calicivirus) desde las 8 semanas, la vacuna contra Leucemia Felina (previo test negativo) y la Antirrábica, con refuerzos anuales."
      },
      {
        keywords: ["pelo", "bolas", "cepillado", "malta", "vomito"],
        answer: "Cepillar a tu gato varias veces por semana (especialmente si es de pelo largo) y ofrecer malta felina o fibra especial ayuda a prevenir la acumulación de bolas de pelo en el tracto digestivo."
      },
      {
        keywords: ["estres", "rascador", "transportadora", "esconderse", "maullido"],
        answer: "Los gatos necesitan enriquecimiento vertical (repisas o rascadores altos), escondites seguros y rutinas predecibles. Deja su transportadora abierta en casa como una cama más para evitar estrés al viajar."
      }
    ],
    fallback: "Si notas que tu gato deja de comer por más de 24 horas, se esconde inusualmente o tiene dificultad al orinar, requiere atención veterinaria prioritaria. También puedo orientarte sobre areneros, hidratación, vacunas o bolas de pelo."
  },

  ornicos: {
    welcome: "¡Hola! Soy MiloBot Órnico 🦜. Estoy listo para ayudarte con consultas básicas sobre aves ornamentales y de compañía. ¿Qué consulta tienes sobre tu ave?",
    quickReplies: [
      { label: "Alimentación equilibrada", query: "alimentacion" },
      { label: "Limpieza de jaula", query: "jaula" },
      { label: "Cuidado del plumaje", query: "plumaje" },
      { label: "Señales de alerta", query: "alerta" }
    ],
    responses: [
      {
        keywords: ["alimentacion", "comida", "semillas", "frutas", "verduras", "pienso"],
        answer: "Una dieta basada solo en semillas suele generar deficiencias nutricionales. Lo recomendable es combinar pienso extrusionado específico para su especie con verduras frescas, frutas seguras y agua limpia cambiada a diario. Nunca les des aguacate, chocolate ni cafeína."
      },
      {
        keywords: ["jaula", "perchas", "limpieza", "ubicacion", "corrientes"],
        answer: "Ubica la jaula en un espacio iluminado, tranquilo y libre de corrientes de aire o vapores de cocina (el teflón sobrecalentado es tóxico para las aves). Usa perchas de madera natural de distintos grosores y limpia bebederos y bandejas diariamente."
      },
      {
        keywords: ["plumaje", "plumas", "muda", "baño", "picaje"],
        answer: "Durante la muda necesitan tranquilidad, buena hidratación y aporte adecuado de vitaminas. Ofréceles un recipiente poco profundo con agua tibia o rocíalas suavemente para mantener sus plumas limpias y sanas."
      },
      {
        keywords: ["alerta", "enfermo", "respirar", "embolado", "pico", "heces"],
        answer: "Las aves ocultan los síntomas hasta etapas avanzadas. Acude de inmediato a consulta si ves a tu ave con las plumas erizadas ('embolada') en el fondo de la jaula, respirando con el pico abierto, con secreción nasal o cambios en sus heces."
      },
      {
        keywords: ["pico", "uñas", "hueso de sepia", "calcio"],
        answer: "Proporcionar bloques minerales o hueso de sepia ayuda al desgaste natural del pico y aporta calcio esencial. Si las uñas o el pico crecen en exceso, deben ser recortados únicamente por un veterinario especializado en aves."
      }
    ],
    fallback: "En medicina aviar la detección temprana es vital. Si observas cambios de postura, respiración agitada o falta de apetito, agenda una revisión órnica en MiloVet. Puedo ayudarte con dudas sobre alimentación, jaula, plumaje o señales de alerta."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initSegmentChatbot();
  initAppointmentForm();
});

function initSegmentChatbot() {
  const chatContainer = document.getElementById("milo-chatbot");
  if (!chatContainer) return;

  const segment = chatContainer.dataset.segment || "perrunos";
  const config = CHATBOT_KNOWLEDGE[segment] || CHATBOT_KNOWLEDGE.perrunos;

  const messagesBox = document.getElementById("chat-messages");
  const quickRepliesBox = document.getElementById("chat-quick-replies");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");

  // Mensaje de bienvenida inicial
  appendMessage(messagesBox, config.welcome, "bot");

  // Botones de preguntas rápidas
  if (quickRepliesBox && config.quickReplies) {
    quickRepliesBox.innerHTML = "";
    config.quickReplies.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quick-btn";
      btn.textContent = item.label;
      btn.addEventListener("click", () => {
        handleUserQuery(item.label, item.query, config, messagesBox);
      });
      quickRepliesBox.appendChild(btn);
    });
  }

  // Envío desde el formulario de texto
  if (chatForm && chatInput) {
    chatForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      chatInput.value = "";
      handleUserQuery(text, text, config, messagesBox);
    });
  }
}

function handleUserQuery(displayText, searchText, config, messagesBox) {
  appendMessage(messagesBox, displayText, "user");

  const normalized = searchText
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

  let reply = config.fallback;

  for (const item of config.responses) {
    const matched = item.keywords.some((kw) => normalized.includes(kw));
    if (matched) {
      reply = item.answer;
      break;
    }
  }

  setTimeout(() => {
    appendMessage(messagesBox, reply, "bot");
  }, 260);
}

function appendMessage(container, text, sender) {
  const bubble = document.createElement("div");
  bubble.className = `msg ${sender === "user" ? "msg-user" : "msg-bot"}`;
  bubble.textContent = text;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function initAppointmentForm() {
  const form = document.getElementById("appointment-form");
  const feedback = document.getElementById("booking-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ownerName = form.querySelector("[name='ownerName']").value.trim();
    const petName = form.querySelector("[name='petName']").value.trim();
    const service = form.querySelector("[name='service']").value;
    const date = form.querySelector("[name='date']").value;

    feedback.style.display = "block";
    feedback.textContent = `¡Solicitud recibida, ${ownerName}! Hemos pre-agendado "${service}" para ${petName} el día ${date}. Nuestro equipo de recepción MiloVet confirmará tu horario en breve.`;
    form.reset();
  });
}
