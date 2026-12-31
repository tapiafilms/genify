/* ==========================================================================
   RECROSS Interactive Logic
   1-of-1 Sentimental Rescue Stories, HTML5 Restoration Film Player,
   Before/After Slider, Digital Passport & Shopping Bag Drawer
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. 1-of-1 Classic 1980s Bicycles Restored with Modern Accessories
     ------------------------------------------------------------------------ */
  const BIKES = [
    {
      id: 'rc-8421',
      serial: '#RC-8421',
      name: 'Bianchi Strada 84 Neo-Retro',
      storyTitle: '“Apoyada contra una chapa durante décadas”',
      category: 'ruta',
      categoryLabel: 'Ruta 1984',
      year: 1984,
      size: 'M',
      grade: 'A+',
      score: 98,
      hours: '11.5 horas',
      duration: '02:18',
      groupset: 'Shimano 105 R7100 12v (moderno)',
      weight: '9.1 kg',
      price: 1490,
      retail: 2450,
      image: 'assets/images/catalog-road.jpg',
      beforeImage: 'assets/images/real-before-bianchi.jpg',
      video: 'assets/videos/rescue-road.mp4',
      arrivalState: 'Bianchi blanca de los 80 con llantas oxidadas, tija y potencia tomadas por el óxido y cambios al cuadro trabados.',
      originStory: 'Esta Bianchi clásica de los años 80 pasó décadas apoyada a la intemperie contra una chapa, con maleza creciendo en la rueda delantera y el acero cubierto de óxido superficial. Rescatamos su cuadro original, tratamos cada tubo y la rearmamos con transmisión moderna, frenos de precisión y ruedas actuales.',
      mechanicQuote: '“Ver el logo rojo de Bianchi sobrevivir debajo de tanto óxido y escucharla volver a rodar con mecánica moderna nos emocionó a todo el taller.”',
      mechanicName: 'Martín Vega · Atelier #04',
      replaced: 'Grupo moderno Shimano 105 12v, caja pedalera sellada, ruedas livianas modernas, frenos dual-pivot, sillín ergonómico y cinta Supacaz.',
      frame: 'Acero clásico Bianchi 1984 con racores · Rescatado y alineado',
      brakes: 'Frenos modernos de doble pivote + pastillas nuevas',
      co2: '−185 kg CO₂',
      chapters: [
        { start: 0, label: 'CAPÍTULO 01 · ASÍ LLEGÓ (BIANCHI 80s)', caption: '“Así llegó esta Bianchi de los 80: apoyada contra una chapa, con llantas y tija tomadas por el óxido.”' },
        { start: 4.0, label: 'CAPÍTULO 02 · RESTO-MOD EN ATELIER', caption: '“11.5 horas de desarme total, tratamiento del acero original y montaje de accesorios modernos.”' },
        { start: 7.8, label: 'CAPÍTULO 03 · RENACIDA · 1 DE 1', caption: '“Old frames, new stories. Única e irrepetible, lista para su próximo capítulo.”' }
      ]
    },
    {
      id: 'rc-9104',
      serial: '#RC-9104',
      name: 'Patagonia Touring 86 Gravel',
      storyTitle: '“Un cuadro viajero de 1986 vuelto al ripio”',
      category: 'gravel',
      categoryLabel: 'Gravel 1986',
      year: 1986,
      size: 'M',
      grade: 'A+',
      score: 97,
      hours: '9.5 horas',
      duration: '01:54',
      groupset: 'Shimano GRX 810 1x11 (moderno)',
      weight: '10.2 kg',
      price: 1290,
      retail: 2150,
      image: 'assets/images/catalog-gravel.jpg',
      beforeImage: 'assets/images/before-gravel.jpg',
      video: 'assets/videos/rescue-gravel.mp4',
      arrivalState: 'Cuadro touring de 1986 cubierto de barro seco, cambios de fricción oxidados y ruedas descentradas.',
      originStory: 'Recorrió rutas de ripio a fines de los 80 y quedó guardada en un galpón durante décadas. Su generoso paso de rueda de época era perfecto para una conversión gravel moderna: hoy monta grupo GRX 1x11, manillar flare y cubiertas tan-wall tubeless de 42 mm.',
      mechanicQuote: '“Sacar décadas de tierra del eje de 1986 y calzarle cubiertas gravel tubeless nuevas fue como verla volver a soñar con viajes.”',
      mechanicName: 'Camila Roldán · Atelier #02',
      replaced: 'Transmisión moderna Shimano GRX 1x11, cubiertas gravel 42 mm tubeless, potencia ahead, manillar flare y cinta gel nueva.',
      frame: 'Acero Cromoly Touring 1986 · Protección anticorrosión interna',
      brakes: 'Frenos modernos de tiro potente + cableado sellado',
      co2: '−162 kg CO₂',
      chapters: [
        { start: 0, label: 'CAPÍTULO 01 · ASÍ LLEGÓ (1986)', caption: '“Un cuadro viajero de 1986 cubierto de tierra seca, óxido y décadas de silencio.”' },
        { start: 4.0, label: 'CAPÍTULO 02 · RESTO-MOD EN ATELIER', caption: '“Tratamiento interno del cuadro, rodamientos sellados y conversión moderna a Shimano GRX.”' },
        { start: 7.8, label: 'CAPÍTULO 03 · RENACIDA · 1 DE 1', caption: '“Cuarenta años de carácter con la comodidad de hoy. Solo existe esta unidad.”' }
      ]
    },
    {
      id: 'rc-6012',
      serial: '#RC-6012',
      name: 'Golden Chopper 82 Resto-Mod',
      storyTitle: '“El icono dorado de los 80 rescatado de un patio”',
      category: 'urbana',
      categoryLabel: 'Urbana 1982',
      year: 1982,
      size: 'L',
      grade: 'A+',
      score: 99,
      hours: '10.5 horas',
      duration: '01:58',
      groupset: 'Maza interna Shimano moderna + frenos nuevos',
      weight: '12.4 kg',
      price: 790,
      retail: 1320,
      image: 'assets/images/catalog-urban.jpg',
      beforeImage: 'assets/images/real-before-chopper.jpg',
      video: 'assets/videos/rescue-urban.mp4',
      arrivalState: 'Chopper dorada de los 80 con asiento banana amarillo rasgado, cromados oxidados y rodamientos resecos.',
      originStory: 'Un verdadero tesoro de los años 80 con doble barra curva, manillar elevado y asiento banana amarillo con respaldo alto. Llevaba décadas en un patio familiar. Recuperamos su cuadro clásico y la actualizamos con rodamientos sellados, maza interna moderna, frenos confiables y accesorios de hoy.',
      mechanicQuote: '“Nadie olvida su primera bicicleta chopper de los 80. Devolverle vida con rodar moderno y silencioso es pura nostalgia en movimiento.”',
      mechanicName: 'Lucas Ferreyra · Atelier #07',
      replaced: 'Maza interna moderna, rodamientos sellados de caja y dirección, cadena reforzada, puños nuevos, frenos modernos y luces LED.',
      frame: 'Acero curvo Chopper clásico 1982 · Restaurado a mano',
      brakes: 'Frenos modernos de alta modulación + cableado nuevo',
      co2: '−140 kg CO₂',
      chapters: [
        { start: 0, label: 'CAPÍTULO 01 · ASÍ LLEGÓ (CHOPPER 80s)', caption: '“Rescatada de un patio familiar: pintura dorada gastada, óxido en bielas y décadas de memoria.”' },
        { start: 4.0, label: 'CAPÍTULO 02 · RESTO-MOD EN ATELIER', caption: '“Diez horas y media devolviendo brillo al cuadro clásico y sumando mecánica moderna sellada.”' },
        { start: 7.8, label: 'CAPÍTULO 03 · RENACIDA · 1 DE 1', caption: '“Un icono irrepetible de los 80 listo para volver a robar sonrisas en la calle.”' }
      ]
    },
    {
      id: 'rc-8510',
      serial: '#RC-8510',
      name: 'Corsa Classica 83 Modern',
      storyTitle: '“Colgada en un garaje desde los años 90”',
      category: 'ruta',
      categoryLabel: 'Ruta 1983',
      year: 1983,
      size: 'S',
      grade: 'A+',
      score: 96,
      hours: '10.0 horas',
      duration: '02:05',
      groupset: 'Shimano 105 / Tiagra 2x10 (moderno)',
      weight: '9.4 kg',
      price: 1150,
      retail: 1890,
      image: 'assets/images/catalog-road.jpg',
      beforeImage: 'assets/images/before-road.jpg',
      video: 'assets/videos/rescue-road.mp4',
      arrivalState: 'Cuadro de ruta 1983 con transmisión original desgastada, cables duros y cinta deshecha por los años.',
      originStory: 'Hecha en 1983 con tubería liviana clásica, rodó los domingos hasta mediados de los 90 y nunca más tocó la calle. Conservamos la elegancia de sus líneas y actualizamos cada componente funcional: manetas integradas modernas, ruedas de doble pared y sillín actual.',
      mechanicQuote: '“Pasar de cambios antiguos al cuadro a manetas modernas integradas transforma una clásica de 1983 en una delicia diaria.”',
      mechanicName: 'Camila Roldán · Atelier #02',
      replaced: 'Manetas integradas modernas 2x10, ruedas doble pared, cubiertas 28c, rodamientos sellados y cinta de manillar nueva.',
      frame: 'Acero ligero 1983 · Geometría clásica de ruta',
      brakes: 'Calipers modernos dual-pivot',
      co2: '−175 kg CO₂',
      chapters: [
        { start: 0, label: 'CAPÍTULO 01 · ASÍ LLEGÓ (1983)', caption: '“Tres décadas colgada en un garaje: polvo acumulado y mecánica antigua trabada.”' },
        { start: 4.0, label: 'CAPÍTULO 02 · RESTO-MOD EN ATELIER', caption: '“Diez horas de rescate del acero de 1983 y actualización con componentes modernos.”' },
        { start: 7.8, label: 'CAPÍTULO 03 · RENACIDA · 1 DE 1', caption: '“Una sola unidad irrepetible lista para volver a los amaneceres de ruta.”' }
      ]
    },
    {
      id: 'rc-9220',
      serial: '#RC-9220',
      name: 'Randonneur 87 All-Road',
      storyTitle: '“Rescatada de una mudanza familiar”',
      category: 'gravel',
      categoryLabel: 'Gravel 1987',
      year: 1987,
      size: 'L',
      grade: 'A',
      score: 94,
      hours: '9.0 horas',
      duration: '01:48',
      groupset: 'SRAM Apex 1x11 (moderno)',
      weight: '10.5 kg',
      price: 980,
      retail: 1650,
      image: 'assets/images/catalog-gravel.jpg',
      beforeImage: 'assets/images/before-gravel.jpg',
      video: 'assets/videos/rescue-gravel.mp4',
      arrivalState: 'Randonneur de 1987 con rueda trasera descentrada, piñón de 6v oxidado y pintura marcada por mudanzas.',
      originStory: 'Estuvo a punto de terminar en un volquete tras una mudanza familiar. Su cuadro Tange de 1987 estaba intacto debajo del óxido superficial. Lo actualizamos con transmisión monoplato SRAM Apex 1x11, cubiertas gravel 40c y periféricos modernos.',
      mechanicQuote: '“Debajo de las marcas de dos mudanzas había un cuadro de 1987 eterno esperando componentes modernos para volver a viajar.”',
      mechanicName: 'Lucas Ferreyra · Atelier #07',
      replaced: 'Grupo moderno SRAM Apex 1x11, caja pedalera sellada, cubiertas gravel 40c, asiento antiprostático y cinta nueva.',
      frame: 'Acero Tange 1987 · Puntos de anclaje para alforjas',
      brakes: 'Frenos modernos de largo alcance + zapatas nuevas',
      co2: '−158 kg CO₂',
      chapters: [
        { start: 0, label: 'CAPÍTULO 01 · ASÍ LLEGÓ (1987)', caption: '“Rescatada antes de ir a descarte tras una mudanza, con mecánica de los 80 vencida.”' },
        { start: 4.0, label: 'CAPÍTULO 02 · RESTO-MOD EN ATELIER', caption: '“Centrado micrométrico, caja sellada y transmisión moderna SRAM 1x11.”' },
        { start: 7.8, label: 'CAPÍTULO 03 · RENACIDA · 1 DE 1', caption: '“Espíritu de 1987 con la fiabilidad de hoy. No hay dos iguales.”' }
      ]
    },
    {
      id: 'rc-6188',
      serial: '#RC-6188',
      name: 'Paseo 85 City Stealth',
      storyTitle: '“Un invierno tras otro en un patio interior”',
      category: 'urbana',
      categoryLabel: 'Urbana 1985',
      year: 1985,
      size: 'S',
      grade: 'A',
      score: 95,
      hours: '8.5 horas',
      duration: '01:36',
      groupset: 'Shimano Nexus 7 (moderno)',
      weight: '11.1 kg',
      price: 690,
      retail: 1150,
      image: 'assets/images/catalog-urban.jpg',
      beforeImage: 'assets/images/before-urban.jpg',
      video: 'assets/videos/rescue-urban.mp4',
      arrivalState: 'Cuadro urbano de 1985 con dirección áspera por lluvia, cubiertas agrietadas y tornillos oxidados.',
      originStory: 'Resistió años a la intemperie gracias a la nobleza de su acero de 1985. Reemplazamos cada tornillo por acero inoxidable, montamos rodamientos sellados, transmisión interna Shimano Nexus 7 y accesorios modernos con sutiles detalles anodizados.',
      mechanicQuote: '“Cambiar cada tornillo oxidado de 1985 y darle transmisión moderna silenciosa es honrar su historia para que dure otros 40 años.”',
      mechanicName: 'Camila Roldán · Atelier #02',
      replaced: 'Transmisión moderna Nexus 7, cubiertas antipinchazo 35c, tornillería inox, dirección sellada y accesorios urbanos nuevos.',
      frame: 'Acero clásico urbano 1985 · Acabado restaurado',
      brakes: 'Frenos urbanos modernos + manetas de aluminio',
      co2: '−135 kg CO₂',
      chapters: [
        { start: 0, label: 'CAPÍTULO 01 · ASÍ LLEGÓ (1985)', caption: '“Años de lluvia en un patio dejaron la dirección dura y toda la tornillería oxidada.”' },
        { start: 4.0, label: 'CAPÍTULO 02 · RESTO-MOD EN ATELIER', caption: '“Acero inoxidable, dirección sellada moderna y transmisión interna Nexus 7.”' },
        { start: 7.8, label: 'CAPÍTULO 03 · RENACIDA · 1 DE 1', caption: '“Nacida en 1985, preparada para rodar 40 años más.”' }
      ]
    }
  ];

  // Featured 3 passports in Band 5 Bento (mapped directly to real 1-of-1 bikes)
  const PASSPORT_IDS = ['rc-8421', 'rc-9104', 'rc-6012'];

  /* ------------------------------------------------------------------------
     2. App State & Utilities
     ------------------------------------------------------------------------ */
  const state = {
    category: 'all',
    size: 'all',
    sort: 'featured',
    cart: [],
    activePassportId: 'rc-8421',
    activeStoryBike: null,
    estimator: { type: 'ruta', year: '80s', condition: 'mint' }
  };

  const fmtUSD = (n) => '$' + n.toLocaleString('es-ES');
  const discountPct = (bike) => Math.round(((bike.retail - bike.price) / bike.retail) * 100);
  const fmtSec = (s) => {
    const total = Math.max(0, Math.floor(s || 0));
    const m = Math.floor(total / 60);
    const sec = total % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  /* ------------------------------------------------------------------------
     3. Header Scroll State, Announcement Bar & Mobile Menu
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('closeAnnouncement')?.addEventListener('click', () => {
    document.getElementById('announcementBar').hidden = true;
  });

  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  menuToggle?.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileNav?.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => {
      mobileNav.hidden = true;
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. Band 5 · Digital Passport & Emotional Rescue Bento Switcher
     ------------------------------------------------------------------------ */
  function renderPassport(idx) {
    const bikeId = PASSPORT_IDS[idx];
    const b = BIKES.find((item) => item.id === bikeId);
    if (!b) return;
    state.activePassportId = b.id;

    document.getElementById('pSerial').textContent = `${b.serial} · 1/1`;
    document.getElementById('pModel').textContent = b.name;
    document.getElementById('pStoryTitle').textContent = b.storyTitle;
    document.getElementById('pSpec').textContent = `${b.groupset} · Talla ${b.size} · ${b.weight}`;
    document.getElementById('pGrade').textContent = `GRADO ${b.grade} · RESCATADA`;
    document.getElementById('pScore').textContent = b.score;
    document.getElementById('pOriginBlurb').textContent = b.originStory.split('.')[0] + '. Cuando alguien la adopta, no existe otra igual.';
    document.getElementById('pBeforeImg').src = b.beforeImage;
    document.getElementById('pFilmDuration').textContent = `Ver rescate · ${b.duration}`;
    document.getElementById('pArrivalState').textContent = b.arrivalState;
    document.getElementById('pHours').textContent = b.hours;
    document.getElementById('pCo2').textContent = `De restauración a mano · ${b.co2} evitados frente a fabricar una nueva.`;
    document.getElementById('pHealthPct').textContent = `${b.score}% de vida útil`;
    document.getElementById('pHealthFill').style.width = `${b.score}%`;
    document.getElementById('pSummary').textContent = b.replaced.split(',')[0] + ' y calibración completa en atelier.';
    document.getElementById('pMechanicNote').textContent = b.mechanicQuote;
    document.getElementById('pMechanicAuthor').textContent = b.mechanicName;
    document.getElementById('pSavings').textContent = `${discountPct(b)}%`;
    document.getElementById('pRetail').textContent = fmtUSD(b.retail);
    document.getElementById('pPrice').textContent = fmtUSD(b.price);

    const img = document.getElementById('pImage');
    img.src = b.image;
    img.alt = b.name;

    const list = document.getElementById('pChecklist');
    list.innerHTML = [
      [`Cuadro clásico ${b.year}`, '100% sano'],
      ['Accesorios modernos', '100% nuevos'],
      ['Video de rescate HD', b.duration],
      ['Garantía RECROSS', '12 meses']
    ]
      .map(([label, val]) => `<li><span>${label}</span><strong>${val}</strong></li>`)
      .join('');
  }

  document.querySelectorAll('.passport-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.passport-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderPassport(Number(tab.dataset.passport));
    });
  });

  document.getElementById('pOpenFilmCard')?.addEventListener('click', () => {
    openStoryModal(state.activePassportId, 'film');
  });

  document.getElementById('pPhoneWatchBtn')?.addEventListener('click', () => {
    openStoryModal(state.activePassportId, 'film');
  });

  renderPassport(0);

  /* ------------------------------------------------------------------------
     6. Band 6 · 1-of-1 Catalog Rendering & Filtering
     ------------------------------------------------------------------------ */
  const catalogGrid = document.getElementById('catalogGrid');
  const catalogCount = document.getElementById('catalogCount');

  function getFilteredBikes() {
    const list = BIKES.filter((b) => {
      const catOk = state.category === 'all' || b.category === state.category;
      const sizeOk = state.size === 'all' || b.size === state.size;
      return catOk && sizeOk;
    });

    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sort === 'discount-desc') list.sort((a, b) => discountPct(b) - discountPct(a));
    return list;
  }

  function renderCatalog() {
    const items = getFilteredBikes();
    catalogCount.textContent =
      items.length === 1 ? '1 pieza irrepetible hoy' : `${items.length} piezas irrepetibles hoy`;

    if (items.length === 0) {
      catalogGrid.innerHTML = `
        <div class="catalog-empty">
          <p>No encontramos piezas 1/1 con esa combinación exacta hoy.</p>
          <button type="button" class="btn btn--pill btn--dark" id="resetFiltersBtn">Ver todas las piezas</button>
        </div>
      `;
      document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
        setCategory('all');
        setSize('all');
      });
      return;
    }

    catalogGrid.innerHTML = items
      .map((bike) => {
        const pct = discountPct(bike);
        return `
          <article class="bike-card">
            <div class="bike-card__media">
              <div class="bike-card__badges">
                <span class="badge badge--grade">1 DE 1 · GRADO ${bike.grade}</span>
                <button type="button" class="badge badge--film-trigger" data-open-story="${bike.id}" aria-label="Ver video de rescate de ${bike.name}">
                  <span aria-hidden="true">▶</span> FILM ${bike.duration}
                </button>
              </div>
              <img src="${bike.image}" alt="${bike.name}" class="bike-card__img" width="600" height="450" loading="lazy" decoding="async" />
            </div>
            <div class="bike-card__body">
              <div class="bike-card__meta">
                <span>${bike.categoryLabel} · ${bike.serial}</span>
                <span>Talla ${bike.size} · ${bike.hours.replace(' horas', ' h')}</span>
              </div>
              <h3 class="bike-card__title">${bike.name}</h3>
              <p class="bike-card__story">${bike.storyTitle}</p>
              <p class="bike-card__arrival">${bike.arrivalState}</p>
              <div class="bike-card__pricing">
                <span class="bike-card__price">${fmtUSD(bike.price)}</span>
                <span class="bike-card__retail">${fmtUSD(bike.retail)}</span>
                <span class="bike-card__save-inline">−${pct}%</span>
              </div>
              <div class="bike-card__actions">
                <button type="button" class="btn btn--pill btn--ghost" data-open-story="${bike.id}">▶ Ver rescate</button>
                <button type="button" class="btn btn--pill btn--dark" data-add-cart="${bike.id}">Reservar 1/1</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function setCategory(cat) {
    state.category = cat;
    document.querySelectorAll('#categoryFilters .filter-pill').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.category === cat);
    });
    renderCatalog();
  }

  function setSize(size) {
    state.size = size;
    document.querySelectorAll('#sizeFilters .size-chip').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.size === size);
    });
    renderCatalog();
  }

  document.querySelectorAll('#categoryFilters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category));
  });

  document.querySelectorAll('#sizeFilters .size-chip').forEach((btn) => {
    btn.addEventListener('click', () => setSize(btn.dataset.size));
  });

  document.getElementById('sortSelect')?.addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  document.querySelectorAll('[data-filter-jump]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const cat = el.dataset.filterJump;
      setCategory(cat);
      setSize('all');
      if (el.tagName === 'BUTTON') {
        e.preventDefault();
        document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  catalogGrid?.addEventListener('click', (e) => {
    const storyBtn = e.target.closest('[data-open-story]');
    if (storyBtn) {
      openStoryModal(storyBtn.dataset.openStory, 'film');
      return;
    }
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
    }
  });

  // Global triggers for opening any bike's restoration film
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-story]');
    if (trigger && !catalogGrid?.contains(trigger)) {
      openStoryModal(trigger.dataset.openStory, 'film');
    }
  });

  renderCatalog();

  /* ------------------------------------------------------------------------
     7. CINEMATIC 1-OF-1 STORY FILM & BEFORE/AFTER MODAL
     ------------------------------------------------------------------------ */
  const storyModal = document.getElementById('storyFilmModal');
  const videoEl = document.getElementById('rescueVideo');
  const videoPlayBtn = document.getElementById('videoPlayToggle');
  const videoPlayIcon = document.getElementById('videoPlayIcon');
  const videoScrubber = document.getElementById('videoScrubber');
  const videoTime = document.getElementById('videoTime');
  const videoChapterPill = document.getElementById('videoChapterPill');
  const videoSubtitle = document.getElementById('videoSubtitle');
  const cinemaFilmView = document.getElementById('cinemaFilmView');
  const cinemaCompareView = document.getElementById('cinemaCompareView');
  const compareBox = document.getElementById('compareBox');
  const compareSlider = document.getElementById('compareSlider');

  function setCinemaMode(mode) {
    const isFilm = mode === 'film';
    cinemaFilmView.hidden = !isFilm;
    cinemaCompareView.hidden = isFilm;
    document.querySelectorAll('.cinema-mode-btn').forEach((btn) => {
      const active = btn.dataset.cinemaMode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (isFilm) {
      videoEl?.play().catch(() => {});
    } else {
      videoEl?.pause();
    }
  }

  document.querySelectorAll('.cinema-mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setCinemaMode(btn.dataset.cinemaMode));
  });

  function updateVideoChapterUI(currentTime) {
    const bike = state.activeStoryBike;
    if (!bike) return;
    let activeIdx = 0;
    bike.chapters.forEach((ch, idx) => {
      if (currentTime >= ch.start) activeIdx = idx;
    });
    const ch = bike.chapters[activeIdx];
    videoChapterPill.textContent = ch.label;
    videoSubtitle.textContent = ch.caption;

    document.querySelectorAll('.chapter-btn').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === activeIdx);
    });
  }

  videoEl?.addEventListener('timeupdate', () => {
    const dur = videoEl.duration || 12;
    const cur = videoEl.currentTime || 0;
    videoScrubber.value = String((cur / dur) * 100);
    videoTime.textContent = `${fmtSec(cur)} / ${fmtSec(dur)}`;
    updateVideoChapterUI(cur);
  });

  videoEl?.addEventListener('play', () => {
    videoPlayIcon.textContent = '❚❚';
  });

  videoEl?.addEventListener('pause', () => {
    videoPlayIcon.textContent = '▶';
  });

  videoPlayBtn?.addEventListener('click', () => {
    if (videoEl.paused) {
      videoEl.play().catch(() => {});
    } else {
      videoEl.pause();
    }
  });

  videoScrubber?.addEventListener('input', () => {
    const dur = videoEl.duration || 12;
    videoEl.currentTime = (Number(videoScrubber.value) / 100) * dur;
    updateVideoChapterUI(videoEl.currentTime);
  });

  document.querySelectorAll('.chapter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      videoEl.currentTime = Number(btn.dataset.seek);
      updateVideoChapterUI(videoEl.currentTime);
      if (videoEl.paused) videoEl.play().catch(() => {});
    });
  });

  compareSlider?.addEventListener('input', () => {
    compareBox.style.setProperty('--split', `${compareSlider.value}%`);
  });

  storyModal?.addEventListener('close', () => {
    videoEl?.pause();
  });

  function openStoryModal(bikeId, initialMode = 'film') {
    const bike = BIKES.find((b) => b.id === bikeId) || BIKES[0];
    state.activeStoryBike = bike;

    document.getElementById('storySerialBadge').textContent = `PIEZA 1 DE 1 · ${bike.serial} · GRADO ${bike.grade}`;
    document.getElementById('storyModalTitle').textContent = bike.name;
    document.getElementById('storyModalQuote').textContent = bike.storyTitle;
    document.getElementById('videoHoursPill').textContent = `${bike.hours.toUpperCase()} DE RESTAURACIÓN`;

    // Bind Video & Before/After photos
    videoEl.poster = bike.beforeImage;
    if (videoEl.getAttribute('src') !== bike.video) {
      videoEl.setAttribute('src', bike.video);
      videoEl.load();
    }
    videoEl.currentTime = 0;
    updateVideoChapterUI(0);

    document.getElementById('compareBeforeImg').src = bike.beforeImage;
    document.getElementById('compareAfterImg').src = bike.image;
    compareSlider.value = '50';
    compareBox.style.setProperty('--split', '50%');

    const pct = discountPct(bike);
    document.getElementById('storyDetailBody').innerHTML = `
      <div class="diary-card">
        <span class="diary-card__kicker">Diario de rescate · Historia irrepetible</span>
        <p class="diary-card__story">${bike.originStory}</p>
        <div class="diary-card__arrival">
          <strong>Cómo llegó el Día 01</strong>
          ${bike.arrivalState}
        </div>
        <p class="diary-card__mechanic">${bike.mechanicQuote}</p>
        <span class="diary-card__sig">${bike.mechanicName} · ${bike.hours} dedicadas</span>
      </div>

      <div>
        <div class="bike-card__pricing">
          <span class="bike-card__price">${fmtUSD(bike.price)}</span>
          <span class="bike-card__retail">${fmtUSD(bike.retail)}</span>
          <span class="badge badge--save">Ahorras ${pct}%</span>
        </div>

        <ul class="bike-detail__list">
          <li><span>Disponibilidad</span><strong>Única unidad (1 de 1)</strong></li>
          <li><span>Certificación</span><strong>${bike.score} / 100 · 60 pts OK</strong></li>
          <li><span>Talla y peso</span><strong>Talla ${bike.size} · ${bike.weight}</strong></li>
          <li><span>Transmisión</span><strong>${bike.groupset}</strong></li>
          <li><span>Cuadro</span><strong>${bike.frame}</strong></li>
        </ul>

        <div class="bike-detail__replaced">
          <strong>Accesorios modernos instalados en Atelier RECROSS:</strong>
          ${bike.replaced}
        </div>

        <div class="bike-card__actions">
          <button type="button" class="btn btn--pill btn--ghost" id="storyTestRideBtn">Verla en persona</button>
          <button type="button" class="btn btn--pill btn--dark" id="storyAddCartBtn">Reservar pieza 1/1</button>
        </div>
      </div>
    `;

    document.getElementById('storyAddCartBtn')?.addEventListener('click', () => {
      addToCart(bike.id);
      storyModal.close();
    });

    document.getElementById('storyTestRideBtn')?.addEventListener('click', () => {
      storyModal.close();
      const select = document.getElementById('trDiscipline');
      const map = { ruta: 'Ruta', gravel: 'Gravel', urbana: 'Urbana' };
      if (select) select.value = map[bike.category] || 'Ruta';
      openDialog('testRideModal');
    });

    setCinemaMode(initialMode);
    openDialog('storyFilmModal');
    if (initialMode === 'film') {
      videoEl.play().catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
     8. Native <dialog> Modals + Click-Outside Fallback
     ------------------------------------------------------------------------ */
  function openDialog(id) {
    const dlg = document.getElementById(id);
    if (dlg && typeof dlg.showModal === 'function' && !dlg.open) {
      dlg.showModal();
    }
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openDialog(btn.dataset.openModal));
  });

  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => dlg.close());
    });
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) {
        dlg.close();
      }
    });
  });

  /* ------------------------------------------------------------------------
     9. Shopping Bag Drawer
     ------------------------------------------------------------------------ */
  const cartCount = document.getElementById('cartCount');
  const cartItemsEl = document.getElementById('cartItems');
  const cartSavingsEl = document.getElementById('cartSavings');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutMsg = document.getElementById('checkoutMsg');

  function addToCart(bikeId) {
    const bike = BIKES.find((b) => b.id === bikeId);
    if (!bike) return;
    if (state.cart.some((item) => item.id === bike.id)) {
      showToast(`${bike.name} ya está en tu reserva (pieza única 1 de 1).`);
      openDialog('cartDrawer');
      return;
    }
    state.cart.push(bike);
    renderCart();
    showToast(`${bike.name} (1/1) reservada en tu bolsa con su video de rescate.`);
  }

  function removeFromCart(bikeId) {
    state.cart = state.cart.filter((item) => item.id !== bikeId);
    renderCart();
  }

  function renderCart() {
    cartCount.textContent = String(state.cart.length);
    cartCount.classList.toggle('has-items', state.cart.length > 0);
    checkoutMsg.textContent = '';

    if (state.cart.length === 0) {
      cartItemsEl.innerHTML = `<p class="cart-empty">Tu bolsa está vacía. Cada RECROSS es una pieza 1 de 1 irrepetible con su propio video de rescate.</p>`;
      cartSavingsEl.textContent = '$0';
      cartTotalEl.textContent = '$0';
      return;
    }

    cartItemsEl.innerHTML = state.cart
      .map(
        (bike) => `
        <div class="cart-item">
          <img src="${bike.image}" alt="${bike.name}" />
          <div>
            <p class="cart-item__title">${bike.name}</p>
            <p class="cart-item__meta">${bike.serial} · 1/1 · Film ${bike.duration} incluido</p>
            <div class="cart-item__foot">
              <strong>${fmtUSD(bike.price)}</strong>
              <button type="button" class="cart-item__remove" data-remove-cart="${bike.id}">Quitar</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');

    const total = state.cart.reduce((sum, b) => sum + b.price, 0);
    const savings = state.cart.reduce((sum, b) => sum + (b.retail - b.price), 0);
    cartTotalEl.textContent = fmtUSD(total);
    cartSavingsEl.textContent = `−${fmtUSD(savings)}`;
  }

  cartItemsEl?.addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove-cart]');
    if (rm) removeFromCart(rm.dataset.removeCart);
  });

  document.getElementById('openCartBtn')?.addEventListener('click', () => {
    renderCart();
    openDialog('cartDrawer');
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) {
      checkoutMsg.textContent = 'Agrega al menos una pieza 1/1 para reservar.';
      return;
    }
    checkoutMsg.textContent = '¡Pieza 1/1 pre-bloqueada por 20 minutos! Te enviaremos su video en alta definición junto con tu confirmación.';
  });

  renderCart();

  /* ------------------------------------------------------------------------
     10. Interactive Rescue / Trade-In Valuation Calculator
     ------------------------------------------------------------------------ */
  const BASE_VALUES = { ruta: 420, gravel: 390, urbana: 280 };
  const YEAR_MULT = { '80s': 1.15, '90s': 1.0, modern: 1.25 };
  const COND_MULT = { mint: 1.0, good: 0.78, service: 0.56 };

  function updateEstimator() {
    const { type, year, condition } = state.estimator;
    const base = BASE_VALUES[type] * YEAR_MULT[year] * COND_MULT[condition];
    const low = Math.round((base * 0.88) / 10) * 10;
    const high = Math.round((base * 1.1) / 10) * 10;
    const creditLow = Math.round((low * 1.15) / 10) * 10;
    const creditHigh = Math.round((high * 1.15) / 10) * 10;

    document.getElementById('estCash').textContent = `${fmtUSD(low)} – ${fmtUSD(high)}`;
    document.getElementById('estCredit').textContent = `${fmtUSD(creditLow)} – ${fmtUSD(creditHigh)}`;
  }

  document.querySelectorAll('[data-est-group]').forEach((group) => {
    const key = group.dataset.estGroup;
    group.querySelectorAll('.est-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.est-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.estimator[key] = btn.dataset.value;
        updateEstimator();
      });
    });
  });

  updateEstimator();

  /* ------------------------------------------------------------------------
     11. Forms (Trade-In, Newsletter, Test Ride)
     ------------------------------------------------------------------------ */
  document.getElementById('tradeInForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('tradeEmail').value.trim();
    document.getElementById('tradeFeedback').textContent =
      `Listo: enviamos tu propuesta de rescate a ${email}. Respuesta en menos de 24h.`;
    e.target.reset();
  });

  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    document.getElementById('newsletterFeedback').textContent =
      '¡Te sumaste! Cada jueves te avisaremos cuando una nueva bicicleta vuelva a rodar.';
    e.target.reset();
  });

  const trDate = document.getElementById('trDate');
  if (trDate) {
    const tomorrow = new Date(Date.now() + 86400000);
    trDate.value = tomorrow.toISOString().split('T')[0];
    trDate.min = trDate.value;
  }

  document.getElementById('testRideForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('trName').value.trim();
    const disc = document.getElementById('trDiscipline').value;
    document.getElementById('testRideFeedback').textContent =
      `¡Gracias, ${name}! Te esperamos en Atelier RECROSS para probar nuestras piezas de ${disc}.`;
    e.target.reset();
  });
})();
