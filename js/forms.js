/**
 * Forms Module - Studio 13
 * Maneja validacion, envio por WhatsApp y datos de contacto centralizados.
 */
(function () {
  'use strict';

  const Forms = {
    config: null,

    init() {
      this.config = window.STUDIO_CONFIG;
      if (!this.config) {
        console.warn('STUDIO_CONFIG no encontrado');
        return;
      }

      this.setupWhatsAppForm();
      this.setupContactData();
      this.setupDateLimits();
    },

    setupWhatsAppForm() {
      const forms = document.querySelectorAll('[data-whatsapp-form], #whatsapp-form');
      if (!forms.length) return;

      forms.forEach(form => {
        if (form.dataset.formsReady === 'true') return;
        form.dataset.formsReady = 'true';

        form.addEventListener('submit', event => {
          event.preventDefault();

          if (!form.checkValidity()) {
            this.showFieldErrors(form);
            form.reportValidity();
            return;
          }

          const nameField = form.querySelector('[name="name"]');
          const phoneField = form.querySelector('[name="phone"]');
          const serviceField = form.querySelector('[name="service"]');
          const dateField = form.querySelector('[name="date"]');

          if (!nameField || !phoneField || !serviceField) {
            this.showError('El formulario no esta completo. Revisa los campos requeridos.');
            return;
          }

          const name = nameField.value.trim();
          const phone = phoneField.value.trim();
          const service = serviceField.value.trim();
          const date = dateField?.value || '';

          if (!this.isValidPhone(phone)) {
            this.showError('Por favor ingresa un numero de telefono valido');
            this.validateField(phoneField);
            return;
          }

          const message = this.buildWhatsAppMessage(name, phone, service, date);
          window.open(this.buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');

          form.reset();
          this.clearErrors(form);
          this.showSuccess(form, 'WhatsApp se abrira en una nueva ventana');
        });

        form.querySelectorAll('input, select, textarea').forEach(field => {
          if (field.type === 'tel') {
            field.addEventListener('input', () => this.onlyPhoneDigits(field));
          }

          field.addEventListener('blur', () => this.validateField(field));
          field.addEventListener('input', () => this.clearFieldError(field));
        });
      });
    },

    validateField(field) {
      const fieldWrapper = field.closest('.form-field');
      if (!fieldWrapper) return;

      let isValid = field.checkValidity();
      if (field.type === 'tel') {
        isValid = isValid && this.isValidPhone(field.value);
      }

      fieldWrapper.classList.toggle('has-error', !isValid);
      field.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    },

    showFieldErrors(form) {
      form.querySelectorAll('input, select, textarea').forEach(field => {
        if (!field.checkValidity() || (field.type === 'tel' && !this.isValidPhone(field.value))) {
          this.validateField(field);
        }
      });
    },

    clearFieldError(field) {
      const fieldWrapper = field.closest('.form-field');
      if (!fieldWrapper) return;

      fieldWrapper.classList.remove('has-error');
      field.setAttribute('aria-invalid', 'false');
    },

    clearErrors(form) {
      form.querySelectorAll('.form-field').forEach(field => field.classList.remove('has-error'));
      form.querySelectorAll('[aria-invalid]').forEach(field => field.setAttribute('aria-invalid', 'false'));
    },

    isValidPhone(phone) {
      const digits = String(phone || '').replace(/\D/g, '');
      return /^9\d{8}$/.test(digits);
    },

    onlyPhoneDigits(field) {
      const digits = field.value.replace(/\D/g, '').slice(0, 9);
      if (field.value !== digits) field.value = digits;
    },

    setupDateLimits() {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      const minDate = `${yyyy}-${mm}-${dd}`;

      document.querySelectorAll('input[type="date"][name="date"]').forEach(field => {
        if (!field.min) field.min = minDate;
      });
    },

    buildWhatsAppMessage(name, phone, service, date) {
      return [
        'Hola Studio 13!',
        '',
        'Quisiera solicitar una cotizacion:',
        `Nombre: ${name}`,
        `Telefono: ${phone}`,
        `Servicio: ${service}`,
        `Fecha tentativa: ${date || 'A convenir'}`,
        '',
        'Espero poder agendar una sesion pronto.',
      ].join('\n');
    },

    buildWhatsAppUrl(message) {
      const whatsappNumber = this.config?.whatsapp || '51986627685';
      return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    },

    showError(message) {
      console.error(message);
      alert(message);
    },

    showSuccess(form, message) {
      const previous = form.parentElement.querySelector('.form-notification.success');
      if (previous) previous.remove();

      const notification = document.createElement('div');
      notification.className = 'form-notification success';
      notification.setAttribute('role', 'status');
      notification.setAttribute('aria-live', 'polite');
      notification.textContent = message;

      form.parentElement.insertBefore(notification, form);

      setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 500);
      }, 3000);
    },

    setupContactData() {
      document.querySelectorAll('[data-contact]').forEach(el => {
        const type = el.getAttribute('data-contact');

        switch (type) {
          case 'phone':
            el.textContent = this.config.phone;
            if (el.tagName === 'A') el.href = `tel:${this.config.phone.replace(/\s/g, '')}`;
            break;
          case 'email':
            el.textContent = this.config.email;
            if (el.tagName === 'A') el.href = `mailto:${this.config.email}`;
            break;
          case 'address':
            el.textContent = this.config.address;
            break;
          case 'whatsapp':
            el.href = this.buildWhatsAppUrl('Hola Studio 13, quisiera recibir informacion.');
            el.setAttribute('target', '_blank');
            el.setAttribute('rel', 'noopener noreferrer');
            break;
          case 'whatsapp-link':
            el.textContent = this.config.phone;
            el.href = this.buildWhatsAppUrl('Hola Studio 13, quisiera recibir informacion.');
            el.setAttribute('target', '_blank');
            el.setAttribute('rel', 'noopener noreferrer');
            break;
          case 'schedule-weekdays':
            el.textContent = this.config.schedule?.weekdays || '';
            break;
          case 'schedule-saturday':
            el.textContent = this.config.schedule?.saturday || '';
            break;
          default:
            break;
        }
      });

      document.querySelectorAll('[data-social]').forEach(el => {
        const network = el.getAttribute('data-social');
        const url = this.config.social?.[network];

        if (url) {
          el.href = url;
          el.setAttribute('target', '_blank');
          el.setAttribute('rel', 'noopener noreferrer');
          el.removeAttribute('aria-disabled');
          el.classList.remove('is-disabled');
        } else {
          el.classList.add('is-disabled');
          el.setAttribute('aria-disabled', 'true');
          el.removeAttribute('href');
        }
      });
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Forms.init());
  } else {
    Forms.init();
  }

  window.StudioForms = Forms;
})();
