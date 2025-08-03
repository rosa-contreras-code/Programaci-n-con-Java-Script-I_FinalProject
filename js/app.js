// let ingresos = [
//     {description: "Quincena", valor: 9000},
//     {description: "Venta", valor: 400}
// ];

// let egresos = [
//     {description: "Renta", valor: 900},
//     {description: "Ropa", valor: 400}
// ];

// import {Ingreso} from './Ingreso.js';

const ingresos = [
    new Ingreso('Salario', 3000),
    new Ingreso('Venta auto', 600)
];

const egresos = [
    new Egreso('Renta', 1000),
    new Egreso('Ropa', 300)
];

const cargarCabecero = () =>{
    const total_ingresos = totalIngresos();
    const total_egresos = totalEgresos();
     let presupuesto = total_ingresos - total_egresos;
     let porcentajeEgreso = total_egresos / total_ingresos;
     console.log(formatoMoneda(presupuesto));
     console.log(formatoPorcentaje(porcentajeEgreso));
     console.log(formatoMoneda(total_ingresos));
     console.log(formatoMoneda(total_egresos));
}

const totalIngresos = () =>{
    let totalIngresos = 0;
    for (let ingreso of ingresos) {
        totalIngresos += ingreso.valor;
    }
    return totalIngresos;
}

const totalEgresos = () =>{
    let totalEgresos = 0;
    for (let egreso of egresos) {
        totalEgresos += egreso.valor;
    }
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

