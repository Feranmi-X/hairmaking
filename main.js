  /* =============================================
   HAIR SALON — FULL BUTTON & INTERACTION JS
   ============================================= */

      /* ── 1. NAV SCROLL + ACTIVE LINK HIGHLIGHTING ── */
      const navbar = document.getElementById("navbar");
      const backTop = document.getElementById("back-top");
      const sections = document.querySelectorAll(
        'section[id], div[id="ticker"]',
      );

      window.addEventListener("scroll", () => {
        // Frosted-glass navbar
        if (window.scrollY > 60) {
          navbar.classList.add("scrolled");
          backTop.classList.remove("hidden");
          backTop.classList.add("flex");
        } else {
          navbar.classList.remove("scrolled");
          backTop.classList.add("hidden");
          backTop.classList.remove("flex");
        }

        // Active nav link
        let current = "";
        sections.forEach((sec) => {
          if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
        });
        document.querySelectorAll('#navbar a[href^="#"]').forEach((a) => {
          a.classList.toggle(
            "active",
            a.getAttribute("href") === "#" + current,
          );
        });
      });

      /* ── 2. BACK TO TOP ── */
      backTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      );

      /* ── 3. MOBILE MENU ── */
      let menuOpen = false;
      function toggleMenu() {
        menuOpen = !menuOpen;
        document
          .getElementById("mobile-menu")
          .classList.toggle("open", menuOpen);
        document.getElementById("menu-icon").className = menuOpen
          ? "fa-solid fa-xmark"
          : "fa-solid fa-bars";
        document.body.style.overflow = menuOpen ? "hidden" : "";
      }
      function closeMenu() {
        menuOpen = false;
        document.getElementById("mobile-menu").classList.remove("open");
        document.getElementById("menu-icon").className = "fa-solid fa-bars";
        document.body.style.overflow = "";
      }
      // Close menu when any nav link is clicked (mobile)
      document
        .querySelectorAll("#mobile-menu a")
        .forEach((a) => a.addEventListener("click", closeMenu));
      // Close on outside tap
      document.addEventListener("click", (e) => {
        const toggle = document.getElementById("menu-toggle");
        const menu = document.getElementById("mobile-menu");
        if (menuOpen && !menu.contains(e.target) && !toggle.contains(e.target))
          closeMenu();
      });

      /* ── 4. SMOOTH SCROLL for all anchor links ── */
      document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener("click", (e) => {
          const target = document.querySelector(a.getAttribute("href"));
          if (target) {
            e.preventDefault();
            const offset = 80; // navbar height
            window.scrollTo({
              top: target.offsetTop - offset,
              behavior: "smooth",
            });
          }
        });
      });

      /* ── 5. COUNTER ANIMATION ── */
      function animateCounters() {
        document.querySelectorAll("[data-counter]").forEach((el) => {
          if (el.dataset.animated) return;
          el.dataset.animated = "1";
          const target = parseInt(el.dataset.counter);
          let current = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            el.textContent = current + "+";
            if (current >= target) clearInterval(timer);
          }, 18);
        });
      }
      const counterObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) animateCounters();
          });
        },
        { threshold: 0.3 },
      );
      document
        .querySelectorAll("[data-counter]")
        .forEach((el) => counterObserver.observe(el));
      animateCounters(); // also fire immediately for above-fold

      /* ── 6. FAQ ACCORDION ── */
      const faqs = [
        {
          q: "How do I book an appointment?",
          a: "Click the 'Book Now' button on this page, call our number, or send us a WhatsApp message. We recommend booking at least 24 hours in advance.",
        },
        {
          q: "Do I need to pay a deposit?",
          a: "Yes. A 50% deposit is required to confirm your booking. We'll send payment details via WhatsApp once you submit.",
        },
        {
          q: "How long does a wig take to make?",
          a: "A custom wig typically takes 2–5 business days, depending on the style complexity and hair type requested.",
        },
        {
          q: "What hair types do you work with?",
          a: "All hair types — 4A, 4B, 4C, relaxed, natural, weave, and wigs. Our stylists are trained for diverse African hair textures.",
        },
        {
          q: "Can I walk in without an appointment?",
          a: "Walk-ins are welcome for simple services (wash & blow-dry), subject to availability. Braiding, wig-making, and colouring require appointments.",
        },
        {
          q: "Do you offer kids' hair services?",
          a: "Yes! We offer children's styling services. Please mention it during booking so we can schedule appropriately.",
        },
      ];

      const faqList = document.getElementById("faq-list");
      if (faqList) {
        faqList.innerHTML = faqs
          .map(
            (faq, i) => `
    <div class="bg-white rounded-2xl border overflow-hidden" style="border-color:#f3e6d5;">
      <button class="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-semibold text-sm"
              style="color:var(--brown);" onclick="toggleFaq(${i})" aria-expanded="false" id="faq-btn-${i}">
        <span>${faq.q}</span>
        <i id="faq-icon-${i}" class="fa-solid fa-plus faq-icon flex-shrink-0" style="color:var(--gold);"></i>
      </button>
      <div id="faq-body-${i}" class="faq-body px-6 text-sm leading-relaxed" style="color:#8a6040;" role="region">
        ${faq.a}
      </div>
    </div>`,
          )
          .join("");
      }

      function toggleFaq(i) {
        const body = document.getElementById(`faq-body-${i}`);
        const icon = document.getElementById(`faq-icon-${i}`);
        const btn = document.getElementById(`faq-btn-${i}`);
        const isOpen = body.classList.contains("open");

        // Close all
        document.querySelectorAll(".faq-body").forEach((b) => {
          b.classList.remove("open");
          b.style.padding = "0 1.5rem";
        });
        document
          .querySelectorAll(".faq-icon")
          .forEach((ic) => ic.classList.remove("open"));
        document
          .querySelectorAll('[id^="faq-btn-"]')
          .forEach((b) => b.setAttribute("aria-expanded", "false"));

        if (!isOpen) {
          body.classList.add("open");
          body.style.padding = "0 1.5rem 1.25rem";
          icon.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
        }
      }

      /* ── 7. TOAST NOTIFICATION ── */
      let toastTimer;
      function showToast(msg, success = true) {
        clearTimeout(toastTimer);
        const toast = document.getElementById("toast");
        const icon = document.getElementById("toast-icon");
        const text = document.getElementById("toast-msg");
        icon.className = success
          ? "fa-solid fa-circle-check"
          : "fa-solid fa-triangle-exclamation";
        icon.style.color = success ? "var(--gold)" : "#f59e0b";
        text.textContent = msg;
        toast.classList.add("show");
        toastTimer = setTimeout(() => toast.classList.remove("show"), 4000);
      }

      /* ── 8. FORM VALIDATION HELPERS ── */
      function setField(wrapId, state) {
        // state: 'error' | 'success' | 'reset'
        const wrap = document.getElementById(wrapId);
        if (!wrap) return;
        wrap.classList.remove("field-error", "field-success");
        if (state === "error") wrap.classList.add("field-error");
        if (state === "success") wrap.classList.add("field-success");
      }

      function validateRule(id, wrapId, type) {
        const val = (document.getElementById(id)?.value || "").trim();
        let ok = false;
        if (type === "name") ok = val.length >= 2;
        if (type === "phone") ok = /^\+?[\d\s\-]{10,}$/.test(val);
        if (type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (type === "select") ok = val !== "";
        if (type === "date") {
          const d = new Date(val);
          const day = d.getDay(); // 0=Sun,6=Sat
          ok =
            val && d >= new Date(new Date().setHours(0, 0, 0, 0)) && day !== 0;
        }
        if (type === "text") ok = val.length >= 3;
        setField(wrapId, ok ? "success" : "reset");
        return ok;
      }

      function liveValidate(id, wrapId, type) {
        // Only show green tick on valid; show red only after blur
        const val = (document.getElementById(id)?.value || "").trim();
        let ok = false;
        if (type === "name") ok = val.length >= 2;
        if (type === "phone") ok = /^\+?[\d\s\-]{10,}$/.test(val);
        if (type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (type === "select") ok = val !== "";
        if (type === "date") {
          const d = new Date(val);
          ok =
            val &&
            d >= new Date(new Date().setHours(0, 0, 0, 0)) &&
            d.getDay() !== 0;
        }
        if (type === "text") ok = val.length >= 3;
        if (ok) setField(wrapId, "success");
        else setField(wrapId, "reset");
      }

      function shakeField(wrapId) {
        const wrap = document.getElementById(wrapId);
        if (!wrap) return;
        wrap.classList.remove("shake");
        void wrap.offsetWidth; // reflow
        wrap.classList.add("shake");
        setTimeout(() => wrap.classList.remove("shake"), 450);
      }

      /* ── 9. CHAR COUNTER ── */
      function updateCharCount(fieldId, counterId, max) {
        const len = (document.getElementById(fieldId)?.value || "").length;
        const el = document.getElementById(counterId);
        if (!el) return;
        el.textContent = `${len} / ${max}`;
        el.classList.toggle("warn", len > max * 0.8 && len <= max);
        el.classList.toggle("over", len > max);
      }

      /* ── 10. BOOKING MODAL — MULTI-STEP FORM ── */
      let currentStep = 1;

      function openModal(service = "") {
        // Reset to step 1 & clear success screen each time
        resetModal();
        document.getElementById("modal").classList.add("active");
        document.body.style.overflow = "hidden";

        // Pre-fill service if passed from a service card
        if (service) {
          const sel = document.getElementById("b-service");
          if (sel) {
            [...sel.options].forEach((o) => {
              if (o.value === service) sel.value = service;
            });
            liveValidate("b-service", "wrap-service", "select");
          }
          // If service is pre-filled, jump to step 2 only if step 1 is also fillable
          // (don't auto-advance; let user fill name first)
        }

        // Set date minimum to today
        const today = new Date().toISOString().split("T")[0];
        const dateEl = document.getElementById("b-date");
        if (dateEl) dateEl.min = today;
      }

      function closeModal() {
        document.getElementById("modal").classList.remove("active");
        document.body.style.overflow = "";
      }

      // Click outside modal box to close
      document.getElementById("modal").addEventListener("click", (e) => {
        if (e.target === document.getElementById("modal")) closeModal();
      });

      // ESC key to close modal
      document.addEventListener("keydown", (e) => {
        if (
          e.key === "Escape" &&
          document.getElementById("modal").classList.contains("active")
        )
          closeModal();
      });

      function resetModal() {
        currentStep = 1;
        goStep(1, true);
        // Hide success, show form
        const success = document.getElementById("booking-success");
        const fields = document.getElementById("booking-form-fields");
        if (success) {
          success.classList.remove("active");
        }
        if (fields) {
          fields.classList.remove("hidden");
        }
        // Clear all fields
        [
          "b-fname",
          "b-lname",
          "b-phone",
          "b-service",
          "b-date",
          "b-time",
          "b-notes",
        ].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.value = "";
        });
        // Clear field states
        [
          "wrap-fname",
          "wrap-lname",
          "wrap-phone",
          "wrap-service",
          "wrap-date",
          "wrap-time",
        ].forEach((id) => setField(id, "reset"));
        updateCharCount("b-notes", "notes-count", 200);
      }

      function goStep(step, silent = false) {
        // Validate current step before advancing (not on back or silent reset)
        if (!silent && step > currentStep) {
          if (!validateStep(currentStep)) return;
        }

        // Populate summary card when reaching step 3
        if (step === 3) populateSummary();

        // Show/hide step panels
        [1, 2, 3].forEach((n) => {
          const panel = document.getElementById(`step-${n}`);
          if (panel) panel.style.display = n === step ? "block" : "none";
        });

        // Update step dots
        [1, 2, 3].forEach((n) => {
          const dot = document.getElementById(`step-dot-${n}`);
          if (dot) dot.classList.toggle("active", n <= step);
        });

        const label = document.getElementById("step-label");
        if (label) label.textContent = `Step ${step} of 3`;

        currentStep = step;
      }

      function validateStep(step) {
        if (step === 1) {
          const okF = validateRule("b-fname", "wrap-fname", "name");
          const okL = validateRule("b-lname", "wrap-lname", "name");
          const okP = validateRule("b-phone", "wrap-phone", "phone");
          if (!okF) {
            setField("wrap-fname", "error");
            shakeField("wrap-fname");
          }
          if (!okL) {
            setField("wrap-lname", "error");
            shakeField("wrap-lname");
          }
          if (!okP) {
            setField("wrap-phone", "error");
            shakeField("wrap-phone");
          }
          return okF && okL && okP;
        }
        if (step === 2) {
          const okS = validateRule("b-service", "wrap-service", "select");
          const okD = validateRule("b-date", "wrap-date", "date");
          const okT = validateRule("b-time", "wrap-time", "select");
          if (!okS) {
            setField("wrap-service", "error");
            shakeField("wrap-service");
          }
          if (!okD) {
            setField("wrap-date", "error");
            shakeField("wrap-date");
          }
          if (!okT) {
            setField("wrap-time", "error");
            shakeField("wrap-time");
          }
          return okS && okD && okT;
        }
        return true;
      }

      function populateSummary() {
        const fname = document.getElementById("b-fname")?.value.trim() || "";
        const lname = document.getElementById("b-lname")?.value.trim() || "";
        const phone = document.getElementById("b-phone")?.value.trim() || "";
        const service = document.getElementById("b-service")?.value || "";
        const date = document.getElementById("b-date")?.value || "";
        const time = document.getElementById("b-time")?.value || "";

        const formatted = date
          ? new Date(date + "T00:00").toLocaleDateString("en-NG", {
              weekday: "short",
              day: "numeric",
              month: "long",
              year: "numeric",
            })
          : "—";

        setText("sum-name", `${fname} ${lname}`.trim() || "—");
        setText("sum-phone", phone || "—");
        setText("sum-service", service.split("—")[0].trim() || "—");
        setText("sum-date", time ? `${formatted} at ${time}` : formatted);
      }

      function setText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = val;
      }

      function submitBooking() {
        if (!validateStep(2)) {
          goStep(2);
          return;
        }

        const btn = document.getElementById("confirm-btn");
        if (btn) btn.classList.add("btn-loading");

        // Simulate async submission (replace with real fetch() call)
        setTimeout(() => {
          if (btn) btn.classList.remove("btn-loading");

          const fname = document.getElementById("b-fname")?.value.trim() || "";
          const service = (document.getElementById("b-service")?.value || "")
            .split("—")[0]
            .trim();
          const date = document.getElementById("b-date")?.value || "";
          const time = document.getElementById("b-time")?.value || "";
          const phone = document.getElementById("b-phone")?.value.trim() || "";

          const formatted = date
            ? new Date(date + "T00:00").toLocaleDateString("en-NG", {
                weekday: "short",
                day: "numeric",
                month: "long",
                year: "numeric",
              })
            : "";
          const ref =
            "HS-" + Math.random().toString(36).substring(2, 8).toUpperCase();

          // Show success screen
          const fields = document.getElementById("booking-form-fields");
          const success = document.getElementById("booking-success");
          if (fields) fields.classList.add("hidden");
          if (success) success.classList.add("active");

          setText(
            "success-name-msg",
            `Thanks, ${fname}! Your booking is pending confirmation.`,
          );
          setText("s-service", service || "—");
          setText(
            "s-date",
            time ? `${formatted} at ${time}` : formatted || "—",
          );
          setText("s-ref", ref);

          // Store WhatsApp message for share button
          window._waMsg = `Hi Hair Salon! 👋\nI just booked a *${service}* appointment.\n📅 ${formatted} at ${time}\nRef: *${ref}*\nName: ${fname}\nPhone: ${phone}`;

          showToast(
            `Booking confirmed, ${fname}! Check WhatsApp for payment details. 🎉`,
          );
        }, 1400);
      }

      /* ── 11. WHATSAPP SHARE ── */
      function shareWhatsApp() {
        const msg =
          window._waMsg || "Hi! I just booked an appointment at Hair Salon.";
        const phone = "2348000000000"; // replace with real WhatsApp number
        window.open(
          `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
          "_blank",
        );
      }

      /* ── 12. CONTACT FORM ── */
      function sendContact() {
        const nameEl = document.getElementById("c-name");
        const emailEl = document.getElementById("c-email");
        const msgEl = document.getElementById("c-message");

        const name = nameEl?.value.trim() || "";
        const email = emailEl?.value.trim() || "";
        const msg = msgEl?.value.trim() || "";

        let valid = true;

        if (name.length < 2) {
          nameEl?.classList.add("shake");
          nameEl?.style.setProperty("border-color", "#ef4444", "important");
          setTimeout(() => {
            nameEl?.classList.remove("shake");
            nameEl?.style.removeProperty("border-color");
          }, 600);
          valid = false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          emailEl?.classList.add("shake");
          emailEl?.style.setProperty("border-color", "#ef4444", "important");
          setTimeout(() => {
            emailEl?.classList.remove("shake");
            emailEl?.style.removeProperty("border-color");
          }, 600);
          valid = false;
        }
        if (msg.length < 5) {
          msgEl?.classList.add("shake");
          msgEl?.style.setProperty("border-color", "#ef4444", "important");
          setTimeout(() => {
            msgEl?.classList.remove("shake");
            msgEl?.style.removeProperty("border-color");
          }, 600);
          valid = false;
        }

        if (!valid) {
          showToast("Please fill in all fields correctly.", false);
          return;
        }

        // Simulate send
        const sendBtn = document.querySelector('[onclick="sendContact()"]');
        if (sendBtn) {
          sendBtn.disabled = true;
          sendBtn.textContent = "Sending…";
          sendBtn.classList.add("btn-loading");
        }

        setTimeout(() => {
          if (sendBtn) {
            sendBtn.disabled = false;
            sendBtn.innerHTML =
              'Message Sent! <i class="fa-solid fa-check ml-2"></i>';
            sendBtn.style.background = "#22c55e";
            setTimeout(() => {
              sendBtn.innerHTML =
                'Send Message <i class="fa-solid fa-paper-plane ml-2"></i>';
              sendBtn.style.background = "";
              sendBtn.classList.remove("btn-loading");
            }, 3000);
          }
          showToast(
            `Message received, ${name}! We'll reply to ${email} within 24 hours.`,
          );
          ["c-name", "c-phone", "c-email", "c-message"].forEach((id) => {
            const el = document.getElementById(id);
            if (el) {
              el.value = "";
              el.style.removeProperty("border-color");
            }
          });
        }, 1200);
      }

      // Live validation on contact fields
      document.getElementById("c-name")?.addEventListener("input", (e) => {
        if (e.target.value.trim().length >= 2)
          e.target.style.setProperty("border-color", "#22c55e", "important");
        else e.target.style.removeProperty("border-color");
      });
      document.getElementById("c-email")?.addEventListener("input", (e) => {
        if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value.trim()))
          e.target.style.setProperty("border-color", "#22c55e", "important");
        else e.target.style.removeProperty("border-color");
      });
      document.getElementById("c-message")?.addEventListener("input", (e) => {
        if (e.target.value.trim().length >= 5)
          e.target.style.setProperty("border-color", "#22c55e", "important");
        else e.target.style.removeProperty("border-color");
      });

      /* ── 13. SOCIAL LINKS — open in new tab ── */
      document.querySelectorAll('a[href="#"]').forEach((a) => {
        // Only apply to social icon links (inside the contact section)
        if (a.closest("#contact") || a.closest("footer")) {
          a.addEventListener("click", (e) => {
            e.preventDefault();
            showToast("Social page coming soon! Follow us for updates. ✨");
          });
        }
      });

      /* ── 14. KEYBOARD ACCESSIBILITY for service cards ── */
      document.querySelectorAll(".service-card").forEach((card) => {
        card.setAttribute("tabindex", "0");
        card.setAttribute("role", "button");
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            card.click();
          }
        });
      });

      /* ── 15. GALLERY ITEMS — show toast with service info ── */
      document.querySelectorAll(".gallery-item").forEach((item) => {
        item.style.cursor = "pointer";
        item.addEventListener("click", () => openModal());
      });

      /* ── INIT ── */
      // Fire counters on page load for visible elements
      animateCounters();
      // Ensure step 1 is visible on first load
      goStep(1, true);   
