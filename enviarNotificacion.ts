type EmailNotificacion = {
  tipo: "email";
  destinatario: string;
  asunto: string;
  mensaje: string;
};

type SMSNotificacion = {
  tipo: "sms";
  numero: string;
  mensaje: string;
};

type PushNotificacion = {
  tipo: "push";
  titulo: string;
  mensaje: string;
};

 type Notificacion = EmailNotificacion | SMSNotificacion | PushNotificacion;

function enviarNotificacion(notificacion: Notificacion) {
  if (notificacion.tipo === "email") {
    console.log("Enviando EMAIL...");
    console.log(`Para: ${notificacion.destinatario}`);
    console.log(`Asunto: ${notificacion.asunto}`);
    console.log(`Mensaje: ${notificacion.mensaje}`);
  } 
  
  else if (notificacion.tipo === "sms") {
    console.log("Enviando SMS...");
    console.log(`Número: ${notificacion.numero}`);
    console.log(`Mensaje: ${notificacion.mensaje}`);
  } 
  
  else {
    console.log("Enviando PUSH...");
    console.log(`Título: ${notificacion.titulo}`);
    console.log(`Mensaje: ${notificacion.mensaje}`);
  }
}