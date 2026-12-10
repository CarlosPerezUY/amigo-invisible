const {getCalendar}=require('../lib/calendar');
const expediente=require('../lib/expediente');
module.exports=(req,res)=>{
 res.setHeader('Cache-Control','private, no-store, max-age=0');
 res.setHeader('X-Robots-Tag','noindex, nofollow');
 if(req.method!=='GET'){res.statusCode=405;res.setHeader('Allow','GET');return res.end('Método no permitido');}
 try{const calendar=getCalendar();const url=new URL(req.url,'http://localhost');if(url.searchParams.get('expediente')==='1'){
  res.setHeader('Content-Type','text/html; charset=utf-8');
  if(!calendar.expedienteUnlocked){res.statusCode=403;return res.end('<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Expediente reservado</title><body style="background:#131917;color:#f0e9da;font:18px system-ui;padding:40px"><h1>Acceso reservado</h1><p>El expediente todavía no se ha desbloqueado.</p><a href="/" style="color:#e4c58d">Volver al calendario</a></body></html>')}
  return res.end(expediente);
 }
 res.setHeader('Content-Type','application/json; charset=utf-8');return res.end(JSON.stringify(calendar));
 }catch(err){res.statusCode=500;res.setHeader('Content-Type','application/json');return res.end(JSON.stringify({error:'No se pudo cargar el calendario.'}));}
};
