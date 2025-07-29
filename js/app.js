let ingresos = [
    {description: "Quincena", valor: 9000},
    {description: "Venta", valor: 400}
];

let egresos = [
    {description: "Renta", valor: 900},
    {description: "Ropa", valor: 400}
];

const cargarCabecero = () =>{
     let presupuesto = totalIngresos() - totalEgresos();
     let porcentajeEgreso = totalEgresos() / totalIngresos();
     console.log(formatoMoneda(presupuesto));
     console.log(formatoPorcentaje(porcentajeEgreso));
}

const totalIngresos = () =>{
    let totalIngresos = 0;
    for (let ingreso of ingresos) {
        totalIngresos += ingreso.valor;
    }
    // console.log(formatoMoneda(totalIngresos));
    return totalIngresos;
}

const totalEgresos = () =>{
    let totalEgresos = 0;
    for (let egreso of egresos) {
        totalEgresos += egreso.valor;
    }
    // console.log(formatoMoneda(totalEgresos));
    return totalEgresos;
}

const formatoMoneda = valor => {
  return valor.toLocaleString("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2
  });
};

const formatoPorcentaje = valor =>{
    return valor.toLocaleString("es-MX",{
        style: "percent",
        minimumFractionDigits: 2
    });
}

