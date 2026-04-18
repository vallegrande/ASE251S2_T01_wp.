const recetas = [
    { badge:'Cóctel', titulo:'Sour de Maracuyá', ingredientes:['60ml pulpa Kawsay','45ml pisco','20ml jugo de limón','15ml jarabe de goma','Clara de huevo'], preparacion:['Mezclar todos los ingredientes en coctelera con hielo','Agitar vigorosamente 15 segundos','Colar en copa fría','Decorar con angostura'] },
    { badge:'Repostería', titulo:'Mousse de Maracuyá', ingredientes:['500ml pulpa Kawsay','200g azúcar','6 láminas gelatina','500ml crema de leche','4 claras de huevo'], preparacion:['Calentar pulpa con azúcar hasta disolver','Incorporar gelatina hidratada','Mezclar con crema batida','Agregar claras a punto de nieve','Refrigerar 4 horas'] },
    { badge:'Gastronomía', titulo:'Salsa de Maracuyá', ingredientes:['250ml pulpa Kawsay','50g azúcar morena','30ml vinagre balsámico','Sal y pimienta','Mantequilla 20g'], preparacion:['Reducir pulpa con azúcar a fuego medio','Agregar vinagre y reducir 5 min más','Montar con mantequilla fría','Sazonar y colar','Servir caliente sobre proteína'] },
    { badge:'Industria', titulo:'Néctar Industrial', ingredientes:['Pulpa Kawsay 18-20%','Agua tratada 78%','Azúcar refinada','Ácido cítrico c/n','Sorbato de potasio'], preparacion:['Estandarizar brix a 12-13°','Pasteurizar a 85°C por 30 seg','Homogeneizar mezcla','Envasar en caliente','Control de pH 3.5-4.0'] },
    { badge:'Cóctel', titulo:'Limonada de Maracuyá', ingredientes:['80ml pulpa Kawsay','60ml jugo de limón','30ml jarabe simple','Agua con gas 200ml','Hielo y menta'], preparacion:['Combinar pulpa, limón y jarabe','Mezclar bien hasta integrar','Llenar vaso con hielo','Completar con agua con gas','Decorar con menta fresca'] },
    { badge:'Repostería', titulo:'Cheesecake de Maracuyá', ingredientes:['300g queso crema','150ml pulpa Kawsay','120g azúcar','3 huevos','Base de galleta 200g'], preparacion:['Procesar galletas con mantequilla','Presionar en molde y refrigerar','Batir queso con azúcar y huevos','Incorporar pulpa y mezclar','Hornear 160°C por 45 minutos'] }
];

function abrirModal(i) {
    const r = recetas[i];
    document.getElementById('modalBadge').textContent = r.badge;
    document.getElementById('modalTitulo').textContent = r.titulo;
    document.getElementById('modalIngredientes').innerHTML = r.ingredientes.map(x => `<li class="flex items-center gap-2"><span class="text-[#2d6a4f] font-bold">→</span>${x}</li>`).join('');
    document.getElementById('modalPreparacion').innerHTML = r.preparacion.map((x,i) => `<li class="flex gap-2"><span class="text-[#2d6a4f] font-bold min-w-[20px]">${i+1}.</span>${x}</li>`).join('');
    document.getElementById('modalBg').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function cerrarModal() {
    document.getElementById('modalBg').classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('modalBg').addEventListener('click', function(e) {
    if (e.target === this) cerrarModal();
});

function filtrar(cat, btn) {
    document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('filtro-activo'));
    btn.classList.add('filtro-activo');
    document.querySelectorAll('.receta-card').forEach(c => {
        c.style.display = (cat === 'todos' || c.dataset.cat === cat) ? 'block' : 'none';
    });
}