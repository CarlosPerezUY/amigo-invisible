const clues = [
 {title:'Una primera impresión',text:'Probablemente ya nos hayamos cruzado más veces de las que recordás. El misterio no empieza con una presentación, sino con algo que quizás nunca notaste.',note:'No descartes a nadie todavía.'},
 {title:'La costumbre',text:'Hay quienes prefieren dejar las cosas tal como están. Yo suelo imaginar cómo podrían ser de otra manera.',note:'Una característica no hace una identidad.'},
 {title:'El otro lado',text:'Me entretiene más encontrar una explicación que quedarme con la primera respuesta. Aunque a veces la pregunta sea más interesante que la solución.',note:'Pensá en las conversaciones que hemos tenido.'},
 {title:'Una pequeña contradicción',text:'Puedo tomarme muy en serio algo que no importa tanto, y hacer un chiste justo cuando todo parece demasiado serio.',note:'No todo lo que digo tiene que leerse literalmente.'},
 {title:'Lo que queda pendiente',text:'Si algo sale bien, mi primera reacción no siempre es celebrarlo. A veces es pensar qué cambiaría si tuviera que hacerlo otra vez.',note:'Una forma de mirar las cosas, no una profesión.'},
 {title:'La evidencia engañosa',text:'Hay nombres que aparecen sin que nadie los haya pedido. Que una pista sea fácil de encontrar no significa que sea la correcta.',note:'¿Recordás aquella sopa de letras?'},
 {title:'Un mate compartido',text:'No hace mucho compartimos un mate, y quizás ni te acordás de que fui yo. A veces las pistas más claras están en los momentos más simples.',note:'Pensá en las últimas semanas.'},
 {title:'Algo que no me cierra',text:'Hay algo tuyo que sé y que todavía no puedo creer: no te gustan los chocolates. Mejor así, porque el regalo no será ese. El amigo invisible es el 23.',note:'Anotá la fecha.'},
 {title:'Antes del desenlace',text:'Ya tenés suficientes motivos para desconfiar de tu primera teoría. Lo que falta no es otra descripción de mí: es una forma de comprobar tu respuesta.',note:'El expediente se abrirá con la próxima entrega.'}
];
const extra=[
 ['Otra perspectiva','Dos personas pueden mirar lo mismo y llegar a conclusiones diferentes. Me interesa el porqué.'],
 ['Entre líneas','Una buena pregunta puede valer más que diez respuestas rápidas.'],
 ['Un desafío','Me gustan los problemas que parecen simples hasta que intentás resolverlos.'],
 ['El margen de error','No me molesta cambiar de opinión cuando aparece una razón mejor.'],
 ['Una coincidencia','A veces dos detalles que parecen inconexos terminan explicándose entre sí.'],
 ['La parte invisible','Disfruto encontrar una forma de hacer más fácil lo que parecía complicado.'],
 ['Una pregunta incómoda','Si una explicación parece demasiado perfecta, me pregunto qué falta.'],
 ['El último detalle','El orden de las cosas puede importar más que las cosas mismas.']
].map(([title,text])=>({title,text,note:'Guardá esta evidencia para el final.'}));
const fullClues=clues.flatMap((c,i)=>i===clues.length-1?[c]:[c,extra[i]]);
const DAY=86400000;
function validDate(s){return typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(Date.parse(s+'T00:00:00Z')) && new Date(s+'T00:00:00Z').toISOString().slice(0,10)===s;}
function addDays(s,n){return new Date(Date.parse(s+'T00:00:00Z')+n*DAY).toISOString().slice(0,10)}
function localDate(now){return new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Montevideo',year:'numeric',month:'2-digit',day:'2-digit'}).format(now)}
function config(env=process.env){const final=env.FINAL_DATE||'2026-12-19';if(!validDate(final))throw new Error('FINAL_DATE inválida');const start=env.START_DATE||'2026-12-10';if(!validDate(start)||start>=final)throw new Error('START_DATE debe ser anterior a FINAL_DATE');const count=(Date.parse(final)-Date.parse(start))/DAY;if(count>16)throw new Error('Máximo 16 pistas únicas');return {start,final,count};}
function getCalendar(now=new Date(),env=process.env){const {start,final,count}=config(env);const today=localDate(now);const entries=Array.from({length:count},(_,i)=>{const date=addDays(start,i);const unlocked=date<=today;const pool=count<=clues.length?clues:fullClues;const ix=count===1?pool.length-1:Math.floor(i*(pool.length-1)/(count-1));return {date,number:i+1,unlocked,...(unlocked?pool[ix]:{})}});const unlocked=today>=final;const next=entries.find(e=>!e.unlocked)?.date||(!unlocked?final:null);return {today,serverTime:now.toISOString(),start,final,entries,expedienteUnlocked:unlocked,nextUnlock:next?new Date(next+'T00:00:00-03:00').toISOString():null};}
module.exports={getCalendar,config,localDate};
