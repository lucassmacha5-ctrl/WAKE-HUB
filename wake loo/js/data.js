/* ============================================================
   WakeHub — Fuente única de datos
   Parques y precios viven SOLO acá. Mapa, Pases y Home leen
   de este archivo para que nunca se desincronicen.
   Se carga como script global (window.WAKEHUB), sin módulos,
   para que funcione abriendo el sitio con file:// también.
   ============================================================ */
(function () {
  var W = (window.WAKEHUB = window.WAKEHUB || {});

  // Helpers de formato
  W.fmtMoney = (n) => '$' + Number(n).toLocaleString('es-AR');

  // --- Precios de referencia 2026 (promedio wakeparks de Argentina) ---
  W.pases = [
    {
      key: 'turno',
      name: 'Por turno',
      desc: 'Un turno de 20 min, ideal para probar.',
      price: 24000,
      unit: '',
      featured: false,
      feats: ['1 turno de 20 min en el cable', 'Casco y chaleco incluidos', 'Equipo (tabla y botas) aparte']
    },
    {
      key: 'pack4',
      name: 'Pack 4 turnos',
      desc: 'El mejor precio por turno para los que repiten.',
      price: 86000,
      unit: '',
      featured: true,
      feats: ['4 turnos de 20 min, vencimiento anual', 'Ahorrás ~10% vs. turno suelto', 'Transferible entre riders']
    },
    {
      key: 'mensual',
      name: 'Mensual',
      desc: 'Andá todo lo que quieras durante un mes.',
      price: 175000,
      unit: ' /mes',
      featured: false,
      feats: ['Turnos ilimitados', 'Prioridad de reserva', '10% off en marketplace']
    },
    {
      key: 'clase',
      name: 'Clase + instructor',
      desc: 'Para arrancar o mejorar tu técnica.',
      price: 39000,
      unit: '',
      featured: false,
      feats: ['Clase de 20 a 30 min', 'Instructor certificado', 'Equipo completo incluido']
    }
  ];

  // --- Wakeparks de Argentina (precios alineados a la referencia 2026) ---
  W.parks = [
    { id:1, name:"Pampa Cable Park", city:"Zárate", prov:"buenos aires", lat:-34.098, lng:-59.036, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"L-V 13-20 / S-D 10-20", tel:"Reserva en el parque", servicios:["Cable full size 710m","20 obstáculos","Alquiler equipo","Camping","Restaurante","Cabañas"] },
    { id:2, name:"Bairex Park", city:"Benavidez", prov:"buenos aires", lat:-34.406, lng:-58.697, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva en el parque", servicios:["Cable park","Ola artificial","Skate","Clases","Alquiler equipo"] },
    { id:3, name:"OldSkull Park", city:"Fátima, Pilar", prov:"buenos aires", lat:-34.437, lng:-58.864, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva en el parque", servicios:["Obstáculos","Bar","Alquiler equipo"] },
    { id:4, name:"Laguna Club", city:"Luján", prov:"buenos aires", lat:-34.567, lng:-59.117, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva en el parque", servicios:["Playa","Bar","Alquiler equipo","Estacionamiento"] },
    { id:5, name:"Sharewood Pilar", city:"Villa Rosa, Pilar", prov:"buenos aires", lat:-34.374, lng:-58.944, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva en el parque", servicios:["Alquiler equipo","Clases","Bar"] },
    { id:6, name:"San Peter Wakepark", city:"San Pedro", prov:"buenos aires", lat:-33.679, lng:-59.664, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva en el parque", servicios:["Alquiler equipo","Clases","Playa río"] },
    { id:7, name:"Renton Wake Park", city:"San Nicolás", prov:"buenos aires", lat:-33.338, lng:-60.227, nivel:"Inter / Avanzado", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva en el parque", servicios:["Camping","Restaurante","Outdoor","Alquiler equipo"] },
    { id:8, name:"CH Wakeboard", city:"Belén de Escobar", prov:"buenos aires", lat:-34.346, lng:-58.795, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva en el parque", servicios:["Wakesurf","Cable","Clases","Naturaleza"] },
    { id:9, name:"Oasis Wakepark", city:"La Calera", prov:"córdoba", lat:-31.346, lng:-64.335, nivel:"Todos los niveles", precio:"$24.000 turno / $86.000 pack 4", horario:"Mar-Dom 8-18", tel:"Reserva online en web", servicios:["Alquiler equipo","Clases incluidas","Bar","Pack 4 turnos $86.000"] },
    { id:10, name:"Molino Wakepark", city:"Córdoba Capital", prov:"córdoba", lat:-31.398, lng:-64.182, nivel:"Todos los niveles", precio:"$39.000 clase con instructor", horario:"Ver web", tel:"Reserva en el parque", servicios:["Cable escuela","Cable circular","Instructor","Skate","Beach volley"] },
    { id:11, name:"Laguna Azul", city:"La Calera", prov:"córdoba", lat:-31.356, lng:-64.328, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"Ver web", tel:"Reserva en el parque", servicios:["Instructor","Alquiler equipo","Bar","Buceo","Kayak"] },
    { id:12, name:"Infinite Ride", city:"Pérez, Rosario", prov:"santa fe", lat:-33.015, lng:-60.554, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"S-D y feriados", tel:"Reserva online en web", servicios:["Alquiler equipo","Clases","Bar","Estacionamiento"] },
    { id:13, name:"El Roble Wake", city:"Maipú, Mendoza", prov:"mendoza", lat:-32.981, lng:-68.768, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"Ver web", tel:"Reserva en el parque", servicios:["Playa artificial","Beach bar","Skate","Cycling"] },
    { id:14, name:"El Cable Wakepark", city:"San Rafael", prov:"mendoza", lat:-34.618, lng:-68.330, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"Ver web", tel:"Reserva en el parque", servicios:["Alquiler equipo","Clases","Toboganes","Gastronomía"] },
    { id:15, name:"La Perla Wakepark", city:"Neuquén", prov:"neuquén", lat:-38.952, lng:-68.059, nivel:"Todos los niveles", precio:"Desde $24.000 el turno", horario:"Ver web", tel:"Reserva en el parque", servicios:["Alquiler equipo","Clases","Complejo deportivo"] }
  ];

  W.parkById = (id) => W.parks.find(p => p.id === Number(id));
})();
