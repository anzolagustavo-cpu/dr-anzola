// Contenido y lógica que comparten las tres propuestas.
// En la página publicada los enlaces al cuento son locales; en la vista previa apuntan a ella.
const SITIO=location.hostname.endsWith('github.io')?'':'https://anzolagustavo-cpu.github.io/dr-anzola/';
const TEL=[['0414-395.47.57','584143954757'],['0416-194.56.11','584161945611']];
const wa=(msg,i=0)=>`https://wa.me/${TEL[i][1]}?text=${encodeURIComponent(msg)}`;
const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];

const SVG_COPA='<svg viewBox="-14 -10 132 116" aria-hidden="true"><path d="M32 8h40c4 26-2 42-20 42S28 34 32 8z" fill="#fff" stroke="#2d1b38" stroke-width="4"/><path d="M31 27h42c-1 14-8 21-21 21s-20-7-21-21z" fill="#b3261e"/><path d="M52 50v34M36 86h32" stroke="#2d1b38" stroke-width="5" stroke-linecap="round"/></svg>';
const SVG_SAL='<svg viewBox="-14 -10 132 116" aria-hidden="true"><path d="M30 34h44l7 52a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6z" fill="#fff" stroke="#2d1b38" stroke-width="4"/><path d="M27 58h50l4 28a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6z" fill="#cfe3ee"/><path d="M30 34c0-34 44-34 44 0z" fill="#8a94a6" stroke="#2d1b38" stroke-width="4"/><path d="M42 22h.1M52 17h.1M62 22h.1" stroke="#2d1b38" stroke-width="6" stroke-linecap="round"/></svg>';

const HABITOS=[
 {id:'comer',n:'Comer con color',cifra:'½ plato',de:'de vegetales en el almuerzo y la cena',img:'img/i-plato.jpg',hoy:'Llene medio plato con vegetales',
  p:['Aproveche lo que rinde: sardinas, caraotas, lentejas, avena y auyama.','Prefiera la arepa asada y la comida guisada, al horno o a la plancha, en lugar de frita.','Deje los refrescos, las chucherías y los embutidos para ocasiones contadas.']},
 {id:'sal',n:'Bajarle a la sal',cifra:'1 cucharadita',de:'al día como máximo, contando la que ya traen los alimentos',svg:SVG_SAL,hoy:'Coma sin agregar sal en la mesa',
  p:['Quite el salero de la mesa.','Dé sabor con ajo, cebolla, ají dulce, cilantro y limón.','Limite los cubitos, las salsas, los embutidos y los quesos muy salados.']},
 {id:'mover',n:'Moverse cada día',cifra:'30 minutos',de:'de caminata, 5 días a la semana',img:'img/i-zapato.jpg',hoy:'Camine 30 minutos',
  p:['Si está empezando, camine 10 minutos y vaya sumando.','Si trabaja sentado, levántese 2 minutos cada hora.','Consulte antes de empezar si tiene una enfermedad del corazón, diabetes o lleva mucho tiempo inactivo. Pare si siente dolor en el pecho, mareo o ahogo.']},
 {id:'humo',n:'Vivir sin humo',cifra:'1 año',de:'sin fumar baja a la mitad el riesgo coronario frente a quien sigue fumando',img:'img/i-humo.jpg',hoy:'Pase el día sin fumar',
  p:['Ponga una fecha para dejarlo y cuéntesela a su familia.','No permita que fumen dentro de su casa.','Si ya lo intentó y no pudo, pida ayuda médica. Volver a intentarlo vale la pena.']},
 {id:'dormir',n:'Descansar de verdad',cifra:'7 a 8 horas',de:'de sueño continuo',img:'img/i-dormir.jpg',hoy:'Duerma de 7 a 8 horas',
  p:['Apague las pantallas 30 minutos antes de dormir.','Respire 5 minutos al día: inhale 4 segundos, retenga 4 y exhale 4.']},
 {id:'alcohol',n:'Cuidarse del alcohol',cifra:'Cero',de:'es la cantidad más segura',svg:SVG_COPA,hoy:'Evite el alcohol',
  p:['Si toma, no pase de un trago al día si es mujer, ni de dos si es hombre.','El exceso sube la tensión y puede alterar el ritmo del corazón.','No empiece a tomar "por el corazón": ninguna cantidad está libre de riesgo.']}];

// Rangos para adultos. Fuentes en FUENTES. niveles: [nombre, valor]
const CIFRAS=[
 {n:'Tensión arterial',u:'mmHg',v:['Menos de 120/80','De 120/80 a 139/89','140/90 o más'],c:'Basta con que uno de los dos números esté alto. Mídasela al menos una vez al año desde los 40, o más seguido si se lo indican.'},
 {n:'Colesterol total',u:'mg/dL',v:['Menos de 200','De 200 a 239','240 o más'],c:'Cada 5 años, y con más frecuencia después de los 45 si es hombre o de los 55 si es mujer.'},
 {n:'Glicemia en ayunas',u:'mg/dL',v:['De 70 a 99','De 100 a 125','126 o más'],c:'Cada 3 años desde los 35, o antes si tiene sobrepeso o familiares con diabetes.'},
 {n:'Triglicéridos',u:'mg/dL',v:['Menos de 150','De 150 a 199','200 o más'],c:'Salen en el mismo examen del colesterol.'}];

const PREGUNTAS=[
 ['¿Puedo dejar la pastilla si me siento bien?','No la deje por su cuenta. Muchas veces se siente bien justamente porque el tratamiento funciona. Si le cae mal, es costosa o no la consigue, hable con su médico antes de suspenderla o cambiarla.'],
 ['¿La tensión alta se siente?','Casi nunca. La mayoría de las personas con hipertensión no tiene síntomas, y por eso la única forma de saberlo es medirla.'],
 ['¿Cómo me mido la tensión en casa?','Descanse sentado 5 minutos, con la espalda apoyada, los pies en el piso y el brazo a la altura del corazón. No fume, no tome café ni haga ejercicio en la media hora anterior. Anote el resultado con la fecha. Una sola medida alta no confirma la hipertensión.'],
 ['Tengo menos de 40 años. ¿Esto es conmigo?','Sí. La evaluación de riesgo es desde los 40, pero los hábitos cuentan desde ahora. Mídase la tensión, y consulte si fuma, tiene diabetes, sobrepeso o familiares que tuvieron infartos jóvenes.'],
 ['Mi papá tuvo un infarto. ¿Me va a pasar a mí?','No necesariamente. La herencia aumenta el riesgo, pero no fumar, controlar sus cifras y moverse lo reduce. Cuéntele a su médico a qué edad le ocurrió a su familiar.'],
 ['Tengo diabetes. ¿Qué cambia?','La diabetes aumenta el riesgo para el corazón, y a veces el infarto llega sin dolor de pecho. Por eso necesita control médico regular de su azúcar, su tensión y su colesterol, no solo esta página.']];

const FUENTES=[
 ['Hipertensión','Organización Mundial de la Salud, 2025','https://www.who.int/es/news-room/fact-sheets/detail/hypertension'],
 ['Reducción de la sal','Organización Mundial de la Salud, 2026','https://www.who.int/es/news-room/fact-sheets/detail/sodium-reduction'],
 ['Alcohol','Organización Mundial de la Salud, 2024','https://www.who.int/es/news-room/fact-sheets/detail/alcohol'],
 ['Beneficios de dejar de fumar','Organización Mundial de la Salud, 2020','https://www.who.int/es/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation'],
 ['Presión arterial alta','MedlinePlus, 2026','https://medlineplus.gov/spanish/highbloodpressure.html'],
 ['Niveles de colesterol','MedlinePlus, 2026','https://medlineplus.gov/spanish/cholesterollevelswhatyouneedtoknow.html'],
 ['Glucosa en la sangre','MedlinePlus, 2025','https://medlineplus.gov/spanish/ency/article/003482.htm'],
 ['Caminar y presión arterial','Revisión Cochrane, 2021 (en inglés)','https://www.cochrane.org/evidence/CD008823_effect-walking-blood-pressure-control'],
 ['Ataque cardíaco','MedlinePlus, 2025','https://medlineplus.gov/spanish/ency/article/000195.htm']];

// DATOS QUE SOLO EL DOCTOR PUEDE DAR. Lo que quede vacío no aparece en la página.
const DOCTOR={
 foto:'',        // ej.: 'img/doctor.jpg'
 estudios:[],    // ej.: ['Médico cirujano, universidad, año','Cardiología, hospital, año']
 horario:'',     // ej.: 'Lunes a jueves, de 8 a. m. a 12 m.'
 costo:'',       // ej.: 'Consulte el costo y los seguros por WhatsApp'
 revision:'diciembre de 2026'     // ej.: 'enero de 2027' (mes en que revisó los textos)
};
const MAPA='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Centro Médico La Fe, Jorge Coll, Isla de Margarita');

const SERVICIOS=[
 ['Consulta cardiológica integral','Evaluación, diagnóstico y un plan de tratamiento hecho para usted.'],
 ['Electrocardiograma (ECG)','Un examen rápido y sin dolor que muestra el ritmo del corazón.'],
 ['Evaluación preoperatoria','Mide el riesgo del corazón antes de una cirugía.'],
 ['Control de la hipertensión','Para proteger el corazón, el cerebro y los riñones.'],
 ['Colesterol, azúcar y peso','Control de los problemas que, juntos, más dañan las arterias.'],
 ['Seguimiento de enfermedades crónicas','Corazón débil, arterias obstruidas o ritmo irregular.']];

const SINTOMAS=['Presión o dolor en el pecho','Dolor que se corre al brazo, la espalda o la mandíbula','Falta de aire o sudor frío','Náuseas, mareo o un cansancio repentino, aun sin dolor en el pecho','Cara caída, debilidad en un lado o dificultad para hablar'];

// Misma fórmula y mismos cortes de la página actual (script.js). PENDIENTE: validación del doctor.
function riesgo({edad,sexo,fuma,pas,ct,hdl}){
  const e=edad-60,s=pas-120,c=(ct-hdl)/38.67-4,h=sexo==='hombre';
  const lp=h? .059*e+.54*fuma+.019*s+.145*c-.013*e*fuma-.0003*e*s-.004*e*c
            : .076*e+.64*fuma+.021*s+.165*c-.015*e*fuma-.0004*e*s-.005*e*c;
  const p=Math.min(48,Math.max(.5,(1-Math.pow(h?.938:.962,Math.exp(lp)))*100));
  const [a,b]=edad<50?[2.5,7.5]:edad<=69?[5,10]:[7.5,15];
  const nivel=p<a?0:p<b?1:2;
  return{p,nivel,cat:['Riesgo bajo o moderado','Riesgo alto','Riesgo muy alto'][nivel],
    msg:['Sus cifras están en un margen estable para su edad. Siga con sus hábitos y repita la evaluación cuando tenga exámenes nuevos.',
         'Está a tiempo de actuar. Le conviene una consulta para trazar un plan a su medida.',
         'Le recomendamos pedir una consulta pronto para revisar sus cifras con un médico.'][nivel]
        +(pas>=180?' Una tensión de 180 o más debe revisarse hoy mismo; si además tiene síntomas, vaya a emergencias.':'')};
}
const pct=p=>p.toFixed(1).replace('.',',')+'%';
const personas=p=>{const n=Math.max(1,Math.round(p));return `<div class="cien" role="img" aria-label="${n} de cada 100 personas">${Array.from({length:100},(_,i)=>`<i${i<n?' class="si"':''}></i>`).join('')}</div><p class="cien-t">De cada 100 personas con cifras como estas, unas <b>${n}</b> podrían tener un infarto o un ACV en los próximos 10 años.</p>`};
const errorCifras=s=>s.edad>0&&s.edad<40?'Esta evaluación es para personas de 40 años en adelante. A su edad, lo más útil es medirse la tensión y cuidar sus hábitos.':!(s.edad>=40&&s.edad<=89)?'La evaluación es para personas de 40 a 89 años.':!(s.pas>=100&&s.pas<=180)?'Escriba una tensión máxima entre 100 y 180. Si la suya es mayor de 180, consulte hoy mismo.':!(s.ct>=120&&s.ct<=350)?'Escriba un colesterol total entre 120 y 350.':!(s.hdl>=20&&s.hdl<=110)?'Escriba un colesterol HDL entre 20 y 110.':s.hdl>=s.ct?'El HDL no puede ser mayor que el colesterol total.':'';
const AVISO='Resultado educativo, no es un diagnóstico. Es una estimación del tipo SCORE2, no la calculadora oficial SCORE2-LAC, y pierde precisión después de los 69 años. No aplica si ya tuvo un infarto o un ACV, o si tiene diabetes: en ese caso, consulte directamente. Sus datos no salen de su dispositivo.';

// Cita: el enlace de WhatsApp se arma mientras la persona escribe.
function cita(){
  const f=$('#cita-form'),a=$('#cita-enviar'); if(!f)return;
  $('#cita-motivo').innerHTML=['Primera consulta','Chequeo preventivo','Control de la tensión','Evaluación preoperatoria','Electrocardiograma','Revisar mi evaluación de riesgo'].map(x=>`<option>${x}</option>`).join('');
  const u=()=>{const n=$('#cita-nombre').value.trim(),d=$('#cita-dia').value.trim();
    a.href=wa(`Hola, Dr. Anzola.${n?` Soy ${n}.`:''} Quisiera pedir una cita. Motivo: ${$('#cita-motivo').value}.${d?` Me conviene: ${d}.`:''}`)};
  f.addEventListener('input',u);f.addEventListener('submit',e=>{e.preventDefault();a.click()});u();
}
function leer(i){ // lector de reflexiones
  const a=ARTICULOS[i]; let d=$('#lector');
  if(!d){d=document.createElement('dialog');d.id='lector';document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.cerrar'))d.close()})}
  d.innerHTML=`<article><button class="cerrar" type="button">Cerrar</button><small>${a.cat} · ${a.fecha}</small><h2>${a.titulo}</h2>${a.cuerpo}</article>`;
  d.showModal();d.scrollTop=0;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-leer]');if(b)leer(+b.dataset.leer)});
