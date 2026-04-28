type  CambioNombre= {
  Tipo:"nombre";
};

type  CambioCorreo= {
  Tipo:"Correo";
};

type  CambioContraseña= {
  Tipo:"Contraseña";
};


type CambioUsuario = CambioNombre | CambioCorreo | CambioContraseña;

function resumenCambios(cambios: CambioUsuario[]) {
  const resultado = {
    nombre: 0,
    correo: 0,
    contraseña: 0
  };

  for (let cambio of cambios) {

    if (cambio.Tipo === "nombre") {
      resultado.nombre++;
    }

    if (cambio.Tipo === "Correo") {
      resultado.correo++;
    }

    if (cambio.Tipo === "Contraseña") {
      resultado.contraseña++;
    }
  }

  return resultado;
}


