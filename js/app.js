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
    new Ingreso('Salario', 3500),
    new Ingreso('Venta auto', 50000),
    new Ingreso('Horas extras', 1500)
];

const egresos = [
    new Egreso('Renta', 2000),
    new Egreso('Ropa', 650),
    new Egreso('Alimentos', 1500)
];

function cargarApp(){
    cargarCabecero();
    cargarIngresos();
    cargarEgresos();
}

const cargarCabecero = () => {
    const total_ingresos = totalIngresos();
    const total_egresos = totalEgresos();
    let presupuesto = total_ingresos - total_egresos;
    let porcentajeEgreso = total_ingresos != 0 ?  total_egresos / total_ingresos: 0;

    document.getElementById("presupuesto").innerHTML = formatoMoneda(presupuesto);
    document.getElementById("porcentaje").innerHTML = formatoPorcentaje(porcentajeEgreso);
    document.getElementById("ingresos").innerHTML = formatoMoneda(total_ingresos);
    document.getElementById("egresos").innerHTML = formatoMoneda(total_egresos);
    // console.log(formatoMoneda(presupuesto));
    // console.log(formatoPorcentaje(porcentajeEgreso));
    // console.log(formatoMoneda(total_ingresos));
    // console.log(formatoMoneda(total_egresos));
}

const agregarDato = () =>{
    const forma = document.getElementById("forma");
    const tipo = forma['tipo'].value;
    const descripcion = forma['descripcion'].value;
    const valor = parseFloat(forma['valor'] .value);

    if (descripcion !== "" && !isNaN(valor) && valor > 0) {
        if (tipo === "ingreso") {
            ingresos.push(new Ingreso(descripcion,valor));
            cargarIngresos();
        }else if (tipo === "egreso") {
            egresos.push(new Egreso(descripcion,valor));
            cargarEgresos();
        }
        cargarCabecero();
        forma.reset();
    }
}

const cargarIngresos = () =>{
    let ingresosHTML = "";
    for (const ingreso of ingresos) {
        ingresosHTML += crearIngresoHTML(ingreso);
    }
    document.getElementById("lista-ingresos").innerHTML = ingresosHTML;
}

const cargarEgresos = () =>{
    let egresosHTML ="";
    for (const egreso of egresos) {
        egresosHTML += crearEgresoHTML(egreso);
    }
    document.getElementById("lista-egresos").innerHTML = egresosHTML;
}


const crearIngresoHTML = ingreso =>{
    const ingresoHTML =
                `<div class="elemento limpiarEstilos">
                    <div class="elemento_descripcion">${ingreso.descripcion}</div>
                    <div class="derecha limpiarEstilos">
                        <div class="elemento_valor">${formatoMoneda(ingreso.valor)}</div>
                        <div class="elemento_eliminar">
                            <button type="button" class="elemento_eliminar--btn">
                                <ion-icon name="close-circle-outline" onclick = "eliminarIngreso(${ingreso.id})"></ion-icon>
                            </button>
                            
                        </div>
                    </div>
                </div>`
    return ingresoHTML;
}

const crearEgresoHTML = egreso =>{
    const porcentaje = totalEgresos() > 0 ? egreso.valor / totalEgresos() : 0;
    const egresoHTML = 
                `<div class="elemento limpiarEstilos">
                    <div class="elemento_descripcion">${egreso.descripcion}</div>
                    <div class="derecha limpiarEstilos">
                        <div class="elemento_valor">${formatoMoneda(egreso.valor)}</div>
                        <div class="elemento_porcentaje">${formatoPorcentaje(porcentaje)}</div>
                        <div class="elemento_eliminar">
                            <button type="button" class="elemento_eliminar--btn">
                                <ion-icon name="close-circle-outline" onclick = "eliminarEgreso(${egreso.id});"></ion-icon>
                            </button>
                        </div>
                    </div>
                </div>
    `
    return egresoHTML;
}

const eliminarIngreso = id =>{
    const indiceEliminar = ingresos.findIndex(ingreso => ingreso.id === id);
    ingresos.splice(indiceEliminar,1);
    cargarCabecero();
    cargarIngresos();
}

const eliminarEgreso = id =>{
    const indiceEliminar = egresos.findIndex(egreso => egreso.id === id);
    egresos.splice(indiceEliminar,1);
    cargarCabecero();
    cargarEgresos();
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

