/* ==========================================================
   contact.js — Validasi Formulir Kontak
   ========================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("contact-form");
    if (!form) {
      return;
    }

    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var subjectInput = document.getElementById("contact-subject");
    var messageInput = document.getElementById("contact-message");
    var statusBox = document.getElementById("form-status");

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setFieldError(input, errorId, message) {
      var errorEl = document.getElementById(errorId);
      if (message) {
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        if (errorEl) {
          errorEl.textContent = message;
          errorEl.classList.add("is-visible");
        }
      } else {
        input.classList.remove("is-invalid");
        input.removeAttribute("aria-invalid");
        if (errorEl) {
          errorEl.textContent = "";
          errorEl.classList.remove("is-visible");
        }
      }
    }

    function showStatus(type, message) {
      if (!statusBox) {
        return;
      }
      statusBox.className = "form-status is-visible " +
        (type === "success" ? "form-status--success" : "form-status--error");
      statusBox.textContent = message;
    }

    function validateField(input) {
      var value = input.value.trim();
      if (input === nameInput) {
        if (!value) {
          setFieldError(input, "error-name", "Nama lengkap wajib diisi.");
          return false;
        }
        setFieldError(input, "error-name", "");
        return true;
      }

      if (input === emailInput) {
        if (!value) {
          setFieldError(input, "error-email", "Alamat email wajib diisi.");
          return false;
        }
        if (!emailPattern.test(value)) {
          setFieldError(input, "error-email", "Format email tidak valid (contoh: nama@sekolah.sch.id).");
          return false;
        }
        setFieldError(input, "error-email", "");
        return true;
      }

      if (input === subjectInput) {
        if (!value) {
          setFieldError(input, "error-subject", "Subjek pesan wajib diisi.");
          return false;
        }
        setFieldError(input, "error-subject", "");
        return true;
      }

      if (input === messageInput) {
        if (!value) {
          setFieldError(input, "error-message", "Isi pesan tidak boleh kosong.");
          return false;
        }
        if (value.length < 10) {
          setFieldError(input, "error-message", "Pesan minimal terdiri dari 10 karakter.");
          return false;
        }
        setFieldError(input, "error-message", "");
        return true;
      }

      return true;
    }

    [nameInput, emailInput, subjectInput, messageInput].forEach(function (field) {
      field.addEventListener("blur", function () {
        validateField(field);
      });
      field.addEventListener("input", function () {
        if (field.classList.contains("is-invalid")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var validName = validateField(nameInput);
      var validEmail = validateField(emailInput);
      var validSubject = validateField(subjectInput);
      var validMessage = validateField(messageInput);

      if (!validName || !validEmail || !validSubject || !validMessage) {
        showStatus(
          "error",
          "Mohon lengkapi seluruh data formulir dengan benar sebelum mengirim pesan."
        );
        var firstInvalid = form.querySelector(".is-invalid");
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      var senderName = nameInput.value.trim();
      showStatus(
        "success",
        "Terima kasih, " + senderName + ". Pesan Anda berhasil dikirim dan dicatat. Masukan Anda sangat membantu pengembangan materi sejarah ini."
      );
      form.reset();
    });
  });
})();
