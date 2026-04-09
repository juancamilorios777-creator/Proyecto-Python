const API_URL = 'http://127.0.0.1:8000/api/';

document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav li');
    const contentArea = document.getElementById('content-area');

    // Navigation Logic
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
            loadView(item.dataset.view);
        });
    });

    loadView('dashboard');

    function loadView(view) {
        contentArea.innerHTML = '<div class="loading"><span></span><span></span><span></span></div>';
        switch (view) {
            case 'dashboard':
                contentArea.innerHTML = `
                    <div class="dashboard-welcome">
                        <div class="welcome-text">
                            <h1>Bienvenido al Gestor</h1>
                            <p>Selecciona una entidad en el menú lateral para administrar Plataformas, Juegos o Equipos.</p>
                        </div>
                        <div class="dashboard-cards">
                            <div class="dash-card" onclick="document.querySelector('[data-view=plataformas]').click()">
                                <div class="dash-icon">🎮</div>
                                <span>Plataformas</span>
                            </div>
                            <div class="dash-card" onclick="document.querySelector('[data-view=juegos]').click()">
                                <div class="dash-icon">🕹️</div>
                                <span>Juegos</span>
                            </div>
                            <div class="dash-card" onclick="document.querySelector('[data-view=equipos]').click()">
                                <div class="dash-icon">🏆</div>
                                <span>Equipos</span>
                            </div>
                        </div>
                    </div>`;
                break;
            case 'plataformas':
                fetchData('plataformas', renderPlataformas);
                break;
            case 'juegos':
                fetchData('juegos', renderJuegos);
                break;
            case 'equipos':
                fetchData('equipos', renderEquipos);
                break;
        }
    }

    async function fetchData(endpoint, renderCallback) {
        try {
            const response = await fetch(`${API_URL}${endpoint}/`);
            if (!response.ok) throw new Error('Network response was not ok');
            const data = await response.json();
            renderCallback(data);
        } catch (error) {
            contentArea.innerHTML = `
                <div class="card error-card">
                    <div class="error-icon">⚠️</div>
                    <h3>Error de Conexión</h3>
                    <p>No se pudo conectar con el Backend (Django). Asegúrate de que el servidor esté corriendo en <code>localhost:8000</code> y que CORS esté habilitado.</p>
                </div>`;
        }
    }

    // ─── PLATAFORMAS ────────────────────────────────────────────────────────────

    function renderPlataformas(data) {
        let html = `
            <div class="section-header">
                <h1>Gestión de Plataformas</h1>
                <button class="btn btn-add" onclick="openModal('plataforma')">+ Nueva Plataforma</button>
            </div>
            <div class="grid">`;
        if (data.length === 0) {
            html += `<p class="empty-msg">No hay plataformas registradas aún.</p>`;
        }
        data.forEach(p => {
            html += `
                <div class="card">
                    <div class="card-badge">Plataforma</div>
                    <h3>${p.nombre}</h3>
                    <p><strong>Marca:</strong> ${p.marca}</p>
                    <p><strong>Código:</strong> ${p.codigo_unico}</p>
                    <div class="card-actions">
                        <button class="btn" onclick="openEditModal('plataforma', ${p.id}, ${JSON.stringify(p).replace(/"/g, '&quot;')})">✏️ Editar</button>
                        <button class="btn btn-danger-disabled" title="El borrado solo está permitido desde el administrador de Django" disabled>🔒 Eliminar</button>
                    </div>
                </div>`;
        });
        html += `</div>`;
        contentArea.innerHTML = html;
    }

    // ─── JUEGOS ─────────────────────────────────────────────────────────────────

    function renderJuegos(data) {
        let html = `
            <div class="section-header">
                <h1>Juegos Disponibles</h1>
                <button class="btn btn-add" onclick="openModal('juego')">+ Nuevo Juego</button>
            </div>
            <div class="grid">`;
        if (data.length === 0) {
            html += `<p class="empty-msg">No hay juegos registrados aún.</p>`;
        }
        data.forEach(j => {
            html += `
                <div class="card">
                    <div class="card-badge">Juego</div>
                    <h3>${j.nombre}</h3>
                    <p><strong>Desarrollador:</strong> ${j.estudio_desarrollador}</p>
                    <p><strong>Tipo:</strong> ${j.tipo}</p>
                    <p><strong>ESRB:</strong> ${j.calificacion_esrb}</p>
                    <p><strong>Jugadores:</strong> ${j.numero_jugadores}</p>
                    <p><strong>Existencias:</strong> ${j.existencias}</p>
                    <div class="card-actions">
                        <button class="btn" onclick="openEditModal('juego', ${j.id}, ${JSON.stringify(j).replace(/"/g, '&quot;')})">✏️ Editar</button>
                        <button class="btn btn-danger-disabled" title="El borrado solo está permitido desde el administrador de Django" disabled>🔒 Eliminar</button>
                    </div>
                </div>`;
        });
        html += `</div>`;
        contentArea.innerHTML = html;
    }

    // ─── EQUIPOS ────────────────────────────────────────────────────────────────

    function renderEquipos(data) {
        let html = `
            <div class="section-header">
                <h1>Equipos Registrados</h1>
                <button class="btn btn-add" onclick="openModal('equipo')">+ Nuevo Equipo</button>
            </div>
            <div class="grid">`;
        if (data.length === 0) {
            html += `<p class="empty-msg">No hay equipos registrados aún.</p>`;
        }
        data.forEach(e => {
            html += `
                <div class="card">
                    <div class="card-badge">Equipo</div>
                    <h3>${e.nombre}</h3>
                    <p><strong>Nivel:</strong> ${e.nivel}</p>
                    <p><strong>Horas Jugadas:</strong> ${e.horas_juego}</p>
                    <p><strong>Código:</strong> ${e.codigo_unico}</p>
                    <div class="card-actions">
                        <button class="btn" onclick="openEditModal('equipo', ${e.id}, ${JSON.stringify(e).replace(/"/g, '&quot;')})">✏️ Editar</button>
                        <button class="btn btn-danger-disabled" title="El borrado solo está permitido desde el administrador de Django" disabled>🔒 Eliminar</button>
                    </div>
                </div>`;
        });
        html += `</div>`;
        contentArea.innerHTML = html;
    }

    // ─── MODAL LOGIC ────────────────────────────────────────────────────────────

    window.openModal = async function (type) {
        let plataformas = [];
        if (type === 'juego') plataformas = await fetchPlataformas();
        const modal = buildModal(type, null, null, plataformas);
        document.body.appendChild(modal);
    };

    window.openEditModal = async function (type, id, data) {
        let plataformas = [];
        if (type === 'juego') plataformas = await fetchPlataformas();
        const modal = buildModal(type, id, data, plataformas);
        document.body.appendChild(modal);
    };

    window.closeModal = function () {
        const modal = document.getElementById('app-modal');
        if (modal) modal.remove();
    };

    // Fetches all platforms from the API
    async function fetchPlataformas() {
        try {
            const res = await fetch(`${API_URL}plataformas/`);
            if (!res.ok) return [];
            return await res.json();
        } catch { return []; }
    }

    function buildModal(type, id, data, plataformas = []) {
        const isEdit = id !== null;
        const title = isEdit ? `Editar ${capitalize(type)}` : `Nuevo ${capitalize(type)}`;
        const fields = getFields(type, data, plataformas);
        const endpoint = getEndpoint(type);

        const modal = document.createElement('div');
        modal.id = 'app-modal';
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${title}</h2>
                    <button class="modal-close" onclick="closeModal()">✕</button>
                </div>
                <form id="modal-form">
                    ${fields}
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" onclick="closeModal()">Cancelar</button>
                        <button type="submit" class="btn btn-add">${isEdit ? 'Guardar Cambios' : 'Crear'}</button>
                    </div>
                </form>
                <div id="modal-feedback"></div>
            </div>`;

        modal.querySelector('#modal-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            const feedback = modal.querySelector('#modal-feedback');
            const submitBtn = modal.querySelector('[type=submit]');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Guardando...';

            // Build payload — handle multi-select plataformas separately
            const formData = Object.fromEntries(new FormData(e.target).entries());

            // For juego, collect all checked plataformas as array of IDs
            if (type === 'juego') {
                const checked = [...modal.querySelectorAll('input[name="plataformas"]:checked')];
                formData.plataformas_disponibles = checked.map(cb => parseInt(cb.value));
                // Remove the single-value entry FormData may have captured
                formData.plataformas_disponibles = checked.map(cb => parseInt(cb.value));
            }
            
            try {
                const url = isEdit ? `${API_URL}${endpoint}/${id}/` : `${API_URL}${endpoint}/`;
                const method = isEdit ? 'PUT' : 'POST';
                const response = await fetch(url, {
                    method,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData),
                });

                if (!response.ok) {
                    const err = await response.json();
                    feedback.innerHTML = `<p class="feedback-error">Error: ${JSON.stringify(err)}</p>`;
                    submitBtn.disabled = false;
                    submitBtn.textContent = isEdit ? 'Guardar Cambios' : 'Crear';
                    return;
                }

                feedback.innerHTML = `<p class="feedback-success">✓ ${isEdit ? 'Actualizado' : 'Creado'} correctamente.</p>`;
                setTimeout(() => {
                    closeModal();
                    document.querySelector('.nav li.active').click();
                }, 900);
            } catch (err) {
                feedback.innerHTML = `<p class="feedback-error">Error de conexión con el servidor.</p>`;
                submitBtn.disabled = false;
                submitBtn.textContent = isEdit ? 'Guardar Cambios' : 'Crear';
            }
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        return modal;
    }

    function getFields(type, data, plataformas = []) {
        const v = (key, fallback = '') => data ? (data[key] ?? fallback) : fallback;

        switch (type) {
            case 'plataforma':
                return `
                    <div class="form-group">
                        <label>Código Único</label>
                        <input name="codigo_unico" class="form-control" required value="${v('codigo_unico')}">
                    </div>
                    <div class="form-group">
                        <label>Nombre</label>
                        <input name="nombre" class="form-control" required value="${v('nombre')}">
                    </div>
                    <div class="form-group">
                        <label>Marca</label>
                        <input name="marca" class="form-control" required value="${v('marca')}">
                    </div>`;

            case 'juego': {
                // IDs already associated with this game (for edit mode)
                // Django may return plataformas as array of IDs or array of objects
                const currentPlats = data
                    ? (data.plataformas || []).map(p => (typeof p === 'object' ? p.id : p))
                    : [];

                let platCheckboxes = '';
                if (plataformas.length === 0) {
                    platCheckboxes = `<p class="plat-empty">⚠️ No hay plataformas registradas. Crea una primero.</p>`;
                } else {
                    platCheckboxes = plataformas.map(p => {
                        const checked = currentPlats.includes(p.id) ? 'checked' : '';
                        return `
                            <label class="checkbox-item">
                                <input type="checkbox" name="plataformas" value="${p.id}" ${checked}>
                                <span class="checkbox-label">
                                    <span class="checkbox-name">${p.nombre}</span>
                                    <span class="checkbox-brand">${p.marca}</span>
                                </span>
                            </label>`;
                    }).join('');
                }

                return `
                    <div class="form-group">
                        <label>Código Único</label>
                        <input name="codigo_unico" class="form-control" required value="${v('codigo_unico')}">
                    </div>
                    <div class="form-group">
                        <label>Nombre</label>
                        <input name="nombre" class="form-control" required value="${v('nombre')}">
                    </div>
                    <div class="form-group">
                        <label>Estudio Desarrollador</label>
                        <input name="estudio_desarrollador" class="form-control" required value="${v('estudio_desarrollador')}">
                    </div>
                    <div class="form-group">
                        <label>Calificación ESRB</label>
                        <input name="calificacion_esrb" class="form-control" required placeholder="E, T, M..." value="${v('calificacion_esrb')}">
                    </div>
                    <div class="form-group">
                        <label>Número de Jugadores</label>
                        <input name="numero_jugadores" type="number" min="1" class="form-control" required value="${v('numero_jugadores', 1)}">
                    </div>
                    <div class="form-group">
                        <label>Tipo</label>
                        <input name="tipo" class="form-control" required placeholder="FPS, RPG, RTS..." value="${v('tipo')}">
                    </div>
                    <div class="form-group">
                        <label>Existencias</label>
                        <input name="existencias" type="number" min="0" class="form-control" required value="${v('existencias', 0)}">
                    </div>
                    <div class="form-group">
                        <label>Plataformas Disponibles</label>
                        <div class="checkbox-group">
                            ${platCheckboxes}
                        </div>
                    </div>`;
            }

            case 'equipo':
                return `
                    <div class="form-group">
                        <label>Código Único</label>
                        <input name="codigo_unico" class="form-control" required value="${v('codigo_unico')}">
                    </div>
                    <div class="form-group">
                        <label>Nombre del Equipo</label>
                        <input name="nombre" class="form-control" required value="${v('nombre')}">
                    </div>
                    <div class="form-group">
                        <label>Horas de Juego</label>
                        <input name="horas_juego" type="number" step="0.01" min="0" class="form-control" required value="${v('horas_juego', 0)}">
                    </div>
                    <div class="form-group">
                        <label>Nivel</label>
                        <input name="nivel" type="number" min="1" class="form-control" required value="${v('nivel', 1)}">
                    </div>`;
            default:
                return '';
        }
    }

    function getEndpoint(type) {
        return { plataforma: 'plataformas', juego: 'juegos', equipo: 'equipos' }[type];
    }

    function capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
});