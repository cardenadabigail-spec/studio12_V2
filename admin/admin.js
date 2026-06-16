(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const $all = (sel) => Array.from(document.querySelectorAll(sel));

  const state = {
    route: "dashboard",
    section: "studio13",
    items: [],
    artists: [],
    editingId: null
  };

  const sections = {
    studio13: {
      eyebrow: "Galería fotográfica",
      title: "Studio 13 - Fotografías",
      help: "Sube y gestiona las fotos de la web principal.",
    },
    colorimetria: {
      eyebrow: "Línea Cultural",
      title: "Colorimetría Amazónica",
      help: "Administra obras y arte regional.",
    }
  };

  // Configuración de categorías para el panel
  const categories = window.STUDIO_CATEGORIES || { studio13: [], colorimetria: [] };

  function client() {
    return window.getSupabaseClient();
  }

  function cloudinary() {
    return window.CloudinaryStudio;
  }

  function showMessage(el, text, type) {
    if (!el) return;
    el.textContent = text;
    el.className = "message " + (type || "");
    el.hidden = !text;
  }

  // Variable para manejar la URL de preview temporal
  let activePreviewUrl = "";

  function thumbUrl(url) {
    const c = cloudinary();
    if (c && c.optimizeUrl) return c.optimizeUrl(url, { width: 300 });
    return url;
  }

  function escapeHtml(text) {
    if (window.StudioUtils && window.StudioUtils.escapeHtml) {
      return window.StudioUtils.escapeHtml(text);
    }
    const el = document.createElement("div");
    el.textContent = text == null ? "" : String(text);
    return el.innerHTML;
  }

  async function requireAuth() {
    const supabase = client();
    if (!supabase) return null;
    const { data } = await supabase.auth.getSession();
    return data.session;
  }

  function fillCategorySelect(section) {
    const select = $("#item-category");
    if (!select) return;
    const opts = categories[section] || categories.studio13;
    select.innerHTML = opts
      .map(function (o) {
        return '<option value="' + o.value + '">' + o.label + "</option>";
      })
      .join("");
  }

  function toggleSectionFields(section) {
    const layout = $("#field-layout");
    const technique = $("#field-technique");
    const artist = $("#field-artist");

    if (layout) layout.hidden = section !== "studio13";
    if (technique) technique.hidden = section !== "colorimetria";
    if (artist) artist.hidden = section !== "colorimetria";
  }

  function categoryLabel(section, value) {
    const option = (categories[section] || []).find(function (item) {
      return item.value === value;
    });
    return option ? option.label : value;
  }

  function updateSectionInfo() {
    const info = sections[state.section] || sections.studio13;
    const eyebrow = $("#section-eyebrow");
    const title = $("#section-title");
    const help = $("#section-help");

    if (eyebrow) eyebrow.textContent = info.eyebrow;
    if (title) title.textContent = info.title;
    if (help) help.textContent = info.help;
  }

  function updateCounters() {
    const total = state.items.length;
    const published = state.items.filter(function (item) {
      return item.published;
    }).length;
    const draft = total - published;

    const countTotal = $("#count-total");
    const countPublished = $("#count-published");
    const countDraft = $("#count-draft");

    if (countTotal) countTotal.textContent = total;
    if (countPublished) countPublished.textContent = published;
    if (countDraft) countDraft.textContent = draft;
  }

  function renderList() {
    const list = $("#item-list");
    if (!list) return;

    if (!state.items.length) {
      list.innerHTML =
        '<p class="empty-admin">Esta sección todavía no tiene imágenes. Usa “Nueva imagen” para publicar la primera pieza.</p>';
      return;
    }

    list.innerHTML = state.items
      .map(function (item) {
        const category = categoryLabel(item.section, item.category);
        const status = item.published ? "Publicado" : "Borrador";
        const statusClass = item.published ? "status-published" : "status-draft";
        const order = item.sort_order != null ? item.sort_order : 0;
        return (
          '<article class="item-row" data-id="' +
          escapeHtml(item.id) +
          '">' +
          '<img src="' +
          escapeHtml(thumbUrl(item.image_url)) +
          '" alt="" loading="lazy">' +
          "<div><h3>" +
          escapeHtml(item.title) +
          '<span class="status-pill ' +
          statusClass +
          '">' +
          status +
          "</span></h3><p class=\"meta\">Categoría: " +
          escapeHtml(category) +
          " · Orden: " +
          escapeHtml(order) +
          '</p></div><div class="item-actions">' +
          '<button type="button" class="btn btn-ghost" data-edit="' +
          escapeHtml(item.id) +
          '">Editar</button>' +
          '<button type="button" class="btn btn-danger" data-delete="' +
          escapeHtml(item.id) +
          '">Eliminar</button>' +
          "</div></article>"
        );
      })
      .join("");
  }

  function handleItemListClick(event) {
    const editBtn = event.target.closest("[data-edit]");
    if (editBtn) {
      openEdit(editBtn.dataset.edit);
      return;
    }

    const deleteBtn = event.target.closest("[data-delete]");
    if (deleteBtn) {
      deleteItem(deleteBtn.dataset.delete);
    }
  }

  async function loadItems() {
    const supabase = client();
    if (!supabase) return;
    updateSectionInfo();
    showMessage($("#list-message"), "Cargando imágenes…", "");

    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .eq("section", state.section)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error) {
      state.items = [];
      updateCounters();
      renderList();
      showMessage($("#list-message"), error.message, "error");
      return;
    }

    state.items = data || [];
    updateCounters();
    renderList();
    showMessage($("#list-message"), "", "");
  }

  function openModal(isEdit) {
    const modal = $("#item-modal");
    if (modal) modal.hidden = false;
    $("#modal-title").textContent = isEdit ? "Editar imagen" : "Nueva imagen";
    const inputImage = $("#item-image");
    if (inputImage) inputImage.required = !isEdit;
  }

  function closeModal() {
    const modal = $("#item-modal");
    if (modal) modal.hidden = true;
    state.editingId = null;
    const form = $("#item-form");
    if (form) form.reset();
    const preview = $("#image-preview");
    if (preview) {
      preview.hidden = true;
      if (activePreviewUrl) {
        URL.revokeObjectURL(activePreviewUrl);
        activePreviewUrl = "";
      }
    }
    showMessage($("#form-message"), "", "");
  }

  function openCreate() {
    state.editingId = null;
    fillCategorySelect(state.section);
    toggleSectionFields(state.section);
    $("#item-section").value = state.section;
    openModal(false);
  }

  function openEdit(id) {
    const item = state.items.find(function (i) {
      return i.id === id;
    });
    if (!item) return;

    state.editingId = id;
    fillCategorySelect(item.section);
    toggleSectionFields(item.section);

    $("#item-section").value = item.section;
    $("#item-category").value = item.category;
    $("#item-title").value = item.title;
    $("#item-tag").value = item.tag || "";
    $("#item-description").value = item.description || "";
    $("#item-technique").value = item.technique || "";
    $("#item-artist").value = item.artist || "";
    $("#item-layout").value = item.layout || "";
    $("#item-sort").value = item.sort_order != null ? item.sort_order : 0;
    $("#item-published").checked = item.published;

    const preview = $("#image-preview");
    if (preview) {
      if (activePreviewUrl) {
        URL.revokeObjectURL(activePreviewUrl);
        activePreviewUrl = "";
      }
      preview.src = thumbUrl(item.image_url);
      preview.hidden = false;
    }

    openModal(true);
  }

  async function uploadImage(file, section) {
    const c = cloudinary();
    if (!c || !c.isConfigured()) {
      throw new Error("Configura Cloudinary en js/cloudinary-config.js");
    }
    return c.uploadImage(file, section);
  }

  async function removeCloudinaryAsset(publicId) {
    const c = cloudinary();
    if (c && c.deleteImage && publicId) {
      await c.deleteImage(publicId);
    }
  }

  async function saveItem(event) {
    event.preventDefault();
    const supabase = client();
    const msg = $("#form-message");
    const submitBtn = $("#btn-save");

    if (!supabase) {
      showMessage(msg, "No se pudo conectar con Supabase.", "error");
      return;
    }

    const section = $("#item-section").value;
    const payload = {
      section: section,
      category: $("#item-category").value,
      title: $("#item-title").value.trim(),
      description: $("#item-description").value.trim(),
      tag: $("#item-tag").value.trim(),
      technique: $("#item-technique").value.trim(),
      artist: $("#item-artist").value.trim(),
      layout: section === "studio13" ? $("#item-layout").value : "",
      sort_order: parseInt($("#item-sort").value, 10) || 0,
      published: $("#item-published").checked,
    };

    if (!payload.title) {
      showMessage(msg, "El título es obligatorio.", "error");
      return;
    }

    submitBtn.disabled = true;
    showMessage(msg, "Guardando…", "");

    try {
      if (state.editingId) {
        const file = $("#item-image").files[0];
        const updatePayload = Object.assign({}, payload);

        if (file) {
          const uploaded = await uploadImage(file, section);
          updatePayload.image_url = uploaded.url;
          updatePayload.storage_path = uploaded.publicId;

          const old = state.items.find(function (i) {
            return i.id === state.editingId;
          });
          if (
            old &&
            old.storage_path &&
            old.storage_path !== uploaded.publicId
          ) {
            await removeCloudinaryAsset(old.storage_path);
          }
        }

        const { error } = await supabase
          .from("gallery_items")
          .update(updatePayload)
          .eq("id", state.editingId);

        if (error) throw error;
      } else {
        const file = $("#item-image").files[0];
        if (!file) {
          showMessage(msg, "Selecciona una imagen.", "error");
          submitBtn.disabled = false;
          return;
        }

        const uploaded = await uploadImage(file, section);
        const { error } = await supabase.from("gallery_items").insert({
          section: payload.section,
          category: payload.category,
          title: payload.title,
          description: payload.description,
          tag: payload.tag,
          technique: payload.technique,
          artist: payload.artist,
          layout: payload.layout,
          sort_order: payload.sort_order,
          published: payload.published,
          image_url: uploaded.url,
          storage_path: uploaded.publicId,
        });

        if (error) throw error;
      }

      showMessage(msg, "Guardado correctamente.", "ok");
      closeModal();
      await loadItems();
    } catch (err) {
      showMessage(msg, err.message || "Error al guardar.", "error");
    }

    submitBtn.disabled = false;
  }

  async function deleteItem(id) {
    if (!confirm("¿Eliminar esta imagen del sitio?")) return;

    const supabase = client();
    const item = state.items.find(function (i) {
      return i.id === id;
    });
    if (!item) return;

    const { error } = await supabase.from("gallery_items").delete().eq("id", id);
    if (error) {
      alert(error.message);
      return;
    }

    await removeCloudinaryAsset(item.storage_path);
    await loadItems();
  }

  async function handleLogin(event) {
    event.preventDefault();
    const supabase = client();
    const msg = $("#auth-message");

    if (!supabase) {
      showMessage(msg, "Configura Supabase en js/supabase-config.js", "error");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: $("#login-email").value.trim(),
      password: $("#login-password").value,
    });

    if (error) {
      showMessage(msg, error.message, "error");
      return;
    }

    showApp();
  }

  async function handleLogout() {
    const supabase = client();
    if (supabase) await supabase.auth.signOut();
    showLogin();
  }

  function showLogin() {
    $("#auth-view").hidden = false;
    $("#app-view").hidden = true;
  }

  function showApp() {
    $("#auth-view").hidden = true;
    $("#app-view").hidden = false;
    
    // Sincronizar preferencia de tema
    const savedTheme = localStorage.getItem('studio13-theme');
    const themeDark = $("#theme-dark");
    if (themeDark) {
      themeDark.checked = savedTheme === 'dark';
      document.body.classList.toggle("dark", themeDark.checked);
    }

    loadItems();
  }


  function updateConfigWarnings() {
    const warn = $("#config-warn");
    if (!warn) return;

    const supabaseOk =
      window.isSupabaseConfigured && window.isSupabaseConfigured();
    const cloudinaryOk =
      window.CloudinaryStudio && window.CloudinaryStudio.isConfigured();

    if (!supabaseOk || !cloudinaryOk) {
      warn.hidden = false;
      const parts = [];
      if (!supabaseOk) parts.push("Supabase (js/supabase-config.js)");
      if (!cloudinaryOk) parts.push("Cloudinary (js/cloudinary-config.js)");
      warn.innerHTML =
        "<strong>Falta configurar:</strong> " +
        parts.join(" y ") +
        ". Revisa supabase/INSTRUCCIONES.txt.";
    } else {
      warn.hidden = true;
    }
  }

  function bindUi() {
    $('#login-form')?.addEventListener("submit", handleLogin);
    $('#btn-logout')?.addEventListener("click", handleLogout);
    
    // Sidebar Navigation
    $all('.sidebar-nav button').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.route));
    });

    // Delegation for dynamic elements
    $('#main-content').addEventListener('click', (e) => {
      if (e.target.id === 'btn-new') openCreate();
      if (e.target.dataset.edit) openEdit(e.target.dataset.edit);
      if (e.target.dataset.delete) deleteItem(e.target.dataset.delete);
    });

    $("#btn-cancel")?.addEventListener("click", closeModal);
    $("#item-form")?.addEventListener("submit", saveItem);
    setupLivePreview();
  }

  async function init() {
    bindUi();
    const session = await requireAuth();
    if (session) {
      showApp();
      navigate('dashboard');
    }
    else showLogin();

    const supabase = client();
    if (supabase) {
      supabase.auth.onAuthStateChange(function (_event, sess) {
        if (sess) showApp();
        else showLogin();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
