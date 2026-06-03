const inputArray = document.getElementById("input");
const btnCuadrado = document.getElementById("btn");
const resultadoCuadrado = document.getElementById("resultado");

const elevarArrayAlCuadrado = (arrayNumeros) => arrayNumeros.map(n => n * n);
//const elevarArrayAlCuadrado = (arrayNumeros) => {
    //let resultado = []; 
    //for (let i = 0; i < arrayNumeros.length; i++) {
        //resultado.push(arrayNumeros[i] * arrayNumeros[i]); // 
    //}
    //return resultado;
//};

btnCuadrado.addEventListener("click", () => {
    const valorInput = inputArray.value; 

    if (valorInput === "") {
        resultadoCuadrado.textContent = "Por favor, ingrese números separados por comas.";
        return;
    }
    
    const arrayOriginal = valorInput.split(",").map(Number);
    //const arrayOriginal = valorInput.split(",").map(item => Number(item.trim()));

    if (arrayOriginal.some(isNaN)) {
        resultadoCuadrado.textContent = "Error: uno o varios elementos no son números.";
        return;
    }

    const arrayResultado = elevarArrayAlCuadrado(arrayOriginal);

    resultadoCuadrado.textContent = `[ ${arrayResultado.join(", ")} ]`;
});

