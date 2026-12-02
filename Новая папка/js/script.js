
document.addEventListener("DOMContentLoaded", () => {


  //ПЛАВНОЕ ПОЯВЛЕНИЕ БЛОКОВ

  const revealItems = document.querySelectorAll(
    ".game-card, .info-panel, .visual-placeholder, .about-visual"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {

    const observer = new IntersectionObserver((entries, obs) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => {
      item.classList.add("reveal");
      observer.observe(item);
    });

  }

  //ФОРМА ОБРАТНОЙ СВЯЗИ

  const form = document.getElementById("contactForm");

  if (form) {

    form.addEventListener("submit", event => {

      event.preventDefault();
      event.stopPropagation();

      form.classList.add("was-validated");

      const status = document.getElementById("formStatus");

      if (!form.checkValidity()) {

        if (status) {
          status.textContent =
            "Проверь, пожалуйста, заполнение обязательных полей.";
        }

        return;
      }

      const data = new FormData(form);

      const subject = encodeURIComponent(
        "Сообщение с сайта K’ILLER: " + data.get("topic")
      );

      const body = encodeURIComponent(
        "Имя: " + data.get("name") + "\n" +
        "Email для ответа: " + data.get("email") + "\n\n" +
        "Сообщение:\n" + data.get("message")
      );

      if (status) {
        status.textContent =
          "Открываем почтовое приложение для отправки письма.";
      }

      const mailto =
        "mailto:Enusovakarina@mail.ru?subject=" +
        subject + "&body=" + body;

      window.location.href = mailto;

    });

  }

});
