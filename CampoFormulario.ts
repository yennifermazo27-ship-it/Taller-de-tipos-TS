type CampoFormulario = {
  nombre: string;
  tipo: "texto" | "numero" | "email";
  valor: string | number;
};

function validarCampos(campos: CampoFormulario[]) {
  return campos.reduce((invalidos: string[], campo) => {

    if (campo.tipo === "texto") {
      if (typeof campo.valor !== "string" || campo.valor.trim() === "") {
        invalidos.push(campo.nombre);
      }
    } 
    
    else if (campo.tipo === "numero") {
      if (typeof campo.valor !== "number" || isNaN(campo.valor)) {
        invalidos.push(campo.nombre);
      }
    } 
    
    else if (campo.tipo === "email") {
      if (
        typeof campo.valor !== "string" ||
        !campo.valor.includes("@")
      ) {
        invalidos.push(campo.nombre);
      }
    }

    return invalidos;
  }, []);
}
